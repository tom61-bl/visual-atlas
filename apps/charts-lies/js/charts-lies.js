(() => {
  'use strict';

  const STORAGE_KEY = 'va_charts_lies_archive_v1';
  const NS = 'http://www.w3.org/2000/svg';
  let lastTick = 0;

  const cue = (name) => {
    try {
      window.VisualAtlasAudio?.play(name);
    } catch (_) {}
  };

  const tickCue = () => {
    const now = performance.now();
    if (now - lastTick > 75) {
      lastTick = now;
      cue('wood-tap');
    }
  };

  const loadArchive = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      gameScore: null,
      solvedCount: 0,
      maxLieFactor: 1.0,
      areaErrorPct: null,
      lengthErrorPct: null,
      pledges: [],
      updatedAt: null
    };
  };

  const archive = loadArchive();

  const saveArchive = () => {
    archive.updatedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
    } catch (_) {}
    renderArchive();
  };

  const renderArchive = () => {
    const box = document.getElementById('archive');
    if (!box) return;
    const scoreStr = archive.gameScore === null ? '尚未完成' : `${archive.gameScore} / 100（已揭穿 ${archive.solvedCount}/5）`;
    const areaStr = archive.areaErrorPct === null ? '未测' : `${archive.areaErrorPct > 0 ? '+' : ''}${archive.areaErrorPct.toFixed(1)}%`;
    const lenStr = archive.lengthErrorPct === null ? '未测' : `${archive.lengthErrorPct > 0 ? '+' : ''}${archive.lengthErrorPct.toFixed(1)}%`;
    const pledgeStr = archive.pledges.length ? `${archive.pledges.length} / 5 条已签` : '尚未勾选';
    box.innerHTML = `
      <ul>
        <li>测谎仪战绩：<strong>${scoreStr}</strong></li>
        <li>造假台最高失真倍数：<strong>${archive.maxLieFactor.toFixed(1)}×</strong></li>
        <li>感知实测误差：圆面积 <strong>${areaStr}</strong> / 柱长度 <strong>${lenStr}</strong></li>
        <li>工位防骗誓词：<strong>${pledgeStr}</strong></li>
        <li>最近记录时间：${archive.updatedAt || '尚未产生记录'}</li>
      </ul>`;
  };

  // =========================================================================
  // 1. Playable Mini-Game: 新闻编辑部测谎仪 (5 SVG Charts)
  // =========================================================================
  const CASES = [
    {
      id: 'trunc',
      title: '01 · 留存率“翻倍”？',
      tag: '柱状图',
      zone: { x: 4, y: 26, w: 62, h: 152 },
      hintText: '盯住左侧纵轴的数字起点。',
      explain: '纵轴从 91% 起跳，把 92.1% 与 94.6% 之间仅 2.5 个百分点的差距拉成三倍高度。归零重画后，两根柱子几乎齐平。',
      lieSvg: `
        <text x="12" y="20" class="t">新版留存率暴涨三倍！</text>
        <line x1="48" y1="34" x2="48" y2="174" stroke="#151618"/>
        <line x1="48" y1="174" x2="300" y2="174" stroke="#151618"/>
        <text x="14" y="176">91%</text><text x="14" y="130">92%</text><text x="14" y="84">94%</text><text x="14" y="42">95%</text>
        <rect x="92" y="134" width="58" height="40" fill="#6b6a64"/>
        <rect x="192" y="54" width="58" height="120" fill="#D13A2A"/>
        <text x="102" y="128">92.1%</text><text x="202" y="48">94.6%</text>
        <text x="108" y="190">旧版</text><text x="208" y="190">新版</text>`,
      honestSvg: `
        <text x="12" y="20" class="t" fill="#236B54">诚实重画：纵轴归零，仅增 2.5%</text>
        <line x1="48" y1="34" x2="48" y2="174" stroke="#151618"/>
        <line x1="48" y1="174" x2="300" y2="174" stroke="#151618"/>
        <text x="22" y="176">0%</text><text x="14" y="106">50%</text><text x="10" y="42">100%</text>
        <rect x="92" y="46" width="58" height="128" fill="#6b6a64"/>
        <rect x="192" y="42" width="58" height="132" fill="#236B54"/>
        <text x="102" y="40">92.1%</text><text x="202" y="36">94.6%</text>
        <text x="108" y="190">旧版</text><text x="208" y="190">新版</text>`
    },
    {
      id: 'pie3d',
      title: '02 · 红色份额排第一？',
      tag: '3D 饼图',
      zone: { x: 66, y: 98, w: 184, h: 78 },
      hintText: '注意靠前那块厚厚的 3D 红色侧面。',
      explain: '透视倾斜让 28% 的红色前缘多出整块立体厚度，视觉面积压过背后 34% 的绿色。摊平为横向条形图，顺序立刻反转。',
      lieSvg: `
        <text x="12" y="20" class="t">红渠道领跑全平台</text>
        <ellipse cx="160" cy="118" rx="96" ry="44" fill="#8f2419"/>
        <path d="M 64 118 A 96 44 0 0 0 256 118 L 256 146 A 96 44 0 0 1 64 146 Z" fill="#a82c20"/>
        <ellipse cx="160" cy="108" rx="96" ry="44" fill="#236B54"/>
        <path d="M 160 108 L 74 128 A 96 44 0 0 0 246 128 Z" fill="#D13A2A"/>
        <path d="M 160 108 L 246 128 A 96 44 0 0 0 232 78 Z" fill="#D9A520"/>
        <text x="132" y="142" fill="#fff">红 28%</text>
        <text x="136" y="84" fill="#fff">绿 34%</text>
        <text x="220" y="106">黄 22%</text>`,
      honestSvg: `
        <text x="12" y="20" class="t" fill="#236B54">诚实重画：绿渠道 34% 才是第一</text>
        <rect x="64" y="44" width="190" height="24" fill="#236B54"/><text x="260" y="60">34%</text><text x="18" y="60">绿渠道</text>
        <rect x="64" y="80" width="156" height="24" fill="#D13A2A"/><text x="226" y="96">28%</text><text x="18" y="96">红渠道</text>
        <rect x="64" y="116" width="123" height="24" fill="#D9A520"/><text x="193" y="132">22%</text><text x="18" y="132">黄渠道</text>
        <rect x="64" y="152" width="89" height="24" fill="#6b6a64"/><text x="159" y="168">16%</text><text x="18" y="168">其他</text>`
    },
    {
      id: 'invert',
      title: '03 · 新规后事故骤降？',
      tag: '折线图',
      zone: { x: 4, y: 26, w: 62, h: 154 },
      hintText: '看看纵轴 0 在上面还是下面。',
      explain: '纵轴被上下颠倒，0 放在最顶上，800 沉在最底端。向下俯冲的红线其实代表事故数从 210 飙升到了 690。',
      lieSvg: `
        <text x="12" y="20" class="t">新规落地，事故率一路走低</text>
        <line x1="48" y1="36" x2="48" y2="174" stroke="#151618"/>
        <line x1="48" y1="36" x2="300" y2="36" stroke="#151618"/>
        <text x="26" y="42">0</text><text x="16" y="108">400</text><text x="16" y="174">800</text>
        <polyline points="68,72 128,84 188,128 248,156 290,158" fill="none" stroke="#D13A2A" stroke-width="3"/>
        <polygon points="68,36 290,36 290,158 248,156 188,128 128,84 68,72" fill="rgba(209,58,42,.15)"/>
        <text x="60" y="192">2020</text><text x="174" y="192">2022</text><text x="272" y="192">2024</text>`,
      honestSvg: `
        <text x="12" y="20" class="t" fill="#236B54">诚实重画：把轴正过来，事故翻了三倍</text>
        <line x1="48" y1="36" x2="48" y2="174" stroke="#151618"/>
        <line x1="48" y1="174" x2="300" y2="174" stroke="#151618"/>
        <text x="16" y="42">800</text><text x="16" y="108">400</text><text x="26" y="174">0</text>
        <polyline points="68,138 128,126 188,82 248,54 290,52" fill="none" stroke="#D13A2A" stroke-width="3"/>
        <text x="60" y="192">2020</text><text x="174" y="192">2022</text><text x="272" y="192">2024</text>`
    },
    {
      id: 'dual',
      title: '04 · 吃奶酪会危及睡眠？',
      tag: '双纵轴',
      zone: { x: 242, y: 24, w: 74, h: 156 },
      hintText: '右边还藏着第二根独立缩放的纵轴。',
      explain: '双纵轴允许作者任意拉伸两套刻度，把毫无因果的两条曲线硬拼在一起。拆成独立子图，相关性立刻失去说服力。',
      lieSvg: `
        <text x="12" y="20" class="t">奶酪消费与床单缠绕事故高度同步</text>
        <line x1="44" y1="36" x2="44" y2="172" stroke="#236B54"/>
        <line x1="274" y1="36" x2="274" y2="172" stroke="#D13A2A"/>
        <line x1="44" y1="172" x2="274" y2="172" stroke="#151618"/>
        <text x="8" y="44" fill="#236B54">33lb</text><text x="8" y="170" fill="#236B54">29lb</text>
        <text x="278" y="44" fill="#D13A2A">800</text><text x="278" y="170" fill="#D13A2A">300</text>
        <polyline points="56,154 108,136 160,104 212,72 262,48" fill="none" stroke="#236B54" stroke-width="2.5"/>
        <polyline points="56,150 108,130 160,108 212,78 262,52" fill="none" stroke="#D13A2A" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="52" y="190">2000</text><text x="150" y="190">2005</text><text x="246" y="190">2009</text>`,
      honestSvg: `
        <text x="12" y="20" class="t" fill="#236B54">诚实重画：拆分独立坐标，拒绝强行叠加</text>
        <rect x="20" y="36" width="280" height="60" fill="#F6F3EB" stroke="#236B54"/>
        <text x="28" y="50" fill="#236B54">人均奶酪消费 (29→33 lb，缓增 13%)</text>
        <polyline points="36,80 100,77 164,74 228,71 284,68" fill="none" stroke="#236B54" stroke-width="2.5"/>
        <rect x="20" y="110" width="280" height="68" fill="#F6F3EB" stroke="#D13A2A"/>
        <text x="28" y="124" fill="#D13A2A">无关事件统计 (无因果联系，仅同期人口增长)</text>
        <polyline points="36,162 100,154 164,146 228,136 284,128" fill="none" stroke="#D13A2A" stroke-width="2.5"/>`
    },
    {
      id: 'time',
      title: '05 · 平台月活匀速狂飙？',
      tag: '时间轴',
      zone: { x: 36, y: 152, w: 274, h: 46 },
      hintText: '逐个读一遍横轴底下的年份间隔。',
      explain: '横轴把 2020 到 2023 三年的停滞压缩成一格，再把半年拉成同样宽。按真实时间比例拉开，中间其实是漫长的横盘。',
      lieSvg: `
        <text x="12" y="20" class="t">月活连续五年稳步攀升</text>
        <line x1="44" y1="36" x2="44" y2="164" stroke="#151618"/>
        <line x1="44" y1="164" x2="300" y2="164" stroke="#151618"/>
        <polyline points="62,146 118,124 174,100 230,74 286,48" fill="none" stroke="#D13A2A" stroke-width="3"/>
        <circle cx="62" cy="146" r="3.5" fill="#D13A2A"/><circle cx="118" cy="124" r="3.5" fill="#D13A2A"/>
        <circle cx="174" cy="100" r="3.5" fill="#D13A2A"/><circle cx="230" cy="74" r="3.5" fill="#D13A2A"/>
        <circle cx="286" cy="48" r="3.5" fill="#D13A2A"/>
        <text x="48" y="182">2019</text><text x="104" y="182">2020</text><text x="160" y="182">2023</text><text x="216" y="182">2024</text><text x="266" y="182">24.6</text>`,
      honestSvg: `
        <text x="12" y="20" class="t" fill="#236B54">诚实重画：按真实年份间距，2020-2023 几乎停滞</text>
        <line x1="44" y1="36" x2="44" y2="164" stroke="#151618"/>
        <line x1="44" y1="164" x2="300" y2="164" stroke="#151618"/>
        <polyline points="56,146 98,124 224,100 266,74 287,48" fill="none" stroke="#236B54" stroke-width="3"/>
        <text x="44" y="182">2019</text><text x="88" y="182">2020</text><text x="132" y="182">2021</text><text x="174" y="182">2022</text><text x="216" y="182">2023</text><text x="260" y="182">2024</text>`
    }
  ];

  const gameState = {
    solved: new Set(),
    misses: {},
    hinted: new Set(),
    scores: {}
  };

  const renderGame = () => {
    const grid = document.getElementById('game-grid');
    if (!grid) return;
    grid.innerHTML = '';
    CASES.forEach((c) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.dataset.id = c.id;
      card.innerHTML = `
        <h3><span>${c.title}</span><small>${c.tag}</small></h3>
        <svg class="chart-svg" viewBox="0 0 320 200" role="img" aria-label="${c.title}，点击可疑区域">
          <g class="lie">${c.lieSvg}</g>
          <g class="honest">${c.honestSvg}</g>
          <rect class="hint-rect" x="${c.zone.x}" y="${c.zone.y}" width="${c.zone.w}" height="${c.zone.h}" rx="4"/>
          <g class="marks"></g>
        </svg>
        <div class="card-row">
          <span class="pts" data-role="status">点击图中可疑位置</span>
          <button class="btn ghost" type="button" data-action="hint">提示位置</button>
        </div>
        <p class="reveal">${c.explain}</p>`;
      const svg = card.querySelector('.chart-svg');
      const hintBtn = card.querySelector('[data-action="hint"]');
      const statusEl = card.querySelector('[data-role="status"]');

      const markSolved = () => {
        if (gameState.solved.has(c.id)) return;
        gameState.solved.add(c.id);
        const m = gameState.misses[c.id] || 0;
        const h = gameState.hinted.has(c.id) ? 6 : 0;
        const pts = Math.max(6, 20 - m * 4 - h);
        gameState.scores[c.id] = pts;
        svg.classList.add('solved');
        svg.classList.remove('hinted');
        card.classList.add('is-solved');
        hintBtn.disabled = true;
        statusEl.textContent = `抓到了！+${pts} 分`;
        cue('ceramic-clink');
        updateScoreboard();
      };

      svg.addEventListener('click', (e) => {
        if (gameState.solved.has(c.id)) return;
        const rect = svg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 320;
        const y = ((e.clientY - rect.top) / rect.height) * 200;
        const z = c.zone;
        const pad = 8;
        if (x >= z.x - pad && x <= z.x + z.w + pad && y >= z.y - pad && y <= z.y + z.h + pad) {
          markSolved();
        } else {
          gameState.misses[c.id] = (gameState.misses[c.id] || 0) + 1;
          const marks = svg.querySelector('.marks');
          const p = document.createElementNS(NS, 'path');
          p.setAttribute('class', 'miss-mark');
          p.setAttribute('d', `M${(x - 6).toFixed(1)} ${(y - 6).toFixed(1)} l12 12 M${(x + 6).toFixed(1)} ${(y - 6).toFixed(1)} l-12 12`);
          marks.appendChild(p);
          statusEl.textContent = `不在这里（失误 ${gameState.misses[c.id]} 次）`;
          cue('paper-rustle');
        }
      });

      hintBtn.addEventListener('click', () => {
        if (gameState.solved.has(c.id)) return;
        if (!gameState.hinted.has(c.id)) {
          gameState.hinted.add(c.id);
          svg.classList.add('hinted');
          statusEl.textContent = c.hintText;
          cue('paper-rustle');
        } else {
          markSolved();
        }
      });

      grid.appendChild(card);
    });
    updateScoreboard();
  };

  const updateScoreboard = () => {
    const total = Object.values(gameState.scores).reduce((a, b) => a + b, 0);
    const count = gameState.solved.size;
    const scoreEl = document.getElementById('score');
    const progEl = document.getElementById('progress');
    const verdictEl = document.getElementById('verdict');
    if (scoreEl) scoreEl.textContent = String(total);
    if (progEl) progEl.textContent = `已揭穿 ${count} / ${CASES.length}`;
    if (verdictEl) {
      if (count === CASES.length) {
        const title = total >= 85 ? '数据防骗大师' : total >= 65 ? '资深核查编辑' : '见习测谎员';
        verdictEl.textContent = `印章 · ${title}`;
        verdictEl.classList.add('show');
        archive.gameScore = Math.max(archive.gameScore || 0, total);
        archive.solvedCount = count;
        saveArchive();
      } else {
        verdictEl.classList.remove('show');
      }
    }
  };

  document.getElementById('game-reset')?.addEventListener('click', () => {
    gameState.solved.clear();
    gameState.misses = {};
    gameState.hinted.clear();
    gameState.scores = {};
    cue('paper-rustle');
    renderGame();
  });

  // =========================================================================
  // 2. Lab 1: 一键造假操纵台
  // =========================================================================
  const DATA = [
    { q: 'Q1', v: 96.0 },
    { q: 'Q2', v: 96.3 },
    { q: 'Q3', v: 96.2 },
    { q: 'Q4', v: 96.8 },
    { q: 'Q5', v: 97.1 },
    { q: 'Q6', v: 97.5 },
    { q: 'Q7', v: 97.9 },
    { q: 'Q8', v: 98.5 }
  ];

  const l1Svg = document.getElementById('l1-svg');
  const l1Min = document.getElementById('l1-min');
  const l1Asp = document.getElementById('l1-asp');
  const l1Crop = document.getElementById('l1-crop');
  const l1Labels = document.getElementById('l1-labels');

  const renderLab1 = (fromUser = false) => {
    if (!l1Svg || !l1Min || !l1Asp || !l1Crop || !l1Labels) return;
    const yMin = Number(l1Min.value);
    const asp = Number(l1Asp.value);
    const crop = Number(l1Crop.value);
    const hideLabels = l1Labels.checked;

    document.getElementById('l1-min-o').textContent = `${yMin}%`;
    document.getElementById('l1-asp-o').textContent = asp.toFixed(2);
    document.getElementById('l1-crop-o').textContent = `从第 ${crop + 1} 期`;

    const slice = DATA.slice(crop);
    const yMax = 100;
    const plotH = 180;
    const plotW = Math.round(Math.min(286, Math.max(120, plotH / asp)));
    const x0 = Math.round((360 - plotW) / 2) + 14;
    const y0 = 216;
    const yTop = y0 - plotH;

    const mapX = (i) => x0 + (slice.length === 1 ? plotW / 2 : (i / (slice.length - 1)) * plotW);
    const mapY = (v) => y0 - ((v - yMin) / (yMax - yMin)) * plotH;

    const pts = slice.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.v).toFixed(1)}`).join(' ');
    const areaPts = `${x0},${y0} ${pts} ${(x0 + plotW).toFixed(1)},${y0}`;

    const first = slice[0].v;
    const last = slice[slice.length - 1].v;
    const realPct = ((last - first) / first) * 100;
    const visPct = (((last - yMin) / Math.max(0.2, first - yMin)) - 1) * 100;
    const aspectBoost = asp > 1 ? asp : 1;
    const cropBoost = 1 + crop * 0.1;
    const lieFactor = Math.max(1, (visPct / Math.max(0.05, realPct)) * aspectBoost * cropBoost);

    const meter = document.getElementById('l1-meter');
    const lieEl = document.getElementById('l1-lie');
    const noteEl = document.getElementById('l1-note');
    lieEl.textContent = `${lieFactor.toFixed(1)}×`;
    meter.classList.toggle('honest', lieFactor < 1.5);
    noteEl.textContent = `数据真实涨幅 ${realPct.toFixed(1)}%，当前画面视觉涨幅约 ${(visPct * aspectBoost).toFixed(0)}%。`;

    const isFake = lieFactor >= 3;
    const strokeCol = isFake ? '#D13A2A' : '#236B54';
    const headline = isFake ? '业绩暴涨！突破天际！' : '指标平稳运行（96.0% → 98.5%）';

    let yTicks = '';
    if (!hideLabels) {
      for (let t = 0; t <= 4; t++) {
        const val = yMin + ((yMax - yMin) * t) / 4;
        const yy = y0 - (plotH * t) / 4;
        yTicks += `<line x1="${x0}" y1="${yy.toFixed(1)}" x2="${x0 + plotW}" y2="${yy.toFixed(1)}" stroke="#e6e1d3"/>`;
        yTicks += `<text x="${x0 - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end">${val.toFixed(val % 1 ? 1 : 0)}%</text>`;
      }
    }
    const xTicks = slice
      .map((d, i) => `<text x="${mapX(i).toFixed(1)}" y="${y0 + 16}" text-anchor="middle">${d.q}</text>`)
      .join('');
    const dots = slice
      .map((d, i) => `<circle cx="${mapX(i).toFixed(1)}" cy="${mapY(d.v).toFixed(1)}" r="3.5" fill="${strokeCol}"/>`)
      .join('');

    l1Svg.innerHTML = `
      <rect width="360" height="260" fill="#fff"/>
      <text x="16" y="24" font-family="Noto Serif SC,serif" font-weight="900" font-size="14" fill="${strokeCol}">${headline}</text>
      ${yTicks}
      <line x1="${x0}" y1="${yTop}" x2="${x0}" y2="${y0}" stroke="#151618" stroke-width="1.5"/>
      <line x1="${x0}" y1="${y0}" x2="${x0 + plotW}" y2="${y0}" stroke="#151618" stroke-width="1.5"/>
      <polygon points="${areaPts}" fill="${strokeCol}" opacity="0.12"/>
      <polyline points="${pts}" fill="none" stroke="${strokeCol}" stroke-width="3"/>
      ${dots}${xTicks}
      <text x="${mapX(slice.length - 1).toFixed(1)}" y="${(mapY(last) - 8).toFixed(1)}" text-anchor="end" fill="${strokeCol}">${last.toFixed(1)}%</text>`;

    if (fromUser && lieFactor > archive.maxLieFactor) {
      archive.maxLieFactor = lieFactor;
      saveArchive();
    }
  };

  [l1Min, l1Asp, l1Crop].forEach((el) =>
    el?.addEventListener('input', () => {
      tickCue();
      renderLab1(true);
    })
  );
  l1Labels?.addEventListener('change', () => {
    cue('wood-tap');
    renderLab1(true);
  });
  document.getElementById('l1-fake')?.addEventListener('click', () => {
    l1Min.value = '95';
    l1Asp.value = '1.55';
    l1Crop.value = '3';
    l1Labels.checked = true;
    cue('paper-rustle');
    renderLab1(true);
  });
  document.getElementById('l1-honest')?.addEventListener('click', () => {
    l1Min.value = '0';
    l1Asp.value = '1';
    l1Crop.value = '0';
    l1Labels.checked = false;
    cue('ceramic-clink');
    renderLab1(true);
  });

  // =========================================================================
  // 3. Lab 2: 面积 vs 长度视觉误差实测
  // =========================================================================
  const l2Svg = document.getElementById('l2-svg');
  const l2Slider = document.getElementById('l2-slider');
  const l2Lock = document.getElementById('l2-lock');
  const l2Again = document.getElementById('l2-again');
  const l2StageEl = document.getElementById('l2-stage');
  const l2TaskEl = document.getElementById('l2-task');
  const l2Out = document.getElementById('l2-o');
  const l2Res = document.getElementById('l2-res');
  const l2Verdict = document.getElementById('l2-verdict');

  const REF_R = 32;
  const TRUE_R = REF_R * Math.SQRT2;
  const REF_H = 64;
  const TRUE_H = REF_H * 2;

  const l2 = {
    stage: 1, // 1=circle active, 1.5=circle revealed, 2=bar active, 2.5=done
    areaErr: null,
    areaRatio: null,
    lenErr: null,
    lenRatio: null
  };

  const renderLab2 = () => {
    if (!l2Svg || !l2Slider) return;
    const val = Number(l2Slider.value);
    if (l2.stage === 1 || l2.stage === 1.5) {
      l2StageEl.textContent = 'STAGE 1 / 圆的面积';
      l2TaskEl.textContent = '拖动右侧圆的半径，让它的面积看起来是左侧参考圆的 2.0 倍。';
      l2Out.textContent = l2.stage === 1 ? `半径 ${val}px` : `实际面积 ${(val * val / (REF_R * REF_R)).toFixed(2)}×`;
      const truth = l2.stage === 1.5
        ? `<circle cx="215" cy="126" r="${TRUE_R.toFixed(1)}" fill="none" stroke="#236B54" stroke-width="2" stroke-dasharray="5 3"/>
           <text x="215" y="${(126 + TRUE_R + 14).toFixed(1)}" text-anchor="middle" fill="#236B54">真实 2.0× 面积线</text>`
        : '';
      l2Svg.innerHTML = `
        <rect width="320" height="240" fill="#fff"/>
        <circle cx="88" cy="126" r="${REF_R}" fill="#151618"/>
        <text x="88" y="180" text-anchor="middle">参考圆 (1.0×)</text>
        <circle cx="215" cy="126" r="${val}" fill="#D13A2A" opacity="0.82"/>
        ${truth}
        <text x="215" y="28" text-anchor="middle" fill="#D13A2A">你的目标圆 (请调到 2.0×)</text>`;
    } else {
      l2StageEl.textContent = 'STAGE 2 / 柱形长度';
      l2TaskEl.textContent = '同样找 2.0 倍。拖动右侧柱子的高度，让它看起来刚好是左侧的两倍。';
      l2Out.textContent = l2.stage === 2 ? `高度 ${val}px` : `实际长度 ${(val / REF_H).toFixed(2)}×`;
      const base = 204;
      const truth = l2.stage === 2.5
        ? `<line x1="164" y1="${base - TRUE_H}" x2="262" y2="${base - TRUE_H}" stroke="#236B54" stroke-width="2" stroke-dasharray="5 3"/>
           <text x="213" y="${base - TRUE_H - 6}" text-anchor="middle" fill="#236B54">真实 2.0× 高度线</text>`
        : '';
      l2Svg.innerHTML = `
        <rect width="320" height="240" fill="#fff"/>
        <line x1="34" y1="${base}" x2="286" y2="${base}" stroke="#151618"/>
        <rect x="66" y="${base - REF_H}" width="54" height="${REF_H}" fill="#151618"/>
        <text x="93" y="${base + 16}" text-anchor="middle">参考柱 (1.0×)</text>
        <rect x="186" y="${base - val}" width="54" height="${val}" fill="#D13A2A" opacity="0.88"/>
        ${truth}
        <text x="213" y="${base + 16}" text-anchor="middle">你的目标柱</text>`;
    }
  };

  const renderLab2Results = () => {
    const cards = [];
    if (l2.areaErr !== null) {
      cards.push(`<div class="stat">圆面积实测<b>${l2.areaRatio.toFixed(2)}×</b>相对误差 ${l2.areaErr > 0 ? '+' : ''}${l2.areaErr.toFixed(1)}%</div>`);
    }
    if (l2.lenErr !== null) {
      cards.push(`<div class="stat">柱长度实测<b>${l2.lenRatio.toFixed(2)}×</b>相对误差 ${l2.lenErr > 0 ? '+' : ''}${l2.lenErr.toFixed(1)}%</div>`);
    }
    l2Res.innerHTML = cards.join('');
    if (l2.areaErr !== null && l2.lenErr !== null) {
      const a = Math.abs(l2.areaErr);
      const b = Math.abs(l2.lenErr);
      l2Verdict.textContent = a > b
        ? `你的面积误差（${a.toFixed(1)}%）大于长度误差（${b.toFixed(1)}%）。人眼估圆容易按直径翻倍，结果面积直接变成四倍，这正是柱状图胜过气泡图与饼图的实证理由。`
        : `你这次手眼配合很稳，柱长度误差只有 ${b.toFixed(1)}%。多数人在面积估计上会多拉出 30% 以上，柱状图把风险降到了最低。`;
    } else {
      l2Verdict.textContent = '';
    }
  };

  l2Slider?.addEventListener('input', () => {
    tickCue();
    renderLab2();
  });

  l2Lock?.addEventListener('click', () => {
    if (l2.stage === 1) {
      const r = Number(l2Slider.value);
      l2.areaRatio = (r * r) / (REF_R * REF_R);
      l2.areaErr = ((l2.areaRatio - 2) / 2) * 100;
      l2.stage = 1.5;
      l2Slider.disabled = true;
      l2Lock.textContent = '下一步：测柱形长度';
      cue('ceramic-clink');
      archive.areaErrorPct = l2.areaErr;
      saveArchive();
      renderLab2();
      renderLab2Results();
    } else if (l2.stage === 1.5) {
      l2.stage = 2;
      l2Slider.disabled = false;
      l2Slider.min = '24';
      l2Slider.max = '176';
      l2Slider.value = '82';
      l2Lock.textContent = '锁定长度答案';
      cue('paper-rustle');
      renderLab2();
    } else if (l2.stage === 2) {
      const h = Number(l2Slider.value);
      l2.lenRatio = h / REF_H;
      l2.lenErr = ((l2.lenRatio - 2) / 2) * 100;
      l2.stage = 2.5;
      l2Slider.disabled = true;
      l2Lock.disabled = true;
      l2Lock.textContent = '本轮已测完';
      cue('ceramic-clink');
      archive.lengthErrorPct = l2.lenErr;
      saveArchive();
      renderLab2();
      renderLab2Results();
    }
  });

  l2Again?.addEventListener('click', () => {
    l2.stage = 1;
    l2.areaErr = null;
    l2.areaRatio = null;
    l2.lenErr = null;
    l2.lenRatio = null;
    l2Slider.disabled = false;
    l2Slider.min = '16';
    l2Slider.max = '78';
    l2Slider.value = '38';
    l2Lock.disabled = false;
    l2Lock.textContent = '锁定答案';
    cue('paper-rustle');
    renderLab2();
    renderLab2Results();
  });

  // =========================================================================
  // 4. Chart Clinic Before/After + Pledges
  // =========================================================================
  const cmpRange = document.getElementById('cmp-range');
  const afterPane = document.querySelector('#compare .after');
  cmpRange?.addEventListener('input', () => {
    const pct = Number(cmpRange.value);
    if (afterPane) afterPane.style.clipPath = `inset(0 0 0 ${pct}%)`;
    tickCue();
  });

  const pledgeInputs = Array.from(document.querySelectorAll('#pledges input[type="checkbox"]'));
  pledgeInputs.forEach((cb) => {
    cb.checked = archive.pledges.includes(cb.value);
    cb.addEventListener('change', () => {
      archive.pledges = pledgeInputs.filter((x) => x.checked).map((x) => x.value);
      cue(cb.checked ? 'paper-rustle' : 'wood-tap');
      saveArchive();
    });
  });

  document.getElementById('arch-clear')?.addEventListener('click', () => {
    archive.gameScore = null;
    archive.solvedCount = 0;
    archive.maxLieFactor = 1.0;
    archive.areaErrorPct = null;
    archive.lengthErrorPct = null;
    archive.pledges = [];
    archive.updatedAt = null;
    pledgeInputs.forEach((cb) => { cb.checked = false; });
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    cue('paper-rustle');
    renderArchive();
  });

  // Init
  renderGame();
  renderLab1(false);
  renderLab2();
  renderArchive();
})();
