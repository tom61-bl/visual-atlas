# Visual Atlas · 视觉美学互动科普开源平台

> **字、色、光三部曲**：以「直接观察、语境优先、来源透明、可访问性」为原则构建的 Monorepo 互动视觉美学科普平台。

## 三部曲应用（`apps/`）

| 应用 | 目录 | 主题 | 说明 |
| :--- | :--- | :--- | :--- |
| **Visual Atlas Portal** | `apps/portal` | 统一入口 | 三部曲导航门户 + `@visual-atlas/visual-engine` 实时演示 |
| **字研室 · Type Atlas** | `apps/type-atlas` | 字体与排版 | 迁移自 `font-magazine-v1`，中英文字形与搭配互动图谱 |
| **好色之徒 · Chromatic Atlas** | `apps/chromatic-atlas` | 色彩与对比 | 迁移并脱敏自 `haosezhitu`，接入 `@visual-atlas/visual-engine` |
| **光影志 · Light & Shadow** | `apps/light-shadow` | 光影与布光 | 升级为 React + TS + Canvas 实时明暗法、三点光比与色温实验室 |

## 共享基础设施包（`packages/`）

- **`@visual-atlas/visual-engine`**：零依赖纯 TypeScript 计算引擎，覆盖 sRGB / HSL / CIELAB / OKLCH 色彩空间转换、WCAG 2.2 & APCA 感知对比度、Variable Font 轴控与行宽评估、Kelvin 色温与球体明暗法光照模型。
- **`@visual-atlas/content-schema`**：基于 Zod 的结构化内容与参考出处校验 Schema，配合 `pnpm validate:content` 在 CI 中强制保证每个章节都有可追溯来源。
- **`@visual-atlas/design-system`**：统一编辑部无障碍组件库（`AtlasShellHeader`、`ContrastBadge`、`ComparisonStage`、`SourcePanel`）。

## 快速开始

```bash
pnpm install
pnpm test              # 运行 visual-engine 与 content-schema 单元测试
pnpm validate:content  # 校验 content/manifests/*.json 内容出处 Schema
pnpm check             # 全工作区 TypeScript 严格类型检查
pnpm build             # 构建全部应用与共享包
```

单独启动某一应用：

```bash
pnpm dev:portal     # http://localhost:4310
pnpm dev:type       # http://localhost:4317
pnpm dev:chromatic  # http://localhost:4318
pnpm dev:light      # http://localhost:4319
```

## 开源双许可（Dual License）

- **源代码**：[MIT License](./LICENSE-CODE)
- **原创科普正文与结构化图谱数据**：[CC BY-SA 4.0](./LICENSE-CONTENT)
