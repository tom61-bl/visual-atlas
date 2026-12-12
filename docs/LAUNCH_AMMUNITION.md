# Visual Atlas 多平台发布弹药库 / Launch Ammunition

本文档收录四个核心渠道的即发版首发文案。全篇以「可验证的视觉反差 + 卷首 00《美的宣言》无用而用、为之大用」为主线，直接上干货，不写空洞口号。

---

## ① 阮一峰《科技爱好者周刊》投稿（GitHub Issue 版）

**Issue 标题**:
`开源互动视觉美学五卷本：Visual Atlas（从「美的宣言」到字体、色彩、光影与品牌几何）`

**Issue 正文**:

大家好，推荐一个开源的互动视觉美学科普项目 **Visual Atlas**。

很多开发者写页面、做 PPT 或调配色时，总觉得界面「哪里别扭」，却说不清病根。我们把字体、色彩、布光、品牌圆角背后的光学与几何规律，全部做成了浏览器里可直接拖动验证的交互实验，并在卷首写了《美的宣言》（从庄子「无用而用，为之大用」到康德与 Dieter Rams，解释为什么看似无用的克制与留白，恰恰是拉开十倍产品差距的杠杆）。

**全五卷在线体验（纯前端，打开即玩）**：
- **00 美的宣言**: https://tom61-bl.github.io/visual-atlas/manifesto/ （中西古今美学坐标谱 + 60分功利排版与美学排版一键对照）
- **01 字体志**: https://tom61-bl.github.io/font-magazine-v1/ （字形解剖放大镜 + 离婚协议/米其林菜单字形错配实验室）
- **02 色彩志**: https://tom61-bl.github.io/color-atlas/ （OKLCH vs HSL 亮度翻车现场 + 配色一键上墙）
- **03 光影志**: https://tom61-bl.github.io/light-shadow/ （本影半影柔光几何 + 平方反比衰减 + 一盏台灯救自拍）
- **04 品牌美学语言解剖**: https://tom61-bl.github.io/brand-aesthetics-deconstruction/ （Apple/Linear/Braun 蓝图 SVG 透视 + G2 超椭圆圆角对比 + 像素眼盲测）

**技术实现**：
底层抽离了零运行时依赖的 TypeScript 视觉计算引擎 `@visual-atlas/visual-engine`（包含 sRGB/Lab/OKLCH 转换、WCAG 2.2 & APCA 对比度、光照平方反比衰减、Lamé 超椭圆曲率公式），并配有 Zod 学术出处强校验。代码采用 MIT 协议，图文采用 CC BY-SA 4.0 协议。

**GitHub 仓库**: https://github.com/tom61-bl/visual-atlas

*(附：10 秒操作动图 / 首页实验台截图)*

---

## ② V2EX `/go/create` 首发帖

**标题**:
`做了五卷开源互动视觉美学图谱 Visual Atlas：在浏览器里亲手测 OKLCH 亮度失真、G2 超椭圆圆角和布光物理`

**正文**:

一直觉得，市面上的设计科普对程序员不太友好：要么满屏玄学形容词（「高级感」「松弛感」），要么直接甩一堆静态色卡，看完还是不知道自己的界面为什么显脏。

断断续续折腾了一套开源互动图谱 **Visual Atlas**，现在终于凑齐了 **00 宣言 + 01 字 · 02 色 · 03 光 · 04 品牌** 五卷，放出来请各位 V 友拍砖：

- 总入口（带 3 秒实时实验台）: https://tom61-bl.github.io/visual-atlas/
- 00 美的宣言: https://tom61-bl.github.io/visual-atlas/manifesto/
- 01 字体志: https://tom61-bl.github.io/font-magazine-v1/
- 02 色彩志: https://tom61-bl.github.io/color-atlas/
- 03 光影志: https://tom61-bl.github.io/light-shadow/
- 04 品牌美学语言解剖: https://tom61-bl.github.io/brand-aesthetics-deconstruction/
- GitHub 源码: https://github.com/tom61-bl/visual-atlas

**几个我自己在开发时觉得最爽的小实验**：
1. **为什么先写 00 《美的宣言》**：很多工程师本能排斥「谈审美」，觉得务虚。卷首借庄子「无用而用，为之大用」，做了一个 60 分功利界面和 95 分美学界面的实时切换器，一眼就能看出克制的留白与比例是如何直接拉高阅读信任感的。
2. **OKLCH vs HSL 翻车现场**：选五个不同色相，全设成 HSL 50% 亮度，肉眼看黄色刺眼、蓝色发沉；一键切到 OKLCH 统一感知亮度，五块色板立刻平齐，顺手把 WCAG 2.2 和 APCA 对比度实时算出来。
3. **G2 超椭圆连续曲率**：CSS 原生 `border-radius` 是圆规弧（G1 曲率跳变），直线进圆弧瞬间曲率从 `0` 跳到 `1/R`。我们把 Lamé 超椭圆曲率公式写进了纯 TS 引擎，在 SVG 蓝图上叠加红蓝两条线，拖动指数 `n` 从 `2.0` 到 `5.0`，瞬间看懂 Apple 硬件和图标为什么显得顺滑。
4. **违和感喜剧实验室 & 像素眼盲测**：把离婚协议书套上卡通圆体字，或者隐去品牌 Logo 盲选真伪卡片，测测自己的像素眼能拿几分。

**工程结构**：
pnpm monorepo，底层数学全部收敛在零依赖的 `@visual-atlas/visual-engine` 里（Vitest 单测覆盖），每个章节的理论出处通过 `@visual-atlas/content-schema` 在 CI 里强校验，防止胡编文献。

大家如果觉得哪一块还有意思，可以在仓库里给 **Issue 05（版式志 / 构图志 / 动效志）** 投一票，或者直接提 Issue 吐槽 bug 和手机端体验。

---

## ③ 小红书图文大字报 + 痛点拆解

### 封面大字报选项（3 选 1，白底黑字 + 朱砂红印章点缀）
- **备选 A**: `为什么你抄了顶级配色，页面还是脏？`（副标：`我把 5 本视觉美学书做成了免费互动网页`）
- **备选 B**: `无用而用，为之大用。程序员开源 5 卷互动美学图谱`（副标：`字 / 色 / 光 / 品牌圆角，打开浏览器亲手拖滑块`）
- **备选 C**: `山寨 App 为什么一眼假？真相藏在 0.025/px 的曲率断层里`（副标：`免费开源互动实验，3 分钟练出像素眼`）

### 图文 6 页分镜文案
- **P1 封面**: 选中大字报 + 底部标出 `00 宣言 · 01 字 · 02 色 · 03 光 · 04 品牌`。
- **P2 痛点 1（色彩翻车）**: 左图 HSL 同为 50% 亮度的刺眼黄与死沉蓝；右图一键切 OKLCH 拉平后的舒适色块。配字：`色卡好看没用，脱离人眼感知亮度全是纸上谈兵。`
- **P3 痛点 2（圆角断腰）**: 贴 Portal 的 G2 超椭圆红线 vs CSS 蓝虚线 SVG 对比图。配字：`山寨界面一眼假，因为圆规画出的圆角在切线处曲率突然断裂。`
- **P4 痛点 3（自拍变平 & 字体出戏）**: 拼贴「离婚协议套圆体字」+「正面平光 vs 45° 伦勃朗光」。配字：`字体有性格，光影有骨相，错配半秒就毁掉专业感。`
- **P5 卷首金句（00 美的宣言）**: 节选《美的宣言》反差实验截图。配字：`庄子说「无用之用，方为大用」。功利算计只能做到 60 分，多出来的留白、比例与克制，才拉开 10 倍差距。`
- **P6 行动指引**: 五卷入口一览 + `全量开源免费，评论区扣「图谱」或搜 GitHub: visual-atlas，顺便投票你下一期想看：版式 / 构图 / 动效？`

### 正文文案
做 PPT、写页面、拍产品图，最折磨人的瞬间就是「明明照着教程做的，成品看着就是廉价」。

花了好几个月，把字体、色彩、光影、品牌几何这四块最容易踩坑的视觉底层规律，加上卷首《美的宣言》，做成了一套免费开源的互动网页 **Visual Atlas**。不用啃厚厚的理论书，打开浏览器拖动滑块就能亲眼看到答案：

1️⃣ **00 美的宣言**：从庄子「无用而用，为之大用」聊到康德和 Dieter Rams，还做了一个 60 分功利排版 vs 95 分美学排版的一键对照。
2️⃣ **01 字体志**：用放大镜看宋体横画末端的雕版刻刀顿角，顺便玩一把「离婚协议套卡通字」违和感实验室。
3️⃣ **02 色彩志**：亲手戳穿 HSL 亮度骗局，一键把配色上墙到海报、咖啡包装和 App 界面里实测。
4️⃣ **03 光影志**：拉动柔光箱看硬影变奶油柔影，拿一盏台灯现场拯救证件照平光脸。
5️⃣ **04 品牌美学解剖**：拿蓝图透视 Apple、Linear、Braun 的 G2 连续曲率圆角，最后来一场真盲测像素眼考试。

代码和内容全量开源在 GitHub（搜 `tom61-bl/visual-atlas`），电脑和手机都能直接打开玩。
下一期 Issue 05 正在投票：**版式志 / 构图志 / 动效志**，评论区告诉我你最想先拆哪一个？

**标签**: `#视觉设计` `#审美提升` `#独立开发` `#前端设计` `#配色技巧` `#UI设计` `#摄影布光` `#开源项目`

---

## ④ Hacker News (`Show HN`) + X/Twitter Bilingual Thread

### Hacker News (`Show HN`)

**Title**:
`Show HN: Visual Atlas – Interactive monograph on OKLCH, lighting physics, and G2 squircles`

**URL**:
`https://tom61-bl.github.io/visual-atlas/`

**First Comment (Author)**:

Hi HN,

I built **Visual Atlas**, an open-source, five-part interactive monograph covering visual aesthetics from first principles: **00 Manifesto of Beauty**, **01 Type**, **02 Color**, **03 Light & Shadow**, and **04 Brand Anatomy**.

The project started from a frustration with design writing that leans on vague adjectives ("clean", "premium") instead of measurable optical and geometric properties. Every claim in the series is paired with a browser lab backed by a zero-dependency TypeScript engine (`@visual-atlas/visual-engine`):

- **Perceptual lightness (OKLCH vs. HSL)**: Flip five hues locked at HSL `L = 50%` into equal-lightness OKLCH to see why yellow screams while blue sinks, with live WCAG 2.2 and APCA contrast readouts.
- **G2 curvature continuity (`|u/R|^n + |v/R|^n = 1`)**: Standard CSS `border-radius` jumps from `κ = 0` on the straight edge to `κ = 1/R` on the circular arc. The SVG blueprint comparator overlays both paths and calculates entry curvature and 45-degree apex expansion as you drag `n` from `2.0` to `6.0`.
- **Lighting physics**: Softbox size vs. umbra/penumbra geometry, inverse-square falloff (`1/d²` in exposure stops), and Kelvin color temperature.
- **Issue 00 (Manifesto of Beauty)**: An interactive East-West synthesis anchored in Zhuangzi's "the usefulness of the useless" (*无用而用，为之大用*) alongside Kant and Dieter Rams, with a live toggle comparing a utilitarian 60-point layout against a proportioned one.

Source code (MIT) and editorial content (CC BY-SA 4.0) live in the pnpm monorepo: https://github.com/tom61-bl/visual-atlas

Feedback on the math, mobile layout, or ideas for Issue 05 (Layout/Grid, Composition, or Spring Motion) is very welcome.

---

### X / Twitter Bilingual Thread (6 Tweets)

**1/6 (Hook + 10s Video/GIF)**
Zhuangzi wrote: "The usefulness of the useless is the greatest use" (无用而用，为之大用).

Pure utility gets a product to 60/100. The "useless" 10%—proportion, perceptual lightness, smooth curvature, restrained light—creates a 10x gap.

I open-sourced **Visual Atlas**: 5 interactive web editions turning visual taste into measurable math. 🧵👇

Live: https://tom61-bl.github.io/visual-atlas/
Code: https://github.com/tom61-bl/visual-atlas

**2/6 (Issue 00 Manifesto)**
00 《美的宣言》 Manifesto of Beauty

Before touching fonts or pixels, we map East & West aesthetics side by side: Zhuangzi & Zong Baihua (emptiness & breath) next to Plato, Kant & Dieter Rams (proportion & restraint).

Includes a 1-click toggle comparing a 60-point utilitarian UI with a proportioned layout so you can *feel* why craft pays off.

**3/6 (Issue 01 Type + Issue 02 Color)**
01 字体志 Type Atlas & 02 色彩志 Color Atlas

- Inspect Songti woodblock carving terminals and optical centers with a live Glyph Anatomy Loupe.
- Break a divorce agreement by setting it in a bubbly rounded font.
- Catch HSL's `L=50%` lightness lie red-handed, flatten it with OKLCH, and test palettes directly on posters, coffee packs & app UI.

**4/6 (Issue 03 Light + Issue 04 Brand Anatomy)**
03 光影志 Light & Shadow & 04 品牌美学解剖 Brand Anatomy

- Drag a virtual softbox to watch hard shadows melt into penumbra, and measure `1/d²` falloff in exposure stops.
- Overlay live SVG blueprints on Apple, Linear & Braun cards: compare G2 superellipse curvature (`κ₀ = 0`) against standard CSS `border-radius` (`κ = 1/R`), then take the blind A/B pixel-eye quiz.

**5/6 (Engineering Core)**
Under the hood: a zero-dependency TypeScript engine (`@visual-atlas/visual-engine`) covering sRGB/Lab/OKLCH, WCAG 2.2 + APCA, inverse-square lighting, and analytical Lamé superellipse curvature—all unit-tested with Vitest and source-checked via Zod in CI.

Code: MIT · Editorial content: CC BY-SA 4.0.

**6/6 (CTA + Vote for Issue 05)**
What should we dissect in Issue 05?

- 05 版式志 Layout & Grid
- 06 构图志 Composition
- 07 动效志 Motion & Spring

Cast your vote on GitHub (and drop a ⭐ if one of the labs saved you a design headache):
https://github.com/tom61-bl/visual-atlas/issues/new?template=vote-next-issue.yml
