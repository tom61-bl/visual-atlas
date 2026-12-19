import { useEffect, useState } from "react";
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
  liveHref: "./manifesto/",
  repoHref: "https://github.com/tom61-bl/visual-atlas/tree/main/apps/manifesto",
};

const SEASON_1_ISSUES: IssueVolume[] = [
  {
    num: "01",
    shortTag: "01 字",
    title: "字体志",
    englishTitle: "Type Atlas",
    accent: "#161614",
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
    accent: "#C83E2B",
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

const SEASON_2_ISSUES: IssueVolume[] = [
  {
    num: "05",
    shortTag: "05 秩序",
    title: "秩序与破格志",
    englishTitle: "Order & Rupture",
    accent: "#D13B27",
    hook: "拆掉雕花只为把秩序还给内容；网格一旦沦为牢笼，真正的生命力就从破格处诞生。",
    labs: [
      "百年海报时间轴变形器：同一场贝多芬第九交响曲海报跨越 1895–2026 五个时代，一键开启网格 X-Ray",
      "留白压力测试台：拉动留白比例与字号倍率，亲眼看传单如何蜕变为画廊海报",
      "比例 X-Ray 透视仪：叠印帕特农神庙、ISO A4 (1:√2)、浮世绘与 16:9 屏幕的黄金螺旋与网格",
    ],
    liveHref: "./order-rupture/",
    repoHref: "https://github.com/tom61-bl/visual-atlas/tree/main/apps/order-rupture",
  },
  {
    num: "06",
    shortTag: "06 风土",
    title: "风土与器物志",
    englishTitle: "East & West",
    accent: "#5B8A8A",
    hook: "中国的气韵留白、日本的侘寂与间、欧美的几何理性，三套底层美学操作系统决定了眼睛如何观看世界、器物如何面对时间。",
    labs: [
      "同物三文明切换器：茶器、庭院、书封在宋代风雅、日本侘寂与德国包豪斯间实时变形并拆解文化基因",
      "焦点透视 vs 散点透视画布：拖动西方单一灭点，对照东方长卷游目骋怀的多视角画卷",
      "时间包浆滑块 (0 → 50 年)：工业铝壳越用越旧，手工粗陶却长出开片包浆与金缮痕迹",
    ],
    liveHref: "./east-west/",
    repoHref: "https://github.com/tom61-bl/visual-atlas/tree/main/apps/east-west",
  },
  {
    num: "07",
    shortTag: "07 符号",
    title: "符号与隐喻志",
    englishTitle: "Signs & Metaphors",
    accent: "#E04F26",
    hook: "推不开的门常常源自撒谎的把手。从活化石软盘图标到 288 元矿泉水，日常器物一直在无声发送符号指令。",
    labs: [
      "诺曼门排雷盲测：四道直觉陷阱题盲测 + 一键修复 Affordance，测出你的日常防坑生存分",
      "图标演化考古滑块 (1984 → 2026)：拖动抽象度看软盘、听筒、快门、文件夹如何脱离物理原型",
      "2 元 vs 288 元矿泉水符号调音台：调动瓶型、材质、字体、留白与文案神话，实时围观感知身价飙升",
    ],
    liveHref: "./signs-metaphors/",
    repoHref: "https://github.com/tom61-bl/visual-atlas/tree/main/apps/signs-metaphors",
  },
];

const ALL_ISSUES: IssueVolume[] = [MANIFESTO_ISSUE, ...SEASON_1_ISSUES, ...SEASON_2_ISSUES];

const HUE_SPECIMENS = [
  { name: "黄 60°", hslHue: 54, oklchHue: 95 },
  { name: "绿 145°", hslHue: 142, oklchHue: 148 },
  { name: "青 195°", hslHue: 192, oklchHue: 205 },
  { name: "蓝 255°", hslHue: 232, oklchHue: 262 },
  { name: "紫 305°", hslHue: 288, oklchHue: 312 },
];

interface ArchiveAction {
  id: string;
  issue: string;
  title: string;
  note: string;
}

const ACTION_ARCHIVE_ITEMS: ArchiveAction[] = [
  {
    id: "manifesto-diff",
    issue: "ISSUE 00",
    title: "在《美的宣言》切换一次 60 分功利排版与 95 分美学排版",
    note: "体会留白与比例带来的信任感落差",
  },
  {
    id: "oklch-check",
    issue: "ISSUE 02",
    title: "用 OKLCH 检查手头项目的按钮色阶，拉平不同色相的感知亮度",
    note: "杜绝黄色刺眼、蓝色下沉的 HSL 陷阱",
  },
  {
    id: "type-measure",
    issue: "ISSUE 01",
    title: "把正在写的文档或网页正文行宽收紧到中文 28–38 字 / 英文 55–70 字符",
    note: "减少换行扫视疲劳",
  },
  {
    id: "rembrandt-lamp",
    issue: "ISSUE 03",
    title: "视频会议或自拍时把台灯移到侧前方 45° 高位，避开正面平光与底光",
    note: "用一盏灯找回立体骨相",
  },
  {
    id: "concentric-radius",
    issue: "ISSUE 04",
    title: "核对卡片嵌套圆角是否满足 R_outer = R_inner + Padding",
    note: "消除山寨界面的生硬视觉割裂",
  },
  {
    id: "grid-whitespace",
    issue: "ISSUE 05",
    title: "在《秩序与破格志》把一张传单的留白从 15% 拉到 45%，感受层级呼吸感",
    note: "留白给眼睛留出落脚点",
  },
  {
    id: "patina-time",
    issue: "ISSUE 06",
    title: "在《风土与器物志》拖动 50 年时间滑块，观察工业铝壳与粗陶茶碗如何面对衰老",
    note: "看见不同文明的时间哲学",
  },
  {
    id: "norman-door-audit",
    issue: "ISSUE 07",
    title: "通关《符号与隐喻志》诺曼门盲测，并在 288 元矿泉水调音台里拆穿溢价神话",
    note: "识别身边无声的符号指令",
  },
];

const ARCHIVE_STORAGE_KEY = "visual-atlas:portal-action-archive-v1";

type ProofTab = "oklch" | "squircle" | "light";

function loadArchiveState(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(ARCHIVE_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  return {};
}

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

  // Zine Action Archive persisted in localStorage
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(loadArchiveState);

  useEffect(() => {
    try {
      window.localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  const toggleArchiveItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetArchive = () => {
    setCheckedMap({});
  };

  const completedCount = ACTION_ARCHIVE_ITEMS.filter((item) => checkedMap[item.id]).length;
  const completedPct = Math.round((completedCount / ACTION_ARCHIVE_ITEMS.length) * 100);

  // Compute Tab 1 Swatches via @visual-atlas/visual-engine
  const swatches = HUE_SPECIMENS.map((spec) => {
    const hex = useOklchMode
      ? oklchToHex(targetOklchL, 0.145, spec.oklchHue)
      : hslToHex(spec.hslHue, 88, 50);
    const measuredOklch = hexToOklch(hex);
    const ink = pickReadableText(hex, "#161614", "#FFFFFF");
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
      {/* Subtle Fixed SVG feTurbulence Paper Grain Overlay */}
      <svg className="zine-grain-overlay" aria-hidden="true">
        <filter id="va-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#va-paper-grain)" />
      </svg>

      <AtlasShellHeader
        current="portal"
        links={{
          portal: "./",
          manifesto: "./manifesto/",
          "order-rupture": "./order-rupture/",
          "east-west": "./east-west/",
          "signs-metaphors": "./signs-metaphors/",
        }}
      />

      <main>
        {/* Spread 1: Warm Archival Paper Masthead */}
        <section className="zine-spread zine-spread--paper" aria-label="Visual Atlas 刊首与导览">
          <span className="zine-bleed-word" aria-hidden="true">
            VISUAL ATLAS
          </span>
          <div className="zine-inner hero-spread-grid">
            <div>
              <p className="portal-kicker">
                INDEPENDENT VISUAL MONOGRAPH · 00 宣言 · S1 01–04 · S2 05–07
              </p>
              <h1 className="portal-headline">把审美直觉拆成亲手可测的光学、秩序与符号</h1>
              <p className="portal-lead">
                从卷首《美的宣言》出发，第一季（01–04）拆解字形、色彩、光影与品牌几何，第二季（05–07）深入网格秩序、东西方风土器物与日常符号隐喻。全八卷开源互动，打开浏览器亲手拖动滑块验证答案。
              </p>

              <div className="portal-cta-row">
                <a href={MANIFESTO_ISSUE.liveHref} className="portal-btn-primary">
                  先读 00 《美的宣言》
                </a>
                <a href="#season-2" className="portal-btn-secondary">
                  直达第二季 05–07 新刊
                </a>
                <a href="#proof-bench" className="portal-btn-secondary">
                  3 秒实时实验台
                </a>
                <a
                  href="https://github.com/tom61-bl/visual-atlas"
                  target="_blank"
                  rel="noreferrer"
                  className="portal-btn-secondary"
                >
                  GitHub 源码
                </a>
              </div>

              <div className="portal-quick-strip" aria-label="直达全八卷在线特辑">
                {ALL_ISSUES.map((issue) => {
                  const isExternal = issue.liveHref.startsWith("http");
                  return (
                    <a
                      key={issue.num}
                      href={issue.liveHref}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="portal-quick-chip"
                    >
                      <span className="portal-quick-num">{issue.num}</span>
                      <span>{issue.title}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <figure className="specimen-polaroid" style={{ margin: 0 }}>
              <div className="specimen-plate">
                <span className="specimen-plate-stamp">SEASON 1 + SEASON 2 / 00—07</span>
                <p className="specimen-plate-quote">无用而用，为之大用。</p>
                <span className="specimen-plate-sub">
                  OKLCH · G2 SQUIRCLE · GRID X-RAY · WABI-SABI · SEMIOTICS
                </span>
              </div>
              <figcaption className="specimen-caption">
                <span>全八卷互动特辑 · 零依赖数学引擎</span>
                <span className="specimen-caption-hand">编辑批注：别背口诀，动手拉滑块</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Spread 2: Full-Bleed Deep Pine Optical Proof Bench */}
        <section
          id="proof-bench"
          className="zine-spread zine-spread--pine"
          aria-label="3秒视觉引擎实验台"
        >
          <span className="zine-bleed-word" aria-hidden="true">
            OPTICS LAB
          </span>
          <div className="zine-inner">
            <div className="spread-head">
              <div>
                <p className="section-eyebrow">LIVE PROOF BENCH · @VISUAL-ATLAS/VISUAL-ENGINE</p>
                <h2 className="section-title">3 秒实测：色彩、曲率与光照物理</h2>
                <p className="section-sub">
                  以下三组实时实验直接调用开源核心引擎计算，所有读数均可单测复现。
                </p>
              </div>
              <div className="zine-marginalia">
                <svg className="zine-hand-arrow" viewBox="0 0 42 24" aria-hidden="true">
                  <path d="M2 6 C14 4, 24 10, 36 18 M30 18 L37 18 L35 11" />
                </svg>
                <span>先点一下黄色和蓝色，看 HSL 怎么翻车</span>
              </div>
            </div>

            <div className="proof-bench">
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
                            stroke="rgba(22,22,20,0.08)"
                            strokeWidth="0.75"
                          />
                        </pattern>
                      </defs>
                      <rect width="220" height="204" fill="url(#va-grid)" />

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
                        fontFamily="JetBrains Mono, monospace"
                      >
                        切线起点
                      </text>

                      <path
                        d={g1Path}
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="1.6"
                        strokeDasharray="4 3"
                      />
                      <path
                        d={g2Path}
                        fill="rgba(200, 62, 43, 0.08)"
                        stroke="#C83E2B"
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
                <div className="proof-body" role="tabpanel">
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
                          width: 76,
                          height: 76,
                          borderRadius: "50%",
                          background: `radial-gradient(circle at 32% 30%, ${lightHex} 0%, rgba(210,185,140,${Math.min(0.95, falloff.relativeIntensity * 0.9 + 0.12)}) 42%, rgba(28,26,24,${Math.max(0.88, 1 - fillPower / 180)}) 78%, #070809 100%)`,
                          boxShadow: "0 12px 24px rgba(0, 0, 0, 0.75)",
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
            </div>
          </div>
        </section>

        {/* Spread 3: Warm Paper Eight-Volume Curatorial Monograph Index (00 + Season 1 + Season 2) */}
        <section
          id="issues"
          className="zine-spread zine-spread--paper"
          aria-label="Visual Atlas 全八卷特辑总录"
        >
          <span className="zine-bleed-word" aria-hidden="true">
            00—07
          </span>
          <div className="zine-inner">
            <div className="spread-head">
              <div>
                <p className="section-eyebrow">CURATORIAL INDEX · EIGHT INTERACTIVE VOLUMES</p>
                <h2 className="section-title">全八卷特辑总录</h2>
                <p className="section-sub">
                  卷首 00 宣言定调审美原点，第一季（01–04）拆解视觉工程，第二季（05–07）贯通秩序、风土与日常符号。
                </p>
              </div>
              <div className="zine-marginalia">
                <span>推荐阅读路径：00 → S1 (01–04) → S2 (05–07)</span>
              </div>
            </div>

            <article className="manifesto-broadsheet">
              <div>
                <div className="issue-top">
                  <span className="issue-num-badge" style={{ color: MANIFESTO_ISSUE.accent }}>
                    META-ISSUE {MANIFESTO_ISSUE.num} · {MANIFESTO_ISSUE.shortTag}
                  </span>
                  <span className="issue-en">{MANIFESTO_ISSUE.englishTitle}</span>
                </div>
                <h3 className="manifesto-title">
                  {MANIFESTO_ISSUE.title}：无用而用，为之大用
                </h3>
                <p className="issue-hook">{MANIFESTO_ISSUE.hook}</p>
                <div className="issue-actions">
                  <a href={MANIFESTO_ISSUE.liveHref} className="issue-link-live">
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
              <div>
                <ul className="issue-labs">
                  {MANIFESTO_ISSUE.labs.map((lab) => (
                    <li key={lab}>{lab}</li>
                  ))}
                </ul>
              </div>
            </article>

            <div id="season-1" className="season-block season-block--first">
              <div className="season-header">
                <div className="season-header-left">
                  <span className="season-badge">SEASON 1 · 01–04</span>
                  <h3 className="season-title">第一季 · 视觉工程四卷（字、色、光、品牌）</h3>
                </div>
                <p className="season-dek">从微观字形与感知色彩，到光学物理与工业级曲率几何</p>
              </div>

              <div className="editorial-issue-list">
                {SEASON_1_ISSUES.map((issue) => (
                  <article
                    key={issue.num}
                    className="editorial-issue-entry"
                    style={{ borderTopColor: issue.accent }}
                  >
                    <div>
                      <div className="issue-top">
                        <span className="issue-num-badge" style={{ color: issue.accent }}>
                          ISSUE {issue.num} · {issue.shortTag}
                        </span>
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
            </div>

            <div id="season-2" className="season-block">
              <div className="season-header">
                <div className="season-header-left">
                  <span className="season-badge season-badge--s2">SEASON 2 · 05–07 · NEW</span>
                  <h3 className="season-title">第二季 · 秩序、风土与符号三卷</h3>
                </div>
                <p className="season-dek">从现代主义网格与跨文明审美系统，直击日常器物与隐喻解码</p>
              </div>

              <div className="editorial-issue-list editorial-issue-list--s2">
                {SEASON_2_ISSUES.map((issue) => (
                  <article
                    key={issue.num}
                    className="editorial-issue-entry"
                    style={{ borderTopColor: issue.accent }}
                  >
                    <div>
                      <div className="issue-top">
                        <span className="issue-num-badge" style={{ color: issue.accent }}>
                          ISSUE {issue.num} · {issue.shortTag}
                        </span>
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
                      <a href={issue.liveHref} className="issue-link-live">
                        阅读本卷特辑
                      </a>
                      <a
                        href={issue.repoHref}
                        target="_blank"
                        rel="noreferrer"
                        className="issue-link-repo"
                      >
                        查看源码目录
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Spread 4: Deep Slate Shared Engine & Vote */}
        <section className="zine-spread zine-spread--slate" aria-label="底层计算引擎与下一期投票">
          <span className="zine-bleed-word" aria-hidden="true">
            ENGINE
          </span>
          <div className="zine-inner">
            <div className="spread-head">
              <div>
                <p className="section-eyebrow">OPEN-SOURCE INFRASTRUCTURE · MONOREPO</p>
                <h2 className="section-title">共享计算与校验基础设施</h2>
                <p className="section-sub">零运行时黑盒依赖，所有公式均可单测复现。</p>
              </div>
            </div>

            <div className="arch-columns">
              <div className="arch-column">
                <div className="arch-pkg">@visual-atlas/visual-engine</div>
                <p className="arch-desc">
                  纯 TypeScript 视觉数学库：覆盖 sRGB / CIELAB / OKLCH 感知色彩空间转换、WCAG 2.2
                  与 APCA 对比度、可变字体轴约束、平方反比光照衰减及 G2 超椭圆连续曲率路径生成。
                </p>
              </div>
              <div className="arch-column">
                <div className="arch-pkg">@visual-atlas/content-schema</div>
                <p className="arch-desc">
                  结构化章节与学术出处校验器：强制每一卷特辑的核心论断绑定 W3C、CIE、Albers
                  基金会等一手标准文献，在 CI 中自动拦截无出处内容。
                </p>
              </div>
              <div className="arch-column">
                <div className="arch-pkg">@visual-atlas/design-system</div>
                <p className="arch-desc">
                  跨卷共享编辑部组件与设计令牌：包含全八卷统一导航栏（00–07）、实时无障碍对比度徽章、双栏对照实验台与可追溯文献面板。
                </p>
              </div>
            </div>

            <div className="vote-banner" aria-label="第三季特辑投票">
              <div>
                <h3 style={{ margin: 0, fontFamily: "var(--va-font-display)", fontSize: "1.45rem" }}>
                  第三季你想拆解什么？参与 Season 3 选题投票
                </h3>
                <div className="vote-candidates">
                  <span className="vote-pill">08 动效志 · Motion &amp; Spring</span>
                  <span className="vote-pill">09 空间与建筑 · Space &amp; Architecture</span>
                  <span className="vote-pill">10 声音与触感 · Sound &amp; Haptics</span>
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
            </div>
          </div>
        </section>

        {/* Spread 5: Warm Paper Zine Action Archive (localStorage Reading Passport) */}
        <section
          className="zine-spread zine-spread--paper"
          aria-label="行动档案馆与阅读护照"
        >
          <span className="zine-bleed-word" aria-hidden="true">
            ARCHIVE
          </span>
          <div className="zine-inner">
            <div className="spread-head">
              <div>
                <p className="section-eyebrow">ZINE ACTION ARCHIVE · LOCALSTORAGE PASSPORT</p>
                <h2 className="section-title">行动档案馆 · 阅读护照</h2>
                <p className="section-sub">
                  审美训练靠手不靠背诵。每在真实工作或生活里落地一项，就在这里盖章归档（自动保存在本地浏览器）。
                </p>
              </div>
              <div className="zine-marginalia">
                <span>进度自动存入 localStorage</span>
              </div>
            </div>

            <div className="archive-grid">
              <ul className="archive-list">
                {ACTION_ARCHIVE_ITEMS.map((item) => {
                  const done = Boolean(checkedMap[item.id]);
                  return (
                    <li key={item.id} className="archive-item">
                      <label className="archive-label">
                        <input
                          type="checkbox"
                          className="archive-checkbox"
                          checked={done}
                          onChange={() => toggleArchiveItem(item.id)}
                        />
                        <span>
                          <span className="archive-item-title" data-done={String(done)}>
                            {item.title}
                          </span>
                          <span className="archive-item-meta">
                            {item.issue} · {item.note}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <aside className="archive-passport-card" aria-label="行动归档进度卡">
                <div className="issue-en">READER PASSPORT STAMP</div>
                <div className="passport-count">
                  {completedCount} / {ACTION_ARCHIVE_ITEMS.length}
                </div>
                <div className="passport-track" aria-hidden="true">
                  <div className="passport-fill" style={{ width: `${completedPct}%` }} />
                </div>
                <p style={{ margin: "0.4rem 0 0", fontSize: "0.84rem", color: "var(--va-ink-muted)" }}>
                  {completedCount === ACTION_ARCHIVE_ITEMS.length
                    ? `全部 ${ACTION_ARCHIVE_ITEMS.length} 项视觉实验已归档完成，像素眼已就绪。`
                    : `已完成 ${completedPct}%，挑一项顺手在今天的项目里试试。`}
                </p>
                <button type="button" className="passport-reset" onClick={resetArchive}>
                  重置归档记录
                </button>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <SourcePanel
        chapter="Visual Atlas 全八卷美学、光学、秩序与符号基准"
        updated="2026-12-19"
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
