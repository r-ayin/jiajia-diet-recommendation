<div align="center">

# 🍚 今天吃什么？

### 人类终极问题 · 已由本仓库终止讨论

**佳佳家饮食推荐 · JiaJia Diet OS · v5.4.0**

[![Version](https://img.shields.io/badge/VERSION-v5.4.0-2F6F5E?style=for-the-badge&logo=git&logoColor=white)](https://github.com/r-ayin/jiajia-diet-recommendation/releases)
[![Meals](https://img.shields.io/badge/MEALS-21%20%2F%20WEEK-C88A4B?style=for-the-badge&logo=notion&logoColor=white)](#-终极问题的四层答案)
[![Single Burner](https://img.shields.io/badge/SINGLE%20BURNER-21%20%2F%2021-4A667A?style=for-the-badge)](docs/MAINTENANCE.md)
[![Warnings](https://img.shields.io/badge/WARNINGS-0-brightgreen?style=for-the-badge)](#-铁律四条)
[![Dependencies](https://img.shields.io/badge/DEPENDENCIES-0-blue?style=for-the-badge)](#-快速开始)
[![MCP Ready](https://img.shields.io/badge/MCP-READY-7C3AED?style=for-the-badge&logo=json&logoColor=white)](#-agent-接口)

<sub>单文件 · 零依赖 · 双向图谱引擎 · 21 餐小红书原帖求证 · 密钥保护 Agent 写入</sub>

</div>

---

> “民以食为天。” —— 古人用五个字提出了一个问题。
> “今晚吃什么？” —— 每天 18:30，全人类再次集体卡住。
>
> **本仓库：已解决。**

人类文明三千年的全部算力，最后只会被追问同一个问题。现在，它有了一个 `index.html` 的回答。

## 🎯 终极问题的四层答案

| 终极追问 | 本仓库的答案 | 靠什么实现 |
| :--- | :--- | :--- |
| **吃什么？** | 全周 7 天 × 3 餐 = **21 餐**一次排好，晨食 / 午膳 / 晚安准点开饭 | 每餐含食材克数、做法步骤、抗炎贴士、热量徽章 |
| **怎么买？** | 全周采购单自动数学闭合，冰箱存货自动抵扣 | `DietGraphEngine` 派生计算 + 六大菜场分区 + 按生鲜度分批 |
| **做得出来吗？** | 单眼电陶炉 + 四件厨具，**21/21 餐单炉安全**，零设备打架 | 四器五态约束 + 做法红线门禁 |
| **凭什么信？** | **21 餐全部小红书真人原帖逐条求证**，链接、博主、点赞数俱全 | 每餐 `xhsRef` 四要素 + pre-commit 强制校验 |

## ✨ 为什么它配得上「终极」二字

- **🧠 一个文件，整个宇宙** —— 261 KB 的 `index.html` 内聚全部界面、双向图谱引擎、Agent SDK；双击即用，零构建、零依赖、无网也能跑（`localStorage` 持久化，联网时可选云端同步）。
- **🕸 双向图谱引擎 `DietGraphEngine`** —— 换一道菜、改一人份、动一件存货，菜名、做法步骤、抗炎贴士、六大采购分区、分日采购批次全链路自动联动重算，并返回 `CascadeDiffReport`。
- **🔬 21/21 餐小红书实拍求证** —— 每道菜都带 `xhsRef`：原帖标题、博主、点赞数、核心技巧、`xiaohongshu.com/explore/` 原文链接；标题里带「免烤箱/无烤箱」的蒸锅或平底锅版才是真出处。
- **⚖️ 四条铁律，门禁自动执行** —— 烤 ≠ 蒸 ≠ 煎 ≠ 电饭煲；份量与步骤严格闭合；无鸡蛋不许出现「蛋清」；`warnings === 0`。人可能会偷懒，pre-commit 不会。
- **🤖 生而为 Agent** —— MCP JSON-RPC、REST、浏览器 `window.JiaJiaAgent`、跨窗口 `postMessage`、URL Hash 注入，五路接入；写入全部走 `MCP_API_KEY` 密钥签名。
- **🎭 视觉暴击** —— 「霜竹白玉 × 夜雨青墨」双主题、极光流体 Canvas、磁吸探照灯、3D 弹性视差卡片、鼠标光晕，公网秒开不阻塞。

## ⚙️ 硬件基线：单眼电陶炉 · 四器五态

| 器具 | 岗位 | 硬约束 |
| :--- | :--- | :--- |
| **单眼电陶炉** | 唯一加热位 | 特氟龙平底锅 与 带蒸笼雪平锅 **绝不同时上炉**（`singleBurnerSafeCount === 21`） |
| **特氟龙平底锅** | 小火慢煎 / 水油滑炒 / 低温焖 | 鱼虾肉禽主力做法，少油不炸 |
| **带蒸笼雪平锅** | 微沸浸汤 / 快手蒸蛋 / 小块根茎 | 蒸笼偏小，不蒸鱼不蒸肉 |
| **小米电饭锅** | 午间软煮藜麦饭 / 晚间跨界煲汤 | 独立插电，可与炉头并行 |
| **破壁豆浆机** | 豆浆 / 南瓜温奶羹 | 独立插电，可与炉头并行 |

## 🧬 架构一览

```mermaid
flowchart LR
    subgraph B["🌐 浏览器 · index.html（单文件零依赖）"]
        UI["UI 渲染层<br/>双主题 · 周历 · 采购单 · 菜谱抽屉"]
        ENG["DietGraphEngine<br/>双向图谱 · 派生计算 · 撤销/重做"]
        SDK["window.JiaJiaAgent<br/>本地 + 远端 SDK"]
        UI --> ENG --> SDK
    end
    subgraph S["🖥 server.mjs · Node.js"]
        R["公开读<br/>/ · /healthz · /api/state · /api/mcp/tools"]
        W["密钥保护写<br/>/api/patch · /api/undo · /api/redo · /api/reset"]
        M["MCP JSON-RPC 2.0<br/>/api/mcp"]
        F["data/diet-graph-snapshot.json<br/>data/live-state.json（运行态）"]
    end
    SDK -- "Bearer Key" --> W
    SDK -- "Bearer Key" --> M
    R --> F
    W --> F
    M --> F
```

引擎两端同源：前端内联 `DietGraphEngine`，服务端 `engine.mjs` 导出 `ServerDietGraphEngine`，MCP 工具 Schema 三端（index.html / engine.mjs / data/mcp-tools-schema.json）零漂移。

## ➗ 采购数学：一行公式封死全周

```text
单品净采购量 = max(0, Σ(全周 21 餐结构化用量 × 人数倍率) − 冰箱现有存货)
```

- **六大菜场分区**：🥬 鲜嫩叶菜与助眠绿蔬 · 🎍 江南根茎与耐放瓜果 · 🍄 菌菇与抗炎鲜百合 · 🐟 鲜活水产与优质瘦肉 · 🥛 豆制品与乳品烘焙 · 🍶 南充清鲜风味调味
- **按生鲜度分批**：`high` 鲜叶菜/鲜鱼/豆腐分次补鲜，`medium` 半耐放，`low` 根茎/调味/烘焙一次买齐；支持 `once / twice / thrice` 三种采购频次自动重排。
- **当前快照派生**：44 种食材、37 项采购条目、0 条告警。

## 🗡 铁律四条

| # | 铁律 | 门禁怎么拦 |
| :--- | :--- | :--- |
| 1 | **烤 ≠ 蒸 ≠ 煎 ≠ 电饭煲** —— 严禁跨烹饪方式/跨锅具硬改 | 蒸/煎菜品绑定含「烤箱/烘烤/空气炸锅/烤吐司/烤制」的原帖即拦截（「免烤箱」等否定词豁免） |
| 2 | **份量与步骤严格闭合** —— 食材表没有的，步骤里不许出现 | 无鸡蛋却出现「蛋清」→ 幽灵配料拦截 |
| 3 | **小红书原帖求证** —— 标题、博主、点赞、链接全部真实可溯 | `xhsRef` ≥ 21 且 explore 链接 ≥ 21，缺一即拒提交 |
| 4 | **零告警闭合** —— 菜单永远处于可执行状态 | `totalMeals === 21`、`singleBurnerSafeCount === 21`、`warnings.length === 0` |

个人健康约束同样写进数据：**长期抗炎少糖低碳**（少油免油炸、不重红油重辣，优选 Omega-3 鱼虾、深色绿蔬、菌菇、鲜百合、蓝莓、去皮白肉与豆制品）、**尽量不蒸鱼蒸肉**、**晚间清淡助眠**（约 240–285 kcal/人，零精制碳水）。

## 🚀 快速开始

### 1. 零依赖，直接看板
```bash
git clone https://github.com/r-ayin/jiajia-diet-recommendation.git
cd jiajia-diet-recommendation
# 双击 index.html，或：
python3 -m http.server 8080   # 打开 http://127.0.0.1:8080/
```

### 2. 带 MCP 写入接口的服务端（Node.js）
```bash
cp .env.example .env          # 填入 PORT / HOST / MCP_API_KEY
node --env-file=.env server.mjs
curl http://127.0.0.1:8096/healthz
```

### 3. 公网看板（免密钥只读）
👉 **http://115.29.199.130/diet/**

## 🤖 Agent 接口

### MCP 工具（`tools/list` 可取的 8 个写入工具）

| 工具 | 作用 |
| :--- | :--- |
| `swapIngredient` | 全局或指定某天某餐替换食材，联动菜名、步骤、贴士与采购单 |
| `updateInventory` | 新增或修改冰箱存货，自动抵扣净采购量 |
| `replanProcurement` | 切换一周采购频次策略并按保鲜度重排批次 |
| `setServings` | 调整用餐人数（1–8 人），按比例缩放 21 餐用量 |
| `upsertDish` | 更新指定餐次的菜名、食材、步骤、贴士与小红书求证来源 |
| `upsertIndication` | 新增或修改适应症需求并联动全局规则巡检 |
| `upsertIngredientMeta` | 修正食材的采购分区、生鲜度等级与挑菜锁鲜贴士 |
| `applyPatch` | 原子事务批量执行多条指令，返回 `CascadeDiffReport` |

### HTTP 端点

| 方法 | 路径 | 权限 | 说明 |
| :--- | :--- | :--- | :--- |
| GET | `/` | 公开 | 看板单页 |
| GET | `/healthz` | 公开 | 健康检查（version / meals / stateVersion / authConfigured） |
| GET | `/api/state` | 公开 | 全量状态 + 派生图谱 |
| GET | `/api/mcp/tools` | 公开 | MCP 工具 Schema |
| POST | `/api/mcp` | 🔑 Bearer | MCP JSON-RPC 2.0（`initialize` / `tools/list` / `tools/call`） |
| POST | `/api/patch` | 🔑 Bearer | 原子批量改单，body：`{ "operations": [{ "tool": "setServings", "args": { "count": 3 } }] }` |
| POST | `/api/undo` · `/api/redo` · `/api/reset` | 🔑 Bearer | 撤销 / 重做 / 恢复默认 |

```bash
# REST 示例
curl -X POST http://127.0.0.1:8096/api/patch \
  -H "Authorization: Bearer $MCP_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"operations":[{"tool":"setServings","args":{"count":3}}]}'

# MCP 示例（JSON-RPC 2.0）
curl -X POST http://127.0.0.1:8096/api/mcp \
  -H "Authorization: Bearer $MCP_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### 浏览器 / 跨窗口
```js
// 控制台或 Playwright：本地或远端改单
await window.JiaJiaAgent.applyPatch([{ tool: 'setServings', args: { count: 3 } }]);
await window.JiaJiaAgent.swapIngredient({ from: '海鲈鱼', to: '银鳕鱼' });

// 跨窗口 iframe / Electron：postMessage 总线
iframe.contentWindow.postMessage({ source: 'JIAJIA_AGENT_REQ', requestId: 1, tool: 'getState', args: {} }, '*');

// URL Hash 注入：打开 index.html#agent_patch=<URL编码JSON> 自动执行联动改单
```

## 🛡 质量门禁（每次提交自动放行或拦截）

`.githooks/pre-commit` 逐项校验：
1. 禁止引入 `fonts.googleapis.com` 外链阻塞字体；
2. 禁止 `window.alert(` 阻塞弹窗；
3. `DietGraphEngine` 核心类必须存在；
4. `index.html` 至少 21 条 `xhsRef` 且至少 21 条 `xiaohongshu.com/explore/` 链接；
5. `data/diet-graph-snapshot.json`：`totalMeals === 21`、`singleBurnerSafeCount === 21`、`warnings.length === 0`；
6. 21 餐 `xhsRef.url` 必须为有效 `xiaohongshu.com/explore/` 链接；蒸/煎菜品不得绑定烘烤类原帖；无鸡蛋不得出现「蛋清」。

```bash
chmod +x scripts/init-git.sh && ./scripts/init-git.sh   # 一键建仓并激活门禁
# 或对已有仓库：
git config core.hooksPath .githooks
```

## 📁 目录结构

```text
.
├── index.html                       # 单文件看板应用（UI + 图谱引擎 + Agent SDK），约 261 KB
├── engine.mjs                       # 服务端同源图谱引擎（ServerDietGraphEngine）
├── server.mjs                       # Node 服务：静态看板 + 密钥保护 MCP/REST 接口
├── data/
│   ├── diet-graph-snapshot.json     # 21 餐状态快照 + 派生采购图谱
│   └── mcp-tools-schema.json        # MCP 工具 Schema（导出物）
├── docs/
│   ├── MAINTENANCE.md               # 架构与维护手册 / API 手册 / 数据契约
│   └── VISUAL_ARCHIVE.md            # 视觉规范：色彩令牌 / 毛玻璃 / 动效参数
├── .githooks/pre-commit             # 质量门禁
├── .github/workflows/deploy-pages.yml   # GitHub Pages 自动部署
├── scripts/init-git.sh              # 一键建仓脚本
├── AGENTS.md                        # 项目红线与数据契约
└── README.md                        # 你正在读的这份宣言
```

## 🎨 视觉系统

| 主题 | 底色 | 主强调色 | 气质 |
| :--- | :--- | :--- | :--- |
| **霜竹白玉**（Light） | `#F6F5F0` | `#2F6F5E` 龙泉青瓷 | 宣纸白玉，晨食暖金 |
| **夜雨青墨**（Dark） | `#0B1113` | `#6CC6AA` | 青墨夜色，晚安松烟蓝 |

毛玻璃卡片 `backdrop-filter: blur(24px) saturate(160%)`、景深弹窗 `blur(36px) saturate(185%)`、极光流体 Canvas、磁吸探照灯、3D 弹性视差卡片 —— 详见 `docs/VISUAL_ARCHIVE.md`。

## 📜 版本

- **v5.4.0** —— 21 餐全周核查：无任何把「烤」改成「蒸/煎」的跨烹饪方式硬改；规则红线写入 `AGENTS.md` / `MAINTENANCE.md`；MCP 工具 Schema 三端零漂移；pre-commit 门禁新增快照校验与幽灵配料拦截。
- 更早记录见 `CHANGELOG.md`。

---

<div align="center">

**人类终于可以把「今晚吃什么」这个问题，永久归档了。**

🍚 好好吃饭，慢慢变好。

</div>
