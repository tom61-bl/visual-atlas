<div align="center">

# Visual Atlas · 视觉美学开源互动图谱

**把审美直觉拆成亲手可测的光学、感知与几何**  
*Interactive 18-Volume Visual Aesthetics Monograph: Turning Taste into Measurable Optics, Perception & Geometry*

[![CI](https://github.com/tom61-bl/visual-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/tom61-bl/visual-atlas/actions/workflows/ci.yml)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-141517.svg)](./LICENSE-CODE)
[![Content License: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-C83E2B.svg)](./LICENSE-CONTENT)
[![TypeScript](https://img.shields.io/badge/Engine-Zero--Dep%20TypeScript-1D4ED8.svg)](./packages/visual-engine)

**[▶ Open Live Portal · 打开总门户](https://tom61-bl.github.io/visual-atlas/)** · [Issue 00 Manifesto](https://tom61-bl.github.io/visual-atlas/manifesto/) · [Sister Zine: SONORA](https://tom61-bl.github.io/sonora-zine/)

<br />

![Visual Atlas Portal Preview](./docs/assets/preview-portal.png)

</div>

---

## Why Visual Atlas / 3 秒看懂

> **无用而用，为之大用。** — 功利算计只能做到 60 分；唯有看似「无用」的留白、比例、感知亮度与连续曲率，才拉开 10 倍产品差距。

**Visual Atlas** is an open-source, 18-volume interactive visual aesthetics library (**00 Manifesto** + **Seasons 1–5, Issues 01–17**). Every visual claim is paired with a live browser lab backed by a zero-dependency TypeScript math engine (`@visual-atlas/visual-engine`), 14 real acoustic recordings, and CI-enforced primary source citations (`@visual-atlas/content-schema`).

---

## Flagship 4-Zine Matrix (Season 1) / 核心四联作

| Issue | Zine / 刊名 | Core Interactive Labs / 核心实验 | Live Demo | Satellite Repo |
| :---: | :--- | :--- | :---: | :---: |
| **01** | **Type Atlas**<br>字体志 | 1.9× SVG glyph anatomy loupe · tone-mismatch comedy lab · CJK/Latin measure ruler | [Live](https://tom61-bl.github.io/font-magazine-v1/) | [`font-magazine-v1`](https://github.com/tom61-bl/font-magazine-v1) |
| **02** | **Color Atlas**<br>色彩志 | OKLCH vs. HSL lightness crash lab · 60-30-10 live carrier wall · WCAG 2.2 & APCA | [Live](https://tom61-bl.github.io/color-atlas/) | [`color-atlas`](https://github.com/tom61-bl/color-atlas) |
| **03** | **Light & Shadow**<br>光影志 | Umbra/penumbra softbox geometry · `1/d²` falloff · 1-lamp portrait rescue & Three.js | [Live](https://tom61-bl.github.io/light-shadow/) | [`light-shadow`](https://github.com/tom61-bl/light-shadow) |
| **04** | **Brand Anatomy**<br>品牌美学语言解剖 | On-card SVG blueprint X-ray · G2 superellipse vs. CSS radius · blind A/B pixel-eye quiz | [Live](https://tom61-bl.github.io/brand-aesthetics-deconstruction/) | [`brand-aesthetics-deconstruction`](https://github.com/tom61-bl/brand-aesthetics-deconstruction) |

---

## Complete 18-Volume Catalog / 全十八卷在线目录

| Issue | Season | Title / 主题 | Live Demo | Source |
| :---: | :---: | :--- | :---: | :---: |
| **00** | Prologue | **Manifesto of Beauty** · 美的宣言 | [Live](https://tom61-bl.github.io/visual-atlas/manifesto/) | [`apps/manifesto`](./apps/manifesto) |
| **05** | S2 | **Order & Rupture** · 秩序与破格志 | [Live](https://tom61-bl.github.io/visual-atlas/order-rupture/) | [`apps/order-rupture`](./apps/order-rupture) |
| **06** | S2 | **East & West** · 风土与器物志 | [Live](https://tom61-bl.github.io/visual-atlas/east-west/) | [`apps/east-west`](./apps/east-west) |
| **07** | S2 | **Signs & Metaphors** · 符号与隐喻志 | [Live](https://tom61-bl.github.io/visual-atlas/signs-metaphors/) | [`apps/signs-metaphors`](./apps/signs-metaphors) |
| **08** | S3 | **Motion & Physics** · 动效与物理志 | [Live](https://tom61-bl.github.io/visual-atlas/motion-physics/) | [`apps/motion-physics`](./apps/motion-physics) |
| **09** | S3 | **Material & Tactility** · 材质与肌理志 | [Live](https://tom61-bl.github.io/visual-atlas/material-tactility/) | [`apps/material-tactility`](./apps/material-tactility) |
| **10** | S3 | **Space & Architecture** · 空间与建筑志 | [Live](https://tom61-bl.github.io/visual-atlas/space-architecture/) | [`apps/space-architecture`](./apps/space-architecture) |
| **11** | S4 | **Frame & Cinema** · 镜头与画幅志 | [Live](https://tom61-bl.github.io/visual-atlas/frame-cinema/) | [`apps/frame-cinema`](./apps/frame-cinema) |
| **12** | S4 | **Charts & Visual Lies** · 图表与说谎志 | [Live](https://tom61-bl.github.io/visual-atlas/charts-lies/) | [`apps/charts-lies`](./apps/charts-lies) |
| **13** | S4 | **Objects & Ergonomics** · 器物与人体志 | [Live](https://tom61-bl.github.io/visual-atlas/objects-ergonomics/) | [`apps/objects-ergonomics`](./apps/objects-ergonomics) |
| **14** | S4 | **Print & Book Craft** · 装帧与纸书志 | [Live](https://tom61-bl.github.io/visual-atlas/print-book-craft/) | [`apps/print-book-craft`](./apps/print-book-craft) |
| **15** | S5 | **Patterns & Generative Nature** · 算法与自然志 | [Live](https://tom61-bl.github.io/visual-atlas/patterns-nature/) | [`apps/patterns-nature`](./apps/patterns-nature) |
| **16** | S5 | **Ugly & Anti-Design** · 丑学与反设计志 | [Live](https://tom61-bl.github.io/visual-atlas/ugly-anti-design/) | [`apps/ugly-anti-design`](./apps/ugly-anti-design) |
| **17** | S5 | **Synesthesia & Visual Rhythm** · 通感与声音志 | [Live](https://tom61-bl.github.io/visual-atlas/synesthesia-rhythm/) | [`apps/synesthesia-rhythm`](./apps/synesthesia-rhythm) |

---

## Architecture & Packages / 工程架构

- **`@visual-atlas/visual-engine`** — Zero-dependency TypeScript math engine: sRGB / HSL / CIELAB / OKLCH conversion, WCAG 2.2 & APCA contrast, Kelvin color temperature, inverse-square falloff (`1/d²`), and analytical G2 Lamé superellipse curvature (`buildSquirclePath`, `measureCornerDeviation`).
- **`@visual-atlas/content-schema`** — Strict Zod schema & Vitest integrity guardrails enforcing traceable HTTPS primary sources (`content/manifests/*.json`) for all 18 volumes in CI.
- **`@visual-atlas/design-system`** — Shared editorial shell (`AtlasShellHeader` for Issues `00`–`17`), `ContrastBadge`, and `SourcePanel`.

---

## Quick Start / 本地运行

```bash
pnpm install
pnpm check             # Strict TypeScript check across all workspaces
pnpm test              # Vitest unit & manifest-integrity guardrails
pnpm validate:content  # Validate all 18 content/manifests/*.json files
pnpm build             # Production build for all apps & packages
pnpm dev:portal        # Launch local portal at http://localhost:4310
```

---

## Dual License / 开源双许可

- **Source Code**: [MIT License](./LICENSE-CODE)
- **Original Editorial Content & Manifests**: [CC BY-SA 4.0](./LICENSE-CONTENT)
