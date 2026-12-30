import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ServerDietGraphEngine } from './engine.mjs';
import { getWeatherAndSeason, resolveCityLocation } from './weather-season.mjs';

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

const sseClients = new Set();
const MAX_SSE_CLIENTS = 200;

function broadcastStateUpdate(reason = 'updated') {
  if (sseClients.size === 0) return;
  const { state } = engine.getState();
  const payload = `event: state_update\ndata: ${JSON.stringify({
    stateVersion: state.version,
    updatedAt: new Date().toISOString(),
    reason,
  })}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch (_) {
      sseClients.delete(client);
    }
  }
}

setInterval(() => {
  for (const client of sseClients) {
    try {
      client.write(': ping\n\n');
    } catch (_) {
      sseClients.delete(client);
    }
  }
}, 25000).unref();

const PUBLIC_READ_ALLOWED_ORIGINS = new Set(['https://r-ayin.github.io']);

function getPublicReadCorsHeaders(req) {
  const origin = String(req?.headers?.origin || '').trim();
  if (!PUBLIC_READ_ALLOWED_ORIGINS.has(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Vary': 'Origin',
  };
}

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

function verifySecretString(provided) {
  if (!MCP_API_KEY || !provided) return false;
  const a = Buffer.from(MCP_API_KEY, 'utf8');
  const b = Buffer.from(String(provided), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function verifyApiKey(req, pathToken = '') {
  if (pathToken) return verifySecretString(pathToken);
  return verifySecretString(extractApiKey(req));
}

function requireAuth(req, res, pathToken = '') {
  if (!MCP_API_KEY) {
    sendJson(res, 503, { ok: false, error: 'MCP_API_KEY 未配置，写入接口已禁用' });
    return false;
  }
  if (!verifyApiKey(req, pathToken)) {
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

const READ_ONLY_TOOLS = new Set(['getDietaryProfile', 'getWeatherAndSeason', 'getState', 'queryMeals', 'getShoppingList']);

async function getCurrentWeatherSnapshot({ forceRefresh = false } = {}) {
  const { state, derived } = engine.getState();
  const location = state?.dietaryProfile?.location || null;
  const menuIngredients = (derived?.allIngredientsList || []).map((i) => i.name);
  return getWeatherAndSeason({ location, menuIngredients, forceRefresh });
}

function buildCompactWeatherContext(w) {
  if (!w || !w.ok) return null;
  return {
    location: w.location,
    updatedAt: w.updatedAt,
    isFallback: Boolean(w.isFallback),
    solarTerm: w.solarTerm ? {
      date: w.solarTerm.date,
      season: w.solarTerm.season,
      term: w.solarTerm.term,
      dayOfTerm: w.solarTerm.dayOfTerm,
      nextTerm: w.solarTerm.nextTerm,
      nextTermDate: w.solarTerm.nextTermDate,
      daysToNext: w.solarTerm.daysToNext,
      seasonRule: w.solarTerm.seasonRule,
    } : null,
    current: w.current,
    alerts: w.alerts || [],
    wellnessGuidance: w.wellnessGuidance || null,
    daily: Array.isArray(w.daily) ? w.daily.map((d) => ({
      date: d.date,
      dayKey: d.dayKey,
      dayCn: d.dayCn,
      tMin: d.tMin,
      tMax: d.tMax,
      weatherText: d.weatherText,
      precipProb: d.precipProb,
      deltaMax: d.deltaMax,
      deltaMin: d.deltaMin,
    })) : [],
  };
}

async function getSafeCompactWeatherContext() {
  try {
    const w = await getCurrentWeatherSnapshot({ forceRefresh: false });
    return buildCompactWeatherContext(w);
  } catch (err) {
    console.warn('[weather] compact inject failed:', err?.message || err);
    return null;
  }
}

async function handleMcpToolCall(name, args = {}) {
  switch (name) {
    case 'getDietaryProfile': {
      const weatherAndSeason = await getSafeCompactWeatherContext();
      return { ok: true, ...engine.getDietaryProfile(), ...(weatherAndSeason ? { weatherAndSeason } : {}) };
    }
    case 'getWeatherAndSeason':
      return await getCurrentWeatherSnapshot({ forceRefresh: Boolean(args?.forceRefresh) });
    case 'getState': {
      const weatherAndSeason = await getSafeCompactWeatherContext();
      return { ok: true, ...engine.getState(), ...(weatherAndSeason ? { weatherAndSeason } : {}) };
    }
    case 'queryMeals': {
      const weatherAndSeason = await getSafeCompactWeatherContext();
      return { ok: true, meals: engine.query(args || {}), ...(weatherAndSeason ? { weatherAndSeason } : {}) };
    }
    case 'getShoppingList':
      return { ok: true, ...engine.getShoppingList() };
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
      let nextArgs = args || {};
      if (name === 'updateDietaryProfile' && nextArgs.location && typeof nextArgs.location === 'object' && nextArgs.location.city) {
        const resolved = await resolveCityLocation(nextArgs.location);
        nextArgs = { ...nextArgs, location: resolved };
      }
      const res = engine.applyPatch([{ tool: name, args: nextArgs }]);
      if (!res.ok) return res;
      const shouldInjectWeather = name === 'upsertDish' || name === 'swapIngredient' || name === 'updateDietaryProfile';
      const weatherAndSeason = shouldInjectWeather ? await getSafeCompactWeatherContext() : null;
      return { ...res, ...engine.getState(), ...(weatherAndSeason ? { weatherAndSeason } : {}) };
    }
  }
}

const SUPPORTED_PROTOCOL_VERSIONS = new Set([
  '2024-11-05',
  '2025-03-26',
  '2025-06-18',
  '2025-11-25',
]);

async function handleMcpRpc(req, res, pathToken = '') {
  if (!requireAuth(req, res, pathToken)) return;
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
  const authMode = pathToken ? 'path' : 'header';

  if (typeof method === 'string' && method.startsWith('notifications/')) {
    console.log(`[MCP] method=${method} auth=${authMode}`);
    res.writeHead(202, BASE_HEADERS);
    res.end();
    return;
  }

  if (method === 'initialize') {
    const reqVer = typeof params?.protocolVersion === 'string' ? params.protocolVersion : '';
    const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.has(reqVer) ? reqVer : '2025-03-26';
    console.log(`[MCP] method=initialize protocolVersion=${protocolVersion} auth=${authMode}`);
    sendJson(res, 200, {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'jiajia-meals-mcp', title: '佳佳家的饭 MCP', version: '5.8.0' },
        instructions: [
          '本服务是家庭饮食看板「佳佳家的饭」的实时后端；所有写入操作都会持久化并通过 SSE 秒级同步到已打开的网页。',
          '1. 在修改菜单或推荐菜品前，务必先调用 getDietaryProfile、getState 或 queryMeals（已自动附带实时天气、降温/冰点预警、24节气及当季养身建议 weatherAndSeason）。用户可以通过 updateDietaryProfile 完整或增量编辑全部个人信息（appName/appSubtitle/city/healthGoal/dinnerStandard/cookware/cookingPreferences/flavorProfile/memories/avoidIngredients/pantrySeasonings/singleBurnerMode/verificationPolicy，支持 add*/remove* 增量增删）。',
          '2. 新增或替换菜品时，必须先联网校对真实的小红书（xiaohongshu.com/explore/...）或 YouTube（youtube.com/watch?v=... / youtube.com/shorts/... / youtu.be/...）食谱，并传入 xhsRef（或 sourceRef），严禁编造标题、作者或链接。',
          '3. 严守同烹饪方式与同锅具原则（烤≠蒸≠煎≠电饭煲）：原食谱为烤箱/空气炸锅做法的，绝不允许改成蒸、煎或电饭煲；尽量不蒸鱼、蒸肉。',
          '4. 食材表 ingredients、4–6 步详细灶台级步骤 steps 与原食谱按人数换算后的比例必须 100% 一致，零幽灵配料；文案保持成品化日常表达，禁止过程性或修改日志词。',
        ].join('\n'),
      },
    });
    return;
  }

  if (method === 'ping') {
    console.log(`[MCP] method=ping auth=${authMode}`);
    sendJson(res, 200, { jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    console.log(`[MCP] method=tools/list auth=${authMode}`);
    sendJson(res, 200, {
      jsonrpc: '2.0',
      id,
      result: { tools: engine.getMCPTools() },
    });
    return;
  }

  if (method === 'resources/list') {
    console.log(`[MCP] method=resources/list auth=${authMode}`);
    sendJson(res, 200, { jsonrpc: '2.0', id, result: { resources: [] } });
    return;
  }

  if (method === 'prompts/list') {
    console.log(`[MCP] method=prompts/list auth=${authMode}`);
    sendJson(res, 200, { jsonrpc: '2.0', id, result: { prompts: [] } });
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
    const result = await handleMcpToolCall(toolName, toolArgs);
    console.log(`[MCP] method=tools/call tool=${toolName} ok=${result.ok !== false} auth=${authMode}`);
    if (result.ok !== false && !READ_ONLY_TOOLS.has(toolName)) {
      broadcastStateUpdate(toolName);
    }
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

  console.log(`[MCP] method=${String(method)} unknown auth=${authMode}`);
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
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      });
      res.end(html);
      return;
    }

    if (method === 'GET' && pathname === '/healthz') {
      const { state, derived } = engine.getState();
      sendJson(res, 200, {
        ok: true,
        service: 'jiajia-meals',
        version: '5.8.0',
        meals: derived.totalMeals,
        stateVersion: state.version,
        authConfigured: Boolean(MCP_API_KEY),
      }, getPublicReadCorsHeaders(req));
      return;
    }

    if (method === 'GET' && pathname === '/api/events') {
      if (sseClients.size >= MAX_SSE_CLIENTS) {
        sendJson(res, 503, { ok: false, error: 'Too many SSE connections' }, getPublicReadCorsHeaders(req));
        return;
      }
      res.writeHead(200, {
        ...BASE_HEADERS,
        ...getPublicReadCorsHeaders(req),
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.write(`event: connected\ndata: ${JSON.stringify({ stateVersion: engine.getState().state.version })}\n\n`);
      sseClients.add(res);
      const cleanup = () => sseClients.delete(res);
      req.on('close', cleanup);
      res.on('error', cleanup);
      return;
    }

    if (method === 'GET' && pathname === '/api/weather') {
      const u = new URL(req.url || '/', 'http://127.0.0.1');
      const forceRefresh = u.searchParams.get('refresh') === '1';
      const weather = await getCurrentWeatherSnapshot({ forceRefresh });
      sendJson(res, 200, weather, getPublicReadCorsHeaders(req));
      return;
    }

    if (method === 'GET' && pathname === '/api/state') {
      sendJson(res, 200, { ok: true, ...engine.getState() }, getPublicReadCorsHeaders(req));
      return;
    }

    if (method === 'GET' && (pathname === '/api/mcp/tools' || pathname === '/data/mcp-tools-schema.json')) {
      sendJson(res, 200, { tools: engine.getMCPTools() }, getPublicReadCorsHeaders(req));
      return;
    }

    // Key-protected MCP & mutation endpoints
    if (pathname === '/api/mcp') {
      if (method === 'POST') {
        await handleMcpRpc(req, res);
        return;
      }
      if (method === 'OPTIONS') {
        res.writeHead(204, { ...BASE_HEADERS, Allow: 'POST, OPTIONS' });
        res.end();
        return;
      }
      sendJson(res, 405, { ok: false, error: 'Method Not Allowed: /api/mcp 仅支持 POST JSON-RPC 2.0' }, {
        Allow: 'POST, OPTIONS',
      });
      return;
    }

    if (pathname.startsWith('/api/mcp/k/')) {
      const rest = pathname.slice('/api/mcp/k/'.length).replace(/\/+$/, '');
      if (!rest || rest.includes('/')) {
        sendJson(res, 404, { ok: false, error: 'Not Found' });
        return;
      }
      let pathToken = '';
      try {
        pathToken = decodeURIComponent(rest).trim();
      } catch (_) {
        sendJson(res, 401, { ok: false, error: 'Unauthorized: 无效的密钥路径' });
        return;
      }
      if (method === 'OPTIONS') {
        res.writeHead(204, { ...BASE_HEADERS, Allow: 'POST, OPTIONS' });
        res.end();
        return;
      }
      if (method === 'POST') {
        await handleMcpRpc(req, res, pathToken);
        return;
      }
      if (!requireAuth(req, res, pathToken)) return;
      sendJson(res, 405, { ok: false, error: 'Method Not Allowed: /api/mcp 仅支持 POST JSON-RPC 2.0' }, {
        Allow: 'POST, OPTIONS',
      });
      return;
    }

    if (method === 'POST' && pathname === '/api/patch') {
      if (!requireAuth(req, res)) return;
      const body = await readJsonBody(req);
      const ops = Array.isArray(body)
        ? body
        : (Array.isArray(body?.operations) ? body.operations : (body?.tool ? [body] : null));
      const result = engine.applyPatch(ops);
      if (result.ok) broadcastStateUpdate('patch');
      sendJson(res, result.ok ? 200 : 400, { ...result, ...(result.ok ? engine.getState() : {}) });
      return;
    }

    if (method === 'POST' && pathname === '/api/undo') {
      if (!requireAuth(req, res)) return;
      const result = engine.undo();
      if (result.ok) broadcastStateUpdate('undo');
      sendJson(res, result.ok ? 200 : 400, { ...result, ...engine.getState() });
      return;
    }

    if (method === 'POST' && pathname === '/api/redo') {
      if (!requireAuth(req, res)) return;
      const result = engine.redo();
      if (result.ok) broadcastStateUpdate('redo');
      sendJson(res, result.ok ? 200 : 400, { ...result, ...engine.getState() });
      return;
    }

    if (method === 'POST' && pathname === '/api/reset') {
      if (!requireAuth(req, res)) return;
      const result = engine.resetToDefault();
      broadcastStateUpdate('reset');
      sendJson(res, 200, { ...result, ...engine.getState() });
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Not Found' });
  } catch (err) {
    const status = err?.statusCode || 500;
    const safeUrl = String(req.url || '').replace(/(\/api\/mcp\/k\/)[^/?#]+/g, '$1<REDACTED>');
    console.error(`[HTTP ${status}] ${req.method} ${safeUrl}:`, err.message);
    sendJson(res, status, { ok: false, error: err.message || 'Internal Server Error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[jiajia-diet] Listening on http://${HOST}:${PORT}/ (authConfigured=${Boolean(MCP_API_KEY)})`);
});
