# 更新日志 (CHANGELOG.md)

## [v5.8.0] - 2026-12-29
### 新增 (Added)
- **品牌焕新**：全站与服务端、文档、门禁统一更名为「佳佳家的饭」（`jiajia-meals-mcp`）。
- **结构化饮食档案 (`dietaryProfile`)**：将健康目标、晚餐标准、厨具清单、烹饪偏好、风味取向与联网核验策略收口为独立状态字段，首页新增可折叠饮食档案面板，并支持 MCP 读写与实时同步。
- **18 工具 MCP 全功能闭环**：扩展并对齐 `index.html`、`engine.mjs`、`data/mcp-tools-schema.json` 三端 Schema（新增 `getDietaryProfile`、`updateDietaryProfile`、`removeIndication`、`updateChecklist` 等，补齐 `updateInventory` 的 `remove: true` 与 `upsertDish` 全字段支持），实现页面全部功能 100% MCP 可用。
- **MCP 握手规范与五重服务端护栏**：`initialize`（`2025-03-26`）返回完整 `instructions`；`upsertDish` 服务端支持小红书与 YouTube 双源 URL 校验，强制拦截跨烹饪方式/跨锅具硬改、禁用烤箱/空气炸锅、拦截食材表未列配料与非成品化文案。

## [v5.7.0] - 2026-12-29
### 新增 (Added)
- **SSE 实时推送与免刷新同步**：新增 `GET /api/events`（25 秒心跳与 `X-Accel-Buffering: no`），前端通过 `EventSource`、`visibilitychange` 监听与已打开弹窗原位刷新，实现外部 Agent 通过 MCP 改单后网页自动更新。
- **清单同步与撤销闭环**：持久化 `checklistUpdatedAt`，确保跨客户端与 `undo()` 撤销时采购/存货/备菜/步骤勾选态准确回滚。
- **Streamable HTTP 规范兼容**：`GET` / `DELETE /api/mcp` 返回 `405 Method Not Allowed`（`Allow: POST, OPTIONS`），适配 Gemini CLI 等外部 MCP 客户端；`queryMeals` 支持 `keyword` 关键词筛选。

## [v5.6.0] - 2026-12-28
### 优化与升级 (Changed & Improved)
- **21 餐详尽灶台级步骤**：全周 21 餐全部扩展为 4–6 步细致可执行烹饪指引（289–511 字/餐），并统一早餐锅具口径为「雪平锅」。
- **成品化文案净化**：移除界面、数据与配方中的过程性、历史交代与内部核对表述，并在 `.githooks/pre-commit` 增加对应拦截词表。
- **防陈旧缓存**：服务端对首页 HTML 强化 `Cache-Control: no-store, no-cache, must-revalidate`。

## [v5.5.1] - 2026-12-28
### 修复与优化 (Fixed & Improved)
- 菜谱弹窗内新增按周序计算的实时库存余量徽章。
- 修复 390px 窄屏下采购策略标签页轻微裁切问题，优化明细折叠按钮为 `查看明细 ▾` / `收起明细 ▴`。
- 补充 7 餐晚餐用时徽章及儿菜、彩椒、鲜柠檬等食材的分区与保鲜贴士。

## [v5.5.0] - 2026-12-28
### 重构与体验升级 (Changed & Fixed)
- 完成两轮四角色盲审产品化重构，全面清理工程化/内部术语，贴合家庭日常使用体验。
- 修复 390px 移动端周历首列粘滞遮挡与横向滚动偏移，修复采购/菜谱弹窗快速切换时的残影问题。
- 优化高易腐食材按周一主采购（26 笔）与周四补鲜（13 笔）自动分批拆分，形成 37 种净采购 / 39 笔分批条目与动态计数。

## [v5.4.0] - 2026-12-28
### 新增与规范化 (Added & Fixed)
- **21 餐小红书实拍核验与同锅具红线**：完成全周 21 餐逐一核对，确立「烤 ≠ 蒸 ≠ 煎 ≠ 电饭煲」及食材表与步骤 100% 闭合铁律，剔除未列配料与跨烹饪方式改编。
- **服务端同源引擎与 MCP/REST 架构**：引入 `engine.mjs`（`ServerDietGraphEngine`）与 `server.mjs`，实现免密只读看板 + `MCP_API_KEY` 保护写入。
- **自动化提交门禁**：强化 `.githooks/pre-commit`，校验快照餐次、单炉安全、零告警、有效核验链接、蒸/煎防烘烤冲突与未列配料拦截。

## [v5.1.1] - 2026-12-25
### 新增 (Added)
- **原生 PKZIP 工程打包器**：内置纯前端零依赖 CRC-32 + PKZIP 归档引擎，一键导出完整工程 `.zip` 包。
- **Git 工程化管理体系**：提供 `scripts/init-git.sh` 一键建仓脚本、`.githooks/pre-commit` 视觉与代码红线门禁、`.gitmessage` 提交模板及 GitHub Pages 自动部署工作流。
- **严格视觉留档与详细维护手册**：完整交付 `docs/VISUAL_ARCHIVE.md` 与 `docs/MAINTENANCE.md`，并同步导出当前图谱快照与 MCP Schema。

### 修复与优化 (Fixed & Improved)
- **脚本无冲突拼接与洁净导出**：消除内联归档脚本转义冲突，导出 `index.html` 时自动剥离抽屉开启态与瞬时提示状态。
- **国内公网秒开保障**：彻底采用原生中文字体栈，保证离线与公网环境零阻塞渲染。
