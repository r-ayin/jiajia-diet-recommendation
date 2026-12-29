<div align="center">

# 🍚 佳佳家的饭

### 今天吃什么？· 全周抗炎低碳家常菜单与智能采购看板

**佳佳家的饭 · JiaJia Meals · v5.8.0**

[![Version](https://img.shields.io/badge/VERSION-v5.8.0-2F6F5E?style=for-the-badge&logo=git&logoColor=white)](https://github.com/r-ayin/jiajia-diet-recommendation/releases)
[![Meals](https://img.shields.io/badge/MEALS-21%20%2F%20WEEK-C88A4B?style=for-the-badge&logo=notion&logoColor=white)](#-核心能力)
[![Single Burner](https://img.shields.io/badge/SINGLE%20BURNER-21%20%2F%2021-4A667A?style=for-the-badge)](docs/MAINTENANCE.md)
[![Warnings](https://img.shields.io/badge/WARNINGS-0-brightgreen?style=for-the-badge)](#-五重护栏与质量门禁)
[![Dependencies](https://img.shields.io/badge/DEPENDENCIES-0-blue?style=for-the-badge)](#-快速开始)
[![MCP 18 Tools](https://img.shields.io/badge/MCP-18%20TOOLS%20%2B%20SSE-7C3AED?style=for-the-badge&logo=json&logoColor=white)](#-agent-与-mcp-接口)

<sub>单文件 · 零依赖 · 双向图谱引擎 · 小红书 / YouTube 联网核验 · 18 工具 MCP · SSE 实时同步</sub>

</div>

---

> 每天 18:30 最难的决定不是写代码，而是「今晚吃什么」。
> **佳佳家的饭**把一周 21 餐、分批采购单、冰箱存货抵扣、单眼电陶炉排程和 AI Agent 实时协作收进一个零依赖的 `index.html`。

## 🎯 核心能力

| 维度 | 佳佳家的饭的解法 | 实现机制 |
| :--- | :--- | :--- |
| **吃什么？** | 全周 7 天 × 3 餐 = **21 餐**一次排好，**早餐 / 午餐 / 晚餐** 准点开饭 | 每餐附食材克数、**4–6 步灶台级详尽烹饪步骤**、抗炎贴士与热量徽章 |
| **怎么买？** | 全周采购单数学闭合，冰箱存货自动抵扣，按生鲜度自动分批 | `DietGraphEngine` 派生计算 · 六大菜场分区 · **37 种净采购 / 39 笔分批条目** |
| **做得出来吗？** | 单眼电陶炉 + 四件厨具，**21/21 餐单炉安全**，尽量不蒸鱼蒸肉 | 四器五态排程（`→` 顺序出菜）+ 严禁跨锅具硬改红线 |
| **凭什么信？** | **21/21 餐经小红书或 YouTube 真实食谱联网核验** | 每餐 `xhsRef`（兼容 `sourceRef`）完整记录来源、作者、点赞与直达链接 |
| **怎么和 AI 协作？** | 网页与 **18 个 MCP 工具** 100% 能力对齐，外部 Agent 改完网页秒级同步 | `Streamable HTTP /api/mcp` + `GET /api/events` SSE 实时推送 |

## ✨ v5.8.0 亮点一览

- **🧠 单文件零构建，在线离线双模** —— 约 **302 KB** 的 `index.html` 内聚全部界面、双向图谱引擎与 Agent SDK。双击本地即用（`localStorage` 持久化），接入 Node 后端后开启 `Cache-Control: no-store` 防陈旧缓存与 **SSE 实时无刷新同步**（含已打开弹窗原位更新）。
- **🕸 双向图谱引擎 `DietGraphEngine`** —— 调整人数、替换食材、维护存货、增删饮食标准或勾选清单进度，菜名、步骤、贴士、六大采购分区与分批采购单自动联动重算，并返回 `CascadeDiffReport`。
- **📝 结构化饮食档案 `dietaryProfile`** —— 健康目标、晚餐标准、厨具清单、烹饪偏好、风味取向与联网核验策略均为一等结构化状态；既可在首页可折叠抽屉中直观查阅，也可通过 MCP (`getDietaryProfile` / `updateDietaryProfile`) 完整读写。
- **🔬 21 餐灶台级详尽步骤 + 双源联网核验** —— 全部 21 餐均为 **4–6 步**可直接照做的详尽操作指引（约 289–511 字/餐），并支持 **小红书**（`xiaohongshu.com/explore/...`、`discovery/item/...`）与 **YouTube**（`youtube.com/watch?v=...`、`shorts/...`、`youtu.be/...`）双平台真实食谱核验。
- **📱 390px 移动端深度适配与细节打磨** —— 周历横滚不遮挡首列、策略标签页防裁切、弹窗快速切换零残影、菜谱弹窗内按周序动态展示**实时库存余量徽章**，采购单支持 `查看明细 ▾` / `收起明细 ▴` 折叠与跨批次拆单。
- **🎭 双主题视觉系统** —— 「霜竹白玉 × 夜雨青墨」双主题，毛玻璃卡片、极光流体 Canvas、磁吸探照灯、3D 弹性视差卡片，零阻塞原生中文字体栈。

## ⚙️ 硬件基线与饮食标准

| 器具 | 岗位 | 约束 |
| :--- | :--- | :--- |
| **单眼电陶炉** | 唯一加热位 | 平底不粘锅 与 雪平锅 **绝不同时上炉**（`singleBurnerSafeCount === 21`） |
| **平底不粘锅** | 少油低温煎焖 / 水油滑炒 | 鱼虾肉禽主力做法，少油免油炸 |
| **雪平锅 + 蒸笼** | 微沸浸汤 / 快手蒸蛋 / 小块根茎与吐司布丁 | 蒸笼口径偏小，不蒸鱼不蒸肉 |
| **电饭锅** | 午间煮饭 / 蒸屉蒸山药 / 晚间慢煲炖汤 | 独立插电，可与炉头并行 |
| **破壁豆浆机** | 无糖豆浆 / 米糊 / 温奶羹 | 独立插电，可与炉头并行 |

默认饮食基线（实时记录于 `state.dietaryProfile`）：
- **健康目标**：坚持长期抗炎饮食（少糖低碳、低 GI、少油免油炸与重红油重辣，优选 Omega-3 鱼虾、深色绿叶菜、菌菇、蓝莓、鲜百合、去皮白肉与豆制品）。
- **晚餐标准**：零精制米面、清淡助眠低负荷（约 **240–285 kcal/人**），优选鱼虾、去皮鸡腿肉、嫩豆腐搭配当季绿蔬与鲜百合。
- **风味偏好**：川杭清鲜少辣（南充保宁陈醋、老坛免辣酸萝卜、撇净红油的发酵豆瓣）与杭州冬令时材。

## 🧬 架构一览

```mermaid
flowchart LR
    subgraph B["🌐 浏览器 · index.html（~302 KB 零依赖）"]
        UI["UI 渲染层<br/>双主题 · 周历 · 饮食档案 · 采购单 · 菜谱抽屉"]
        ENG["DietGraphEngine<br/>双向图谱 · 派生计算 · 撤销/重做"]
        SDK["window.JiaJiaAgent<br/>EventSource 实时监听 · 弹窗原位刷新"]
        UI --> ENG --> SDK
    end
    subgraph S["🖥 server.mjs · Node.js"]
        R["公开读<br/>/ · /healthz · /api/state · /api/mcp/tools"]
        SSE["SSE 实时推送<br/>GET /api/events（25s 心跳）"]
        W["密钥保护写<br/>/api/patch · /api/undo · /api/redo · /api/reset"]
        M["MCP Streamable HTTP<br/>POST /api/mcp（18 工具 + 护栏 + instructions）"]
        F["data/diet-graph-snapshot.json<br/>data/live-state.json（运行态）"]
    end
    A["🤖 外部 Agent<br/>Gemini CLI / MCP 客户端"]
    A -- "Bearer Key (JSON-RPC 2.0)" --> M
    SDK -- "Bearer Key" --> W
    SDK -- "Bearer Key" --> M
    SSE -- "state_updated 事件" --> SDK
    R --> F
    SSE --> F
    W --> F
    M --> F
```

前后端引擎同源（前端内联 `DietGraphEngine`，服务端 `engine.mjs` 导出 `ServerDietGraphEngine`），18 个 MCP 工具 Schema 在 `index.html`、`engine.mjs` 与 `data/mcp-tools-schema.json` 三端严格一致、零漂移。

## ➗ 采购数学：一行公式闭合全周

```text
单品净采购量 = max(0, Σ(全周 21 餐结构化用量 × 人数倍率) − 冰箱现有存货)
```

- **六大菜场分区**：🥬 鲜嫩叶菜与助眠绿蔬 · 🎍 江南根茎与耐放瓜果 · 🍄 菌菇与抗炎鲜百合 · 🐟 鲜活水产与优质瘦肉 · 🥛 豆制品与乳品烘焙 · 🍶 南充清鲜风味调味
- **按生鲜度分批**：`high` 高易腐生鲜按周中/周末拆单补鲜，`medium` 半耐放适度分配，`low` 根茎/调味/烘焙一次买齐；支持 `once` / `twice` / `thrice` 三种采购策略自动重排。
- **当前快照派生**：**44 种食材 · 37 种净采购 / 39 笔分批条目**（周一主采购 26 笔 + 周四补鲜 13 笔），0 条告警。

## 🛡 五重护栏与质量门禁

服务端 `upsertDish` 与本地 `.githooks/pre-commit` 双重执行以下 5 项硬规则：

| # | 红线 | 校验逻辑 |
| :--- | :--- | :--- |
| 1 | **双源联网核验** | 每餐必须携带真实有效的 **小红书**（`xiaohongshu.com/explore/...`、`discovery/item/...`）或 **YouTube**（`youtube.com/watch?v=...`、`shorts/...`、`youtu.be/...`）链接 |
| 2 | **烤 ≠ 蒸 ≠ 煎 ≠ 电饭煲** | 严禁跨烹饪方式/锅具硬改：蒸/煎菜品绑定含「烤箱/烘烤/空气炸锅/烤吐司/烤制」的来源即拦截（「免烤箱」等否定词豁免）；步骤与器具禁用 `烤箱` / `空气炸锅` |
| 3 | **份量与步骤 100% 闭合** | 食材表未列出的配料禁止写入步骤（如无鸡蛋却出现「蛋清」直接拦截） |
| 4 | **成品化日常文案** | 界面与菜谱仅保留可执行日常表达，拦截内部核对、版本改动或过程交代措辞 |
| 5 | **单炉安全与零告警** | `totalMeals === 21`、`singleBurnerSafeCount === 21`、`warnings.length === 0`，禁止外链字体与 `window.alert(` |

## 🚀 快速开始

### 1. 零依赖，直接看网页
```bash
git clone https://github.com/r-ayin/jiajia-diet-recommendation.git
cd jiajia-diet-recommendation
# 双击 index.html，或：
python3 -m http.server 8080   # 访问 http://127.0.0.1:8080/
```

### 2. 带 MCP + SSE 实时同步的服务端（Node.js）
```bash
cp .env.example .env          # 配置 PORT / HOST / MCP_API_KEY
node --env-file=.env server.mjs
curl http://127.0.0.1:8096/healthz
```

### 3. 公网看板（免密钥只读）
👉 **http://115.29.199.130/diet/**

## 🤖 Agent 与 MCP 接口

### 全部 18 个 MCP 工具（按职责分 5 组）

| 分组 | 工具名 | 作用 |
| :--- | :--- | :--- |
| **读取与画像（4）** | `getDietaryProfile` | 读取饮食条件、健康标准、晚餐标准、厨具清单、口味偏好与核验规则 |
| | `getState` | 读取完整菜单、饮食档案、存货、人数、饮食方向与派生采购图谱 |
| | `queryMeals` | 按 `keyword`、星期、餐次或饮食标签筛选查询 21 餐详情 |
| | `getShoppingList` | 导出按批次与六大菜场分区整理好的采购清单及纯文本 `text` |
| **饮食档案与标准（3）** | `updateDietaryProfile` | 更新健康标准、晚餐标准、厨具、口味偏好、核验策略或顶部简介 |
| | `upsertIndication` | 新增或修改饮食方向胶囊、执行准则与禁忌关键词并联动巡检 |
| | `removeIndication` | 移除指定的饮食方向/调理标签胶囊 |
| **菜单与食材（4）** | `upsertDish` | 新增或更新菜名、食材、步骤、贴士与 `xhsRef`/`sourceRef`（触发五重护栏） |
| | `swapIngredient` | 全局或指定餐次替换食材，联动菜名、步骤、贴士与采购单 |
| | `upsertIngredientMeta` | 修正食材所属六大采购分区、生鲜度等级与挑菜锁鲜贴士 |
| | `applyPatch` | 原子事务批量执行多条指令，返回 `CascadeDiffReport` |
| **人数、存货、采购与清单（4）** | `setServings` | 调整用餐人数（1–8 人），按比例缩放 21 餐用量 |
| | `updateInventory` | 新增、修改或删除冰箱存货（传 `remove: true` 删除），自动抵扣采购量 |
| | `replanProcurement` | 切换采购频次（`once` / `twice` / `thrice`）并重排批次 |
| | `updateChecklist` | 同步勾选采购已购、存货核对、备菜、步骤或清空已购（`target: procurement \| inventory \| prep \| steps \| clear_procurement`） |
| **历史与重置（3）** | `undo` | 撤销最近一次菜单、饮食档案、存货、采购或勾选修改（最多 30 步） |
| | `redo` | 重做刚刚撤销的修改 |
| | `resetToDefault` | 重置为默认基准菜单与初始冰箱存货状态 |

> `initialize` 握手返回 `protocolVersion: "2025-03-26"` 与完整 `instructions`，自动向接入的 Agent 注入「先读档案 → 联网核验 → 严守同锅具 → 零未列配料与成品化文案」的操作契约。

### HTTP 端点

| 方法 | 路径 | 权限 | 说明 |
| :--- | :--- | :--- | :--- |
| GET | `/` · `/index.html` | 公开 | 单页看板（`Cache-Control: no-store, no-cache, must-revalidate`） |
| GET | `/healthz` | 公开 | 健康检查（`version` / `meals` / `stateVersion` / `authConfigured`） |
| GET | `/api/events` | 公开 | SSE 实时事件流（25 秒心跳，`X-Accel-Buffering: no`，推送 `state_updated`） |
| GET | `/api/state` | 公开 | 全量状态与派生采购图谱 |
| GET | `/api/mcp/tools` | 公开 | 18 工具 MCP Schema（同 `/data/mcp-tools-schema.json`） |
| POST | `/api/mcp` | 🔑 Bearer | Streamable HTTP JSON-RPC 2.0；`GET`/`DELETE` 返回 `405 Method Not Allowed`（`Allow: POST, OPTIONS`） |
| POST | `/api/patch` | 🔑 Bearer | 原子批量改单（`{ "operations": [{ "tool": "...", "args": { ... } }] }`） |
| POST | `/api/undo` · `/api/redo` · `/api/reset` | 🔑 Bearer | 撤销 / 重做 / 恢复默认 |

### 外部 MCP 客户端接入示例（Gemini CLI）

在 `~/.gemini/settings.json` 中添加（请将 `<YOUR_MCP_API_KEY>` 替换为服务端 `.env` 中的真实密钥，切勿提交密钥到仓库）：

```json
{
  "mcpServers": {
    "jiajia-meals": {
      "httpUrl": "http://115.29.199.130/diet/api/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_MCP_API_KEY>"
      }
    }
  }
}
```

### curl 快速验证

```bash
# 查看 18 个工具清单
curl -X POST http://115.29.199.130/diet/api/mcp \
  -H "Authorization: Bearer <YOUR_MCP_API_KEY>" \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

# 读取饮食档案
curl -X POST http://115.29.199.130/diet/api/mcp \
  -H "Authorization: Bearer <YOUR_MCP_API_KEY>" \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"getDietaryProfile","arguments":{}}}'

# 监听 SSE 实时同步事件
curl -N http://115.29.199.130/diet/api/events
```

### 浏览器与跨窗口接入

```js
// 控制台或 Playwright
await window.JiaJiaAgent.applyPatch([{ tool: 'setServings', args: { count: 3 } }]);
await window.JiaJiaAgent.swapIngredient({ from: '海鲈鱼', to: '银鳕鱼' });

// 跨窗口 iframe / Electron（postMessage 总线）
iframe.contentWindow.postMessage({ source: 'JIAJIA_AGENT_REQ', requestId: 1, tool: 'getState', args: {} }, '*');

// URL Hash 注入：打开 index.html#agent_patch=<URL编码JSON> 自动执行联动改单
```

## 🔧 本地门禁激活

```bash
chmod +x scripts/init-git.sh && ./scripts/init-git.sh   # 一键初始化并启用门禁
# 或对已有仓库：
git config core.hooksPath .githooks
```

## 📁 目录结构

```text
.
├── index.html                        # 单文件看板应用（UI + 图谱引擎 + SSE + Agent SDK），约 302 KB
├── engine.mjs                        # 服务端同源图谱引擎（ServerDietGraphEngine，18 工具 + 护栏）
├── server.mjs                        # Node 服务：静态看板 + SSE 推送 + 密钥保护 MCP/REST
├── data/
│   ├── diet-graph-snapshot.json      # 21 餐基准快照（含 dietaryProfile 与派生采购图谱）
│   └── mcp-tools-schema.json         # 18 个 MCP 工具 Schema（与前后端三端零漂移）
├── docs/
│   ├── MAINTENANCE.md                # 架构与维护手册 / API 手册 / 数据契约
│   └── VISUAL_ARCHIVE.md             # 视觉规范：色彩令牌 / 毛玻璃 / 动效参数
├── .githooks/pre-commit              # 五重规则与成品化文案自动门禁
├── .github/workflows/deploy-pages.yml # GitHub Pages 自动部署工作流
├── scripts/init-git.sh               # 一键建仓与门禁启用脚本
├── AGENTS.md                         # 项目红线与数据契约
├── CHANGELOG.md                      # 完整版本更新日志
└── README.md                         # 项目总览
```

## 🎨 视觉系统

| 主题 | 底色 | 主强调色 | 气质 |
| :--- | :--- | :--- | :--- |
| **霜竹白玉**（Light） | `#F6F5F0` | `#2F6F5E` 龙泉青瓷 | 宣纸白玉，早餐暖金 |
| **夜雨青墨**（Dark） | `#0B1113` | `#6CC6AA` | 青墨夜色，晚餐松烟蓝 |

毛玻璃卡片 `backdrop-filter: blur(24px) saturate(160%)`、景深弹窗 `blur(36px) saturate(185%)`、极光流体 Canvas、磁吸探照灯、3D 弹性视差卡片 —— 详见 `docs/VISUAL_ARCHIVE.md`。

## 📜 版本摘要

- **v5.8.0（当前）** —— 正式更名为「佳佳家的饭」；新增结构化 `dietaryProfile` 与首页折叠档案面板；MCP 扩展至 **18 工具全功能闭环**（三端零漂移）；新增 `initialize.instructions` 与 `upsertDish` 五重服务端护栏（支持小红书 / YouTube 双源核验）。
- **v5.7.0** —— 新增 `GET /api/events` SSE 实时推送与前端无刷新自动同步、Streamable HTTP `405` 兼容与 `queryMeals` 关键词检索。
- **v5.6.0** —— 21 餐全面升级为 4–6 步灶台级详尽步骤，统一雪平锅口径，强化 `Cache-Control: no-store` 与成品化文案净化。
- 完整变更历史请见 [CHANGELOG.md](CHANGELOG.md)。

---

<div align="center">

**🍚 佳佳家的饭 —— 好好吃饭，慢慢变好。**

</div>
