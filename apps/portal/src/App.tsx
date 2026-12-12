import { useState } from "react";
import { AtlasShellHeader, SourcePanel } from "@visual-atlas/design-system";
import {
  buildRoundedRectPath,
  buildSquirclePath,
  computeInverseSquareFalloff,
  computeLightingRatio,
  evaluateContrast,
  hexToOklch,
  hslToHex,
  kelvinToHex,
  measureCornerDeviation,
  oklchToHex,
  pickReadableText,
} from "@visual-atlas/visual-engine";

interface IssueVolume {
  num: string;
  shortTag: string;
  title: string;
  englishTitle: string;
  accent: string;
  hook: string;
  labs: string[];
  liveHref: string;
  repoHref: string;
}

const MANIFESTO_ISSUE: IssueVolume = {
  num: "00",
  shortTag: "00 宣言",
  title: "美的宣言",
  englishTitle: "Manifesto of Beauty",
  accent: "#C83E2B",
  hook: "无用而用，为之大用。功利算计只能做完 60 分的及格线，唯有看似无用的审美克制、留白与比例感，才能拉开十倍产品差距。",
  labs: [
    "中西古今美学坐标谱：并排对照庄子、宗白华、柏拉图、康德与 Dieter Rams 的审美尺度",
    "无用之用反差实验：一键切换 60 分功利排版与比例美学版本，亲眼感受秩序带来的信任感",
    "Visual Atlas 全刊总录与个人美的宣言卡一键生成",
  ],
  liveHref: "https://tom61-bl.github.io/visual-atlas/manifesto/",
  repoHref: "https://github.com/tom61-bl/visual-atlas/tree/main/apps/manifesto",
};

const TETRALOGY_ISSUES: IssueVolume[] = [
  {
    num: "01",
    shortTag: "01 字",
    title: "字体志",
    englishTitle: "Type Atlas",
    accent: "#141517",
    hook: "宋体横画末端的顿角是雕版刻刀留下的刹车痕；一份严肃契约套上圆体字，信任感在半秒内归零。",
    labs: [
      "字形解剖放大镜：中宫红框、衬脚切线与视觉重心十字线实时透视",
      "违和感喜剧实验室：离婚协议与主厨菜单一键错配字形气质",
      "中西混排节奏尺：测试行宽字数、字重轴与层级比例",
    ],
    liveHref: "https://tom61-bl.github.io/font-magazine-v1/",
    repoHref: "https://github.com/tom61-bl/font-magazine-v1",
  },
  {
    num: "02",
    shortTag: "02 色",
    title: "色彩志",
    englishTitle: "Color Atlas",
    accent: "#1D4ED8",
    hook: "色卡上惊艳的配色一放进界面就发脏？脱离面积比例、邻近底色与人眼感知亮度谈配色，全是纸上谈兵。",
    labs: [
      "OKLCH vs HSL 亮度失真实验：揭开同为 50% 亮度却刺眼或发闷的真相",
      "配色一键上墙：在艺术展海报、精品咖啡包装与移动界面上实时验色",
      "WCAG 2.2 与 APCA 感知对比度双指标即时预警",
    ],
    liveHref: "https://tom61-bl.github.io/color-atlas/",
    repoHref: "https://github.com/tom61-bl/color-atlas",
  },
  {
    num: "03",
    shortTag: "03 光",
    title: "光影志",
    englishTitle: "Light & Shadow",
    accent: "#9A6B25",
    hook: "人眼从未见过物体本身，只见过它弹回视网膜的光。正面闪光把鼻梁拍平，一盏 45° 侧光就能救回立体骨相。",
    labs: [
      "光源尺寸与本影半影几何：拉动柔光箱面积观察硬影如何化为奶油柔影",
      "一盏台灯拯救烂自拍：对比证件照平光、恐怖底光与伦勃朗三角光",
      "2000K–10000K 色温色度与平方反比光强衰减测量",
    ],
    liveHref: "https://tom61-bl.github.io/light-shadow/",
    repoHref: "https://github.com/tom61-bl/light-shadow",
  },
  {
    num: "04",
    shortTag: "04 品牌",
    title: "品牌美学语言解剖",
    englishTitle: "Brand Anatomy",
    accent: "#C83228",
    hook: "山寨界面一眼假，病根藏在圆规画出的生硬圆角、失配的内外嵌套间距与脏灰暗色背景里。",
    labs: [
      "真蓝图 SVG 工程透视：在 Apple、Linear、Braun 标本卡上叠印曲率与像素标尺",
      "像素眼 A/B 真盲测计分：隐去品牌标签盲选真伪，揭晓工程级差距",
      "同心圆角几何公式校验：外圆角 R_outer = R_inner + Padding",
    ],
    liveHref: "https://tom61-bl.github.io/brand-aesthetics-deconstruction/",
    repoHref: "https://github.com/tom61-bl/brand-aesthetics-deconstruction",
  },
];

const HUE_SPECIMENS = [
  { name: "黄 60°", hslHue: 54, oklchHue: 95 },
  { name: "绿 145°", hslHue: 142, oklchHue: 148 },
  { name: "青 195°", hslHue: 192, oklchHue: 205 },
  { name: "蓝 255°", hslHue: 232, oklchHue: 262 },
  { name: "紫 305°", hslHue: 288, oklchHue: 312 },
];

type ProofTab = "oklch" | "squircle" | "light";

export default function App() {
  const [activeTab, setActiveTab] = useState<ProofTab>("oklch");

  // Tab 1: OKLCH vs HSL Perceptual Lightness state
  const [useOklchMode, setUseOklchMode] = useState(false);
  const [targetOklchL, setTargetOklchL] = useState(0.66);

  // Tab 2: G2 Superellipse vs G1 Circle state
  const [cornerRadius, setCornerRadius] = useState(68);
  const [exponent, setExponent] = useState(4.5);

  // Tab 3: Light Inverse-Square Falloff & Ratio state
  const [distanceM, setDistanceM] = useState(1.6);
  const [fillPower, setFillPower] = useState(25);
  const [kelvin, setKelvin] = useState(3800);

  // Compute Tab 1 Swatches via @visual-atlas/visual-engine
  const swatches = HUE_SPECIMENS.map((spec) => {
    const hex = useOklchMode
      ? oklchToHex(targetOklchL, 0.145, spec.oklchHue)
      : hslToHex(spec.hslHue, 88, 50);
    const measuredOklch = hexToOklch(hex);
    const ink = pickReadableText(hex, "#141517", "#FFFFFF");
    const contrast = evaluateContrast(ink, hex);
    return {
      ...spec,
      hex,
      ink,
      measuredL: measuredOklch.l,
      ratio: contrast.ratio,
    };
  });

  const maxL = Math.max(...swatches.map((s) => s.measuredL));
  const minL = Math.min(...swatches.map((s) => s.measuredL));
  const spreadPercent = Math.round((maxL - minL) * 100);

  // Compute Tab 2 G2 Squircle vs Standard Circle paths
  const boxSize = 168;
  const boxX = 24;
  const boxY = 18;
  const g1Path = buildRoundedRectPath({
    x: boxX,
    y: boxY,
    width: boxSize,
    height: boxSize,
    radius: cornerRadius,
  });
  const g2Path = buildSquirclePath({
    x: boxX,
    y: boxY,
    width: boxSize,
    height: boxSize,
    radius: cornerRadius,
    exponent,
    samplesPerCorner: 28,
  });
  const cornerMetrics = measureCornerDeviation(cornerRadius, exponent);

  // Compute Tab 3 Light Physics
  const falloff = computeInverseSquareFalloff(distanceM, 1);
  const ratio = computeLightingRatio(100, fillPower);
  const lightHex = kelvinToHex(kelvin);
  const moodLabel: Record<typeof ratio.mood, string> = {
    "high-key": "柔和高调",
    balanced: "立体均衡",
    dramatic: "戏剧反差",
    chiaroscuro: "伦勃朗暗调",
  };

  return (
    <div className="portal-shell">
      <AtlasShellHeader current="portal" />

      <main className="portal-main">
        <section className="portal-hero" aria-label="Visual Atlas 核心介绍与实时实验台">
          <div>
            <p className="portal-kicker">
              开源互动视觉美学五卷本 · 00 宣言 · 01 字 · 02 色 · 03 光 · 04 品牌
            </p>
            <h1 className="portal-headline">
              把审美直觉拆成亲手可测的光学与几何
            </h1>
            <p className="portal-lead">
              从卷首《美的宣言》追问「无用而用，为之大用」出发，到字形、色彩、布光与品牌几何四卷实战。为什么两个亮度同为 50% 的按钮摆在一起像设计事故？为什么山寨圆角在反光边缘断了腰？打开浏览器，亲手拖动滑块验证答案。
            </p>

            <div className="portal-cta-row">
              <a
                href={MANIFESTO_ISSUE.liveHref}
                target="_blank"
                rel="noreferrer"
                className="portal-btn-primary"
              >
                先读 00 《美的宣言》
              </a>
              <a href="#issues" className="portal-btn-secondary">
                浏览全五卷互动特辑
              </a>
              <a
                href="https://github.com/tom61-bl/visual-atlas"
                target="_blank"
                rel="noreferrer"
                className="portal-btn-secondary"
              >
                GitHub 源码与引擎
              </a>
            </div>

            <div className="portal-quick-strip" aria-label="直达全五卷在线特辑">
              {[MANIFESTO_ISSUE, ...TETRALOGY_ISSUES].map((issue) => (
                <a
                  key={issue.num}
                  href={issue.liveHref}
                  target="_blank"
                  rel="noreferrer"
                  className="portal-quick-chip"
                >
                  <span className="portal-quick-num">{issue.num}</span>
                  <span>{issue.title}</span>
                </a>
              ))}
            </div>
          </div>

          <section className="proof-bench" aria-label="3秒视觉引擎实验台">
            <div className="proof-tabs" role="tablist" aria-label="切换引擎实验">
              <button
                type="button"
                role="tab"
                className="proof-tab"
                aria-selected={activeTab === "oklch"}
                onClick={() => setActiveTab("oklch")}
              >
                02 色 · OKLCH 亮度失真
              </button>
              <button
                type="button"
                role="tab"
                className="proof-tab"
                aria-selected={activeTab === "squircle"}
                onClick={() => setActiveTab("squircle")}
              >
                04 品牌 · G2 连续曲率
              </button>
              <button
                type="button"
                role="tab"
                className="proof-tab"
                aria-selected={activeTab === "light"}
                onClick={() => setActiveTab("light")}
              >
                03 光 · 平方反比衰减
              </button>
            </div>

            {activeTab === "oklch" && (
              <div className="proof-body" role="tabpanel">
                <div className="proof-toolbar">
                  <p className="proof-caption">
                    {useOklchMode
                      ? `已切至 OKLCH 统一感知亮度：五色感知亮度差压至 ${spreadPercent}%`
                      : `当前为 HSL 固定 L=50%：黄色刺眼、蓝色下沉，感知亮度落差高达 ${spreadPercent}%`}
                  </p>
                  <button
                    type="button"
                    className="proof-toggle-btn"
                    data-active={String(useOklchMode)}
                    onClick={() => setUseOklchMode((prev) => !prev)}
                  >
                    {useOklchMode ? "切回 HSL L=50% 看翻车" : "一键切到 OKLCH 拉平亮度"}
                  </button>
                </div>

                <div className="swatch-matrix">
                  {swatches.map((s) => (
                    <div
                      key={s.name}
                      className="swatch-cell"
                      style={{ background: s.hex, color: s.ink }}
                    >
                      <span className="swatch-name">{s.name}</span>
                      <div className="swatch-meta">
                        <div>{s.hex}</div>
                        <div>{s.ratio.toFixed(1)}:1</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lightness-meter-row" aria-label="各色相实测人眼感知亮度">
                  {swatches.map((s) => (
                    <div key={s.name} className="lightness-bar-wrap">
                      <div>L {Math.round(s.measuredL * 100)}%</div>
                      <div className="lightness-track">
                        <div
                          className="lightness-fill"
                          style={{ width: `${Math.round(s.measuredL * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="control-grid">
                  <label className="control-label">
                    <span>
                      OKLCH 目标感知亮度：<strong>{Math.round(targetOklchL * 100)}%</strong>
                    </span>
                    <input
                      type="range"
                      min={0.45}
                      max={0.82}
                      step={0.01}
                      value={targetOklchL}
                      onChange={(e) => {
                        setTargetOklchL(Number(e.target.value));
                        setUseOklchMode(true);
                      }}
                    />
                  </label>
                </div>
              </div>
            )}

            {activeTab === "squircle" && (
              <div className="proof-body" role="tabpanel">
                <div className="proof-toolbar">
                  <p className="proof-caption">
                    红色实线为超椭圆连续曲率路径，蓝色虚线为传统 CSS 圆规圆角（G1 切线突变）。
                  </p>
                </div>

                <div className="blueprint-stage">
                  <svg
                    viewBox="0 0 220 204"
                    className="blueprint-svg"
                    role="img"
                    aria-label="G2 连续曲率超椭圆与 G1 标准圆规圆角工程对比图"
                  >
                    <defs>
                      <pattern id="va-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path
                          d="M 16 0 L 0 0 0 16"
                          fill="none"
                          stroke="rgba(20,21,23,0.07)"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect width="220" height="204" fill="url(#va-grid)" />

                    {/* Tangent Entry Guide Line */}
                    <line
                      x1={boxX + boxSize - cornerRadius}
                      y1={6}
                      x2={boxX + boxSize - cornerRadius}
                      y2={boxY + cornerRadius}
                      stroke="rgba(29, 78, 216, 0.45)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={boxX + boxSize - cornerRadius}
                      cy={boxY}
                      r="3"
                      fill="#1D4ED8"
                    />
                    <text
                      x={Math.max(8, boxX + boxSize - cornerRadius - 42)}
                      y={13}
                      fontSize="9.5"
                      fill="#1D4ED8"
                      fontFamily="ui-monospace, monospace"
                    >
                      切线起点
                    </text>

                    {/* G1 Standard Circular Rounded Rect */}
                    <path
                      d={g1Path}
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />

                    {/* G2 Continuous Superellipse Squircle */}
                    <path
                      d={g2Path}
                      fill="rgba(200, 50, 40, 0.06)"
                      stroke="#C83228"
                      strokeWidth="2.2"
                    />
                  </svg>

                  <div className="blueprint-readouts">
                    <div className="readout-box">
                      <div className="readout-label">连续性等级</div>
                      <div className="readout-val">
                        {cornerMetrics.continuity === "G2"
                          ? "G2 曲率连续 (κ₀ = 0)"
                          : "G1 曲率跳变 (圆规弧)"}
                      </div>
                    </div>
                    <div className="readout-box">
                      <div className="readout-label">直线衔接处曲率 κ₀</div>
                      <div className="readout-val">
                        {cornerMetrics.entryCurvature.toFixed(4)} /px
                      </div>
                    </div>
                    <div className="readout-box">
                      <div className="readout-label">45° 肩部外扩偏移量</div>
                      <div className="readout-val">
                        +{cornerMetrics.diagonalApexDeltaPx.toFixed(2)} px
                      </div>
                    </div>
                  </div>
                </div>

                <div className="control-grid">
                  <label className="control-label">
                    <span>
                      超椭圆指数 n：<strong>{exponent.toFixed(1)}</strong>（2.0 为圆规弧）
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={6}
                      step={0.1}
                      value={exponent}
                      onChange={(e) => setExponent(Number(e.target.value))}
                    />
                  </label>
                  <label className="control-label">
                    <span>
                      圆角半径 R：<strong>{cornerRadius} px</strong>
                    </span>
                    <input
                      type="range"
                      min={28}
                      max={82}
                      step={2}
                      value={cornerRadius}
                      onChange={(e) => setCornerRadius(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>
            )}

            {activeTab === "light" && (
              <div className="proof-body proof-body-dark" role="tabpanel">
                <div className="proof-toolbar">
                  <p className="proof-caption">
                    灯距翻倍时照度跌至四分之一（损失 2 档曝光），辅光比例决定面部暗部戏剧张力。
                  </p>
                </div>

                <div className="darkroom-stage">
                  <div className="darkroom-orb-frame">
                    <div
                      aria-label="实时光照球体标本"
                      style={{
                        width: 74,
                        height: 74,
                        borderRadius: "50%",
                        background: `radial-gradient(circle at 32% 30%, ${lightHex} 0%, rgba(210,185,140,${Math.min(0.95, falloff.relativeIntensity * 0.9 + 0.12)}) 42%, rgba(28,26,24,${Math.max(0.88, 1 - fillPower / 180)}) 78%, #070809 100%)`,
                        boxShadow: `0 12px 24px rgba(0, 0, 0, 0.75)`,
                      }}
                    />
                  </div>

                  <div className="darkroom-metrics">
                    <div className="darkroom-stat">
                      <div className="darkroom-stat-label">有效照度 (1/d²)</div>
                      <div className="darkroom-stat-val">{falloff.percentOfReference}%</div>
                    </div>
                    <div className="darkroom-stat">
                      <div className="darkroom-stat-label">曝光衰减档位</div>
                      <div className="darkroom-stat-val">
                        {falloff.stopsDelta > 0 ? `+${falloff.stopsDelta}` : falloff.stopsDelta} 档
                      </div>
                    </div>
                    <div className="darkroom-stat">
                      <div className="darkroom-stat-label">主辅光比 Key:Fill</div>
                      <div className="darkroom-stat-val">{ratio.label}</div>
                    </div>
                    <div className="darkroom-stat">
                      <div className="darkroom-stat-label">影调气质 · {kelvin}K</div>
                      <div className="darkroom-stat-val">{moodLabel[ratio.mood]}</div>
                    </div>
                  </div>
                </div>

                <div className="control-grid">
                  <label className="control-label">
                    <span>
                      主光距离 d：<strong>{distanceM.toFixed(1)} m</strong>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={0.1}
                      value={distanceM}
                      onChange={(e) => setDistanceM(Number(e.target.value))}
                    />
                  </label>
                  <label className="control-label">
                    <span>
                      辅光强度 Fill：<strong>{fillPower}%</strong>
                    </span>
                    <input
                      type="range"
                      min={8}
                      max={90}
                      step={2}
                      value={fillPower}
                      onChange={(e) => setFillPower(Number(e.target.value))}
                    />
                  </label>
                  <label className="control-label">
                    <span>
                      光源色温：<strong>{kelvin}K</strong>
                    </span>
                    <input
                      type="range"
                      min={2200}
                      max={9000}
                      step={200}
                      value={kelvin}
                      onChange={(e) => setKelvin(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>
            )}
          </section>
        </section>

        {/* Five-Part Index: Issue 00 Opening Manifesto + Issues 01-04 */}
        <section id="issues" aria-label="Visual Atlas 五卷特辑总录">
          <div className="section-header">
            <h2 className="section-title">全五卷特辑总录</h2>
            <p className="section-sub">卷首 00 宣言定调审美底层逻辑，01 至 04 四卷逐层拆解视觉工程</p>
          </div>

          <article
            className="issue-card manifesto-feature"
            style={{ borderTop: `4px solid ${MANIFESTO_ISSUE.accent}` }}
          >
            <div className="manifesto-feature-body">
              <div>
                <div className="issue-top">
                  <span className="issue-num">
                    META-ISSUE {MANIFESTO_ISSUE.num} · {MANIFESTO_ISSUE.shortTag}
                  </span>
                  <span className="issue-en">{MANIFESTO_ISSUE.englishTitle}</span>
                </div>
                <h3 className="issue-title manifesto-title">
                  {MANIFESTO_ISSUE.title}：无用而用，为之大用
                </h3>
                <p className="issue-hook">{MANIFESTO_ISSUE.hook}</p>
              </div>
              <div>
                <ul className="issue-labs manifesto-labs">
                  {MANIFESTO_ISSUE.labs.map((lab) => (
                    <li key={lab}>{lab}</li>
                  ))}
                </ul>
                <div className="issue-actions">
                  <a
                    href={MANIFESTO_ISSUE.liveHref}
                    target="_blank"
                    rel="noreferrer"
                    className="issue-link-live"
                  >
                    阅读卷首宣言
                  </a>
                  <a
                    href={MANIFESTO_ISSUE.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="issue-link-repo"
                  >
                    查看源码目录
                  </a>
                </div>
              </div>
            </div>
          </article>

          <div className="tetralogy-grid">
            {TETRALOGY_ISSUES.map((issue) => (
              <article
                key={issue.num}
                className="issue-card"
                style={{ borderTop: `3px solid ${issue.accent}` }}
              >
                <div>
                  <div className="issue-top">
                    <span className="issue-num">ISSUE {issue.num} · {issue.shortTag}</span>
                    <span className="issue-en">{issue.englishTitle}</span>
                  </div>
                  <h3 className="issue-title">{issue.title}</h3>
                  <p className="issue-hook">{issue.hook}</p>
                  <ul className="issue-labs">
                    {issue.labs.map((lab) => (
                      <li key={lab}>{lab}</li>
                    ))}
                  </ul>
                </div>

                <div className="issue-actions">
                  <a
                    href={issue.liveHref}
                    target="_blank"
                    rel="noreferrer"
                    className="issue-link-live"
                  >
                    打开在线特辑
                  </a>
                  <a
                    href={issue.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="issue-link-repo"
                  >
                    查看仓库源码
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Monorepo Shared Engine Architecture */}
        <section aria-label="底层计算引擎与架构">
          <div className="section-header">
            <h2 className="section-title">共享计算与校验基础设施</h2>
            <p className="section-sub">零运行时黑盒依赖，所有公式均可单测复现</p>
          </div>

          <div className="arch-grid">
            <div className="arch-card">
              <div className="arch-pkg">@visual-atlas/visual-engine</div>
              <p className="arch-desc">
                纯 TypeScript 视觉数学库：覆盖 sRGB / CIELAB / OKLCH 感知色彩空间转换、WCAG 2.2 与 APCA 对比度、可变字体轴约束、平方反比光照衰减及 G2 超椭圆连续曲率路径生成。
              </p>
            </div>
            <div className="arch-card">
              <div className="arch-pkg">@visual-atlas/content-schema</div>
              <p className="arch-desc">
                结构化章节与学术出处校验器：强制每一卷特辑的核心论断绑定 W3C、CIE、Albers 基金会等一手标准文献，在 CI 中自动拦截无出处内容。
              </p>
            </div>
            <div className="arch-card">
              <div className="arch-pkg">@visual-atlas/design-system</div>
              <p className="arch-desc">
                跨卷共享编辑部组件与设计令牌：包含五卷统一导航栏、实时无障碍对比度徽章、双栏对照实验台与可追溯文献面板。
              </p>
            </div>
          </div>
        </section>

        {/* Vote for Issue 05 Callout */}
        <section className="vote-banner" aria-label="下一期特辑投票">
          <div>
            <h2 style={{ margin: 0, fontSize: "1.15rem" }}>
              下一卷你想拆解什么？参与 Issue 05 选题投票
            </h2>
            <div className="vote-candidates">
              <span className="vote-pill">05 版式志 · Layout &amp; Grid</span>
              <span className="vote-pill">06 构图志 · Composition</span>
              <span className="vote-pill">07 动效志 · Motion &amp; Spring</span>
            </div>
          </div>
          <a
            href="https://github.com/tom61-bl/visual-atlas/issues/new?template=vote-next-issue.yml"
            target="_blank"
            rel="noreferrer"
            className="portal-btn-primary"
          >
            前往 GitHub 投票提名
          </a>
        </section>
      </main>

      <SourcePanel
        chapter="Visual Atlas 五卷本美学、光学与几何基准"
        updated="2026-12-12"
        sources={[
          {
            label: "Björn Ottosson: A perceptual color space for image processing (Oklab / OKLCH)",
            href: "https://bottosson.github.io/posts/oklab/",
          },
          {
            label: "W3C WCAG 2.2 Contrast (Minimum) & Relative Luminance",
            href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
          },
          {
            label: "W3C Requirements for Chinese Text Layout (CLREQ 中文排版需求)",
            href: "https://www.w3.org/TR/clreq/",
          },
          {
            label: "W3C CSS Backgrounds and Borders Level 4: corner-shape superellipse",
            href: "https://www.w3.org/TR/css-backgrounds-4/",
          },
          {
            label: "CIE Correlated Color Temperature & Illuminants",
            href: "https://cie.co.at/eilvterm/17-23-068",
          },
        ]}
      />
    </div>
  );
}
