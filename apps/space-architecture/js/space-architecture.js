(() => {
  'use strict';

  const STORE_KEY = 'va_space_architecture_archive_v1';
  const play = (name) => {
    try { window.VisualAtlasAudio?.play(name); } catch (_) {}
  };
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* =========================================================================
     0. LocalStorage Action Archive
     ========================================================================= */
  const loadArchive = () => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  };
  const saveArchive = (items) => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(items)); } catch (_) {}
  };
  const addArchiveItem = (title, meta) => {
    const items = loadArchive();
    if (!items.some((x) => x.title === title)) {
      items.unshift({ id: Date.now(), title, meta });
      saveArchive(items);
    }
    renderArchive();
    play('wood-tap');
  };
  const renderArchive = () => {
    const list = $('archiveList');
    const items = loadArchive();
    if (!items.length) {
      list.innerHTML = '<li class="empty"><span>档案还是空的。完成空间医生病例，或收藏一件空间标本，它会留在这里。</span></li>';
      return;
    }
    list.innerHTML = items.map((it) => `
      <li>
        <div><strong>${it.title}</strong><small>${it.meta}</small></div>
        <button type="button" class="touch-manipulation" data-del="${it.id}" aria-label="删除 ${it.title}">×</button>
      </li>
    `).join('');
  };

  /* =========================================================================
     1. Mini-Game: 租房与咖啡馆空间医生 (4 Architectural Cases)
     ========================================================================= */
  const CASES = [
    {
      id: 'corridor',
      tab: '01 窄廊',
      title: '病例 01 · 2.1 米压迫走廊',
      desc: '老楼过道顶面压头，两肩几乎蹭墙。拉高净高并拓宽通道，让胸口松下来。',
      controls: [
        { key: 'h', label: '走廊净高', min: 2.1, max: 3.2, step: 0.1, val: 2.1, unit: ' m' },
        { key: 'w', label: '通道净宽', min: 0.8, max: 1.8, step: 0.1, val: 0.8, unit: ' m' }
      ],
      score: (s) => Math.round(clamp(((s.h - 2.1) / 0.85) * 48 + ((s.w - 0.8) / 0.8) * 42 + 16, 15, 98)),
      hint: (sc) => sc >= 80 ? '头顶留出一米以上余量，擦肩而过不再缩着肋骨。' : '顶板离头皮太近，墙面也在夹紧肩膀。',
      draw: (s, sc) => {
        const pxM = 46;
        const floorY = 166;
        const rw = s.w * pxM * 1.4;
        const rh = s.h * pxM;
        const x0 = 160 - rw / 2;
        const y0 = floorY - rh;
        const manH = 1.75 * pxM;
        const col = sc >= 80 ? '#3E8F5B' : sc >= 55 ? '#D8B56A' : '#E26A50';
        return `
          <rect x="0" y="0" width="320" height="190" fill="#1D2023"/>
          <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#272B2F" stroke="${col}" stroke-width="2"/>
          <line x1="20" y1="${floorY}" x2="300" y2="${floorY}" stroke="#A3A6A8" stroke-width="1.5"/>
          <circle cx="160" cy="${(floorY - manH + 7).toFixed(1)}" r="6" fill="#ECEAE4"/>
          <rect x="154" y="${(floorY - manH + 15).toFixed(1)}" width="12" height="${(manH - 36).toFixed(1)}" rx="5" fill="#ECEAE4"/>
          <line x1="157" y1="${floorY - 22}" x2="155" y2="${floorY}" stroke="#ECEAE4" stroke-width="3" stroke-linecap="round"/>
          <line x1="163" y1="${floorY - 22}" x2="165" y2="${floorY}" stroke="#ECEAE4" stroke-width="3" stroke-linecap="round"/>
          <line x1="${(x0 - 12).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(x0 - 12).toFixed(1)}" y2="${floorY}" stroke="#B59148" stroke-width="1"/>
          <text x="${(x0 - 16).toFixed(1)}" y="${((y0 + floorY) / 2).toFixed(1)}" fill="#D8B56A" font-size="10" font-family="monospace" text-anchor="end">${s.h.toFixed(1)}m</text>
          <text x="160" y="182" fill="#A3A6A8" font-size="10" font-family="monospace" text-anchor="middle">通道宽 ${s.w.toFixed(1)}m · 人高 1.75m</text>
        `;
      }
    },
    {
      id: 'desk',
      tab: '02 工位',
      title: '病例 02 · 背对门口的书桌',
      desc: '咖啡馆里把后背亮给大门，脚步声一响颈背就绷紧。转过座位，给身后加一道靠山。',
      controls: [
        { key: 'rot', label: '座椅朝向（0°背门 → 180°面门）', min: 0, max: 180, step: 30, val: 0, unit: '°' },
        { key: 'wall', label: '身后半高隔断', min: 0, max: 100, step: 10, val: 0, unit: '%' }
      ],
      score: (s) => Math.round(clamp(18 + (s.rot / 180) * 52 + (s.wall / 100) * 28, 18, 98)),
      hint: (sc) => sc >= 80 ? '一眼能看见门口来人，后背又有实墙护住。' : '后背完全敞开，视线盲区正对着过道。',
      draw: (s, sc) => {
        const col = sc >= 80 ? '#3E8F5B' : sc >= 55 ? '#D8B56A' : '#E26A50';
        const rad = (s.rot - 90) * Math.PI / 180;
        const cx = 190, cy = 98;
        const vx = Math.cos(rad), vy = Math.sin(rad);
        const a1 = rad - 0.5, a2 = rad + 0.5;
        const p1x = cx + Math.cos(a1) * 90, p1y = cy + Math.sin(a1) * 90;
        const p2x = cx + Math.cos(a2) * 90, p2y = cy + Math.sin(a2) * 90;
        const wallH = (s.wall / 100) * 66;
        return `
          <rect x="0" y="0" width="320" height="190" fill="#1D2023"/>
          <rect x="34" y="22" width="252" height="146" fill="#25292E" stroke="#A3A6A8" stroke-width="2"/>
          <line x1="34" y1="68" x2="34" y2="122" stroke="#1D2023" stroke-width="4"/>
          <path d="M34 68 A32 32 0 0 1 66 100" fill="none" stroke="#7AA6CC" stroke-dasharray="3 3"/>
          <text x="42" y="99" fill="#7AA6CC" font-size="9" font-family="monospace">入口</text>
          <polygon points="${cx},${cy} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${col}" opacity="0.22"/>
          <rect x="${(cx + vx * 24 - 18).toFixed(1)}" y="${(cy + vy * 24 - 10).toFixed(1)}" width="36" height="20" rx="2" fill="#B59148" opacity="0.85"/>
          <circle cx="${cx}" cy="${cy}" r="9" fill="#ECEAE4"/>
          <line x1="${cx}" y1="${cy}" x2="${(cx + vx * 16).toFixed(1)}" y2="${(cy + vy * 16).toFixed(1)}" stroke="#181A1C" stroke-width="2.5"/>
          ${wallH > 2 ? `<rect x="224" y="${(cy - wallH / 2).toFixed(1)}" width="8" height="${wallH.toFixed(1)}" fill="${col}" rx="2"/>` : ''}
          <text x="160" y="182" fill="#A3A6A8" font-size="10" font-family="monospace" text-anchor="middle">平面图 · 视线扇区与身后依靠</text>
        `;
      }
    },
    {
      id: 'threshold',
      tab: '03 玄关',
      title: '病例 03 · 进门直冲餐桌',
      desc: '推开门一秒就把整张餐桌摊给楼道看，吃饭像在橱窗里。加一道屏风，把动线拐个弯。',
      controls: [
        { key: 'screen', label: '玄关格栅宽度', min: 0, max: 100, step: 10, val: 0, unit: '%' },
        { key: 'depth', label: '门厅过渡进深', min: 0.2, max: 1.6, step: 0.2, val: 0.2, unit: ' m' }
      ],
      score: (s) => Math.round(clamp(16 + (s.screen / 100) * 50 + ((s.depth - 0.2) / 1.4) * 32, 16, 98)),
      hint: (sc) => sc >= 80 ? '视线被格栅柔柔挡住，脚底有缓冲，餐桌安稳了。' : '门外目光直穿餐桌，少了进屋前的那一口气。',
      draw: (s, sc) => {
        const col = sc >= 80 ? '#3E8F5B' : sc >= 55 ? '#D8B56A' : '#E26A50';
        const sx = 68 + s.depth * 36;
        const sh = (s.screen / 100) * 76;
        const path = s.screen >= 50
          ? `M 34 95 L ${(sx - 12).toFixed(1)} 95 L ${(sx - 12).toFixed(1)} 44 L 185 44 L 185 78`
          : `M 34 95 L 185 95`;
        return `
          <rect x="0" y="0" width="320" height="190" fill="#1D2023"/>
          <rect x="34" y="22" width="252" height="146" fill="#25292E" stroke="#A3A6A8" stroke-width="2"/>
          <line x1="34" y1="76" x2="34" y2="114" stroke="#7AA6CC" stroke-width="4"/>
          <path d="${path}" fill="none" stroke="${col}" stroke-width="2.2" stroke-dasharray="5 4"/>
          ${sh > 2 ? `<rect x="${sx.toFixed(1)}" y="${(95 - sh / 2).toFixed(1)}" width="7" height="${sh.toFixed(1)}" fill="#D8B56A" rx="2"/>` : ''}
          <rect x="190" y="72" width="66" height="46" rx="4" fill="#4A7BA7" opacity="0.5" stroke="#ECEAE4"/>
          <text x="223" y="99" fill="#ECEAE4" font-size="10" font-family="monospace" text-anchor="middle">餐桌</text>
          <text x="160" y="182" fill="#A3A6A8" font-size="10" font-family="monospace" text-anchor="middle">入口动线 · 缓冲进深 ${s.depth.toFixed(1)}m</text>
        `;
      }
    },
    {
      id: 'glare',
      tab: '04 卧室灯',
      title: '病例 04 · 刺眼卧室顶灯',
      desc: '躺上床睁眼就是一盏冷白吸顶灯，像躺在诊室里。把光源挪去洗墙，再调暖色温。',
      controls: [
        { key: 'offset', label: '灯位离开床正上方', min: 0, max: 100, step: 10, val: 0, unit: '%' },
        { key: 'warm', label: '暖光漫射程度', min: 0, max: 100, step: 10, val: 0, unit: '%' }
      ],
      score: (s) => Math.round(clamp(14 + (s.offset / 100) * 44 + (s.warm / 100) * 40, 14, 98)),
      hint: (sc) => sc >= 80 ? '光线顺着墙面漫下来，眼睛可以放心合上。' : '强光直射视网膜，神经一直处于待命状态。',
      draw: (s, sc) => {
        const lx = 160 - (s.offset / 100) * 102;
        const r = Math.round(210 + (s.warm / 100) * 35);
        const g = Math.round(225 - (s.warm / 100) * 55);
        const b = Math.round(245 - (s.warm / 100) * 140);
        const lightCol = `rgb(${r},${g},${b})`;
        const col = sc >= 80 ? '#3E8F5B' : sc >= 55 ? '#D8B56A' : '#E26A50';
        return `
          <rect x="0" y="0" width="320" height="190" fill="#1D2023"/>
          <rect x="34" y="26" width="252" height="136" fill="#23272B" stroke="${col}" stroke-width="1.8"/>
          <polygon points="${lx.toFixed(1)},32 ${(lx - 44).toFixed(1)},162 ${(lx + 58).toFixed(1)},162" fill="${lightCol}" opacity="${(0.38 - s.warm * 0.0014).toFixed(2)}"/>
          <circle cx="${lx.toFixed(1)}" cy="32" r="6" fill="${lightCol}"/>
          <rect x="112" y="138" width="128" height="24" rx="3" fill="#4A7BA7" opacity="0.55"/>
          <circle cx="132" cy="133" r="6" fill="#ECEAE4"/>
          <rect x="140" y="132" width="54" height="8" rx="4" fill="#ECEAE4"/>
          <text x="160" y="182" fill="#A3A6A8" font-size="10" font-family="monospace" text-anchor="middle">剖面图 · 避免光源落入仰卧直视区</text>
        `;
      }
    }
  ];

  const gameState = CASES.map((c) => Object.fromEntries(c.controls.map((ct) => [ct.key, ct.val])));
  const solved = new Set();
  let curCase = 0;

  const renderTabs = () => {
    $('caseTabs').innerHTML = CASES.map((c, i) => `
      <button type="button" role="tab" class="case-tab touch-manipulation ${solved.has(c.id) ? 'done' : ''}"
        aria-selected="${i === curCase}" data-ci="${i}">${c.tab}</button>
    `).join('');
  };

  const updateGame = () => {
    const c = CASES[curCase];
    const st = gameState[curCase];
    const sc = c.score(st);
    const wasSolved = solved.has(c.id);
    if (sc >= 80) solved.add(c.id);
    else solved.delete(c.id);
    if (wasSolved !== solved.has(c.id)) renderTabs();

    $('gameStage').innerHTML = c.draw(st, sc);
    $('meterVal').textContent = `${sc} / 100`;
    const fill = $('meterFill');
    fill.style.width = `${sc}%`;
    fill.style.background = sc >= 80 ? '#3E8F5B' : sc >= 55 ? '#D8B56A' : '#C24B32';
    $('meterHint').textContent = c.hint(sc);

    const box = $('badgeBox');
    if (solved.size === CASES.length) {
      box.hidden = false;
      $('badgeTitle').textContent = '已获认证 · 空间秩序医师';
      $('badgeText').textContent = '四个别扭的房间全部回到绿色安全区。下次看房或选座，身体会先替你挑出舒服的那一角。';
    } else {
      box.hidden = true;
    }
  };

  const renderCase = (idx) => {
    curCase = idx;
    const c = CASES[idx];
    const st = gameState[idx];
    $('caseTitle').textContent = c.title;
    $('caseDesc').textContent = c.desc;
    $('caseControls').innerHTML = c.controls.map((ct) => `
      <label class="slider">
        <span>${ct.label} <b id="gv_${ct.key}">${st[ct.key]}${ct.unit}</b></span>
        <input type="range" class="touch-manipulation" data-gk="${ct.key}" data-unit="${ct.unit}"
          min="${ct.min}" max="${ct.max}" step="${ct.step}" value="${st[ct.key]}">
      </label>
    `).join('');
    renderTabs();
    updateGame();
  };

  /* =========================================================================
     2. Lab 1: 层高与宽深比情绪舱 (Fixed 1.75m Silhouette)
     ========================================================================= */
  const renderSectionLab = () => {
    const h = parseFloat($('hRange').value);
    const w = parseFloat($('wRange').value);
    $('hVal').textContent = `${h.toFixed(1)} m`;
    $('wVal').textContent = `${w.toFixed(1)} m`;

    const pxM = 19; // Fixed scale: 1.75m human is always 33.25px tall
    const floorY = 266;
    const rw = w * pxM * 3.8; // visual width emphasis within 600px frame
    const rh = h * pxM;
    const x0 = 300 - rw / 2;
    const y0 = floorY - rh;
    const manH = 1.75 * pxM;

    let tag = '亲密书房';
    let text = '头顶留有呼吸，两侧又够得着书架。坐下读书或对谈，声音收得很稳。';
    let accent = '#4A7BA7';
    if (h < 2.5 || w < 1.3) {
      tag = '压迫通道';
      text = '净高或宽度贴着身体边缘走，人会不自觉加快脚步，只想早点穿过去。';
      accent = '#C24B32';
    } else if (h >= 7.5) {
      tag = '神圣穹顶';
      text = '抬头看不到顶板边界，脚步声拖出长长的尾音，日常杂念被层高抽走。';
      accent = '#B59148';
    } else if (h >= 4.0 || w >= 4.5) {
      tag = '公共大厅';
      text = '视线越过头顶三米以上，陌生人之间隔出礼貌距离，适合交汇与停留。';
      accent = '#4A7BA7';
    }

    const vol = h * w * Math.max(w * 1.4, 3);
    const surf = 2 * (h * w + h * Math.max(w * 1.4, 3) + w * Math.max(w * 1.4, 3));
    const rt60 = clamp((0.161 * vol) / (surf * 0.14), 0.25, 3.8);

    $('moodTag').textContent = tag;
    $('moodTag').style.color = accent;
    $('moodText').textContent = text;
    $('ratioVal').textContent = `${(w / h).toFixed(2)} : 1`;
    $('headVal').textContent = `+${(h - 1.75).toFixed(2)} m`;
    $('rtVal').textContent = `${rt60.toFixed(2)} s`;

    let ticks = '';
    for (let m = 2; m <= 12; m += 2) {
      const ty = floorY - m * pxM;
      ticks += `<line x1="28" y1="${ty}" x2="40" y2="${ty}" stroke="#B59148" stroke-width="1"/>
        <text x="24" y="${ty + 3}" fill="#55595C" font-size="9" font-family="monospace" text-anchor="end">${m}m</text>`;
    }

    $('secStage').innerHTML = `
      <rect x="0" y="0" width="600" height="300" fill="#F5F3EE"/>
      <line x1="34" y1="30" x2="34" y2="${floorY}" stroke="#B59148" stroke-width="1"/>
      ${ticks}
      <rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#ECEAE4" stroke="${accent}" stroke-width="2.5"/>
      <line x1="40" y1="${floorY}" x2="570" y2="${floorY}" stroke="#181A1C" stroke-width="2"/>
      <circle cx="300" cy="${(floorY - manH + 4).toFixed(1)}" r="4.2" fill="#181A1C"/>
      <rect x="296" y="${(floorY - manH + 9).toFixed(1)}" width="8" height="${(manH - 21).toFixed(1)}" rx="3" fill="#181A1C"/>
      <line x1="298" y1="${floorY - 12}" x2="297" y2="${floorY}" stroke="#181A1C" stroke-width="2.4"/>
      <line x1="302" y1="${floorY - 12}" x2="303" y2="${floorY}" stroke="#181A1C" stroke-width="2.4"/>
      <line x1="312" y1="${(floorY - manH).toFixed(1)}" x2="340" y2="${(floorY - manH).toFixed(1)}" stroke="#C24B32" stroke-dasharray="3 2"/>
      <text x="344" y="${(floorY - manH + 4).toFixed(1)}" fill="#C24B32" font-size="10" font-family="monospace">1.75m 固定人形</text>
      <text x="${(x0 + rw / 2).toFixed(1)}" y="${(y0 - 8).toFixed(1)}" fill="${accent}" font-size="11" font-family="monospace" text-anchor="middle">层高 ${h.toFixed(1)}m × 宽 ${w.toFixed(1)}m</text>
    `;
  };

  /* =========================================================================
     3. Lab 2: 开窗切割太阳光
     ========================================================================= */
  const OPENINGS = [
    {
      id: 'clerestory',
      name: '高侧窗',
      tag: '高侧窗 · Clerestory',
      text: '窗开在头顶高处，视线看不见街面，只有一束柔和的斜光沿着屋顶和地面滑行。',
      ratio: '18%'
    },
    {
      id: 'cross',
      name: '十字光缝',
      tag: '十字缝 · 光之教堂',
      text: '墙体被切成极细的十字，周围保持深暗，光线像锋利的刀刃立在混凝土里。',
      ratio: '9%'
    },
    {
      id: 'floor',
      name: '落地整窗',
      tag: '落地窗 · Floor-to-Ceiling',
      text: '从天花板到地板整面敞开，室内外边界退去，大片阳光直接铺满半间屋。',
      ratio: '68%'
    },
    {
      id: 'oculus',
      name: '圆形天眼',
      tag: '圆形天眼 · 万神殿',
      text: '穹顶中央开出一枚无玻璃圆孔，光柱随太阳时间绕着墙壁和地面慢慢走表。',
      ratio: '14%'
    }
  ];
  let curOpen = 'clerestory';

  const renderSunLab = () => {
    const t = parseFloat($('tRange').value);
    const hh = String(Math.floor(t)).padStart(2, '0');
    const mm = String(Math.round((t - Math.floor(t)) * 60)).padStart(2, '0');
    $('tVal').textContent = `${hh}:${mm}`;

    const op = OPENINGS.find((x) => x.id === curOpen);
    $('openTag').textContent = op.tag;
    $('openText').textContent = op.text;
    $('areaVal').textContent = op.ratio;

    // Room box: x 90..510, y 54..250 (floor y=250)
    const prog = (t - 6) / 12; // 0 (06:00) -> 1 (18:00)
    const alt = Math.sin(prog * Math.PI); // 0 -> 1 -> 0
    const sunX = 70 + prog * 460;
    const sunY = 44 - alt * 26;
    const floorY = 250;

    let apertureSvg = '';
    let beamSvg = '';
    let patchLabel = '';

    if (curOpen === 'oculus') {
      const oL = 274, oR = 326;
      const shift = (0.5 - prog) * 260;
      const fL = clamp(oL + shift, 96, 460);
      const fR = clamp(oR + shift, 140, 504);
      apertureSvg = `
        <path d="M90 150 Q300 -10 510 150 L510 250 L90 250 Z" fill="#22262A" stroke="#A3A6A8" stroke-width="2"/>
        <line x1="${oL}" y1="71" x2="${oR}" y2="71" stroke="#F4D37A" stroke-width="5"/>
      `;
      beamSvg = `
        <polygon points="${oL},72 ${oR},72 ${fR.toFixed(1)},${floorY} ${fL.toFixed(1)},${floorY}" fill="url(#sunGrad)"/>
        <ellipse cx="${((fL + fR) / 2).toFixed(1)}" cy="${floorY}" rx="${((fR - fL) / 2).toFixed(1)}" ry="7" fill="#F4D37A" opacity="0.88"/>
      `;
      patchLabel = prog < 0.42 ? '偏东侧地面' : prog > 0.58 ? '偏西侧地面' : '正中落圆';
    } else {
      let wTop = 74, wBot = 104;
      if (curOpen === 'cross') { wTop = 98; wBot = 178; }
      if (curOpen === 'floor') { wTop = 64; wBot = 248; }

      const reach = clamp(380 - alt * 230 + (prog - 0.5) * 90, 90, 410);
      const xNear = clamp(92 + reach * 0.28, 92, 460);
      const xFar = clamp(92 + reach, 150, 506);

      apertureSvg = `
        <rect x="90" y="54" width="420" height="196" fill="#22262A" stroke="#A3A6A8" stroke-width="2"/>
        <line x1="90" y1="${wTop}" x2="90" y2="${wBot}" stroke="#F4D37A" stroke-width="${curOpen === 'cross' ? 4 : 6}"/>
        ${curOpen === 'cross' ? '<line x1="82" y1="126" x2="98" y2="126" stroke="#F4D37A" stroke-width="4"/>' : ''}
      `;
      beamSvg = `
        <polygon points="91,${wTop} 91,${wBot} ${xNear.toFixed(1)},${floorY} ${xFar.toFixed(1)},${floorY}" fill="url(#sunGrad)"/>
        <line x1="${xNear.toFixed(1)}" y1="${floorY}" x2="${xFar.toFixed(1)}" y2="${floorY}" stroke="#F4D37A" stroke-width="5" stroke-linecap="round"/>
      `;
      patchLabel = reach > 280 ? '深扫室内后半段' : reach > 180 ? '落在房间中段' : '收在窗脚近处';
    }
    $('patchVal').textContent = patchLabel;

    $('sunStage').innerHTML = `
      <defs>
        <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F4D37A" stop-opacity="0.46"/>
          <stop offset="100%" stop-color="#F4D37A" stop-opacity="0.14"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="300" fill="#181A1C"/>
      <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="10" fill="#F4D37A"/>
      ${apertureSvg}
      ${beamSvg}
      <line x1="60" y1="${floorY}" x2="540" y2="${floorY}" stroke="#ECEAE4" stroke-width="2"/>
      <text x="300" y="278" fill="#A3A6A8" font-size="11" font-family="monospace" text-anchor="middle">混凝土地面 · 太阳时间 ${hh}:${mm}</text>
    `;
  };

  /* =========================================================================
     4. Five Spatial Specimens
     ========================================================================= */
  const SPECIMENS = [
    {
      name: '万神殿', en: 'Pantheon · Rome · 125 CE',
      m1: '43.3 m', m2: '圆形天眼', m3: '4.5 s',
      note: '一个直径与高度完全相等的球体，头顶没有玻璃，雨和太阳都直接落进大厅。',
      svg: '<path d="M30 96 L30 62 Q120 0 210 62 L210 96 Z" fill="none" stroke="#181A1C" stroke-width="2"/><polygon points="108,32 132,32 162,96 122,96" fill="#B59148" opacity="0.45"/><line x1="18" y1="96" x2="222" y2="96" stroke="#181A1C" stroke-width="2"/>'
    },
    {
      name: '拙政园', en: 'Humble Administrator\'s Garden · Suzhou',
      m1: '2.8 m 廊', m2: '借景漏窗', m3: '0.6 s',
      note: '白墙上挖出花窗和月洞门，走三步换一张取景框，把有限院子折出远山感。',
      svg: '<rect x="26" y="24" width="188" height="72" fill="none" stroke="#181A1C" stroke-width="1.8"/><circle cx="84" cy="60" r="24" fill="#ECEAE4" stroke="#C24B32" stroke-width="2"/><path d="M126 84 Q158 40 200 76" fill="none" stroke="#4A7BA7" stroke-width="2"/>'
    },
    {
      name: '光之教堂', en: 'Church of the Light · Osaka · 1989',
      m1: '6.0 m', m2: '十字光缝', m3: '1.8 s',
      note: '清水混凝土把多余装饰全部关在门外，十字缝透进来的阳光替整座礼堂说话。',
      svg: '<rect x="34" y="18" width="172" height="78" fill="#181A1C"/><line x1="120" y1="26" x2="120" y2="88" stroke="#F4D37A" stroke-width="4"/><line x1="92" y1="50" x2="148" y2="50" stroke="#F4D37A" stroke-width="4"/>'
    },
    {
      name: '萨伏伊别墅', en: 'Villa Savoye · Poissy · 1931',
      m1: '3.0 m', m2: '横向长窗', m3: '0.9 s',
      note: '细柱把盒子托离草地，水平长窗把四季院景拉成一卷平铺的电影胶片。',
      svg: '<rect x="36" y="24" width="168" height="44" fill="#F5F3EE" stroke="#181A1C" stroke-width="2"/><rect x="48" y="38" width="144" height="12" fill="#4A7BA7"/><line x1="56" y1="68" x2="56" y2="96" stroke="#181A1C" stroke-width="2.5"/><line x1="120" y1="68" x2="120" y2="96" stroke="#181A1C" stroke-width="2.5"/><line x1="184" y1="68" x2="184" y2="96" stroke="#181A1C" stroke-width="2.5"/>'
    },
    {
      name: '胶囊旅馆', en: 'Capsule Hotel · Osaka · 1979',
      m1: '1.0 m', m2: '内嵌暖灯', m3: '0.2 s',
      note: '把居住压缩到刚好翻身的模数舱里，极窄尺寸反而生出钻进被窝的包裹感。',
      svg: '<rect x="52" y="28" width="136" height="62" rx="12" fill="none" stroke="#181A1C" stroke-width="2.2"/><rect x="66" y="70" width="108" height="12" rx="4" fill="#B59148" opacity="0.65"/><circle cx="82" cy="64" r="6" fill="#181A1C"/>'
    }
  ];

  const renderSpecimens = () => {
    $('specimens').innerHTML = SPECIMENS.map((sp, i) => `
      <article class="spec">
        <svg viewBox="0 0 240 112" aria-hidden="true">${sp.svg}</svg>
        <h3>${sp.name}</h3>
        <p class="en">${sp.en}</p>
        <dl class="stats">
          <div><dt>尺度</dt><dd>${sp.m1}</dd></div>
          <div><dt>光口</dt><dd>${sp.m2}</dd></div>
          <div><dt>声场</dt><dd>${sp.m3}</dd></div>
        </dl>
        <p class="t">${sp.note}</p>
        <button type="button" class="btn btn-alt touch-manipulation" data-sp="${i}">收藏到行动档案</button>
      </article>
    `).join('');
  };

  /* =========================================================================
     5. Wire Events & Boot
     ========================================================================= */
  const init = () => {
    renderCase(0);
    $('caseTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ci]');
      if (!btn) return;
      play('wood-tap');
      renderCase(Number(btn.dataset.ci));
    });
    $('caseControls').addEventListener('input', (e) => {
      const inp = e.target.closest('[data-gk]');
      if (!inp) return;
      const key = inp.dataset.gk;
      const val = parseFloat(inp.value);
      gameState[curCase][key] = val;
      $(`gv_${key}`).textContent = `${val}${inp.dataset.unit}`;
      updateGame();
    });
    $('caseControls').addEventListener('change', () => play('wood-tap'));
    $('badgeSave').addEventListener('click', () => {
      addArchiveItem('徽章 · 空间秩序医师', '四间问题空间全部调回绿色安全区');
    });

    $('hRange').addEventListener('input', renderSectionLab);
    $('wRange').addEventListener('input', renderSectionLab);
    $('playDry').addEventListener('click', () => play('room-dry'));
    $('playHall').addEventListener('click', () => play('room-hall'));
    renderSectionLab();

    $('openSeg').innerHTML = OPENINGS.map((o) => `
      <button type="button" class="touch-manipulation" data-op="${o.id}" aria-pressed="${o.id === curOpen}">${o.name}</button>
    `).join('');
    $('openSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-op]');
      if (!btn) return;
      curOpen = btn.dataset.op;
      $('openSeg').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.op === curOpen)));
      play('wood-tap');
      renderSunLab();
    });
    $('tRange').addEventListener('input', renderSunLab);
    renderSunLab();

    renderSpecimens();
    $('specimens').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sp]');
      if (!btn) return;
      const sp = SPECIMENS[Number(btn.dataset.sp)];
      addArchiveItem(`标本 · ${sp.name}`, `${sp.m1} · ${sp.m2} · ${sp.m3}`);
    });

    $('archiveList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del]');
      if (!btn) return;
      const id = Number(btn.dataset.del);
      saveArchive(loadArchive().filter((x) => x.id !== id));
      renderArchive();
      play('wood-tap');
    });
    $('archiveClear').addEventListener('click', () => {
      saveArchive([]);
      renderArchive();
      play('wood-tap');
    });
    renderArchive();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
