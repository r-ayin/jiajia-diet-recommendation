# 更新日志 (CHANGELOG.md)

## [v5.1.1] - 2026-12-25
### 新增 (Added)
- **原生 PKZIP 工程打包器**：内置纯前端零依赖 CRC-32 + PKZIP 归档引擎，一键导出完整工程 `.zip` 包。
- **Git 工程化管理体系**：提供 `scripts/init-git.sh` 一键建仓脚本、`.githooks/pre-commit` 视觉与代码红线门禁、`.gitmessage` 提交模板及 GitHub Pages 自动部署工作流。
- **严格视觉留档与详细维护手册**：完整交付 `docs/VISUAL_ARCHIVE.md` 与 `docs/MAINTENANCE.md`，并同步导出当前图谱快照与 MCP Schema。

### 修复与优化 (Fixed & Improved)
- **脚本无冲突拼接与洁净导出**：消除内联归档脚本转义冲突，导出 `index.html` 时自动剥离抽屉开启态与瞬时提示状态。
- **国内公网秒开保障**：彻底采用原生中文字体栈，保证离线与公网环境零阻塞渲染。
