# 佳佳家的饭 · 详细架构与维护手册 (MAINTENANCE.md)

## 1. 单页架构与硬件约束基线
- **单文件闭环**：全部 HTML、CSS、图谱引擎与 PKZIP 打包器内聚于 `index.html`，解压后双击即可离线运行，也可直接托管于 GitHub Pages / Vercel / Cloudflare Pages。
- **单眼电陶炉 · 四器五态约束**：
  - 唯一加热位：单眼电陶炉（**特氟龙平底锅**与**带蒸笼雪平锅**绝不同时上炉）。
  - 独立插电双轨：**小米电饭锅**（午间软煮藜麦饭 / 晚间跨界煲汤）+ **破壁豆浆机**（豆浆 / 南瓜温奶羹）。
  - **做法禁忌（2026-12-28 更新）**：**尽量不要蒸鱼、蒸肉**（蒸笼口径小且蒸鱼蒸肉耗时太长）；鱼虾肉禽优先使用平底锅低温煎焖/水油滑炒、雪平锅快煮浸汤或电饭锅炖煲，蒸笼仅用于快手蒸蛋与小块根茎蔬果。

## 2. 双向关联图谱引擎 (DietGraphEngine)
全周采购清单严格遵循数学闭合公式：
```
单品净采购量 = max(0, Σ(全周21餐结构化用量 × 人数倍率) - 冰箱现有存货)
```
- 修改人数、冰箱存货、菜品食材或采购策略时，`computeDerivedGraph()` 自动重新聚合、按菜场六大分区归类，并依据生鲜度 (`perishability`) 与首次使用星期分配采购批次。

## 3. 多端 Agent 调整 API 接入指南
- **控制台 / Playwright**：直接调用 `window.JiaJiaAgent.applyPatch([...])` 或单步方法如 `window.JiaJiaAgent.swapIngredient({ from: "海鲈鱼", to: "银鳕鱼" })`。
- **跨窗口 iframe / Electron RPC**：发送 `postMessage({ source: "JIAJIA_AGENT_REQ", requestId, tool, args })`。
- **URL Hash 指令注入**：打开 `index.html#agent_patch=<URL编码JSON>` 自动执行联动改单。
- **撤销与重做**：内置 30 步状态快照栈，支持 `JiaJiaAgent.undo()` / `redo()`。

## 4. Git 规范与质量门禁
解压工程包后运行：
```bash
chmod +x scripts/init-git.sh && ./scripts/init-git.sh
```
提交前 `.githooks/pre-commit` 将自动校验：
1. 禁止引入 `fonts.googleapis.com` 外链阻塞字体标签；
2. 禁止出现阻塞式 `alert(` 或 `confirm(`；
3. 校验 `DietGraphEngine` 与 `JiaJiaAgent` 核心导出完整；
4. 校验 `index.html` 至少包含 21 条 `xhsRef` 与 21 条真实小红书（`xiaohongshu.com/explore/`）或 YouTube（`youtube.com/watch?v=` / `youtube.com/shorts/` / `youtu.be/`）核验链接；
5. 校验 `data/diet-graph-snapshot.json`：`totalMeals === 21`、`singleBurnerSafeCount === 21`、`warnings.length === 0`，零无效 `xhsRef.url`，蒸/煎菜品不绑定烤箱/烘烤/空气炸锅/烤吐司/烤制原帖，且无食材表不含鸡蛋却出现「蛋清」的幽灵配料。

## 5. 小红书 / YouTube 菜谱求证红线与 18 工具 MCP
- 今后所有生成、新增、替换或推荐的菜品与做法，**必须先在小红书（`xiaohongshu.com/explore/...`）或 YouTube（`youtube.com/watch?v=...` / `youtube.com/shorts/...` / `youtu.be/...`）联网核验真实食谱**，严禁编造标题、作者、点赞数或链接。
- 每餐菜谱须包含 `xhsRef`（或兼容别名 `sourceRef`）对象：`{ noteTitle, author, likes?, keyTip, url, platform? }`，详情弹窗 `#recipe-modal` 会以克制的折叠栏呈现「灵感参考」。
- 外部 Agent（含 Gemini CLI 等支持远程 Streamable HTTP MCP 的客户端）可通过 `POST /diet/api/mcp` 使用全部 **18 个工具**，并经 `GET /diet/api/events` SSE 实时推送无刷新同步至打开的页面。
- **同锅具与同烹饪方式严守（烤≠蒸≠煎≠电饭煲）**：小红书原帖为烘烤（烤箱/空气炸锅）做法的，严禁直接套用到菜单中改成蒸、煎或电饭煲；若厨具不匹配，须另行核验真正采用同一烹饪方式与锅具的小红书原帖，或直接换菜。
- **份量与步骤严格闭合**：食材表克数/数量、步骤描述与原帖按人数换算后的比例须 100% 一致，严禁出现食材表未列出的幽灵配料（如无鸡蛋却写蛋清）。
- **成品化文案红线**：面向日常使用的界面与菜谱文案中，严禁保留任何过程性、病史交代、版本修改日志或内部核对用词（如「扁桃体炎已痊愈」「全面切换」「已修正原先」「不再误用」「核正/求证/原帖」「幽灵配料」等），只直接呈现当前方案与详尽可执行的烹饪步骤。
- 若原菜谱含重油煎炸、泼滚油、重辣或重糖步骤，在设计菜谱时直接改为清鲜抗炎做法，并在 `careTip` 与 `xhsRef.keyTip` 中用自然日常口吻提示少油少糖要点。