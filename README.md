<div align="center">

# Visual Atlas · 视觉美学开源互动图谱

**把审美直觉拆成亲手可测的光学、感知与几何**  
*Interactive Visual Aesthetics Monograph: Turning Taste into Measurable Optics, Perception & Geometry*

[![CI](https://github.com/tom61-bl/visual-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/tom61-bl/visual-atlas/actions/workflows/ci.yml)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-141517.svg)](./LICENSE-CODE)
[![Content License: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-C83E2B.svg)](./LICENSE-CONTENT)
[![TypeScript](https://img.shields.io/badge/Engine-Zero--Dep%20TypeScript-1D4ED8.svg)](./packages/visual-engine)

[阅读卷首 00 《美的宣言》](https://tom61-bl.github.io/visual-atlas/manifesto/) · [打开总门户 Portal](https://tom61-bl.github.io/visual-atlas/) · [阅读第二季 05–07 新刊](#-第二季--season-20507秩序风土与符号) · [参与第三季选题投票](https://github.com/tom61-bl/visual-atlas/issues/new?template=vote-next-issue.yml)

</div>

---

## 3 秒看懂 Visual Atlas / Why This Exists

> **无用而用，为之大用。**  
> 功利算计只能做完 60 分的及格线；唯有看似「无用」的审美克制、留白与比例感，才能拉开 10 倍产品差距。

为什么两个在 HSL 里同样标着 `L = 50%` 的按钮，黄色刺眼、蓝色发闷？  
为什么山寨 App 的圆角在屏幕反光边缘总像「断了腰」？  
为什么正面闪光灯会把鼻梁拍平，换一盏 45° 侧光立刻救回立体骨相？

**Visual Atlas** 是一套开源互动视觉美学八卷本（**00 美的宣言** + **第一季 01 字 · 02 色 · 03 光 · 04 品牌** + **第二季 05 秩序与破格 · 06 风土与器物 · 07 符号与隐喻**）。我们把原本藏在设计学院和论文里的视觉定律、文明美学与符号学原理，全部做成浏览器里可拖动、可测量、有数学引擎支撑的实时实验。

**Visual Atlas** is an open-source, eight-volume interactive visual aesthetics series (**Issue 00 Manifesto** + **Season 1 (01–04): Type, Color, Light & Brand Anatomy** + **Season 2 (05–07): Order & Rupture, East & West, Signs & Metaphors**). Every visual intuition is backed by a zero-dependency TypeScript math engine (OKLCH, WCAG 2.2 / APCA, inverse-square lighting, and G2 Lamé superellipse curvature) and interactive SVG/Canvas labs you can test directly in the browser.

<!-- 10s 60fps Hero Showcase Slot (see docs/GITHUB_REPO_SEO.md for the recording & ffmpeg recipe) -->
<div align="center">

```text
[ 10s 60fps Hero Showcase Slot: docs/assets/visual-atlas-hero.webp / .gif ]
0–3s: OKLCH vs HSL 亮度拉平瞬间 | 3–6s: G2 超椭圆连续曲率叠图对比 | 6–10s: 00 宣言至 04 品牌全刊巡礼
```

</div>

---

## 全八卷在线特辑 / Eight-Volume Live Editions

### 卷首特辑 · Prologue (00)

| 卷号 Issue | 主题 Title | 核心实验 Core Interactive Labs | 在线体验 Live Demo | 源码 Repo |
| :---: | :--- | :--- | :---: | :---: |
| **00** | **美的宣言**<br>Manifesto of Beauty | 中西古今美学坐标谱 ·「无用之用」60分 vs 95分反差实验 · 全刊总录与个人宣言卡 | [![Live](https://img.shields.io/badge/Live-00%20%E5%AE%A3%E8%A8%80-C83E2B)](https://tom61-bl.github.io/visual-atlas/manifesto/) | [`apps/manifesto`](./apps/manifesto) |

### 第一季 · Season 1（01–04：字、色、光、品牌）

| 卷号 Issue | 主题 Title | 核心实验 Core Interactive Labs | 在线体验 Live Demo | 源码 Repo |
| :---: | :--- | :--- | :---: | :---: |
| **01** | **字体志**<br>Type Atlas | 字形解剖放大镜（中宫红框 / 衬脚切线 / 视觉重心）· 违和感喜剧实验室 · 中西混排节奏尺 | [![Live](https://img.shields.io/badge/Live-01%20%E5%AD%97-141517)](https://tom61-bl.github.io/font-magazine-v1/) | [`font-magazine-v1`](https://github.com/tom61-bl/font-magazine-v1) |
| **02** | **色彩志**<br>Color Atlas | OKLCH vs HSL 感知亮度翻车现场 · 配色一键上墙（海报 / 咖啡包装 / App UI）· WCAG & APCA 实时验色 | [![Live](https://img.shields.io/badge/Live-02%20%E8%89%B2-1D4ED8)](https://tom61-bl.github.io/color-atlas/) | [`color-atlas`](https://github.com/tom61-bl/color-atlas) |
| **03** | **光影志**<br>Light & Shadow | 光源尺寸与本影半影几何 · 平方反比衰减测量 · 一盏台灯拯救烂自拍实验室 | [![Live](https://img.shields.io/badge/Live-03%20%E5%85%89-9A6B25)](https://tom61-bl.github.io/light-shadow/) | [`light-shadow`](https://github.com/tom61-bl/light-shadow) |
| **04** | **品牌美学语言解剖**<br>Brand Anatomy | 标本卡真蓝图 SVG 工程透视 · 像素眼 A/B 真盲测计分 · G2 超椭圆与同心圆角校验 | [![Live](https://img.shields.io/badge/Live-04%20%E5%93%81%E7%89%8C-C83228)](https://tom61-bl.github.io/brand-aesthetics-deconstruction/) | [`brand-aesthetics-deconstruction`](https://github.com/tom61-bl/brand-aesthetics-deconstruction) |

### 第二季 · Season 2（05–07：秩序、风土与符号）

| 卷号 Issue | 主题 Title | 核心实验 Core Interactive Labs | 在线体验 Live Demo | 源码 Repo |
| :---: | :--- | :--- | :---: | :---: |
| **05** | **秩序与破格志**<br>Order & Rupture | 百年海报时间轴变形器 (1895–2026) + 网格 X-Ray · 留白压力测试台（传单→画廊）· 比例 X-Ray 透视仪 | [![Live](https://img.shields.io/badge/Live-05%20%E7%A7%A9%E5%BA%8F-D13B27)](https://tom61-bl.github.io/visual-atlas/order-rupture/) | [`apps/order-rupture`](./apps/order-rupture) |
| **06** | **风土与器物志**<br>East & West | 同物三文明切换器（宋代风雅 / 日本侘寂 / 德国包豪斯）· 焦点 vs 散点透视光学画布 · 50 年时间包浆与金缮滑块 | [![Live](https://img.shields.io/badge/Live-06%20%E9%A3%8E%E5%9C%9F-5B8A8A)](https://tom61-bl.github.io/visual-atlas/east-west/) | [`apps/east-west`](./apps/east-west) |
| **07** | **符号与隐喻志**<br>Signs & Metaphors | 诺曼门排雷盲测 + 一键修复 Affordance · 图标演化考古滑块 (1984–2026) · 2 元 vs 288 元矿泉水符号调音台 | [![Live](https://img.shields.io/badge/Live-07%20%E7%AC%A6%E5%8F%B7-E04F26)](https://tom61-bl.github.io/visual-atlas/signs-metaphors/) | [`apps/signs-metaphors`](./apps/signs-metaphors) |

---

## Monorepo 架构与零依赖计算引擎 / Architecture

```text
visual-atlas/
├── apps/
│   ├── portal/             # 全八卷统一总门户 + 3秒实时引擎实验台 (OKLCH / G2 Squircle / 1/d² 光照)
│   ├── manifesto/          # Issue 00 《美的宣言》零构建高工艺互动特辑
│   ├── type-atlas/         # Issue 01 《字体志》工作区集成版
│   ├── chromatic-atlas/    # Issue 02 《色彩志》工作区集成版
│   ├── light-shadow/       # Issue 03 《光影志》React + Canvas 实时明暗法工作区集成版
│   ├── order-rupture/      # Issue 05 《秩序与破格志》零构建互动特辑 (Season 2)
│   ├── east-west/          # Issue 06 《风土与器物志》零构建互动特辑 (Season 2)
│   └── signs-metaphors/    # Issue 07 《符号与隐喻志》零构建互动特辑 (Season 2)
├── packages/
│   ├── visual-engine/      # 零依赖纯 TS 视觉数学引擎 (sRGB/Lab/OKLCH, WCAG/APCA, 光照物理, G2 超椭圆)
│   ├── content-schema/     # Zod 章节与学术出处强校验器 (CI 拦截无出处内容)
│   └── design-system/      # 跨卷统一编辑部组件 (AtlasShellHeader 00–07, ContrastBadge, SourcePanel)
├── content/manifests/      # 全刊结构化目录与一手学术出处 JSON
└── docs/                   # GitHub SEO 配置清单与多平台发布弹药库
```

### 核心模块速览 / Shared Packages

- **`@visual-atlas/visual-engine`**: Pure TypeScript visual math library with zero runtime dependencies. Covers sRGB / HSL / CIELAB / OKLCH conversion, WCAG 2.2 & APCA contrast, variable font axis clamping, Kelvin color temperature, inverse-square light falloff, and analytical G2 Lamé superellipse curvature (`buildSquirclePath`, `measureCornerDeviation`).
- **`@visual-atlas/content-schema`**: Strict Zod schema enforcing traceable primary sources (W3C, CIE, Ottosson, Kant, Albers Foundation) for every chapter via `pnpm validate:content`.
- **`@visual-atlas/design-system`**: Shared editorial shell (`AtlasShellHeader` for `00 宣言 · 01 字 · 02 色 · 03 光 · 04 品牌 · 05 秩序 · 06 风土 · 07 符号`), accessibility badges, and reference panels.

---

## 本地运行与验证 / Local Development & Verification

```bash
pnpm install
pnpm test              # 运行 visual-engine 与 content-schema 全部单元测试
pnpm validate:content  # 校验 content/manifests/*.json 出处 Schema
pnpm check             # 全工作区 TypeScript 严格类型检查
pnpm build             # 构建全部应用与共享包
```

单独启动开发服务器 / Start individual dev servers:

```bash
pnpm dev:portal        # http://localhost:4310
pnpm dev:type          # http://localhost:4317
pnpm dev:chromatic     # http://localhost:4318
pnpm dev:light         # http://localhost:4319
```

---

## 第三季投票 / Vote for Season 3 (Issue 08+)

第二季（05 秩序与破格 / 06 风土与器物 / 07 符号与隐喻）已全部上线！你想看第三季拆解哪一块视觉与体验底层能力？点击下方按钮提交一票：

- **08 动效志 · Motion & Spring**: 弹簧阻尼物理曲线、微交互响应延迟与视觉连续性
- **09 空间与建筑 · Space & Architecture**: 尺度、动线、光井与环境心理实验
- **10 声音与触感 · Sound & Haptics**: 听觉反馈、震动波形与多感官一致性

👉 **[前往 GitHub 投票 / Vote for Season 3](https://github.com/tom61-bl/visual-atlas/issues/new?template=vote-next-issue.yml)**

---

## 开源双许可 / Dual License

- **源代码 (Source Code)**: [MIT License](./LICENSE-CODE)
- **原创科普正文与结构化图谱数据 (Editorial Content & Data)**: [CC BY-SA 4.0](./LICENSE-CONTENT)

如果这套图谱帮你在做产品、写界面或拍照布光时少踩了一个坑，欢迎点一颗 **Star** 支持下一期更新。
