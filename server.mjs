import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ServerDietGraphEngine } from './engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8096);
const HOST = process.env.HOST || '127.0.0.1';
const MCP_API_KEY = String(process.env.MCP_API_KEY || '').trim();
const MAX_BODY_BYTES = 256 * 1024;
const INDEX_PATH = path.join(__dirname, 'index.html');

const engine = new ServerDietGraphEngine({
  snapshotPath: path.join(__dirname, 'data', 'diet-graph-snapshot.json'),
  liveStatePath: path.join(__dirname, 'data', 'live-state.json'),
});

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
};

function sendJson(res, status, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    ...BASE_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function extractApiKey(req) {
  const auth = req.headers['authorization'];
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  const xKey = req.headers['x-api-key'];
  if (typeof xKey === 'string') return xKey.trim();
  return '';
}

function verifyApiKey(req) {
  if (!MCP_API_KEY) return false;
  const provided = extractApiKey(req);
  if (!provided) return false;
  const a = Buffer.from(MCP_API_KEY, 'utf8');
  const b = Buffer.from(provided, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function requireAuth(req, res) {
  if (!MCP_API_KEY) {
    sendJson(res, 503, { ok: false, error: 'MCP_API_KEY 未配置，写入接口已禁用' });
    return false;
  }
  if (!verifyApiKey(req)) {
    sendJson(res, 401, { ok: false, error: 'Unauthorized: 需要有效的 MCP 密钥才能调用修改或 MCP 接口' }, {
      'WWW-Authenticate': 'Bearer realm="jiajia-diet-mcp"',
    });
    return false;
  }
  return true;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request body too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(Object.assign(new Error('Invalid JSON: ' + err.message), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function handleMcpToolCall(name, args = {}) {
  switch (name) {
    case 'getState':
      return { ok: true, ...engine.getState() };
    case 'queryMeals':
      return { ok: true, meals: engine.query(args || {}) };
    case 'undo':
      return { ...engine.undo(), ...engine.getState() };
    case 'redo':
      return { ...engine.redo(), ...engine.getState() };
    case 'resetToDefault':
      return { ...engine.resetToDefault(), ...engine.getState() };
    case 'applyPatch': {
      const ops = Array.isArray(args) ? args : (Array.isArray(args?.operations) ? args.operations : null);
      const res = engine.applyPatch(ops);
      return { ...res, ...(res.ok ? engine.getState() : {}) };
    }
    default: {
      const res = engine.applyPatch([{ tool: name, args: args || {} }]);
      return { ...res, ...(res.ok ? engine.getState() : {}) };
    }
  }
}

async function handleMcpRpc(req, res) {
  if (!requireAuth(req, res)) return;
  let msg;
  try {
    msg = await readJsonBody(req);
  } catch (err) {
    sendJson(res, err.statusCode || 400, {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: err.message },
    });
    return;
  }

  const id = Object.prototype.hasOwnProperty.call(msg, 'id') ? msg.id : null;
  const method = msg?.method;
  const params = msg?.params || {};

  if (method === 'notifications/initialized') {
    res.writeHead(202, BASE_HEADERS);
    res.end();
    return;
  }

  if (method === 'initialize') {
    sendJson(res, 200, {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-03-26',
        capabilities: { tools: {} },
        serverInfo: { name: 'jiajia-diet-mcp', version: '1.0.0' },
      },
    });
    return;
  }

  if (method === 'ping') {
    sendJson(res, 200, { jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    sendJson(res, 200, {
      jsonrpc: '2.0',
      id,
      result: { tools: engine.getMCPTools() },
    });
    return;
  }

  if (method === 'tools/call') {
    const toolName = String(params?.name || '').trim();
    const toolArgs = params?.arguments || {};
    if (!toolName) {
      sendJson(res, 400, {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: 'Missing params.name' },
      });
      return;
    }
    const result = handleMcpToolCall(toolName, toolArgs);
    sendJson(res, 200, {
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        structuredContent: result,
        isError: result.ok === false,
      },
    });
    return;
  }

  sendJson(res, 400, {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  });
}

function normalizePathname(rawUrl) {
  const u = new URL(rawUrl || '/', 'http://127.0.0.1');
  let p = u.pathname;
  if (p === '/diet') return '/';
  if (p.startsWith('/diet/')) p = p.slice('/diet'.length);
  return p || '/';
}

const server = http.createServer(async (req, res) => {
  try {
    const method = req.method || 'GET';
    const pathname = normalizePathname(req.url);

    // Public read endpoints (no password required)
    if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
      const html = fs.readFileSync(INDEX_PATH);
      res.writeHead(200, {
        ...BASE_HEADERS,
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache',
      });
      res.end(html);
      return;
    }

    if (method === 'GET' && pathname === '/healthz') {
      const { state, derived } = engine.getState();
      sendJson(res, 200, {
        ok: true,
        service: 'jiajia-diet',
        version: '5.4.0',
        meals: derived.totalMeals,
        stateVersion: state.version,
        authConfigured: Boolean(MCP_API_KEY),
      });
      return;
    }

    if (method === 'GET' && pathname === '/api/state') {
      sendJson(res, 200, { ok: true, ...engine.getState() });
      return;
    }

    if (method === 'GET' && (pathname === '/api/mcp/tools' || pathname === '/data/mcp-tools-schema.json')) {
      sendJson(res, 200, { tools: engine.getMCPTools() });
      return;
    }

    // Key-protected MCP & mutation endpoints
    if (method === 'POST' && pathname === '/api/mcp') {
      await handleMcpRpc(req, res);
      return;
    }

    if (method === 'POST' && pathname === '/api/patch') {
      if (!requireAuth(req, res)) return;
      const body = await readJsonBody(req);
      const ops = Array.isArray(body)
        ? body
        : (Array.isArray(body?.operations) ? body.operations : (body?.tool ? [body] : null));
      const result = engine.applyPatch(ops);
      sendJson(res, result.ok ? 200 : 400, { ...result, ...(result.ok ? engine.getState() : {}) });
      return;
    }

    if (method === 'POST' && pathname === '/api/undo') {
      if (!requireAuth(req, res)) return;
      const result = engine.undo();
      sendJson(res, result.ok ? 200 : 400, { ...result, ...engine.getState() });
      return;
    }

    if (method === 'POST' && pathname === '/api/redo') {
      if (!requireAuth(req, res)) return;
      const result = engine.redo();
      sendJson(res, result.ok ? 200 : 400, { ...result, ...engine.getState() });
      return;
    }

    if (method === 'POST' && pathname === '/api/reset') {
      if (!requireAuth(req, res)) return;
      const result = engine.resetToDefault();
      sendJson(res, 200, { ...result, ...engine.getState() });
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Not Found' });
  } catch (err) {
    const status = err?.statusCode || 500;
    console.error(`[HTTP ${status}] ${req.method} ${req.url}:`, err.message);
    sendJson(res, status, { ok: false, error: err.message || 'Internal Server Error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[jiajia-diet] Listening on http://${HOST}:${PORT}/ (authConfigured=${Boolean(MCP_API_KEY)})`);
});
