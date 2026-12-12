# GitHub Repo SEO, Topics & Hero Recording Recipe

本文档用于统一配置 **Visual Atlas** 五个开源仓库的 GitHub `Description`、`Homepage URL`、`Topics`（每仓 12+ 精准标签），并提供 10 秒 60fps 首页演示动图/视频录制方案。

---

## 1. 五仓元数据总表 / Metadata Matrix

### 1.1 `tom61-bl/visual-atlas` (Flagship Monorepo Hub + Issue 00 《美的宣言》)
- **Description**: `Interactive visual aesthetics monograph (00 Manifesto · 01 Type · 02 Color · 03 Light · 04 Brand Anatomy) powered by a zero-dep TypeScript OKLCH, lighting & G2 squircle engine.`
- **Homepage URL**: `https://tom61-bl.github.io/visual-atlas/`
- **Topics (14)**: `visual-aesthetics`, `design-engineering`, `interactive-learning`, `oklch`, `typography`, `color-theory`, `lighting-physics`, `squircle`, `superellipse`, `design-system`, `typescript`, `monorepo`, `wcag`, `creative-coding`

### 1.2 `tom61-bl/font-magazine-v1` (Issue 01 《字体志 · Type Atlas》)
- **Description**: `Issue 01 of Visual Atlas: Interactive Chinese & Latin typography monograph with glyph anatomy loupe, tone-mismatch comedy lab, and CJK reading measure ruler.`
- **Homepage URL**: `https://tom61-bl.github.io/font-magazine-v1/`
- **Topics (13)**: `typography`, `cjk-typography`, `fonts`, `variable-fonts`, `interactive-essay`, `design-education`, `visual-aesthetics`, `editorial-design`, `react`, `typescript`, `svg`, `web-typography`, `visual-atlas`

### 1.3 `tom61-bl/color-atlas` (Issue 02 《色彩志 · Color Atlas》)
- **Description**: `Issue 02 of Visual Atlas: Interactive color perception lab comparing OKLCH vs HSL lightness, live poster/packaging/UI color trials, and WCAG 2.2 + APCA contrast checks.`
- **Homepage URL**: `https://tom61-bl.github.io/color-atlas/`
- **Topics (13)**: `color-theory`, `oklch`, `oklab`, `color-science`, `wcag`, `apca`, `accessibility`, `interactive-learning`, `visual-aesthetics`, `design-tools`, `palette`, `creative-coding`, `visual-atlas`

### 1.4 `tom61-bl/light-shadow` (Issue 03 《光影志 · Light & Shadow》)
- **Description**: `Issue 03 of Visual Atlas: Interactive lighting & chiaroscuro lab featuring umbra/penumbra softbox geometry, inverse-square falloff (1/d²), Kelvin color temp & portrait lighting.`
- **Homepage URL**: `https://tom61-bl.github.io/light-shadow/`
- **Topics (13)**: `lighting`, `photography`, `chiaroscuro`, `physics-simulation`, `color-temperature`, `interactive-essay`, `canvas`, `visual-aesthetics`, `portrait-lighting`, `optics`, `design-education`, `creative-coding`, `visual-atlas`

### 1.5 `tom61-bl/brand-aesthetics-deconstruction` (Issue 04 《品牌美学语言解剖 · Brand Anatomy》)
- **Description**: `Issue 04 of Visual Atlas: Engineering teardown of Apple, Linear, Braun & Stripe aesthetics with on-card SVG blueprint X-ray, G2 squircle curvature math & blind A/B pixel-eye quiz.`
- **Homepage URL**: `https://tom61-bl.github.io/brand-aesthetics-deconstruction/`
- **Topics (13)**: `brand-design`, `design-engineering`, `squircle`, `superellipse`, `curvature`, `ui-design`, `design-systems`, `svg`, `interactive-learning`, `visual-aesthetics`, `industrial-design`, `frontend`, `visual-atlas`

---

## 2. 一键应用 `gh repo edit` 命令

确保本地已登录 GitHub CLI (`gh auth status`)，直接依次执行即可完成五仓 SEO 更新：

```bash
# 1. Flagship Hub: visual-atlas
gh repo edit tom61-bl/visual-atlas \
  --description "Interactive visual aesthetics monograph (00 Manifesto · 01 Type · 02 Color · 03 Light · 04 Brand Anatomy) powered by a zero-dep TypeScript OKLCH, lighting & G2 squircle engine." \
  --homepage "https://tom61-bl.github.io/visual-atlas/" \
  --add-topic visual-aesthetics --add-topic design-engineering --add-topic interactive-learning \
  --add-topic oklch --add-topic typography --add-topic color-theory --add-topic lighting-physics \
  --add-topic squircle --add-topic superellipse --add-topic design-system --add-topic typescript \
  --add-topic monorepo --add-topic wcag --add-topic creative-coding

# 2. Issue 01: font-magazine-v1
gh repo edit tom61-bl/font-magazine-v1 \
  --description "Issue 01 of Visual Atlas: Interactive Chinese & Latin typography monograph with glyph anatomy loupe, tone-mismatch comedy lab, and CJK reading measure ruler." \
  --homepage "https://tom61-bl.github.io/font-magazine-v1/" \
  --add-topic typography --add-topic cjk-typography --add-topic fonts --add-topic variable-fonts \
  --add-topic interactive-essay --add-topic design-education --add-topic visual-aesthetics \
  --add-topic editorial-design --add-topic react --add-topic typescript --add-topic svg \
  --add-topic web-typography --add-topic visual-atlas

# 3. Issue 02: color-atlas
gh repo edit tom61-bl/color-atlas \
  --description "Issue 02 of Visual Atlas: Interactive color perception lab comparing OKLCH vs HSL lightness, live poster/packaging/UI color trials, and WCAG 2.2 + APCA contrast checks." \
  --homepage "https://tom61-bl.github.io/color-atlas/" \
  --add-topic color-theory --add-topic oklch --add-topic oklab --add-topic color-science \
  --add-topic wcag --add-topic apca --add-topic accessibility --add-topic interactive-learning \
  --add-topic visual-aesthetics --add-topic design-tools --add-topic palette \
  --add-topic creative-coding --add-topic visual-atlas

# 4. Issue 03: light-shadow
gh repo edit tom61-bl/light-shadow \
  --description "Issue 03 of Visual Atlas: Interactive lighting & chiaroscuro lab featuring umbra/penumbra softbox geometry, inverse-square falloff (1/d²), Kelvin color temp & portrait lighting." \
  --homepage "https://tom61-bl.github.io/light-shadow/" \
  --add-topic lighting --add-topic photography --add-topic chiaroscuro --add-topic physics-simulation \
  --add-topic color-temperature --add-topic interactive-essay --add-topic canvas \
  --add-topic visual-aesthetics --add-topic portrait-lighting --add-topic optics \
  --add-topic design-education --add-topic creative-coding --add-topic visual-atlas

# 5. Issue 04: brand-aesthetics-deconstruction
gh repo edit tom61-bl/brand-aesthetics-deconstruction \
  --description "Issue 04 of Visual Atlas: Engineering teardown of Apple, Linear, Braun & Stripe aesthetics with on-card SVG blueprint X-ray, G2 squircle curvature math & blind A/B pixel-eye quiz." \
  --homepage "https://tom61-bl.github.io/brand-aesthetics-deconstruction/" \
  --add-topic brand-design --add-topic design-engineering --add-topic squircle --add-topic superellipse \
  --add-topic curvature --add-topic ui-design --add-topic design-systems --add-topic svg \
  --add-topic interactive-learning --add-topic visual-aesthetics --add-topic industrial-design \
  --add-topic frontend --add-topic visual-atlas
```

---

## 3. 10 秒 60fps Hero 动图录制配方 / 10s GIF & WebM Recording Recipe

GitHub 访客决定是否点 Star 的黄金窗口只有前 3 秒。录制一段 **10 秒、无废话、60fps** 的操作循环，直接展示实时视觉反差。

### 分镜脚本 (1280 × 720, 60fps)
1. **0.0s – 3.2s (OKLCH 亮度拉平)**: 在 Portal 首屏实验台点击「一键切到 OKLCH 拉平亮度」，清晰展示五色感知亮度条从参差不齐瞬间拉齐。
2. **3.2s – 6.4s (G2 超椭圆连续曲率)**: 切到 `04 品牌 · G2 连续曲率` 标签页，把超椭圆指数 `n` 从 `2.0` 慢速拖到 `5.0`，红线与蓝虚线在 45° 肩部明显分离，`κ₀` 归零。
3. **6.4s – 10.0s (光影与五卷巡礼)**: 切到 `03 光 · 平方反比衰减` 拖动灯距与色温，随后快速扫过下方 `00 宣言` 到 `04 品牌` 全五卷目录卡片。

### `ffmpeg` 压制命令（清晰且控制在 3MB 以内）

```bash
# 1. 导出高质量无损感 WebM (适合 GitHub Release / README 视频直传)
ffmpeg -i raw-capture-60fps.mp4 \
  -vf "fps=60,scale=1200:-2:flags=lanczos" \
  -c:v libvpx-vp9 -crf 28 -b:v 0 -an \
  docs/assets/visual-atlas-hero.webm

# 2. 导出高帧率优化 GIF (双 pass palettegen 避免色带与噪点)
ffmpeg -i raw-capture-60fps.mp4 \
  -vf "fps=30,scale=960:-1:flags=lanczos,palettegen=stats_mode=diff" \
  palette.png

ffmpeg -i raw-capture-60fps.mp4 -i palette.png \
  -lavfi "fps=30,scale=960:-1:flags=lanczos [x]; [x][1:v] paletteuse=dither=bayer:bayer_scale=3" \
  docs/assets/visual-atlas-hero.gif
```

上传小技巧：在 GitHub 网页端打开任意 Issue 编辑框，把 `visual-atlas-hero.webm` 或 `.mp4` 拖进输入框获取 GitHub CDN 链接，再贴回 `README.md`，加载速度和画质远超普通 GIF。
