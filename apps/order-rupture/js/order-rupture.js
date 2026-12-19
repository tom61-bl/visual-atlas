/* ==========================================================================
   Visual Atlas · Issue 05 《秩序与破格志》 Order & Rupture
   Interactive Labs:
   1. Century Poster Timeline Morpher (Beethoven 9th + Grid X-Ray)
   2. Proportion X-Ray Analyzer (Parthenon, ISO A4, Ukiyo-e, 16:9)
   3. Whitespace Stress-Test Bench (Flyer -> Gallery)
   4. Classic Order Gallery + localStorage Daily Layout Checklist
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     LAB 01: Century Poster Timeline Morpher
     ======================================================================== */
  const POSTER_ERAS = {
    '1895': {
      badge: '1895 · ART NOUVEAU',
      title: '新艺术运动：雕花框与绝对中轴',
      summary: '所有文字严守居中对称轴，植物曲线花框包住纸面，装饰与信息平分视觉权重。',
      gridRule: '单轴居中对称，四周双层雕花边框锁死版心。',
      typeRule: '古典衬线大号罗马数字，字距舒展，节奏平缓。',
      ruptureMove: '几乎零破格，追求礼堂般的庄严平衡。',
      historyNote: '维也纳分离派与新艺术运动早期海报常见样式，也是阿道夫·路斯即将炮轰的靶子。',
      bg: '#F1E7D0',
      nouveauOpacity: 1,
      swissOpacity: 0,
      postmodernOpacity: 0,
      shapes: {
        red: { cx: 200, cy: 272, r: 48, fill: '#8C3B2B', opacity: 0.2 },
        blue: { x: 152, y: 256, width: 96, height: 32, fill: '#2554A3', opacity: 0, transform: '' },
        yellow: { x: 80, y: 388, width: 240, height: 5, fill: '#A67C46', opacity: 0.55, transform: '' },
        bar: { x: 120, y: 136, width: 160, height: 2, fill: '#6E5536', opacity: 0.7, transform: '' }
      },
      type: {
        kicker: { x: 200, y: 114, rot: 0, anchor: 'middle', fill: '#6E5536', size: 11, family: 'Instrument Serif, serif', ls: '3' },
        num: { text: 'IX', x: 200, y: 296, rot: 0, anchor: 'middle', fill: '#3B2B1E', size: 84, family: 'Instrument Serif, serif', weight: '700' },
        title: { x: 200, y: 174, rot: 0, anchor: 'middle', fill: '#2A1E14', size: 28, family: 'Noto Serif SC, serif', weight: '900' },
        en: { x: 200, y: 202, rot: 0, anchor: 'middle', fill: '#6E5536', size: 13.5, family: 'Instrument Serif, serif', style: 'italic' },
        meta: { x: 200, y: 432, rot: 0, anchor: 'middle', fill1: '#3B2B1E', fill2: '#6E5536' }
      },
      xraySvg: `
        <line x1="200" y1="10" x2="200" y2="530" stroke="#2554A3" stroke-width="1.2" stroke-dasharray="5 4"/>
        <rect x="30" y="30" width="340" height="480" fill="none" stroke="#2554A3" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="200" cy="272" r="116" fill="none" stroke="#2554A3" stroke-width="1" stroke-dasharray="4 3"/>
        <text x="206" y="46" fill="#2554A3" font-size="9" font-family="JetBrains Mono, monospace">AXIS X=200 (SYMMETRY)</text>
      `
    },
    '1923': {
      badge: '1923 · BAUHAUS WEIMAR',
      title: '包豪斯：拆掉花边，三原色与斜轴构成',
      summary: '居中对称被彻底推翻。红圆、蓝方与黑条按视觉重量非对称配平，黑体文字如建筑梁柱横贯画面。',
      gridRule: '非对称左对齐主轴，叠加 18 度斜向动能线。',
      typeRule: '无衬线粗黑字阶，用红黑反差替代一切装饰花边。',
      ruptureMove: '红圆直接压过分栏线，文字块贴齐黑条边缘。',
      historyNote: '1923 年包豪斯魏玛大展确立了红黄蓝三原色与几何构成的新视觉语法。',
      bg: '#F4F0E6',
      nouveauOpacity: 0,
      swissOpacity: 0,
      postmodernOpacity: 0,
      shapes: {
        red: { cx: 286, cy: 190, r: 78, fill: '#D13B27', opacity: 0.96 },
        blue: { x: 34, y: 318, width: 112, height: 112, fill: '#2554A3', opacity: 0.95, transform: '' },
        yellow: { x: 162, y: 318, width: 204, height: 28, fill: '#D9A426', opacity: 0.95, transform: '' },
        bar: { x: 34, y: 110, width: 332, height: 14, fill: '#141518', opacity: 1, transform: '' }
      },
      type: {
        kicker: { x: 34, y: 88, rot: 0, anchor: 'start', fill: '#D13B27', size: 11.5, family: 'JetBrains Mono, monospace', ls: '2' },
        num: { text: '9', x: 286, y: 232, rot: 0, anchor: 'middle', fill: '#F4F0E6', size: 120, family: 'Syne, sans-serif', weight: '800' },
        title: { x: 34, y: 180, rot: 0, anchor: 'start', fill: '#141518', size: 28, family: 'Noto Sans SC, sans-serif', weight: '700' },
        en: { x: 34, y: 214, rot: 0, anchor: 'start', fill: '#141518', size: 13, family: 'Syne, sans-serif', style: 'normal' },
        meta: { x: 162, y: 382, rot: 0, anchor: 'start', fill1: '#141518', fill2: '#2554A3' }
      },
      xraySvg: `
        <line x1="34" y1="16" x2="34" y2="524" stroke="#2554A3" stroke-width="1.2"/>
        <line x1="162" y1="16" x2="162" y2="524" stroke="#2554A3" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="366" y1="16" x2="366" y2="524" stroke="#2554A3" stroke-width="1.2"/>
        <line x1="34" y1="430" x2="366" y2="110" stroke="#D13B27" stroke-width="1" stroke-dasharray="5 4"/>
        <text x="40" y="34" fill="#2554A3" font-size="9" font-family="JetBrains Mono, monospace">BAUHAUS ASYMMETRIC AXIS</text>
      `
    },
    '1958': {
      badge: '1958 · SWISS INTERNATIONAL STYLE',
      title: '瑞士网格：数学弧线与精密栏位',
      summary: '约瑟夫·米勒-布罗克曼将乐章节奏翻译成同心几何弧，所有文字严丝合缝锁入四栏模数网格。',
      gridRule: '4 栏 × 6 行严格模数网格，12px 固定栏间距。',
      typeRule: '极克制左对齐无衬线体，字号反差干净利落。',
      ruptureMove: '以同心音律弧线占据大半画幅，用留白衬出数学秩序。',
      historyNote: '苏黎世音乐厅系列海报是国际主义平面风格与《网格系统》理论的巅峰实践。',
      bg: '#F4F0E6',
      nouveauOpacity: 0,
      swissOpacity: 1,
      postmodernOpacity: 0,
      shapes: {
        red: { cx: 200, cy: 320, r: 10, fill: '#D13B27', opacity: 0 },
        blue: { x: 36, y: 344, width: 328, height: 2, fill: '#141518', opacity: 1, transform: '' },
        yellow: { x: 212, y: 176, width: 152, height: 8, fill: '#D9A426', opacity: 0.9, transform: '' },
        bar: { x: 36, y: 36, width: 328, height: 2, fill: '#141518', opacity: 0.9, transform: '' }
      },
      type: {
        kicker: { x: 36, y: 60, rot: 0, anchor: 'start', fill: '#555861', size: 10, family: 'JetBrains Mono, monospace', ls: '1.5' },
        num: { text: '9', x: 364, y: 144, rot: 0, anchor: 'end', fill: '#141518', size: 106, family: 'Syne, sans-serif', weight: '800' },
        title: { x: 36, y: 392, rot: 0, anchor: 'start', fill: '#141518', size: 26, family: 'Noto Sans SC, sans-serif', weight: '700' },
        en: { x: 36, y: 420, rot: 0, anchor: 'start', fill: '#D13B27', size: 13.5, family: 'Plus Jakarta Sans, sans-serif', style: 'normal' },
        meta: { x: 212, y: 468, rot: 0, anchor: 'start', fill1: '#141518', fill2: '#555861' }
      },
      xraySvg: `
        <g stroke="#2554A3" stroke-width="0.85" opacity="0.85">
          <rect x="36" y="36" width="73" height="468" fill="rgba(37,84,163,0.06)"/>
          <rect x="121" y="36" width="73" height="468" fill="rgba(37,84,163,0.06)"/>
          <rect x="206" y="36" width="73" height="468" fill="rgba(37,84,163,0.06)"/>
          <rect x="291" y="36" width="73" height="468" fill="rgba(37,84,163,0.06)"/>
          <line x1="20" y1="176" x2="380" y2="176" stroke-dasharray="3 3"/>
          <line x1="20" y1="320" x2="380" y2="320" stroke-dasharray="3 3"/>
          <line x1="20" y1="440" x2="380" y2="440" stroke-dasharray="3 3"/>
        </g>
        <text x="36" y="26" fill="#2554A3" font-size="9" font-family="JetBrains Mono, monospace">SWISS 4-COL MODULAR GRID · 12PX GUTTER</text>
      `
    },
    '1995': {
      badge: '1995 · POSTMODERN RUPTURE',
      title: '后现代破格：倾斜碰撞与规则叛逃',
      summary: '数字桌面排版普及后，设计师主动撕裂瑞士模数。巨型数字冲出裁切边，色带斜切穿破标题栏。',
      gridRule: '先立暗网格，再将主视觉旋转 8 度蓄意脱轨。',
      typeRule: '极端字号对比与层叠压字，制造强烈情绪张力。',
      ruptureMove: '数字 9 放大溢出版面，黄斜带直接横穿画面中腹。',
      historyNote: '受沃尔夫冈·魏因加特与大卫·卡尔森启发，90 年代杂志与音乐海报走向反叛实验。',
      bg: '#141518',
      nouveauOpacity: 0,
      swissOpacity: 0,
      postmodernOpacity: 1,
      shapes: {
        red: { cx: 88, cy: 408, r: 96, fill: '#D13B27', opacity: 0.85 },
        blue: { x: 240, y: 24, width: 146, height: 196, fill: '#2554A3', opacity: 0.88, transform: '' },
        yellow: { x: 22, y: 472, width: 180, height: 14, fill: '#D9A426', opacity: 0.9, transform: '' },
        bar: { x: 22, y: 66, width: 140, height: 4, fill: '#F4F0E6', opacity: 0.7, transform: '' }
      },
      type: {
        kicker: { x: 28, y: 52, rot: -4, anchor: 'start', fill: '#D9A426', size: 11, family: 'JetBrains Mono, monospace', ls: '2.5' },
        num: { text: '9', x: 318, y: 294, rot: 10, anchor: 'middle', fill: '#F4F0E6', size: 196, family: 'Syne, sans-serif', weight: '800' },
        title: { x: 28, y: 178, rot: -7, anchor: 'start', fill: '#141518', size: 30, family: 'Noto Sans SC, sans-serif', weight: '700' },
        en: { x: 34, y: 256, rot: 3, anchor: 'start', fill: '#F4F0E6', size: 15, family: 'Syne, sans-serif', style: 'normal' },
        meta: { x: 274, y: 416, rot: 0, anchor: 'start', fill1: '#F4F0E6', fill2: '#D9A426' }
      },
      xraySvg: `
        <g stroke="#5D90E8" stroke-width="0.9" opacity="0.85">
          <line x1="28" y1="12" x2="28" y2="528" stroke-dasharray="3 4"/>
          <line x1="260" y1="12" x2="260" y2="528" stroke-dasharray="3 4"/>
          <line x1="10" y1="196" x2="390" y2="146" stroke="#EA5640" stroke-width="1.3"/>
          <line x1="318" y1="40" x2="278" y2="330" stroke="#EFC04A" stroke-width="1.2" stroke-dasharray="5 3"/>
        </g>
        <text x="28" y="24" fill="#5D90E8" font-size="9" font-family="JetBrains Mono, monospace">RUPTURE VECTOR: -7° / +10° COLLISION</text>
      `
    },
    '2026': {
      badge: '2026 · DIGITAL MINIMALISM',
      title: '数字极简：大留白与呼吸感微秩序',
      summary: '经历过载时代后，当代设计回归极高留白率与清晰信息层级，仅凭一枚红点与精准间距撑起整张画布。',
      gridRule: '12 栏弹性画布 + 15% 四周安全留白，单轴极简对齐。',
      typeRule: '衬线大标题与等宽标签混排，字距与行高高度克制。',
      ruptureMove: '删掉九成图形元素，让大片空白本身成为主角。',
      historyNote: '回应屏幕注意力稀缺的当代印刷与界面美学：克制留白即最高级信号。',
      bg: '#FAF8F3',
      nouveauOpacity: 0,
      swissOpacity: 0,
      postmodernOpacity: 0,
      shapes: {
        red: { cx: 344, cy: 64, r: 10, fill: '#D13B27', opacity: 1 },
        blue: { x: 46, y: 446, width: 308, height: 1, fill: '#141518', opacity: 0.22, transform: '' },
        yellow: { x: 46, y: 266, width: 42, height: 3, fill: '#D13B27', opacity: 1, transform: '' },
        bar: { x: 46, y: 92, width: 308, height: 1, fill: '#141518', opacity: 0.16, transform: '' }
      },
      type: {
        kicker: { x: 46, y: 68, rot: 0, anchor: 'start', fill: '#555861', size: 10, family: 'JetBrains Mono, monospace', ls: '2' },
        num: { text: '09', x: 46, y: 238, rot: 0, anchor: 'start', fill: '#141518', size: 88, family: 'Instrument Serif, serif', weight: '400' },
        title: { x: 46, y: 316, rot: 0, anchor: 'start', fill: '#141518', size: 28, family: 'Noto Serif SC, serif', weight: '900' },
        en: { x: 46, y: 346, rot: 0, anchor: 'start', fill: '#555861', size: 13, family: 'Plus Jakarta Sans, sans-serif', style: 'normal' },
        meta: { x: 46, y: 474, rot: 0, anchor: 'start', fill1: '#141518', fill2: '#555861' }
      },
      xraySvg: `
        <g stroke="#2554A3" stroke-width="0.85" opacity="0.8">
          <rect x="46" y="46" width="308" height="448" fill="none" stroke-dasharray="4 3"/>
          <line x1="46" y1="266" x2="354" y2="266" stroke="#D13B27" stroke-dasharray="3 3"/>
          <rect x="196" y="110" width="144" height="140" fill="rgba(37,84,163,0.08)"/>
        </g>
        <text x="46" y="34" fill="#2554A3" font-size="9" font-family="JetBrains Mono, monospace">SAFE MARGIN 15% · VOID RATIO 64%</text>
      `
    }
  };

  function initPosterMorphLab() {
    const svg = document.getElementById('beethoven-poster-svg');
    const eraTabs = document.querySelectorAll('#poster-morph-lab .era-tab');
    const xrayBtn = document.getElementById('btn-poster-xray');
    const xrayLayer = document.getElementById('poster-xray-overlay');
    const xrayStatusTag = document.getElementById('xray-status-tag');
    if (!svg || !eraTabs.length) return;

    const elBg = document.getElementById('p-bg');
    const elNouveau = document.getElementById('layer-nouveau');
    const elSwiss = document.getElementById('layer-swiss-arcs');
    const elPost = document.getElementById('layer-postmodern');
    const sRed = document.getElementById('shape-red');
    const sBlue = document.getElementById('shape-blue');
    const sYellow = document.getElementById('shape-yellow');
    const sBar = document.getElementById('shape-bar');

    const gKicker = document.getElementById('p-type-kicker');
    const gNum = document.getElementById('p-type-num');
    const gTitle = document.getElementById('p-type-title');
    const gEn = document.getElementById('p-type-en');
    const gMeta = document.getElementById('p-type-meta');

    const tKicker = document.getElementById('t-kicker');
    const tNum = document.getElementById('t-num');
    const tTitle = document.getElementById('t-title');
    const tEn = document.getElementById('t-en');
    const tMeta1 = document.getElementById('t-meta1');
    const tMeta2 = document.getElementById('t-meta2');

    const outBadge = document.getElementById('era-badge');
    const outTitle = document.getElementById('era-title');
    const outSummary = document.getElementById('era-summary');
    const outGrid = document.getElementById('era-grid-rule');
    const outType = document.getElementById('era-type-rule');
    const outRupture = document.getElementById('era-rupture-move');
    const outHistory = document.getElementById('era-history-note');

    let activeEra = '1895';

    function applyEra(eraKey) {
      const cfg = POSTER_ERAS[eraKey];
      if (!cfg) return;
      activeEra = eraKey;

      elBg.setAttribute('fill', cfg.bg);
      elNouveau.setAttribute('opacity', cfg.nouveauOpacity);
      elSwiss.setAttribute('opacity', cfg.swissOpacity);
      elPost.setAttribute('opacity', cfg.postmodernOpacity);

      // Shapes
      sRed.setAttribute('cx', cfg.shapes.red.cx);
      sRed.setAttribute('cy', cfg.shapes.red.cy);
      sRed.setAttribute('r', cfg.shapes.red.r);
      sRed.setAttribute('fill', cfg.shapes.red.fill);
      sRed.setAttribute('opacity', cfg.shapes.red.opacity);

      sBlue.setAttribute('x', cfg.shapes.blue.x);
      sBlue.setAttribute('y', cfg.shapes.blue.y);
      sBlue.setAttribute('width', cfg.shapes.blue.width);
      sBlue.setAttribute('height', cfg.shapes.blue.height);
      sBlue.setAttribute('fill', cfg.shapes.blue.fill);
      sBlue.setAttribute('opacity', cfg.shapes.blue.opacity);

      sYellow.setAttribute('x', cfg.shapes.yellow.x);
      sYellow.setAttribute('y', cfg.shapes.yellow.y);
      sYellow.setAttribute('width', cfg.shapes.yellow.width);
      sYellow.setAttribute('height', cfg.shapes.yellow.height);
      sYellow.setAttribute('fill', cfg.shapes.yellow.fill);
      sYellow.setAttribute('opacity', cfg.shapes.yellow.opacity);

      sBar.setAttribute('x', cfg.shapes.bar.x);
      sBar.setAttribute('y', cfg.shapes.bar.y);
      sBar.setAttribute('width', cfg.shapes.bar.width);
      sBar.setAttribute('height', cfg.shapes.bar.height);
      sBar.setAttribute('fill', cfg.shapes.bar.fill);
      sBar.setAttribute('opacity', cfg.shapes.bar.opacity);

      // Typography groups
      const tp = cfg.type;
      gKicker.setAttribute('transform', `translate(${tp.kicker.x}, ${tp.kicker.y}) rotate(${tp.kicker.rot})`);
      tKicker.setAttribute('text-anchor', tp.kicker.anchor);
      tKicker.setAttribute('fill', tp.kicker.fill);
      tKicker.setAttribute('font-size', tp.kicker.size);
      tKicker.setAttribute('font-family', tp.kicker.family);
      tKicker.setAttribute('letter-spacing', tp.kicker.ls);

      gNum.setAttribute('transform', `translate(${tp.num.x}, ${tp.num.y}) rotate(${tp.num.rot})`);
      tNum.textContent = tp.num.text;
      tNum.setAttribute('text-anchor', tp.num.anchor);
      tNum.setAttribute('fill', tp.num.fill);
      tNum.setAttribute('font-size', tp.num.size);
      tNum.setAttribute('font-family', tp.num.family);
      tNum.setAttribute('font-weight', tp.num.weight);

      gTitle.setAttribute('transform', `translate(${tp.title.x}, ${tp.title.y}) rotate(${tp.title.rot})`);
      tTitle.setAttribute('text-anchor', tp.title.anchor);
      tTitle.setAttribute('fill', tp.title.fill);
      tTitle.setAttribute('font-size', tp.title.size);
      tTitle.setAttribute('font-family', tp.title.family);
      tTitle.setAttribute('font-weight', tp.title.weight);

      gEn.setAttribute('transform', `translate(${tp.en.x}, ${tp.en.y}) rotate(${tp.en.rot})`);
      tEn.setAttribute('text-anchor', tp.en.anchor);
      tEn.setAttribute('fill', tp.en.fill);
      tEn.setAttribute('font-size', tp.en.size);
      tEn.setAttribute('font-family', tp.en.family);
      tEn.setAttribute('font-style', tp.en.style);

      gMeta.setAttribute('transform', `translate(${tp.meta.x}, ${tp.meta.y}) rotate(${tp.meta.rot})`);
      tMeta1.setAttribute('text-anchor', tp.meta.anchor);
      tMeta1.setAttribute('fill', tp.meta.fill1);
      tMeta2.setAttribute('text-anchor', tp.meta.anchor);
      tMeta2.setAttribute('fill', tp.meta.fill2);

      // X-Ray overlay content
      xrayLayer.innerHTML = cfg.xraySvg;

      // Readout copy
      outBadge.textContent = cfg.badge;
      outTitle.textContent = cfg.title;
      outSummary.textContent = cfg.summary;
      outGrid.textContent = cfg.gridRule;
      outType.textContent = cfg.typeRule;
      outRupture.textContent = cfg.ruptureMove;
      outHistory.textContent = cfg.historyNote;

      eraTabs.forEach((btn) => {
        const isCurrent = btn.dataset.era === eraKey;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });
    }

    eraTabs.forEach((btn) => {
      btn.addEventListener('click', () => applyEra(btn.dataset.era));
    });

    xrayBtn.addEventListener('click', () => {
      const next = xrayBtn.getAttribute('aria-pressed') !== 'true';
      xrayBtn.setAttribute('aria-pressed', String(next));
      svg.classList.toggle('is-xray', next);
      xrayStatusTag.textContent = next ? 'X-Ray: 开启' : 'X-Ray: 关闭';
    });

    applyEra(activeEra);
  }

  /* ========================================================================
     LAB 02: Proportion X-Ray Analyzer
     ======================================================================== */
  const PROPORTION_SUBJECTS = {
    parthenon: {
      ratio: 'RATIO · 1 : 1.618 (GOLDEN RECTANGLE)',
      title: '帕特农神庙立面',
      desc: '古希腊多立克柱式立面的总宽与总高逼近黄金矩形，横梁与山花高度切分出稳定的古典节奏。',
      anchor: '打开黄金螺旋，会发现立面宽度与檐部横梁交汇于主分割线，柱列间距形成均匀律动。',
      handNote: '黄金比例管住大轮廓，细微的柱身收分替冰冷石材注入呼吸。',
      artSvg: `
        <rect x="40" y="34" width="480" height="292" fill="#181B22" stroke="rgba(242,239,231,0.18)" stroke-width="1"/>
        <!-- Pediment -->
        <polygon points="84,126 280,58 476,126" fill="#2A2E38" stroke="#F2EFE7" stroke-width="1.5"/>
        <polygon points="116,120 280,68 444,120" fill="none" stroke="rgba(242,239,231,0.45)" stroke-width="1"/>
        <!-- Entablature -->
        <rect x="90" y="126" width="380" height="24" fill="#232730" stroke="#F2EFE7" stroke-width="1.2"/>
        <!-- 8 Doric Columns -->
        <g fill="#D8D2C5" opacity="0.88">
          <rect x="104" y="150" width="22" height="132"/>
          <rect x="150" y="150" width="22" height="132"/>
          <rect x="196" y="150" width="22" height="132"/>
          <rect x="242" y="150" width="22" height="132"/>
          <rect x="296" y="150" width="22" height="132"/>
          <rect x="342" y="150" width="22" height="132"/>
          <rect x="388" y="150" width="22" height="132"/>
          <rect x="434" y="150" width="22" height="132"/>
        </g>
        <!-- Stylobate Steps -->
        <rect x="84" y="282" width="392" height="12" fill="#2E323D" stroke="#F2EFE7" stroke-width="1"/>
        <rect x="74" y="294" width="412" height="14" fill="#232730" stroke="#F2EFE7" stroke-width="1"/>
        <text x="52" y="318" fill="#A4A8B3" font-size="9.5" font-family="JetBrains Mono, monospace">PARTHENON FACADE · ATHENS</text>
      `
    },
    a4: {
      ratio: 'RATIO · 1 : √2 (1 : 1.4142)',
      title: 'ISO A4 国际纸张',
      desc: '1922 年德国 DIN 476 确立的工业奇迹：把 A4 对折得到 A5，再对折得到 A6，长宽比永远锁死 1:1.414。',
      anchor: '打开 √2 对折线，可见每次中分都在不裁废边的前提下延续完全相同的版面骨架。',
      handNote: '黄金螺旋画起来浪漫，根号二对折才真正撑起了现代印刷工业。',
      artSvg: `
        <rect x="40" y="34" width="480" height="292" fill="#181B22" stroke="rgba(242,239,231,0.18)" stroke-width="1"/>
        <!-- Horizontal ISO A-series Sheet (412 x 291 -> 1.415) -->
        <rect x="74" y="42" width="412" height="276" fill="#F4F0E6" stroke="#141518" stroke-width="1.5"/>
        <!-- Recursive A5 / A6 / A7 subdivisions -->
        <line x1="280" y1="42" x2="280" y2="318" stroke="#141518" stroke-width="1.2"/>
        <line x1="280" y1="180" x2="486" y2="180" stroke="#141518" stroke-width="1"/>
        <line x1="383" y1="180" x2="383" y2="318" stroke="#141518" stroke-width="1"/>
        <line x1="383" y1="249" x2="486" y2="249" stroke="#141518" stroke-width="0.9"/>
        <text x="176" y="190" text-anchor="middle" fill="#141518" font-size="38" font-family="Syne, sans-serif" font-weight="800">A5</text>
        <text x="383" y="122" text-anchor="middle" fill="#2554A3" font-size="26" font-family="Syne, sans-serif" font-weight="700">A6</text>
        <text x="331" y="256" text-anchor="middle" fill="#D13B27" font-size="20" font-family="Syne, sans-serif" font-weight="700">A7</text>
        <text x="434" y="220" text-anchor="middle" fill="#555861" font-size="14" font-family="JetBrains Mono, monospace">A8</text>
        <text x="86" y="64" fill="#555861" font-size="9.5" font-family="JetBrains Mono, monospace">ISO 216 · 297 × 210 MM</text>
      `
    },
    ukiyoe: {
      ratio: 'RATIO · DYNAMIC ARC & THIRDS',
      title: '浮世绘：巨浪与富士构图',
      desc: '葛饰北斋《神奈川冲浪里》用一条巨大的反 C 形浪弧框住远景富士山，动静在一张纸面里剧烈拉扯。',
      anchor: '叠加黄金螺旋与三分九宫格，会看见巨浪卷心紧贴右下焦点，富士山峰稳坐下三分线。',
      handNote: '东方画师不用圆规画黄金螺旋，却凭眼力把力量收束在同一个交点。',
      artSvg: `
        <rect x="40" y="34" width="480" height="292" fill="#ECE4D0" stroke="rgba(242,239,231,0.22)" stroke-width="1"/>
        <!-- Sky warm tint -->
        <rect x="40" y="34" width="480" height="170" fill="#E3D7BD"/>
        <!-- Mount Fuji focal peak -->
        <polygon points="318,262 376,204 436,262" fill="#1E385C"/>
        <polygon points="362,218 376,204 391,218 382,216 376,222 369,216" fill="#FAF7F0"/>
        <!-- Great Wave sweeping blue mass -->
        <path d="M 40 240 C 120 84, 290 66, 330 144 C 280 120, 210 156, 224 236 C 248 296, 370 296, 520 264 L 520 326 L 40 326 Z" fill="#2554A3"/>
        <path d="M 116 156 C 176 96, 276 88, 326 144" fill="none" stroke="#FAF7F0" stroke-width="9" stroke-linecap="round"/>
        <!-- Red artist cartouche -->
        <rect x="64" y="54" width="22" height="58" fill="#D13B27"/>
        <text x="75" y="88" text-anchor="middle" fill="#FAF7F0" font-size="11" font-family="Noto Serif SC, serif" font-weight="700">浪</text>
      `
    },
    screen: {
      ratio: 'RATIO · 16 : 9 (1.778 WIDESCREEN)',
      title: '16:9 现代银幕与界面画幅',
      desc: '从院线宽银幕到桌面显示器，16:9 横向视野天然偏向左右叙事与三分法构图。',
      anchor: '打开三分法九宫格，主体人物站立在左侧三分线，右侧留出大片视线延伸空间。',
      handNote: '横向画幅最怕把主角钉死在正中央，偏开一格，故事立刻有了去处。',
      artSvg: `
        <rect x="40" y="45" width="480" height="270" fill="#181C24" stroke="rgba(242,239,231,0.28)" stroke-width="1.2"/>
        <!-- Horizon & architectural light beam -->
        <rect x="40" y="225" width="480" height="90" fill="#11141A"/>
        <polygon points="300,45 520,45 520,225 380,225" fill="rgba(239,192,74,0.12)"/>
        <!-- Subject standing on left rule-of-thirds vertical -->
        <circle cx="200" cy="144" r="16" fill="#F2EFE7"/>
        <path d="M 178 225 L 184 166 L 216 166 L 222 225 Z" fill="#D13B27"/>
        <!-- Minimalist subtitle bar -->
        <rect x="210" y="282" width="140" height="6" fill="rgba(242,239,231,0.45)"/>
        <text x="54" y="66" fill="#A4A8B3" font-size="9.5" font-family="JetBrains Mono, monospace">1920 × 1080 · 16:9 VIEWPORT</text>
      `
    }
  };

  const PROPORTION_OVERLAYS = {
    golden: `
      <g stroke="#EFC04A" fill="none" stroke-width="1.5">
        <rect x="40" y="34" width="480" height="292" stroke-dasharray="5 3" opacity="0.7"/>
        <line x1="336" y1="34" x2="336" y2="326" opacity="0.85"/>
        <line x1="336" y1="214" x2="520" y2="214" opacity="0.85"/>
        <line x1="406" y1="214" x2="406" y2="326" opacity="0.85"/>
        <path d="M 40 326 A 292 292 0 0 1 336 34 A 180 180 0 0 1 520 214 A 112 112 0 0 1 406 326 A 70 70 0 0 1 336 256" stroke-width="2.2"/>
        <circle cx="378" cy="242" r="5" fill="#EFC04A"/>
        <text x="344" y="52" fill="#EFC04A" font-size="9.5" font-family="JetBrains Mono, monospace">φ = 1.618</text>
      </g>
    `,
    root2: `
      <g stroke="#5D90E8" fill="none" stroke-width="1.5">
        <rect x="74" y="42" width="412" height="276" stroke-dasharray="4 3"/>
        <line x1="280" y1="42" x2="280" y2="318" stroke-width="1.8"/>
        <line x1="74" y1="318" x2="486" y2="42" stroke-dasharray="6 4" opacity="0.8"/>
        <line x1="280" y1="180" x2="486" y2="180" stroke-dasharray="4 3"/>
        <circle cx="280" cy="180" r="5" fill="#5D90E8"/>
        <text x="288" y="60" fill="#5D90E8" font-size="9.5" font-family="JetBrains Mono, monospace">1 : √2 FOLD</text>
      </g>
    `,
    thirds: `
      <g stroke="#EA5640" fill="none" stroke-width="1.3">
        <line x1="200" y1="34" x2="200" y2="326" stroke-dasharray="4 3"/>
        <line x1="360" y1="34" x2="360" y2="326" stroke-dasharray="4 3"/>
        <line x1="40" y1="131" x2="520" y2="131" stroke-dasharray="4 3"/>
        <line x1="40" y1="229" x2="520" y2="229" stroke-dasharray="4 3"/>
        <circle cx="200" cy="131" r="4.5" fill="#EA5640"/>
        <circle cx="360" cy="131" r="4.5" fill="#EA5640"/>
        <circle cx="200" cy="229" r="4.5" fill="#EA5640"/>
        <circle cx="360" cy="229" r="4.5" fill="#EA5640"/>
        <text x="206" y="50" fill="#EA5640" font-size="9.5" font-family="JetBrains Mono, monospace">RULE OF THIRDS</text>
      </g>
    `
  };

  function initProportionXrayLab() {
    const svg = document.getElementById('proportion-svg');
    const subjectTabs = document.querySelectorAll('#proportion-xray-lab .subject-tab');
    const overlayChips = document.querySelectorAll('#proportion-xray-lab .overlay-chip');
    if (!svg || !subjectTabs.length) return;

    const outRatio = document.getElementById('prop-ratio-pill');
    const outTitle = document.getElementById('prop-title');
    const outDesc = document.getElementById('prop-desc');
    const outAnchor = document.getElementById('prop-anchor');
    const outHand = document.getElementById('prop-hand-note');

    let currentSubject = 'parthenon';
    const activeOverlays = new Set(['golden']);

    function render() {
      const subj = PROPORTION_SUBJECTS[currentSubject];
      if (!subj) return;

      let markup = subj.artSvg;
      activeOverlays.forEach((key) => {
        if (PROPORTION_OVERLAYS[key]) {
          markup += PROPORTION_OVERLAYS[key];
        }
      });
      svg.innerHTML = markup;

      outRatio.textContent = subj.ratio;
      outTitle.textContent = subj.title;
      outDesc.textContent = subj.desc;
      outAnchor.textContent = subj.anchor;
      outHand.textContent = subj.handNote;

      subjectTabs.forEach((btn) => {
        const active = btn.dataset.subject === currentSubject;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      overlayChips.forEach((btn) => {
        const active = activeOverlays.has(btn.dataset.overlay);
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    subjectTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSubject = btn.dataset.subject;
        render();
      });
    });

    overlayChips.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.overlay;
        if (activeOverlays.has(key)) {
          activeOverlays.delete(key);
        } else {
          activeOverlays.add(key);
        }
        render();
      });
    });

    render();
  }

  /* ========================================================================
     LAB 03: Whitespace Stress-Test Bench (Flyer -> Gallery)
     ======================================================================== */
  function initWhitespaceLab() {
    const wsSlider = document.getElementById('slider-whitespace');
    const scaleSlider = document.getElementById('slider-scale');
    const wsOut = document.getElementById('val-whitespace');
    const scaleOut = document.getElementById('val-scale');
    const frame = document.getElementById('live-poster-frame');
    const cornerTag = document.getElementById('lp-corner-tag');
    const badge = document.getElementById('ws-verdict-badge');
    const scanTime = document.getElementById('ws-scan-time');
    const critiqueText = document.getElementById('ws-critique-text');
    const barBreath = document.getElementById('bar-breath');
    const barHierarchy = document.getElementById('bar-hierarchy');
    const presets = document.querySelectorAll('#whitespace-lab .preset-pill');

    if (!wsSlider || !scaleSlider || !frame) return;

    function updateBench() {
      const ws = Number(wsSlider.value);
      const sc = Number(scaleSlider.value);

      wsOut.textContent = `${ws}%`;
      scaleOut.textContent = `${sc.toFixed(1)}x`;

      // Map whitespace (10-65) to padding (10px - 46px) & gap (5px - 22px)
      const padPx = Math.round(10 + ((ws - 10) / 55) * 36);
      const gapPx = Math.round(5 + ((ws - 10) / 55) * 16);
      frame.style.setProperty('--ws-pad', `${padPx}px`);
      frame.style.setProperty('--ws-gap', `${gapPx}px`);
      frame.style.setProperty('--title-scale', sc.toFixed(2));

      frame.classList.remove('state-swiss', 'state-gallery');
      badge.classList.remove('is-good', 'is-gallery');

      let verdict = '';
      let critique = '';
      let estSeconds = 4.6;

      if (ws < 22) {
        verdict = '街头传单 · 窒息过载';
        critique = '边距紧贴纸边，文字挤成一团。读者三秒内找不到入口，只会顺手划走。';
        cornerTag.textContent = '限时早鸟 · 扫码抢票';
        estSeconds = 4.9 - (sc - 1.2) * 0.4;
      } else if (ws >= 22 && ws < 42) {
        frame.classList.add('state-swiss');
        cornerTag.textContent = 'PUBLIC EXHIBITION';
        if (sc < 1.8) {
          verdict = '呼吸尚可 · 主次偏平';
          critique = '四周总算松了口气，可标题与正文块头太近，视线仍缺少第一落点。';
          estSeconds = 3.1;
        } else {
          badge.classList.add('is-good');
          verdict = '瑞士刊物 · 清晰克制';
          critique = '留白与字阶同时就位，信息层次干脆利落，适合商业报告与独立刊物。';
          estSeconds = 1.9;
        }
      } else {
        frame.classList.add('state-gallery');
        cornerTag.textContent = 'EDITION 05';
        if (sc < 1.9) {
          verdict = '过度稀释 · 视觉失焦';
          critique = '空白够大，主角却太小气。大留白必须配上强标题，才撑得起气场。';
          estSeconds = 2.6;
        } else {
          badge.classList.add('is-gallery');
          verdict = '美术馆画廊 · 呼吸充沛';
          critique = '一半纸面安静退后，标题独自立在焦点上。高级感来自克制，来自敢留空。';
          estSeconds = 1.1;
        }
      }

      badge.textContent = verdict;
      critiqueText.textContent = critique;
      scanTime.textContent = `首屏扫读：${Math.max(0.9, estSeconds).toFixed(1)}s`;

      const breathPct = Math.min(100, Math.round(((ws - 10) / 55) * 100));
      const hierPct = Math.min(100, Math.round(((sc - 1.2) / 2.8) * 100));
      barBreath.style.width = `${Math.max(8, breathPct)}%`;
      barHierarchy.style.width = `${Math.max(8, hierPct)}%`;
    }

    wsSlider.addEventListener('input', updateBench);
    scaleSlider.addEventListener('input', updateBench);

    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        wsSlider.value = btn.dataset.ws;
        scaleSlider.value = btn.dataset.scale;
        presets.forEach((p) => p.classList.toggle('is-active', p === btn));
        updateBench();
      });
    });

    updateBench();
  }

  /* ========================================================================
     CH 05: Classic Order Gallery
     ======================================================================== */
  const GALLERY_SPECIMENS = [
    {
      year: '1908',
      title: '《装饰与罪恶》',
      sub: 'Adolf Loos · 维也纳现代主义宣言',
      meta: 'ESSAY · VIENNA 1908',
      desc: '阿道夫·路斯向繁复雕花宣战。他指出当代文明无需靠浮雕伪装高贵，诚实的比例与材质本身就足够动人。',
      lesson: '先把页面里所有纯装饰边框与阴影删掉，留下的结构才经得起检验。',
      svg: `
        <svg viewBox="0 0 320 170" role="img" aria-label="装饰剥离对照图">
          <rect x="16" y="16" width="128" height="138" fill="#FAF7F0" stroke="#141518" stroke-width="1"/>
          <rect x="26" y="26" width="108" height="118" fill="none" stroke="#D9A426" stroke-width="1.5" stroke-dasharray="4 2"/>
          <line x1="20" y1="20" x2="140" y2="150" stroke="#D13B27" stroke-width="2.5"/>
          <line x1="140" y1="20" x2="20" y2="150" stroke="#D13B27" stroke-width="2.5"/>
          <rect x="176" y="16" width="128" height="138" fill="#141518"/>
          <rect x="196" y="42" width="88" height="16" fill="#F4F0E6"/>
          <rect x="196" y="68" width="56" height="8" fill="#2554A3"/>
          <rect x="196" y="120" width="88" height="2" fill="#D9A426"/>
        </svg>
      `
    },
    {
      year: '1923',
      title: '包豪斯魏玛大展海报',
      sub: 'Joost Schmidt · 三原色与几何构成',
      meta: 'POSTER · WEIMAR 1923',
      desc: '红黄蓝几何块与斜向构成彻底改写了二十世纪海报语言。字体第一次像建筑构件一样参与空间平衡。',
      lesson: '颜色克制在两到三种高辨识主色，靠面积比例制造节奏。',
      svg: `
        <svg viewBox="0 0 320 170" role="img" aria-label="包豪斯几何构成示意">
          <rect x="20" y="12" width="280" height="146" fill="#F4F0E6" stroke="#141518" stroke-width="1.2"/>
          <line x1="40" y1="142" x2="280" y2="28" stroke="#141518" stroke-width="12"/>
          <circle cx="116" cy="76" r="36" fill="#D13B27"/>
          <rect x="184" y="84" width="66" height="54" fill="#2554A3"/>
          <polygon points="220,24 274,78 220,78" fill="#D9A426"/>
        </svg>
      `
    },
    {
      year: '1955',
      title: '苏黎世贝多芬音乐会海报',
      sub: 'Josef Müller-Brockmann · 瑞士网格巅峰',
      meta: 'SWISS GRID · ZÜRICH 1955',
      desc: '米勒-布罗克曼用同心圆弧的宽窄疏密直接画出交响乐声浪，下方文字锁死在严密的多栏网格里。',
      lesson: '图形负责情绪与节奏，文字块负责绝对清醒的秩序。',
      svg: `
        <svg viewBox="0 0 320 170" role="img" aria-label="米勒布罗克曼弧线网格示意">
          <rect x="20" y="12" width="280" height="146" fill="#FAF7F0" stroke="#141518" stroke-width="1.2"/>
          <path d="M 70 132 A 84 84 0 0 1 154 48" fill="none" stroke="#141518" stroke-width="16"/>
          <path d="M 98 132 A 56 56 0 0 1 154 76" fill="none" stroke="#D13B27" stroke-width="12"/>
          <path d="M 124 132 A 30 30 0 0 1 154 102" fill="none" stroke="#2554A3" stroke-width="9"/>
          <rect x="192" y="42" width="84" height="12" fill="#141518"/>
          <rect x="192" y="62" width="62" height="6" fill="#555861"/>
          <rect x="192" y="122" width="84" height="3" fill="#D13B27"/>
        </svg>
      `
    },
    {
      year: '1922',
      title: 'ISO 216 国际纸张标准',
      sub: 'Walter Porstmann · DIN 476 数学秩序',
      meta: 'STANDARD · GERMANY 1922',
      desc: '沃尔特·波斯特曼用 1:√2 比例统一了全套 A 系列纸张。无论放大缩小或对折装订，版面比例永不失真。',
      lesson: '好系统把重复计算藏在底层，让每一次日常复制都自然对齐。',
      svg: `
        <svg viewBox="0 0 320 170" role="img" aria-label="ISO 216 对折比例示意">
          <rect x="52" y="16" width="216" height="138" fill="#F4F0E6" stroke="#2554A3" stroke-width="1.6"/>
          <line x1="160" y1="16" x2="160" y2="154" stroke="#2554A3" stroke-width="1.4"/>
          <line x1="160" y1="85" x2="268" y2="85" stroke="#2554A3" stroke-width="1.2"/>
          <line x1="214" y1="85" x2="214" y2="154" stroke="#2554A3" stroke-width="1"/>
          <line x1="52" y1="154" x2="268" y2="16" stroke="#D13B27" stroke-width="1.2" stroke-dasharray="4 3"/>
          <text x="106" y="92" text-anchor="middle" fill="#141518" font-size="22" font-family="Syne, sans-serif" font-weight="800">A4</text>
          <text x="214" y="58" text-anchor="middle" fill="#2554A3" font-size="16" font-family="Syne, sans-serif" font-weight="700">A5</text>
        </svg>
      `
    }
  ];

  function initOrderGallery() {
    const listEl = document.getElementById('gallery-list');
    const detailEl = document.getElementById('gallery-detail');
    if (!listEl || !detailEl) return;

    let activeIndex = 0;

    function renderDetail(idx) {
      const item = GALLERY_SPECIMENS[idx];
      if (!item) return;
      activeIndex = idx;

      detailEl.innerHTML = `
        <div class="gd-svg-wrap">${item.svg}</div>
        <div class="gd-meta">${item.meta}</div>
        <h3 class="gd-title">${item.title}</h3>
        <p class="gd-desc">${item.desc}</p>
        <p class="gd-lesson"><strong>主编提炼：</strong>${item.lesson}</p>
      `;

      const rows = listEl.querySelectorAll('.gallery-row');
      rows.forEach((row, i) => {
        const isCurrent = i === idx;
        row.classList.toggle('is-active', isCurrent);
        row.setAttribute('aria-selected', String(isCurrent));
      });
    }

    GALLERY_SPECIMENS.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-row touch-manipulation';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.innerHTML = `
        <span class="gallery-year">${item.year}</span>
        <span>
          <span class="gallery-row-title">${item.title}</span>
          <span class="gallery-row-sub">${item.sub}</span>
        </span>
      `;
      btn.addEventListener('click', () => renderDetail(idx));
      listEl.appendChild(btn);
    });

    renderDetail(activeIndex);
  }

  /* ========================================================================
     CH 05: localStorage Daily Layout Checklist (Zine Action Archive)
     ======================================================================== */
  const STORAGE_KEY = 'va_order_rupture_archive_v1';
  const ARCHIVE_TASKS = [
    '打开今天要交的文档或幻灯片，删掉所有纯装饰边框与多余分割线。',
    '把大标题与正文的字号拉开至少 2.2 倍反差，让第一落点一目了然。',
    '全页只保留两条隐形左对齐轴线，把零散漂浮的文本框全部归队。',
    '主动腾出至少 35% 的页面留白，绝不用无意义配图填满角落。',
    '只选定一个最核心的数据或结论，允许它破格放大或用红蓝主色标出。',
    '导出前退后半步眯眼看三秒：如果主次顺序一眼清晰，才算真正完工。'
  ];

  function initActionArchive() {
    const listEl = document.getElementById('archive-list');
    const counterEl = document.getElementById('archive-counter');
    const fillEl = document.getElementById('archive-progress-fill');
    const noteEl = document.getElementById('archive-hand-note');
    const resetBtn = document.getElementById('btn-reset-archive');
    if (!listEl || !counterEl || !fillEl) return;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return ARCHIVE_TASKS.map(() => false);
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === ARCHIVE_TASKS.length) {
          return parsed.map(Boolean);
        }
      } catch (e) {
        // Fallback if storage is restricted
      }
      return ARCHIVE_TASKS.map(() => false);
    }

    function saveState(state) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // Ignore storage quota errors
      }
    }

    let state = loadState();

    function renderArchive() {
      listEl.innerHTML = '';
      let doneCount = 0;

      ARCHIVE_TASKS.forEach((text, idx) => {
        const checked = Boolean(state[idx]);
        if (checked) doneCount += 1;

        const li = document.createElement('li');
        li.className = `archive-item${checked ? ' is-done' : ''}`;

        const label = document.createElement('label');
        label.className = 'archive-label';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'archive-checkbox';
        checkbox.checked = checked;
        checkbox.addEventListener('change', () => {
          state[idx] = checkbox.checked;
          saveState(state);
          renderArchive();
        });

        const indexSpan = document.createElement('span');
        indexSpan.className = 'archive-index';
        indexSpan.textContent = `0${idx + 1}`;

        const textSpan = document.createElement('span');
        textSpan.className = 'archive-text';
        textSpan.textContent = text;

        label.appendChild(checkbox);
        label.appendChild(indexSpan);
        label.appendChild(textSpan);
        li.appendChild(label);
        listEl.appendChild(li);
      });

      const total = ARCHIVE_TASKS.length;
      counterEl.textContent = `${doneCount} / ${total} 已归档`;
      fillEl.style.width = `${Math.round((doneCount / total) * 100)}%`;

      if (doneCount === 0) {
        noteEl.textContent = '从删掉一条多余边框开始，秩序就立起来了。';
      } else if (doneCount < total) {
        noteEl.textContent = `已完成 ${doneCount} 项。规矩越稳，你下一次破格就越痛快。`;
      } else {
        noteEl.textContent = '六条全部归档。今天的版面既有骨架，也有呼吸。';
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state = ARCHIVE_TASKS.map(() => false);
        saveState(state);
        renderArchive();
      });
    }

    renderArchive();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPosterMorphLab();
    initProportionXrayLab();
    initWhitespaceLab();
    initOrderGallery();
    initActionArchive();
  });
})();
