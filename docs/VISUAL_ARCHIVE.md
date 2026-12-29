# 佳佳家饮食推荐 · 严格视觉留档规范 (VISUAL_ARCHIVE.md)

> 版本基线：v5.1.1 | 视觉主题：「霜竹白玉（Light）」×「夜雨青墨（Dark）」

## 1. 色彩系统设计令牌 (Design Tokens)
| 令牌变量 | 霜竹白玉 (Light) | 夜雨青墨 (Dark) | 用途规范 |
| :--- | :--- | :--- | :--- |
| `--bg-base` | `#F6F5F0` | `#0B1113` | 页面底层宣纸白玉 / 青墨底色 |
| `--accent` | `#2F6F5E` | `#6CC6AA` | 龙泉青瓷主强调色、液态滑块、主按钮 |
| `--accent-warm` | `#C88A4B` | `#E5A95C` | 晨食软吐司暖金、库存抵扣提示 |
| `--accent-night` | `#4A667A` | `#84B2CE` | 晚安助眠松烟青蓝 |
| `--text-primary` | `#172420` | `#ECF3F0` | 主标题、菜品名称 |
| `--text-secondary` | `#4B5F58` | `#9DB3AC` | 简介正文、菜品描述 |

## 2. 毛玻璃材质与曲率规范
- **通用毛玻璃卡片 (`.jade-glass`)**：`backdrop-filter: blur(24px) saturate(160%)`；`border-radius: 24px`；`1px solid var(--border-specular)` 高光描边。
- **景深弹窗抽屉 (`.modal-panel`)**：`backdrop-filter: blur(36px) saturate(185%)`；`border-radius: 28px`；开启时底层主舞台自动执行 `scale(0.975) + blur(6px)` 景深退让。
- **42px 微缩食材条**：固定高度 `42px`，全圆角 `9999px`，两侧采用 `linear-gradient` 透明度羽化遮罩。

## 3. 激进物理动效参数红线
1. **圆形扩散主题切换**：基于 View Transition API `clip-path: circle(0px -> R)`，时长 `520ms`，缓动 `cubic-bezier(0.22, 1, 0.36, 1)`。
2. **极光流体环境光**：Canvas 60fps 线性插值流转色温（晨食暖金 / 午膳青瓷 / 晚安松烟蓝）。
3. **跨格磁吸探照灯**：周视图日历监听鼠标坐标，`340px radial-gradient` 柔光叠加。
4. **3D 弹性视差卡片**：桌面端悬停依据鼠标相对偏移计算 `rotateX / rotateY`（最大 ±5°）并追踪菲涅尔高光。
5. **零阻塞字体红线**：严禁引入会阻塞国内公网的 `fonts.googleapis.com` 外链字体，统一使用原生宋刻衬线与苹方/雅黑系统字体栈。