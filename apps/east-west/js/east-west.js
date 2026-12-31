(() => {
  "use strict";

  /* ==========================================================================
     1. INTERACTIVE LAB 01: Same Object × Three Civilizations Switcher
     ========================================================================== */
  const TRIAD_DATA = {
    teaware: {
      label: "茶器",
      song: {
        civLabel: "宋代风雅",
        tag: "CHINA CELADON OS",
        title: "北宋莲花式天青温碗",
        subtitle: "雨过天青的克制曲线与莲瓣收口",
        voidHud: "留白重心：上方天光 58%",
        dna: [
          { k: "形制比例", v: "口沿外撇如十瓣仰莲，高足收束出轻盈悬浮感，全身不着一丝彩绘。" },
          { k: "材质肌理", v: "天青釉层含玛瑙末，呈现半失透玉质感，微光下泛起柔和青灰。" },
          { k: "空间意图", v: "器身占画面下三分，上方大片空白留给茶烟与视线缓缓上升。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="宋代天青莲花温碗与留白重心示意">
            <defs>
              <linearGradient id="songGlaze" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#87B1B1"/>
                <stop offset="52%" stop-color="#5B8A8A"/>
                <stop offset="100%" stop-color="#3F6666"/>
              </linearGradient>
              <radialGradient id="songHalo" cx="52%" cy="32%" r="48%">
                <stop offset="0%" stop-color="rgba(91,138,138,0.16)"/>
                <stop offset="100%" stop-color="rgba(91,138,138,0)"/>
              </radialGradient>
            </defs>
            <rect width="640" height="380" fill="#F2EFE9"/>
            <rect width="640" height="380" fill="url(#songHalo)"/>
            <!-- Subtle axis & void center -->
            <line x1="320" y1="24" x2="320" y2="356" stroke="rgba(91,138,138,0.28)" stroke-dasharray="4 4"/>
            <circle cx="388" cy="102" r="26" fill="none" stroke="#5B8A8A" stroke-width="1" stroke-dasharray="3 3"/>
            <line x1="382" y1="102" x2="394" y2="102" stroke="#5B8A8A" stroke-width="1"/>
            <line x1="388" y1="96" x2="388" y2="108" stroke="#5B8A8A" stroke-width="1"/>
            <text x="422" y="106" fill="#5B8A8A" font-size="11" font-family="JetBrains Mono, monospace">VOID CENTER · 气韵留白</text>
            <!-- Tea steam wisps -->
            <path d="M 306 164 C 296 134, 326 116, 314 82" fill="none" stroke="#5B8A8A" stroke-width="1.2" opacity="0.45"/>
            <path d="M 332 162 C 344 132, 318 112, 336 74" fill="none" stroke="#5B8A8A" stroke-width="1" opacity="0.3"/>
            <!-- Soft shadow -->
            <ellipse cx="320" cy="316" rx="92" ry="12" fill="rgba(26,29,27,0.1)"/>
            <!-- Lotus Celadon Bowl -->
            <path d="M 206 196 Q 232 184 262 192 Q 290 182 320 190 Q 350 182 378 192 Q 408 184 434 196 C 424 252, 392 288, 358 294 L 282 294 C 248 288, 216 252, 206 196 Z" fill="url(#songGlaze)" stroke="#2F4F4F" stroke-width="1.4"/>
            <!-- Petal vertical ribs -->
            <path d="M 262 192 C 268 238, 282 276, 294 294" fill="none" stroke="rgba(242,239,233,0.45)" stroke-width="1.1"/>
            <path d="M 320 190 L 320 294" fill="none" stroke="rgba(242,239,233,0.5)" stroke-width="1.1"/>
            <path d="M 378 192 C 372 238, 358 276, 346 294" fill="none" stroke="rgba(242,239,233,0.45)" stroke-width="1.1"/>
            <!-- High slender foot -->
            <path d="M 284 294 L 274 314 L 366 314 L 356 294 Z" fill="#4C7777" stroke="#2F4F4F" stroke-width="1.3"/>
            <!-- Glaze highlight -->
            <path d="M 224 210 C 234 244, 250 266, 266 276" fill="none" stroke="#F2EFE9" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
            <!-- Dimension tick -->
            <text x="28" y="356" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">RATIO 1 : 0.62 · CELADON GLAZE · SONG DYNASTY</text>
          </svg>
        `,
      },
      wabi: {
        civLabel: "日本侘寂",
        tag: "JAPAN WABI-SABI OS",
        title: "乐烧手捏粗陶茶碗",
        subtitle: "非对称口沿与指尖捏塑的泥土呼吸",
        voidHud: "间之停顿：偏左偏移 46%",
        dna: [
          { k: "形制比例", v: "放弃拉坯机的正圆，用双手直接捏出起伏口沿与厚实低足，贴合掌心。" },
          { k: "材质肌理", v: "粗颗粒陶土混入铁斑与灰釉窑变，保留砂粒、缩釉与自然裂纹。" },
          { k: "空间意图", v: "器物略偏右下，留出左上方斜落的阴翳微光，让静默成为茶席主角。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="日本乐烧手捏粗陶茶碗与侘寂肌理示意">
            <defs>
              <linearGradient id="wabiClay" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#B0906A"/>
                <stop offset="55%" stop-color="#8A6947"/>
                <stop offset="100%" stop-color="#4A3A2B"/>
              </linearGradient>
            </defs>
            <rect width="640" height="380" fill="#EAE4D9"/>
            <!-- Diagonal shadow shaft (In Praise of Shadows) -->
            <polygon points="0,0 240,0 110,380 0,380" fill="rgba(26,29,27,0.06)"/>
            <polygon points="430,0 640,0 640,380 510,380" fill="rgba(26,29,27,0.08)"/>
            <!-- Ma marker -->
            <circle cx="176" cy="144" r="24" fill="none" stroke="#9C7A54" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="208" y="148" fill="#9C7A54" font-size="11" font-family="JetBrains Mono, monospace">MA · 阴翳与停顿</text>
            <!-- Ground shadow -->
            <ellipse cx="358" cy="316" rx="108" ry="13" fill="rgba(26,29,27,0.16)"/>
            <!-- Hand-pinched asymmetric tea bowl -->
            <path d="M 244 186 C 276 178, 308 192, 356 182 C 402 174, 434 188, 466 182 C 472 246, 452 292, 408 302 L 304 300 C 260 290, 240 244, 244 186 Z" fill="url(#wabiClay)" stroke="#3B2E22" stroke-width="1.6"/>
            <!-- Natural ash drip glaze -->
            <path d="M 245 186 C 282 182, 316 192, 360 183 C 406 176, 436 188, 465 182 C 464 214, 444 222, 436 244 C 424 228, 398 238, 384 222 C 362 246, 336 232, 316 250 C 296 226, 266 232, 248 214 Z" fill="rgba(242,239,233,0.22)"/>
            <!-- Clay speckles & iron spots -->
            <g fill="#2C2219" opacity="0.55">
              <circle cx="292" cy="242" r="2.2"/><circle cx="318" cy="264" r="1.8"/><circle cx="348" cy="236" r="2.6"/>
              <circle cx="394" cy="268" r="2.1"/><circle cx="426" cy="248" r="1.7"/><circle cx="372" cy="282" r="1.9"/>
            </g>
            <!-- Subtle gold kintsugi hairline on rim -->
            <path d="M 412 182 L 404 206 L 410 226" fill="none" stroke="#D8AE5E" stroke-width="2" stroke-linecap="round"/>
            <!-- Thick carved foot ring -->
            <path d="M 308 300 L 304 314 L 408 314 L 404 301 Z" fill="#5C4633" stroke="#3B2E22" stroke-width="1.4"/>
            <text x="28" y="356" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">ASYMMETRY · RAW CLAY · RAKU WARE</text>
          </svg>
        `,
      },
      bauhaus: {
        civLabel: "德国包豪斯",
        tag: "EUROPE BAUHAUS OS",
        title: "玛丽安·布兰特几何茶壶",
        subtitle: "半球、圆柱与直角的纯功能组合",
        voidHud: "模数网格：8pt 严格对齐",
        dna: [
          { k: "形制比例", v: "壶身取标准半球，提梁为纯半圆，十字底足与球形顶钮全部源自初等几何。" },
          { k: "材质肌理", v: "抛光黄铜、黑檀木把手与镀镍金属直接裸露，拒绝伪装与雕花。" },
          { k: "空间意图", v: "严格锚定在直角坐标系内，留白作为清晰图底反差凸显工程精度。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="包豪斯几何金属茶壶与模数网格示意">
            <rect width="640" height="380" fill="#F2EFE9"/>
            <!-- Strict Bauhaus modular grid -->
            <g stroke="rgba(26,29,27,0.12)" stroke-width="0.8">
              <line x1="80" y1="40" x2="80" y2="340"/><line x1="160" y1="40" x2="160" y2="340"/>
              <line x1="240" y1="40" x2="240" y2="340"/><line x1="320" y1="40" x2="320" y2="340"/>
              <line x1="400" y1="40" x2="400" y2="340"/><line x1="480" y1="40" x2="480" y2="340"/>
              <line x1="560" y1="40" x2="560" y2="340"/>
              <line x1="80" y1="100" x2="560" y2="100"/><line x1="80" y1="180" x2="560" y2="180"/>
              <line x1="80" y1="260" x2="560" y2="260"/><line x1="80" y1="340" x2="560" y2="340"/>
            </g>
            <!-- Red geometric construction accent -->
            <circle cx="320" cy="212" r="96" fill="none" stroke="#C8432B" stroke-width="1.2" stroke-dasharray="4 4"/>
            <rect x="464" y="64" width="68" height="26" fill="#C8432B"/>
            <text x="498" y="81" text-anchor="middle" fill="#F2EFE9" font-size="10.5" font-family="JetBrains Mono, monospace">MOD 1:1</text>
            <!-- Spout (clean cylinder) -->
            <polygon points="236,214 166,184 172,172 246,198" fill="#D5D2CA" stroke="#1A1D1B" stroke-width="1.8"/>
            <!-- Semicircle handle (ebony + metal) -->
            <path d="M 384 174 C 452 162, 464 252, 392 268" fill="none" stroke="#1A1D1B" stroke-width="12" stroke-linecap="butt"/>
            <!-- Hemisphere metal body -->
            <path d="M 224 212 A 96 96 0 0 0 416 212 Z" fill="#D5D2CA" stroke="#1A1D1B" stroke-width="2"/>
            <!-- Flat lid + Bauhaus brick sphere knob -->
            <rect x="224" y="204" width="192" height="10" fill="#1A1D1B"/>
            <rect x="296" y="184" width="48" height="20" fill="#F2EFE9" stroke="#1A1D1B" stroke-width="1.8"/>
            <circle cx="320" cy="172" r="12" fill="#C8432B" stroke="#1A1D1B" stroke-width="1.5"/>
            <!-- Cross geometric base -->
            <rect x="268" y="308" width="104" height="12" fill="#1A1D1B"/>
            <text x="28" y="362" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">HEMISPHERE + CYLINDER · MARIANNE BRANDT 1924</text>
          </svg>
        `,
      },
    },
    garden: {
      label: "庭院",
      song: {
        civLabel: "宋代风雅",
        tag: "CHINA CELADON OS",
        title: "江南曲水假山文人园",
        subtitle: "一步一景、借景入框的微型山水",
        voidHud: "留白重心：水面映天 52%",
        dna: [
          { k: "形制比例", v: "以迂回曲桥拉长空间纵深，粉墙黛瓦配合月洞门框出流动画幅。" },
          { k: "材质肌理", v: "太湖石的瘦皱漏透呼应白墙灰瓦，池水如镜把天光云影引入院内。" },
          { k: "空间意图", v: "拒绝一眼望穿，通过隔断与借景在方寸之地模拟千里山河。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="中国江南文人园林月洞门与曲水示意">
            <rect width="640" height="380" fill="#F2EFE9"/>
            <!-- White wall & grey tile coping -->
            <rect x="44" y="64" width="552" height="260" fill="#EAE6DD" stroke="#1A1D1B" stroke-width="1.2"/>
            <path d="M 36 64 L 604 64 L 596 52 L 44 52 Z" fill="#2E322F"/>
            <!-- Moon gate framing view -->
            <circle cx="290" cy="198" r="102" fill="#F2EFE9" stroke="#5B8A8A" stroke-width="2"/>
            <clipPath id="moonClip"><circle cx="290" cy="198" r="100"/></clipPath>
            <g clip-path="url(#moonClip)">
              <!-- Distant misty hill -->
              <path d="M 180 212 Q 235 154 295 186 T 400 176 L 400 240 L 180 240 Z" fill="rgba(91,138,138,0.28)"/>
              <!-- Taihu scholar rock -->
              <path d="M 228 242 C 222 204, 242 178, 258 184 C 272 190, 266 218, 276 242 Z" fill="#5B8A8A" opacity="0.8"/>
              <circle cx="248" cy="208" r="7" fill="#F2EFE9"/>
              <!-- Zigzag bridge & reflection -->
              <polyline points="210,256 268,242 316,258 378,242" fill="none" stroke="#1A1D1B" stroke-width="2.2"/>
              <line x1="210" y1="276" x2="365" y2="276" stroke="#5B8A8A" stroke-width="1" opacity="0.5"/>
              <line x1="236" y1="286" x2="338" y2="286" stroke="#5B8A8A" stroke-width="1" opacity="0.35"/>
            </g>
            <!-- Bamboo silhouette on right white wall -->
            <path d="M 488 324 Q 496 220 478 118" fill="none" stroke="#1A1D1B" stroke-width="2"/>
            <path d="M 484 192 Q 518 176 534 162" fill="none" stroke="#1A1D1B" stroke-width="1.4"/>
            <path d="M 481 154 Q 452 142 436 130" fill="none" stroke="#1A1D1B" stroke-width="1.4"/>
            <text x="44" y="356" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">FRAMED VIEW · BORROWED SCENERY · SUZHOU GARDEN</text>
          </svg>
        `,
      },
      wabi: {
        civLabel: "日本侘寂",
        tag: "JAPAN WABI-SABI OS",
        title: "枯山水白砂石庭",
        subtitle: "以砂代水、以石为山的凝视场域",
        voidHud: "间之停顿：白砂海域 74%",
        dna: [
          { k: "形制比例", v: "取消真实水流与繁花，用三组不等边三角石群锚定整片砾石海。" },
          { k: "材质肌理", v: "耙出的同心砂纹随晨昏光影显影，青苔在石根处记录湿度与季节。" },
          { k: "空间意图", v: "不可踏入只可静坐檐廊观照，大片白砂把心念从杂务中抽离。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="日本枯山水白砂波纹与石组平面示意">
            <rect width="640" height="380" fill="#EAE4D9"/>
            <!-- Earthen wall border -->
            <rect x="44" y="46" width="552" height="278" fill="#F2EFE9" stroke="#9C7A54" stroke-width="2"/>
            <!-- Raked gravel parallel lines -->
            <g stroke="rgba(156,122,84,0.34)" stroke-width="1">
              <line x1="56" y1="74" x2="584" y2="74"/><line x1="56" y1="90" x2="584" y2="90"/>
              <line x1="56" y1="106" x2="584" y2="106"/><line x1="56" y1="122" x2="584" y2="122"/>
              <line x1="56" y1="138" x2="584" y2="138"/><line x1="56" y1="154" x2="584" y2="154"/>
              <line x1="56" y1="246" x2="584" y2="246"/><line x1="56" y1="262" x2="584" y2="262"/>
              <line x1="56" y1="278" x2="584" y2="278"/><line x1="56" y1="294" x2="584" y2="294"/>
            </g>
            <!-- Concentric ripple rings around stone islands -->
            <ellipse cx="188" cy="196" rx="76" ry="42" fill="#F2EFE9" stroke="#9C7A54" stroke-width="1.1"/>
            <ellipse cx="188" cy="196" rx="60" ry="32" fill="none" stroke="#9C7A54" stroke-width="1" opacity="0.7"/>
            <ellipse cx="436" cy="204" rx="88" ry="44" fill="#F2EFE9" stroke="#9C7A54" stroke-width="1.1"/>
            <ellipse cx="436" cy="204" rx="70" ry="34" fill="none" stroke="#9C7A54" stroke-width="1" opacity="0.7"/>
            <!-- Moss beds -->
            <ellipse cx="188" cy="196" rx="38" ry="18" fill="rgba(91,138,138,0.28)"/>
            <ellipse cx="436" cy="204" rx="46" ry="20" fill="rgba(91,138,138,0.28)"/>
            <!-- Asymmetric stones -->
            <polygon points="164,198 182,174 208,184 202,208 172,208" fill="#5A554E" stroke="#1A1D1B" stroke-width="1.3"/>
            <polygon points="208,200 222,190 230,204 214,209" fill="#766F65" stroke="#1A1D1B" stroke-width="1.1"/>
            <polygon points="410,206 434,178 462,192 454,216 418,216" fill="#4E4A44" stroke="#1A1D1B" stroke-width="1.3"/>
            <polygon points="462,202 478,194 486,210 468,214" fill="#766F65" stroke="#1A1D1B" stroke-width="1.1"/>
            <text x="44" y="356" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">DRY LANDSCAPE · RAKED GRAVEL MA · KARESANSUI</text>
          </svg>
        `,
      },
      bauhaus: {
        civLabel: "德国包豪斯",
        tag: "EUROPE BAUHAUS OS",
        title: "巴塞罗那馆理性水庭",
        subtitle: "黄金矩形水池与自由滑移的墙面",
        voidHud: "模数网格：1:1.618 几何水院",
        dna: [
          { k: "形制比例", v: "建筑、水池与大理石地面遵循严格模数网格，水平屋檐如刀切般干脆。" },
          { k: "材质肌理", v: "抛光大理石、钢柱与平静黑镜水池，用工业精度驯服自然倒影。" },
          { k: "空间意图", v: "室内外借由大面透明玻璃无缝穿透，空间开放、明晰、无一处暧昧。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="欧洲现代主义理性水庭与模数平面示意">
            <rect width="640" height="380" fill="#F2EFE9"/>
            <!-- Strict travertine stone grid -->
            <g stroke="rgba(26,29,27,0.16)" stroke-width="0.9">
              <rect x="44" y="48" width="552" height="274" fill="none"/>
              <line x1="136" y1="48" x2="136" y2="322"/><line x1="228" y1="48" x2="228" y2="322"/>
              <line x1="320" y1="48" x2="320" y2="322"/><line x1="412" y1="48" x2="412" y2="322"/>
              <line x1="504" y1="48" x2="504" y2="322"/>
              <line x1="44" y1="116" x2="596" y2="116"/><line x1="44" y1="184" x2="596" y2="184"/>
              <line x1="44" y1="252" x2="596" y2="252"/>
            </g>
            <!-- Reflecting rectangular pool -->
            <rect x="74" y="82" width="246" height="170" fill="#1A1D1B" opacity="0.88"/>
            <line x1="94" y1="112" x2="292" y2="112" stroke="rgba(242,239,233,0.22)" stroke-width="1"/>
            <line x1="94" y1="142" x2="230" y2="142" stroke="rgba(242,239,233,0.14)" stroke-width="1"/>
            <!-- Floating Bauhaus partition walls -->
            <rect x="296" y="64" width="12" height="142" fill="#C8432B"/>
            <rect x="356" y="178" width="198" height="10" fill="#1A1D1B"/>
            <!-- Cruciform chrome columns -->
            <g stroke="#C8432B" stroke-width="2">
              <line x1="406" y1="116" x2="418" y2="116"/><line x1="412" y1="110" x2="412" y2="122"/>
              <line x1="498" y1="116" x2="510" y2="116"/><line x1="504" y1="110" x2="504" y2="122"/>
              <line x1="406" y1="252" x2="418" y2="252"/><line x1="412" y1="246" x2="412" y2="258"/>
              <line x1="498" y1="252" x2="510" y2="252"/><line x1="504" y1="246" x2="504" y2="258"/>
            </g>
            <text x="44" y="356" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">FREE PLAN · MODULAR POOL · MIES VAN DER ROHE</text>
          </svg>
        `,
      },
    },
    bookcover: {
      label: "书封",
      song: {
        civLabel: "宋代风雅",
        tag: "CHINA CELADON OS",
        title: "宋刻本竖排题签书封",
        subtitle: "天头阔朗、竖排题签与朱砂印章",
        voidHud: "留白重心：天头地脚 64%",
        dna: [
          { k: "形制比例", v: "天头显著宽于地脚，版心与题签居左上方，留出大片素纸供眉批呼吸。" },
          { k: "材质肌理", v: "竹纸微黄带帘纹，四针线装针脚外露，素色题签衬一枚朱砂小印。" },
          { k: "空间意图", v: "视觉如瀑布自右上缓缓倾泻，静雅克制，绝不靠大字标题喧哗抢眼。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="宋代线装书封竖排题签版式示意">
            <rect width="640" height="380" fill="#EAE4D9"/>
            <!-- Book shadow & cover -->
            <rect x="210" y="34" width="232" height="314" fill="rgba(26,29,27,0.12)" transform="translate(8,8)"/>
            <rect x="210" y="34" width="232" height="314" fill="#F2EFE9" stroke="#1A1D1B" stroke-width="1.4"/>
            <!-- Thread binding on right spine -->
            <line x1="422" y1="34" x2="422" y2="348" stroke="rgba(26,29,27,0.28)" stroke-width="1"/>
            <g stroke="#5B8A8A" stroke-width="1.6">
              <line x1="422" y1="86" x2="442" y2="86"/>
              <line x1="422" y1="158" x2="442" y2="158"/>
              <line x1="422" y1="230" x2="442" y2="230"/>
              <line x1="422" y1="302" x2="442" y2="302"/>
            </g>
            <!-- Title slip on upper left -->
            <rect x="236" y="64" width="40" height="162" fill="#FAF8F3" stroke="#5B8A8A" stroke-width="1.4"/>
            <text x="256" y="102" text-anchor="middle" fill="#1A1D1B" font-size="18" font-family="Noto Serif SC, serif" font-weight="700">风</text>
            <text x="256" y="132" text-anchor="middle" fill="#1A1D1B" font-size="18" font-family="Noto Serif SC, serif" font-weight="700">土</text>
            <text x="256" y="162" text-anchor="middle" fill="#1A1D1B" font-size="18" font-family="Noto Serif SC, serif" font-weight="700">器</text>
            <text x="256" y="192" text-anchor="middle" fill="#1A1D1B" font-size="18" font-family="Noto Serif SC, serif" font-weight="700">物</text>
            <!-- Vermilion seal -->
            <rect x="246" y="242" width="20" height="20" fill="none" stroke="#C8432B" stroke-width="1.4"/>
            <text x="256" y="256" text-anchor="middle" fill="#C8432B" font-size="10" font-family="Noto Serif SC, serif">宋</text>
            <!-- Annotation -->
            <text x="28" y="362" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">VERTICAL TITLE SLIP · WIDE TOP MARGIN · SONG EDITION</text>
          </svg>
        `,
      },
      wabi: {
        civLabel: "日本侘寂",
        tag: "JAPAN WABI-SABI OS",
        title: "原研哉式极白压凹书封",
        subtitle: "无墨压印、微弱光影与触觉纸纹",
        voidHud: "间之停顿：极白留白 86%",
        dna: [
          { k: "形制比例", v: "放弃色彩冲击，在近乎空白的封面中央只留极小字号与一道细微压痕。" },
          { k: "材质肌理", v: "未漂白棉纸触感柔和，文字靠光线斜射压凹阴影显现，强调手指触摸。" },
          { k: "空间意图", v: "白是清扫杂念后的接收容器，让读者带着静气翻开第一页。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="日本极简白纸压凹书封示意">
            <rect width="640" height="380" fill="#E3DDD2"/>
            <!-- Soft oblique paper book -->
            <rect x="206" y="34" width="228" height="314" fill="rgba(26,29,27,0.1)" transform="translate(10,10)"/>
            <rect x="206" y="34" width="228" height="314" fill="#F7F5F0" stroke="rgba(156,122,84,0.45)" stroke-width="1"/>
            <!-- Subtle blind deboss square -->
            <rect x="274" y="128" width="92" height="92" fill="#F2EFE9" stroke="rgba(156,122,84,0.35)" stroke-width="1"/>
            <line x1="274" y1="128" x2="366" y2="128" stroke="rgba(26,29,27,0.16)" stroke-width="1.5"/>
            <line x1="274" y1="128" x2="274" y2="220" stroke="rgba(26,29,27,0.16)" stroke-width="1.5"/>
            <!-- Delicate small typography -->
            <text x="320" y="179" text-anchor="middle" fill="#9C7A54" font-size="13" font-family="Noto Serif SC, serif" letter-spacing="6">白与间</text>
            <text x="320" y="314" text-anchor="middle" fill="#8D8274" font-size="9" font-family="JetBrains Mono, monospace" letter-spacing="2">KENYA HARA / MA</text>
            <text x="28" y="362" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">BLIND DEBOSS · COTTON PAPER · TACTILE VOID</text>
          </svg>
        `,
      },
      bauhaus: {
        civLabel: "德国包豪斯",
        tag: "EUROPE BAUHAUS OS",
        title: "瑞士国际主义网格书封",
        subtitle: "非对称栅格、无衬线黑体与三原色块",
        voidHud: "模数网格：4 栏严格左齐",
        dna: [
          { k: "形制比例", v: "四栏精密网格切分封面，无衬线大字与几何色块沿轴线强力咬合。" },
          { k: "材质肌理", v: "高饱和砖红、纯黑与暖白形成犀利图底对比，追求工业印刷的精准锐度。" },
          { k: "空间意图", v: "负空间与实色块形成视觉张力，信息层级在半秒内完成高效传递。" },
        ],
        svg: `
          <svg viewBox="0 0 640 380" role="img" aria-label="德国包豪斯与瑞士网格书封示意">
            <rect width="640" height="380" fill="#E9E4DA"/>
            <!-- Book -->
            <rect x="208" y="34" width="224" height="314" fill="rgba(26,29,27,0.16)" transform="translate(8,8)"/>
            <rect x="208" y="34" width="224" height="314" fill="#F2EFE9" stroke="#1A1D1B" stroke-width="1.6"/>
            <!-- Strong Bauhaus geometric blocks -->
            <rect x="208" y="34" width="112" height="112" fill="#C8432B"/>
            <circle cx="320" cy="224" r="64" fill="#1A1D1B"/>
            <rect x="208" y="224" width="112" height="124" fill="#F2EFE9" opacity="0.88"/>
            <line x1="208" y1="146" x2="432" y2="146" stroke="#1A1D1B" stroke-width="2"/>
            <line x1="320" y1="34" x2="320" y2="348" stroke="#1A1D1B" stroke-width="1.2"/>
            <!-- Bold sans-serif typography -->
            <text x="224" y="182" fill="#1A1D1B" font-size="22" font-family="Syne, sans-serif" font-weight="800">FORM</text>
            <text x="224" y="206" fill="#C8432B" font-size="22" font-family="Syne, sans-serif" font-weight="800">06</text>
            <text x="224" y="328" fill="#1A1D1B" font-size="9" font-family="JetBrains Mono, monospace">BAUHAUS ARCHIV</text>
            <text x="28" y="362" fill="#545855" font-size="10.5" font-family="JetBrains Mono, monospace">SWISS GRID · SANS-SERIF · HIGH CONTRAST</text>
          </svg>
        `,
      },
    },
  };

  function initTriadLab() {
    const objBtns = document.querySelectorAll("[data-object]");
    const civBtns = document.querySelectorAll("[data-civ]");
    const svgStage = document.getElementById("triad-svg-stage");
    const hudTitle = document.getElementById("triad-hud-title");
    const hudVoid = document.getElementById("triad-hud-void");
    const dnaTag = document.getElementById("dna-tag");
    const dnaTitle = document.getElementById("dna-title");
    const dnaSubtitle = document.getElementById("dna-subtitle");
    const dnaList = document.getElementById("dna-list");
    if (!svgStage || !dnaList) return;

    let currentObj = "teaware";
    let currentCiv = "song";

    function render() {
      const objPack = TRIAD_DATA[currentObj];
      const item = objPack[currentCiv];

      objBtns.forEach((btn) => {
        const active = btn.dataset.object === currentObj;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      civBtns.forEach((btn) => {
        const active = btn.dataset.civ === currentCiv;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      hudTitle.textContent = `${objPack.label} · ${item.civLabel}`;
      hudVoid.textContent = item.voidHud;
      svgStage.innerHTML = item.svg;

      dnaTag.textContent = item.tag;
      dnaTag.className = `dna-tag is-${currentCiv}`;
      dnaTitle.textContent = item.title;
      dnaSubtitle.textContent = item.subtitle;

      dnaList.innerHTML = item.dna
        .map(
          (row) => `
          <div class="dna-item is-${currentCiv}">
            <dt>${row.k}</dt>
            <dd>${row.v}</dd>
          </div>
        `
        )
        .join("");
    }

    objBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentObj = btn.dataset.object;
        render();
      });
    });

    civBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCiv = btn.dataset.civ;
        render();
      });
    });

    render();
  }

  /* ==========================================================================
     2. INTERACTIVE LAB 02: Linear Perspective vs Multi-Point Scroll Canvas
     ========================================================================== */
  function initOpticsLab() {
    const grid = document.getElementById("optics-grid");
    const modeTabs = document.querySelectorAll("[data-optics]");
    const linearCanvas = document.getElementById("canvas-linear");
    const scrollCanvas = document.getElementById("canvas-scroll");
    const linearReadout = document.getElementById("linear-readout");
    const scrollReadout = document.getElementById("scroll-readout");
    const resetVpBtn = document.getElementById("btn-reset-vp");
    const scrubber = document.getElementById("scroll-scrubber");
    const glideBtn = document.getElementById("btn-toggle-glide");

    if (!linearCanvas || !scrollCanvas || !grid) return;

    const lCtx = linearCanvas.getContext("2d");
    const sCtx = scrollCanvas.getContext("2d");
    const L_W = linearCanvas.width;
    const L_H = linearCanvas.height;
    const S_W = scrollCanvas.width;
    const S_H = scrollCanvas.height;

    // Mode Switching
    modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.optics;
        grid.dataset.view = mode;
        modeTabs.forEach((t) => {
          const active = t.dataset.optics === mode;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
      });
    });

    /* --- 2A. Western Single Vanishing-Point Canvas --- */
    let vpX = 0.5;
    let vpY = 0.48;
    let draggingVp = false;

    function drawLinearPerspective() {
      const w = L_W;
      const h = L_H;
      const vx = vpX * w;
      const vy = vpY * h;

      lCtx.clearRect(0, 0, w, h);

      // Background dark parchment-ink
      lCtx.fillStyle = "#141715";
      lCtx.fillRect(0, 0, w, h);

      // Horizon line
      lCtx.strokeStyle = "rgba(229, 98, 75, 0.42)";
      lCtx.lineWidth = 1;
      lCtx.setLineDash([5, 5]);
      lCtx.beginPath();
      lCtx.moveTo(0, vy);
      lCtx.lineTo(w, vy);
      lCtx.stroke();
      lCtx.setLineDash([]);

      // Converging floor & ceiling rays to vanishing point
      const floorDivs = 10;
      lCtx.strokeStyle = "rgba(242, 239, 233, 0.24)";
      lCtx.lineWidth = 1;
      for (let i = 0; i <= floorDivs; i++) {
        const bx = (w / floorDivs) * i;
        lCtx.beginPath();
        lCtx.moveTo(vx, vy);
        lCtx.lineTo(bx, h);
        lCtx.stroke();
      }

      // Ceiling rays
      for (let i = 1; i < 6; i++) {
        const tx = (w / 6) * i;
        lCtx.beginPath();
        lCtx.moveTo(vx, vy);
        lCtx.lineTo(tx, 0);
        lCtx.stroke();
      }

      // Perspective receding floor horizontal lines (foreshortened)
      const depths = [0.08, 0.16, 0.27, 0.42, 0.62, 0.84];
      lCtx.strokeStyle = "rgba(242, 239, 233, 0.2)";
      depths.forEach((t) => {
        const y = vy + (h - vy) * t;
        lCtx.beginPath();
        lCtx.moveTo(0, y);
        lCtx.lineTo(w, y);
        lCtx.stroke();
      });

      // Architectural Colonnade frames receding toward VP
      const frames = [0.12, 0.26, 0.45, 0.72];
      frames.forEach((f, idx) => {
        const left = vx - vx * f;
        const right = vx + (w - vx) * f;
        const top = vy - vy * f * 0.85;
        const bottom = vy + (h - vy) * f * 0.92;

        lCtx.strokeStyle = idx === frames.length - 1 ? "rgba(242,239,233,0.72)" : "rgba(242,239,233,0.38)";
        lCtx.lineWidth = idx === frames.length - 1 ? 1.6 : 1.1;
        lCtx.strokeRect(left, top, right - left, bottom - top);

        // Arch rib at top of frame
        lCtx.beginPath();
        lCtx.moveTo(left, top + (bottom - top) * 0.16);
        lCtx.quadraticCurveTo((left + right) / 2, top - (bottom - top) * 0.08, right, top + (bottom - top) * 0.16);
        lCtx.stroke();
      });

      // Corner orthogonals
      lCtx.strokeStyle = "rgba(229, 98, 75, 0.6)";
      lCtx.lineWidth = 1.15;
      [
        [0, 0],
        [w, 0],
        [0, h],
        [w, h],
      ].forEach(([cx, cy]) => {
        lCtx.beginPath();
        lCtx.moveTo(vx, vy);
        lCtx.lineTo(cx, cy);
        lCtx.stroke();
      });

      // Glowing Vanishing Point Reticle
      lCtx.beginPath();
      lCtx.arc(vx, vy, 14, 0, Math.PI * 2);
      lCtx.fillStyle = "rgba(200, 67, 43, 0.22)";
      lCtx.fill();
      lCtx.strokeStyle = "#E5624B";
      lCtx.lineWidth = 1.6;
      lCtx.stroke();

      lCtx.beginPath();
      lCtx.arc(vx, vy, 4.5, 0, Math.PI * 2);
      lCtx.fillStyle = "#E5624B";
      lCtx.fill();

      // Label
      lCtx.fillStyle = "#F2EFE9";
      lCtx.font = '500 11px "JetBrains Mono", monospace';
      lCtx.fillText(`VP (${Math.round(vpX * 100)}%, ${Math.round(vpY * 100)}%)`, Math.min(w - 115, Math.max(12, vx + 18)), Math.max(20, vy - 12));

      linearReadout.textContent = `VP (${Math.round(vpX * 100)}%, ${Math.round(vpY * 100)}%)`;
    }

    function updateVpFromEvent(e) {
      const rect = linearCanvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      vpX = Math.max(0.14, Math.min(0.86, x));
      vpY = Math.max(0.18, Math.min(0.82, y));
      drawLinearPerspective();
    }

    linearCanvas.addEventListener("pointerdown", (e) => {
      draggingVp = true;
      linearCanvas.setPointerCapture(e.pointerId);
      updateVpFromEvent(e);
    });
    linearCanvas.addEventListener("pointermove", (e) => {
      if (!draggingVp) return;
      updateVpFromEvent(e);
    });
    linearCanvas.addEventListener("pointerup", () => {
      draggingVp = false;
    });
    linearCanvas.addEventListener("pointercancel", () => {
      draggingVp = false;
    });

    if (resetVpBtn) {
      resetVpBtn.addEventListener("click", () => {
        vpX = 0.5;
        vpY = 0.48;
        drawLinearPerspective();
      });
    }

    /* --- 2B. Chinese Multi-Point Scroll Canvas --- */
    const SCROLL_VIRTUAL_W = 1960;
    let scrollProgress = 0.18;
    let draggingScroll = false;
    let lastDragX = 0;
    let isGliding = false;
    let glideRaf = 0;
    let timePhase = 0;

    function getScrollZoneLabel(p) {
      if (p < 0.28) return "平远 · 孤舟入江";
      if (p < 0.58) return "深远 · 曲桥掩亭";
      if (p < 0.84) return "高远 · 叠嶂松风";
      return "平远 · 烟波尽处";
    }

    function drawPineTree(ctx, x, y, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.strokeStyle = "#1A1D1B";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(4, -18, -2, -34);
      ctx.stroke();

      ctx.fillStyle = "#2E4545";
      [
        [-12, -28, 16, 5],
        [8, -22, 15, 4.5],
        [-2, -38, 18, 5.5],
      ].forEach(([cx, cy, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    function drawPavilion(ctx, x, y) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = "#1A1D1B";
      ctx.fillStyle = "#1A1D1B";
      // Roof
      ctx.beginPath();
      ctx.moveTo(-26, -24);
      ctx.quadraticCurveTo(0, -34, 26, -24);
      ctx.lineTo(18, -16);
      ctx.lineTo(-18, -16);
      ctx.closePath();
      ctx.fill();
      // Pillars
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-13, -16);
      ctx.lineTo(-13, 0);
      ctx.moveTo(13, -16);
      ctx.lineTo(13, 0);
      ctx.moveTo(-20, 0);
      ctx.lineTo(20, 0);
      ctx.stroke();
      ctx.restore();
    }

    function drawScrollCanvas() {
      const w = S_W;
      const h = S_H;
      const maxOffset = SCROLL_VIRTUAL_W - w;
      const offsetX = scrollProgress * maxOffset;

      sCtx.clearRect(0, 0, w, h);

      // Aged silk scroll paper ground
      const bgGrad = sCtx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, "#E7E2D6");
      bgGrad.addColorStop(0.65, "#F2EFE9");
      bgGrad.addColorStop(1, "#DFD9CB");
      sCtx.fillStyle = bgGrad;
      sCtx.fillRect(0, 0, w, h);

      // Subtle silk vertical weave lines
      sCtx.strokeStyle = "rgba(26,29,27,0.03)";
      sCtx.lineWidth = 1;
      for (let gx = -(offsetX % 28); gx < w; gx += 28) {
        sCtx.beginPath();
        sCtx.moveTo(gx, 0);
        sCtx.lineTo(gx, h);
        sCtx.stroke();
      }

      // Layer 1: Far celadon mist peaks (parallax 0.35)
      sCtx.save();
      sCtx.translate(-offsetX * 0.35, 0);
      sCtx.fillStyle = "rgba(91, 138, 138, 0.24)";
      sCtx.beginPath();
      sCtx.moveTo(0, h);
      sCtx.lineTo(0, 178);
      sCtx.bezierCurveTo(160, 118, 280, 198, 440, 134);
      sCtx.bezierCurveTo(610, 74, 720, 182, 890, 110);
      sCtx.bezierCurveTo(1060, 42, 1210, 166, 1390, 132);
      sCtx.lineTo(1480, h);
      sCtx.closePath();
      sCtx.fill();
      sCtx.restore();

      // Layer 2: Mid-ground cliffs & mountain ridges (parallax 0.7)
      sCtx.save();
      sCtx.translate(-offsetX * 0.7, 0);
      sCtx.fillStyle = "rgba(42, 58, 56, 0.42)";
      sCtx.beginPath();
      sCtx.moveTo(0, h);
      sCtx.lineTo(0, 236);
      sCtx.bezierCurveTo(190, 194, 310, 250, 470, 204);
      sCtx.bezierCurveTo(620, 152, 740, 224, 930, 124);
      sCtx.bezierCurveTo(1070, 46, 1180, 148, 1360, 194);
      sCtx.bezierCurveTo(1490, 226, 1600, 176, 1750, 214);
      sCtx.lineTo(1750, h);
      sCtx.closePath();
      sCtx.fill();

      // Mist band cutting across valley
      const mist = sCtx.createLinearGradient(0, 175, 0, 252);
      mist.addColorStop(0, "rgba(242,239,233,0)");
      mist.addColorStop(0.5, "rgba(242,239,233,0.72)");
      mist.addColorStop(1, "rgba(242,239,233,0)");
      sCtx.fillStyle = mist;
      sCtx.fillRect(0, 175, 1800, 78);
      sCtx.restore();

      // Layer 3: Foreground banks, bridge, pavilion, pines & drifting boat (1:1 scroll)
      sCtx.save();
      sCtx.translate(-offsetX, 0);

      // Left ink promontory
      sCtx.fillStyle = "#2A3432";
      sCtx.beginPath();
      sCtx.moveTo(40, 340);
      sCtx.quadraticCurveTo(140, 254, 290, 286);
      sCtx.lineTo(350, 340);
      sCtx.closePath();
      sCtx.fill();
      drawPineTree(sCtx, 154, 272, 1.05);
      drawPineTree(sCtx, 192, 278, 0.8);

      // Drifting boat on river
      const boatY = 276 + Math.sin(timePhase) * 2;
      sCtx.strokeStyle = "#1A1D1B";
      sCtx.lineWidth = 2;
      sCtx.beginPath();
      sCtx.moveTo(440, boatY);
      sCtx.quadraticCurveTo(476, boatY + 11, 514, boatY - 2);
      sCtx.stroke();
      // Boat canopy & boatman
      sCtx.fillStyle = "#9C7A54";
      sCtx.beginPath();
      sCtx.arc(476, boatY - 2, 11, Math.PI, 0);
      sCtx.fill();
      // Water ripples
      sCtx.strokeStyle = "rgba(91,138,138,0.45)";
      sCtx.lineWidth = 1;
      sCtx.beginPath();
      sCtx.moveTo(426, boatY + 12);
      sCtx.lineTo(526, boatY + 12);
      sCtx.moveTo(452, boatY + 18);
      sCtx.lineTo(506, boatY + 18);
      sCtx.stroke();

      // Mid-scroll stone arch bridge & pavilion island
      sCtx.fillStyle = "#2E3A38";
      sCtx.beginPath();
      sCtx.moveTo(740, 340);
      sCtx.quadraticCurveTo(860, 232, 1020, 268);
      sCtx.lineTo(1070, 340);
      sCtx.closePath();
      sCtx.fill();
      drawPavilion(sCtx, 886, 250);
      drawPineTree(sCtx, 824, 264, 0.95);

      // Arched stone bridge
      sCtx.strokeStyle = "#1A1D1B";
      sCtx.lineWidth = 2.4;
      sCtx.beginPath();
      sCtx.moveTo(1025, 290);
      sCtx.quadraticCurveTo(1090, 246, 1155, 290);
      sCtx.stroke();

      // High-distance steep cliff (高远)
      sCtx.fillStyle = "#24302E";
      sCtx.beginPath();
      sCtx.moveTo(1230, 340);
      sCtx.lineTo(1310, 128);
      sCtx.lineTo(1410, 96);
      sCtx.lineTo(1505, 224);
      sCtx.lineTo(1560, 340);
      sCtx.closePath();
      sCtx.fill();
      drawPineTree(sCtx, 1390, 112, 0.9);
      drawPineTree(sCtx, 1434, 136, 0.72);

      // Distant serene ending shore
      sCtx.fillStyle = "#3A4E4E";
      sCtx.beginPath();
      sCtx.moveTo(1680, 340);
      sCtx.quadraticCurveTo(1790, 272, 1940, 294);
      sCtx.lineTo(1960, 340);
      sCtx.closePath();
      sCtx.fill();

      // Floating Multi-Point Viewpoint Callout Stamps inside scroll
      const markers = [
        { x: 476, y: 120, label: "视点 01 · 平远望舟" },
        { x: 886, y: 112, label: "视点 02 · 深远寻亭" },
        { x: 1385, y: 66, label: "视点 03 · 高远仰峰" },
        { x: 1790, y: 138, label: "视点 04 · 留白收尾" },
      ];
      markers.forEach((m) => {
        sCtx.strokeStyle = "#C8432B";
        sCtx.lineWidth = 1;
        sCtx.strokeRect(m.x - 54, m.y - 16, 108, 22);
        sCtx.fillStyle = "rgba(242,239,233,0.88)";
        sCtx.fillRect(m.x - 53, m.y - 15, 106, 20);
        sCtx.fillStyle = "#C8432B";
        sCtx.font = '500 10px "Noto Serif SC", serif';
        sCtx.textAlign = "center";
        sCtx.fillText(m.label, m.x, m.y - 1);
      });
      sCtx.textAlign = "left";
      sCtx.restore();

      // Scroll border frame
      sCtx.strokeStyle = "rgba(26,29,27,0.22)";
      sCtx.lineWidth = 2;
      sCtx.strokeRect(1, 1, w - 2, h - 2);

      scrollReadout.textContent = getScrollZoneLabel(scrollProgress);
      scrubber.value = String(Math.round(scrollProgress * 100));
    }

    scrollCanvas.addEventListener("pointerdown", (e) => {
      draggingScroll = true;
      isGliding = false;
      glideBtn.textContent = "自动游观";
      lastDragX = e.clientX;
      scrollCanvas.setPointerCapture(e.pointerId);
    });
    scrollCanvas.addEventListener("pointermove", (e) => {
      if (!draggingScroll) return;
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      scrollProgress = Math.max(0, Math.min(1, scrollProgress - dx / 900));
      drawScrollCanvas();
    });
    scrollCanvas.addEventListener("pointerup", () => {
      draggingScroll = false;
    });
    scrollCanvas.addEventListener("pointercancel", () => {
      draggingScroll = false;
    });

    scrubber.addEventListener("input", () => {
      isGliding = false;
      glideBtn.textContent = "自动游观";
      scrollProgress = Number(scrubber.value) / 100;
      drawScrollCanvas();
    });

    let scrollVisible = true;
    function tickGlide() {
      if (!isGliding || !scrollVisible) { glideRaf = 0; return; }
      timePhase += 0.04;
      scrollProgress += 0.0014;
      if (scrollProgress >= 1) scrollProgress = 0;
      drawScrollCanvas();
      glideRaf = window.requestAnimationFrame(tickGlide);
    }

    if (window.VisualAtlasPerf) {
      window.VisualAtlasPerf.bindCanvas(linearCanvas, L_W, L_H, drawLinearPerspective);
      window.VisualAtlasPerf.bindCanvas(scrollCanvas, S_W, S_H, drawScrollCanvas);
      window.VisualAtlasPerf.observeVisibility(scrollCanvas, (vis) => {
        scrollVisible = vis;
        if (vis && isGliding && !glideRaf) glideRaf = window.requestAnimationFrame(tickGlide);
        if (!vis && glideRaf) { window.cancelAnimationFrame(glideRaf); glideRaf = 0; }
      });
    }

    glideBtn.addEventListener("click", () => {
      isGliding = !isGliding;
      glideBtn.textContent = isGliding ? "暂停游观" : "自动游观";
      if (isGliding && scrollVisible) {
        glideRaf = window.requestAnimationFrame(tickGlide);
      } else {
        window.cancelAnimationFrame(glideRaf);
        glideRaf = 0;
      }
    });

    drawLinearPerspective();
    drawScrollCanvas();
  }

  /* ==========================================================================
     3. CH.03 Three Philosophies of Emptiness (Interactive Void Ratio Slider)
     ========================================================================== */
  function initVoidTriptych() {
    const slider = document.getElementById("void-slider");
    const valEl = document.getElementById("void-ratio-val");
    const chinaBox = document.getElementById("void-svg-china");
    const japanBox = document.getElementById("void-svg-japan");
    const europeBox = document.getElementById("void-svg-europe");
    if (!slider || !chinaBox || !japanBox || !europeBox) return;

    function renderVoid(pct) {
      valEl.textContent = `空白占比 ${pct}%`;
      const density = (100 - pct) / 75; // 0.24 .. 1.0

      // 1. China: Ji Bai Dang Hei (ink shrinks as white qi expands)
      const peakH = 52 + density * 96;
      const boatX = 195 + (1 - density) * 32;
      chinaBox.innerHTML = `
        <svg viewBox="0 0 320 210" role="img" aria-label="中国计白当黑留白图示">
          <rect width="320" height="210" fill="#F2EFE9"/>
          <path d="M 0 210 L 0 ${210 - peakH * 0.72} Q ${64 + density * 34} ${210 - peakH} ${128 + density * 54} ${210 - peakH * 0.35} L ${148 + density * 60} 210 Z" fill="#5B8A8A" opacity="0.82"/>
          <path d="M 18 210 Q 52 ${210 - peakH * 0.55} 102 210 Z" fill="#1A1D1B" opacity="0.72"/>
          <path d="M ${boatX} 166 Q ${boatX + 18} 173 ${boatX + 36} 165" fill="none" stroke="#1A1D1B" stroke-width="1.8"/>
          <circle cx="268" cy="44" r="8" fill="#C8432B" opacity="0.85"/>
          <text x="16" y="24" fill="#5B8A8A" font-size="9.5" font-family="JetBrains Mono, monospace">QI FLOW · ${pct}% VOID</text>
        </svg>
      `;

      // 2. Japan: Ma (gap between stepping stones widens with void)
      const gap = 14 + (pct - 25) * 0.85;
      const leftX = 112 - gap * 0.45;
      const rightX = 208 + gap * 0.45;
      japanBox.innerHTML = `
        <svg viewBox="0 0 320 210" role="img" aria-label="日本间美学飞石停顿图示">
          <rect width="320" height="210" fill="#EAE4D9"/>
          <line x1="20" y1="108" x2="300" y2="108" stroke="rgba(156,122,84,0.3)" stroke-dasharray="3 4"/>
          <ellipse cx="${leftX}" cy="116" rx="34" ry="18" fill="#9C7A54" stroke="#3B2E22" stroke-width="1.3"/>
          <ellipse cx="${rightX}" cy="96" rx="28" ry="15" fill="#7D6244" stroke="#3B2E22" stroke-width="1.3"/>
          <line x1="${leftX + 36}" y1="108" x2="${rightX - 30}" y2="108" stroke="#9C7A54" stroke-width="1.4"/>
          <text x="160" y="156" text-anchor="middle" fill="#9C7A54" font-size="10.5" font-family="Noto Serif SC, serif">间 · 步距 ${Math.round(gap)}px</text>
          <text x="16" y="24" fill="#9C7A54" font-size="9.5" font-family="JetBrains Mono, monospace">MA PAUSE · ${pct}% VOID</text>
        </svg>
      `;

      // 3. Europe: Negative Space (Swiss margin grows as content tightens)
      const pad = 16 + (pct - 25) * 0.68;
      const bw = 320 - pad * 2;
      const bh = 210 - pad * 2;
      europeBox.innerHTML = `
        <svg viewBox="0 0 320 210" role="img" aria-label="欧美负空间网格秩序图示">
          <rect width="320" height="210" fill="#F2EFE9"/>
          <rect x="${pad}" y="${pad}" width="${bw}" height="${bh}" fill="none" stroke="#1A1D1B" stroke-width="1.2"/>
          <rect x="${pad}" y="${pad}" width="${bw * 0.42}" height="${bh}" fill="#C8432B"/>
          <rect x="${pad + bw * 0.48}" y="${pad + bh * 0.2}" width="${bw * 0.44}" height="8" fill="#1A1D1B"/>
          <rect x="${pad + bw * 0.48}" y="${pad + bh * 0.42}" width="${bw * 0.32}" height="5" fill="#545855"/>
          <text x="16" y="24" fill="#C8432B" font-size="9.5" font-family="JetBrains Mono, monospace">GRID MARGIN · ${pct}% VOID</text>
        </svg>
      `;
    }

    slider.addEventListener("input", () => renderVoid(Number(slider.value)));
    renderVoid(Number(slider.value));
  }

  /* ==========================================================================
     4. INTERACTIVE LAB 03: Time Patina Slider (0 -> 50 Years)
     ========================================================================== */
  function initPatinaLab() {
    const slider = document.getElementById("patina-slider");
    const yearNum = document.getElementById("patina-year-num");
    const presets = document.querySelectorAll("[data-age]");
    const indBox = document.getElementById("patina-svg-industrial");
    const cerBox = document.getElementById("patina-svg-ceramic");
    const indStatus = document.getElementById("ind-status");
    const cerStatus = document.getElementById("cer-status");
    const indScoreEl = document.getElementById("ind-score");
    const cerScoreEl = document.getElementById("cer-score");
    const indBar = document.getElementById("ind-bar");
    const cerBar = document.getElementById("cer-bar");
    const indNote = document.getElementById("ind-note");
    const cerNote = document.getElementById("cer-note");
    if (!slider || !indBox || !cerBox) return;

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function renderPatina(age) {
      const t = age / 50; // 0 .. 1
      yearNum.textContent = String(age);

      presets.forEach((btn) => {
        btn.classList.toggle("is-active", Number(btn.dataset.age) === age);
      });

      // Industrial score drops 100 -> 22
      const indScore = Math.round(lerp(100, 22, Math.pow(t, 0.78)));
      indScoreEl.textContent = `${indScore}%`;
      indBar.style.width = `${indScore}%`;

      if (age < 4) {
        indStatus.textContent = "出厂无瑕巅峰";
        indNote.textContent = "微喷砂阳极氧化铝表面冷冽均一，任何划痕都会打破工业完美感。";
      } else if (age < 18) {
        indStatus.textContent = "初现划痕与油渍";
        indNote.textContent = "边角磕碰露出底色金属，表面出现明显反光划伤，崭新幻觉开始瓦解。";
      } else if (age < 36) {
        indStatus.textContent = "氧化斑驳折旧";
        indNote.textContent = "涂层剥落与屏幕发黄并行，工业标准件失去精准秩序，被归入淘汰序列。";
      } else {
        indStatus.textContent = "严重磨损报废";
        indNote.textContent = "五十年后机身伤痕累累、接口失效，只剩冰冷的工业损耗痕迹。";
      }

      // Ceramic score rises 44 -> 98
      const cerScore = Math.round(lerp(44, 98, Math.pow(t, 0.85)));
      cerScoreEl.textContent = `${cerScore}%`;
      cerBar.style.width = `${cerScore}%`;

      if (age < 4) {
        cerStatus.textContent = "初窑素坯待养";
        cerNote.textContent = "刚出窑的粗陶釉面尚带火气，等待茶汤与掌心温度慢慢唤醒。";
      } else if (age < 18) {
        cerStatus.textContent = "细密开片初生";
        cerNote.textContent = "茶汁渗入釉面微孔，细碎金丝开片悄然浮现，器身渐生柔光。";
      } else if (age < 36) {
        cerStatus.textContent = "茶养包浆与金缮";
        cerNote.textContent = "一处偶发磕裂以天然生漆敷金修补，伤痕化作独一无二的金色脉络。";
      } else {
        cerStatus.textContent = "传世温润包浆";
        cerNote.textContent = "半世纪茶气与手泽沉淀出玉般光晕，裂纹生金，成为携带记忆的传家器物。";
      }

      // Industrial SVG
      const scratchOp = Math.min(0.95, t * 1.25);
      const chipOp = Math.max(0, (t - 0.15) * 1.2);
      const yellowTint = Math.round(t * 28);
      const ledColor = t < 0.55 ? "#4BD37B" : t < 0.82 ? "#C5A075" : "#555956";

      indBox.innerHTML = `
        <svg viewBox="0 0 440 280" role="img" aria-label="阳极氧化铝工业机身 ${age} 年老化示意">
          <defs>
            <linearGradient id="aluBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgb(${214 - yellowTint},${216 - yellowTint},${218 - yellowTint * 1.3})"/>
              <stop offset="55%" stop-color="rgb(${172 - yellowTint},${175 - yellowTint},${178 - yellowTint * 1.3})"/>
              <stop offset="100%" stop-color="rgb(${130 - yellowTint},${132 - yellowTint},${135 - yellowTint * 1.3})"/>
            </linearGradient>
          </defs>
          <rect width="440" height="280" fill="#141715"/>
          <!-- Industrial anodized aluminum gadget chassis -->
          <rect x="78" y="42" width="284" height="196" rx="14" fill="url(#aluBody)" stroke="#F2EFE9" stroke-opacity="${lerp(0.5, 0.18, t)}" stroke-width="1.5"/>
          <!-- Screen window -->
          <rect x="104" y="68" width="152" height="86" rx="4" fill="#181C1A" stroke="#2F3431" stroke-width="1.2"/>
          <rect x="104" y="68" width="152" height="86" rx="4" fill="rgba(180,150,80,${t * 0.18})"/>
          <text x="120" y="106" fill="#F2EFE9" fill-opacity="${lerp(0.92, 0.32, t)}" font-size="13" font-family="JetBrains Mono, monospace">MODEL-06</text>
          <text x="120" y="128" fill="#B4B8B5" fill-opacity="${lerp(0.75, 0.25, t)}" font-size="10" font-family="JetBrains Mono, monospace">${t > 0.75 ? "ERR: WEAR" : "SYNC 99.8%"}</text>
          <!-- Status LED & Machined Dial -->
          <circle cx="310" cy="82" r="4.5" fill="${ledColor}"/>
          <circle cx="310" cy="148" r="32" fill="#2A2F2C" stroke="#E5E5E0" stroke-opacity="0.4" stroke-width="1.5"/>
          <circle cx="310" cy="148" r="22" fill="#1F2320"/>
          <line x1="310" y1="126" x2="310" y2="138" stroke="#E5624B" stroke-width="2"/>
          <!-- Speaker slots -->
          <g fill="#1A1D1B" opacity="0.65">
            <rect x="104" y="182" width="152" height="4" rx="2"/>
            <rect x="104" y="194" width="152" height="4" rx="2"/>
            <rect x="104" y="206" width="152" height="4" rx="2"/>
          </g>
          <!-- Progressive harsh scratches -->
          <g stroke="#F2EFE9" stroke-linecap="round" opacity="${scratchOp}">
            <path d="M 118 52 L 176 74" stroke-width="1.3"/>
            <path d="M 272 192 L 344 166" stroke-width="1.5"/>
            <path d="M 94 148 L 128 176" stroke-width="1.2"/>
            ${t > 0.35 ? `<path d="M 192 214 L 284 188 M 252 54 L 308 118" stroke-width="1.6"/>` : ""}
            ${t > 0.65 ? `<path d="M 88 94 L 222 142 M 266 218 L 352 134" stroke="#1A1D1B" stroke-width="2.1"/>` : ""}
          </g>
          <!-- Corner anodization chips & smudge -->
          <g opacity="${chipOp}">
            <polygon points="78,56 96,42 84,42 78,48" fill="#5D615F"/>
            <polygon points="362,222 346,238 358,238 362,230" fill="#5D615F"/>
            <ellipse cx="298" cy="196" rx="26" ry="14" fill="rgba(26,29,27,${t * 0.28})"/>
            <ellipse cx="164" cy="112" rx="34" ry="18" fill="rgba(255,255,255,${t * 0.12})"/>
          </g>
          <text x="18" y="264" fill="#B4B8B5" font-size="9.5" font-family="JetBrains Mono, monospace">ANODIZED ALUMINUM · AGE ${age}Y · WEAR ${Math.round(t * 100)}%</text>
        </svg>
      `;

      // Ceramic Tea Bowl SVG (patina warmth + ice crackle + golden Kintsugi after 20 yrs)
      const r1 = Math.round(lerp(184, 152, t));
      const g1 = Math.round(lerp(190, 124, t));
      const b1 = Math.round(lerp(182, 86, t));
      const r2 = Math.round(lerp(132, 92, t));
      const g2 = Math.round(lerp(144, 70, t));
      const b2 = Math.round(lerp(138, 46, t));

      const crackleOp = Math.min(0.85, Math.max(0, (t - 0.08) * 1.05));
      const kintsugiOp = Math.min(1, Math.max(0, (t - 0.42) * 2.2));
      const glowOp = t * 0.36;

      cerBox.innerHTML = `
        <svg viewBox="0 0 440 280" role="img" aria-label="手作粗陶茶碗 ${age} 年包浆与金缮示意">
          <defs>
            <radialGradient id="teaWarmGlow" cx="50%" cy="54%" r="48%">
              <stop offset="0%" stop-color="rgba(216,174,94,${glowOp})"/>
              <stop offset="100%" stop-color="rgba(216,174,94,0)"/>
            </radialGradient>
            <linearGradient id="ceramicBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="rgb(${r1},${g1},${b1})"/>
              <stop offset="100%" stop-color="rgb(${r2},${g2},${b2})"/>
            </linearGradient>
          </defs>
          <rect width="440" height="280" fill="#141715"/>
          <rect width="440" height="280" fill="url(#teaWarmGlow)"/>
          <!-- Soft shadow -->
          <ellipse cx="220" cy="236" rx="92" ry="12" fill="rgba(0,0,0,0.45)"/>
          <!-- Ceramic Tea Bowl -->
          <path d="M 106 96 C 142 90, 184 102, 220 94 C 258 88, 296 98, 334 94 C 336 164, 306 212, 262 220 L 178 220 C 134 212, 104 164, 106 96 Z" fill="url(#ceramicBody)" stroke="#C5A075" stroke-opacity="${lerp(0.25, 0.72, t)}" stroke-width="1.5"/>
          <!-- Foot ring -->
          <path d="M 180 220 L 174 234 L 266 234 L 260 220 Z" fill="#5A4634" stroke="#362A1F" stroke-width="1.2"/>
          <!-- Warm tea patina sheen -->
          <path d="M 124 114 C 132 154, 150 184, 174 198" fill="none" stroke="#F4DFB4" stroke-width="4" stroke-linecap="round" opacity="${lerp(0.12, 0.42, t)}"/>
          <!-- Fine organic crackle (开片) -->
          <g fill="none" stroke="#4D3723" stroke-width="0.95" opacity="${crackleOp}">
            <path d="M 148 112 L 166 138 L 158 168 L 182 192"/>
            <path d="M 166 138 L 198 148 L 218 176"/>
            <path d="M 212 104 L 228 134 L 256 142 L 246 184"/>
            ${t > 0.4 ? `<path d="M 256 142 L 292 156 M 198 148 L 186 178 L 214 206"/>` : ""}
          </g>
          <!-- Golden Kintsugi (金缮) repair vein -->
          <g opacity="${kintsugiOp}">
            <path d="M 284 95 L 274 128 L 288 156 L 268 188 L 276 214" fill="none" stroke="#EBC773" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M 274 128 L 308 138" fill="none" stroke="#EBC773" stroke-width="2.1" stroke-linecap="round"/>
            <path d="M 284 95 L 274 128 L 288 156 L 268 188 L 276 214" fill="none" stroke="#FFF4D1" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <text x="18" y="264" fill="#C5A075" font-size="9.5" font-family="JetBrains Mono, monospace">HANDMADE CERAMIC · AGE ${age}Y · ${age >= 22 ? "KINTSUGI GOLD" : "TEA PATINA"}</text>
        </svg>
      `;
    }

    slider.addEventListener("input", () => renderPatina(Number(slider.value)));
    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const age = Number(btn.dataset.age);
        slider.value = String(age);
        renderPatina(age);
      });
    });

    renderPatina(0);
  }

  /* ==========================================================================
     5. CH.05 Cross-Civilization Artifact Atlas
     ========================================================================== */
  const ARTIFACTS = {
    "song-porcelain": {
      civClass: "is-song",
      kicker: "SPECIMEN 01 · CHINA CELADON OS",
      title: "北宋汝窑天青釉碗",
      summary: "传世不足百件的宋瓷巅峰。工匠摒弃繁复彩绘，仅凭胎体弧度与雨过天青的玉质釉色，让一只日用碗拥有山水的宁静气韵。",
      specs: [
        { k: "年代产地", v: "北宋晚期 · 河南宝丰清凉寺窑" },
        { k: "核心语法", v: "单色极简、柔和曲线、微开片与芝麻支钉" },
        { k: "文明密码", v: "在克制中见丰盈，追求器物如玉般的温润内敛。" },
      ],
      svg: `
        <svg viewBox="0 0 440 300" role="img" aria-label="北宋汝窑天青釉碗解剖图">
          <rect width="440" height="300" fill="#F2EFE9"/>
          <ellipse cx="220" cy="236" rx="94" ry="12" fill="rgba(26,29,27,0.1)"/>
          <path d="M 104 114 C 110 182, 146 216, 184 222 L 256 222 C 294 216, 330 182, 336 114 Z" fill="#6D9B9B" stroke="#2D4A4A" stroke-width="1.6"/>
          <ellipse cx="220" cy="114" rx="116" ry="14" fill="#8BB6B6" stroke="#2D4A4A" stroke-width="1.4"/>
          <path d="M 186 222 L 180 234 L 260 234 L 254 222 Z" fill="#507A7A" stroke="#2D4A4A" stroke-width="1.3"/>
          <!-- Callout pins -->
          <g stroke="#C8432B" stroke-width="1.2">
            <line x1="140" y1="114" x2="96" y2="74"/><circle cx="140" cy="114" r="3.5" fill="#C8432B"/>
            <line x1="274" y1="168" x2="338" y2="168"/><circle cx="274" cy="168" r="3.5" fill="#C8432B"/>
            <line x1="220" y1="234" x2="292" y2="262"/><circle cx="220" cy="234" r="3.5" fill="#C8432B"/>
          </g>
          <g fill="#1A1D1B" font-size="10.5" font-family="Noto Sans SC, sans-serif">
            <text x="28" y="68">微撇素口</text>
            <text x="344" y="172">玛瑙天青釉</text>
            <text x="298" y="266">裹足芝麻支钉</text>
          </g>
        </svg>
      `,
    },
    karesansui: {
      civClass: "is-wabi",
      kicker: "SPECIMEN 02 · JAPAN WABI-SABI OS",
      title: "京都龙安寺枯山水石庭",
      summary: "长二十五米、宽十米的白砂庭院中错落安放十五块原石。无论站在檐廊哪一个角度，总有一块石头隐于视野之外，提醒观者万物皆有未竟之缺。",
      specs: [
        { k: "年代产地", v: "室町时代 · 京都龙安寺方丈南庭" },
        { k: "核心语法", v: "7-5-3 不对称石组、白砂耙纹与残缺视角" },
        { k: "文明密码", v: "以极简砂石构筑冥想之海，把未完成的留白交给心灵补全。" },
      ],
      svg: `
        <svg viewBox="0 0 440 300" role="img" aria-label="京都龙安寺枯山水石庭十五石布局解剖图">
          <rect width="440" height="300" fill="#EAE4D9"/>
          <rect x="34" y="48" width="372" height="196" fill="#F2EFE9" stroke="#9C7A54" stroke-width="1.8"/>
          <g stroke="rgba(156,122,84,0.34)" stroke-width="1">
            <line x1="44" y1="76" x2="396" y2="76"/><line x1="44" y1="100" x2="396" y2="100"/>
            <line x1="44" y1="192" x2="396" y2="192"/><line x1="44" y1="216" x2="396" y2="216"/>
          </g>
          <!-- 3 asymmetric stone islands -->
          <ellipse cx="116" cy="146" rx="46" ry="24" fill="#F2EFE9" stroke="#9C7A54"/>
          <ellipse cx="228" cy="138" rx="38" ry="20" fill="#F2EFE9" stroke="#9C7A54"/>
          <ellipse cx="332" cy="156" rx="44" ry="22" fill="#F2EFE9" stroke="#9C7A54"/>
          <polygon points="98,150 112,132 132,144 126,156" fill="#5A554E"/>
          <polygon points="216,142 228,128 242,140 232,148" fill="#5A554E"/>
          <polygon points="316,160 334,142 350,156 340,166" fill="#5A554E"/>
          <!-- Callout pins -->
          <g stroke="#C8432B" stroke-width="1.2">
            <line x1="116" y1="138" x2="90" y2="76"/><circle cx="116" cy="138" r="3.5" fill="#C8432B"/>
            <line x1="228" y1="138" x2="228" y2="266"/><circle cx="228" cy="138" r="3.5" fill="#C8432B"/>
          </g>
          <g fill="#1A1D1B" font-size="10.5" font-family="Noto Sans SC, sans-serif">
            <text x="44" y="34">十五石永不同框</text>
            <text x="176" y="282">白砂涟漪 · 间之海域</text>
          </g>
        </svg>
      `,
    },
    "braun-sk4": {
      civClass: "is-bauhaus",
      kicker: "SPECIMEN 03 · EUROPE BAUHAUS OS",
      title: "Braun SK 4 唱片机",
      summary: "Dieter Rams 与 Hans Gugelot 联手彻底终结了老式雕花木柜音响。折弯钢板、榆木侧板与首创的透明亚克力防尘盖，为随后七十年消费电子立下蓝本。",
      specs: [
        { k: "年代产地", v: "1956 年 · 德国博朗与乌尔姆设计学院" },
        { k: "核心语法", v: "去装饰、功能分区网格与诚实工业材质" },
        { k: "文明密码", v: "少即更好，用严谨比例让精密机器保持安静克制的尊严。" },
      ],
      svg: `
        <svg viewBox="0 0 440 300" role="img" aria-label="德国 Braun SK 4 唱片机结构解剖图">
          <rect width="440" height="300" fill="#F2EFE9"/>
          <!-- Acrylic lid hint -->
          <rect x="58" y="48" width="324" height="202" fill="#FAF8F3" stroke="#1A1D1B" stroke-width="1.6"/>
          <!-- Elm wood side cheeks -->
          <rect x="58" y="48" width="16" height="202" fill="#9C7A54" stroke="#1A1D1B" stroke-width="1.2"/>
          <rect x="366" y="48" width="16" height="202" fill="#9C7A54" stroke="#1A1D1B" stroke-width="1.2"/>
          <!-- Turntable platter -->
          <circle cx="164" cy="144" r="64" fill="#1A1D1B"/>
          <circle cx="164" cy="144" r="22" fill="#C8432B"/>
          <circle cx="164" cy="144" r="4" fill="#F2EFE9"/>
          <!-- Tonearm -->
          <line x1="234" y1="84" x2="196" y2="178" stroke="#1A1D1B" stroke-width="3"/>
          <circle cx="234" cy="84" r="7" fill="#545855"/>
          <!-- Speaker grille & control dials -->
          <g fill="#1A1D1B" opacity="0.72">
            <rect x="262" y="76" width="84" height="5"/>
            <rect x="262" y="88" width="84" height="5"/>
            <rect x="262" y="100" width="84" height="5"/>
            <rect x="262" y="112" width="84" height="5"/>
            <rect x="262" y="124" width="84" height="5"/>
          </g>
          <g fill="#EAE4D9" stroke="#1A1D1B" stroke-width="1.3">
            <circle cx="274" cy="196" r="10"/><circle cx="304" cy="196" r="10"/><circle cx="334" cy="196" r="10"/>
          </g>
          <circle cx="274" cy="196" r="3" fill="#C8432B"/>
          <!-- Callout -->
          <text x="58" y="274" fill="#C8432B" font-size="10" font-family="JetBrains Mono, monospace">SNOW WHITE'S COFFIN · SHEET STEEL + ELM + ACRYLIC</text>
        </svg>
      `,
    },
  };

  function initArtifactAtlas() {
    const tabs = document.querySelectorAll(".artifact-tab");
    const viewer = document.getElementById("artifact-viewer");
    if (!tabs.length || !viewer) return;

    function renderArtifact(key) {
      const art = ARTIFACTS[key];
      if (!art) return;

      tabs.forEach((t) => {
        const active = t.dataset.artifact === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      viewer.innerHTML = `
        <div class="artifact-plate">${art.svg}</div>
        <div class="artifact-info">
          <p class="artifact-kicker ${art.civClass}">${art.kicker}</p>
          <h3 class="artifact-title">${art.title}</h3>
          <p class="artifact-summary">${art.summary}</p>
          <dl class="artifact-specs">
            ${art.specs
              .map(
                (s) => `
                <div class="artifact-spec-row">
                  <dt>${s.k}</dt>
                  <dd>${s.v}</dd>
                </div>
              `
              )
              .join("")}
          </dl>
        </div>
      `;
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderArtifact(tab.dataset.artifact));
    });

    renderArtifact("song-porcelain");
  }

  /* ==========================================================================
     6. localStorage Aesthetic Field Checklist
     ========================================================================== */
  const FIELD_STORAGE_KEY = "visual-atlas:east-west:field-archive:v1";

  const FIELD_TASKS = [
    {
      id: "spot-three-os",
      code: "FLD-01",
      text: "环顾手边三件日常物件，分辨它们分别偏向中国曲线气韵、日本侘寂素朴还是欧美几何功能。",
    },
    {
      id: "walk-multi-point",
      code: "FLD-02",
      text: "在公园或街角慢走五分钟，放弃手机定点构图，用散点游观的方式感受景物随脚步切换。",
    },
    {
      id: "leave-ma-space",
      code: "FLD-03",
      text: "给书桌或手机首屏腾出一块刻意不放任何东西的「间」，感受停顿带来的视线松弛。",
    },
    {
      id: "adopt-patina-object",
      code: "FLD-04",
      text: "选一件会随时间越用越温润的器物（粗陶杯、原色皮具或实木托盘），记录它今年与明年不同的光泽。",
    },
    {
      id: "read-next-issue",
      code: "FLD-05",
      text: "带着跨文明的眼睛，继续翻阅丛书下一卷《07 符号与隐喻》。",
    },
  ];

  function loadFieldState() {
    try {
      const raw = window.localStorage.getItem(FIELD_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveFieldState(state) {
    try {
      window.localStorage.setItem(FIELD_STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore private browsing or storage quota errors
    }
  }

  function initFieldArchive() {
    const listEl = document.getElementById("archive-list");
    const counterEl = document.getElementById("archive-counter");
    const fillEl = document.getElementById("archive-progress-fill");
    const noteEl = document.getElementById("archive-hand-note");
    const resetBtn = document.getElementById("btn-reset-archive");
    if (!listEl || !counterEl || !fillEl || !noteEl) return;

    let checkedMap = loadFieldState();

    function updateProgress() {
      const total = FIELD_TASKS.length;
      const done = FIELD_TASKS.filter((item) => Boolean(checkedMap[item.id])).length;
      counterEl.textContent = `${done} / ${total} 已归档`;
      fillEl.style.width = `${Math.round((done / total) * 100)}%`;

      if (done === 0) {
        noteEl.textContent = "编者注：挑一只手边的杯子开始观察，风土就在日常里。";
      } else if (done < total) {
        noteEl.textContent = `已完成 ${done} 项田野观察，你的眼睛正在长出三套文明坐标。`;
      } else {
        noteEl.textContent = "五项田野清单全部归档。你已经读懂了器物背后的风土代码。";
      }
    }

    function renderList() {
      listEl.innerHTML = "";
      FIELD_TASKS.forEach((task) => {
        const isDone = Boolean(checkedMap[task.id]);
        const li = document.createElement("li");
        li.className = "archive-item" + (isDone ? " is-done" : "");

        const label = document.createElement("label");
        label.className = "archive-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "archive-checkbox";
        checkbox.checked = isDone;
        checkbox.addEventListener("change", () => {
          checkedMap[task.id] = checkbox.checked;
          li.classList.toggle("is-done", checkbox.checked);
          saveFieldState(checkedMap);
          updateProgress();
        });

        const code = document.createElement("span");
        code.className = "archive-index";
        code.textContent = task.code;

        const text = document.createElement("span");
        text.className = "archive-text";
        text.textContent = task.text;

        label.appendChild(checkbox);
        label.appendChild(code);
        label.appendChild(text);
        li.appendChild(label);
        listEl.appendChild(li);
      });
      updateProgress();
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checkedMap = {};
        saveFieldState(checkedMap);
        renderList();
      });
    }

    renderList();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTriadLab();
    initOpticsLab();
    initVoidTriptych();
    initPatinaLab();
    initArtifactAtlas();
    initFieldArchive();
  });
})();
