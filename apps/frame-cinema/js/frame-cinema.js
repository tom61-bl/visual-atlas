(() => {
  'use strict';

  const STORAGE_KEY = 'va_frame_cinema_archive_v1';
  const $ = (id) => document.getElementById(id);

  let lastTick = 0;
  function playShutter() {
    window.VisualAtlasAudio?.play('shutter-click');
  }
  function playTick() {
    const now = performance.now();
    if (now - lastTick < 55) return;
    lastTick = now;
    window.VisualAtlasAudio?.play('wood-tap', { volume: 0.25 });
  }

  /* ================= Action Archive (localStorage) ================= */
  const CHECKS = [
    '按下快门前，先决定主体在画面里占多大比例',
    '给人物视线前方留出呼吸空间，除非你想制造压迫感',
    '想交代环境关系时退后用广角，想压缩背景时走远换长焦',
    '拍摄对话或双人镜头时，先想清楚画幅黑边会拉近还是隔开他们',
    '调整机位高度，用仰拍抬高分量，用俯拍削弱控制感',
    '删掉画面边缘分散注意力的杂物，再按一次快门'
  ];

  function loadArchive() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          checks: Array.isArray(parsed.checks) ? parsed.checks : [],
          logs: Array.isArray(parsed.logs) ? parsed.logs : []
        };
      }
    } catch (_) {}
    return { checks: [], logs: [] };
  }

  let archive = loadArchive();

  function saveArchive() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(archive));
    } catch (_) {}
  }

  function addLog(tag, detail) {
    const t = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    archive.logs.unshift({ tag, detail, time: t });
    if (archive.logs.length > 12) archive.logs.length = 12;
    saveArchive();
    renderArchive();
  }

  function renderArchive() {
    const checkEl = $('a-checks');
    if (checkEl && !checkEl.dataset.ready) {
      checkEl.dataset.ready = '1';
      checkEl.innerHTML = CHECKS.map((text, idx) => {
        const checked = archive.checks.includes(idx) ? 'checked' : '';
        return `<li><label><input type="checkbox" data-idx="${idx}" ${checked}><span>${text}</span></label></li>`;
      }).join('');
      checkEl.addEventListener('change', (e) => {
        const cb = e.target.closest('input[type="checkbox"]');
        if (!cb) return;
        const idx = Number(cb.dataset.idx);
        if (cb.checked) {
          if (!archive.checks.includes(idx)) archive.checks.push(idx);
        } else {
          archive.checks = archive.checks.filter((i) => i !== idx);
        }
        playTick();
        saveArchive();
      });
    } else if (checkEl) {
      checkEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = archive.checks.includes(Number(cb.dataset.idx));
      });
    }

    const logEl = $('a-log');
    if (!logEl) return;
    if (!archive.logs.length) {
      logEl.innerHTML = '<li class="archive-empty">还没有保存的实验镜头。去上面的剪辑台或实验室存一张吧。</li>';
      return;
    }
    logEl.innerHTML = archive.logs
      .map((item) => `<li><div><strong>${item.tag}</strong> ${item.detail}</div><span>${item.time}</span></li>`)
      .join('');
  }

  /* ================= Chapter 01: Director's Cut Mini-Game ================= */
  const PROMPTS = [
    {
      title: '拍出极度孤独感',
      ratios: [2.39, 1.7778],
      idealZoom: 1.15,
      idealLead: 0.68,
      idealWeight: 0.16,
      tip: '用宽画幅把空街留给画面，让红衣人退到左三分线附近。'
    },
    {
      title: '拍出紧迫压迫感',
      ratios: [1.3333, 0.5625],
      idealZoom: 2.9,
      idealLead: 0.2,
      idealWeight: 0.56,
      tip: '收窄画幅、推近变焦，把人物视线前方的空隙挤掉。'
    },
    {
      title: '拍出平等对话感',
      ratios: [1.7778, 1.3333],
      idealZoom: 1.7,
      idealLead: 0.56,
      idealWeight: 0.3,
      tip: '用标准比例把人与远处钟楼放进同一张中景，彼此呼应。'
    },
    {
      title: '拍出史诗留白感',
      ratios: [2.39],
      idealZoom: 1.05,
      idealLead: 0.72,
      idealWeight: 0.14,
      tip: '拉到 2.39:1 超宽银幕，让黄昏天空和建筑群吞没渺小背影。'
    }
  ];

  const gameState = {
    promptIdx: 0,
    ratio: 1.7778,
    ratioLabel: '16:9',
    zoom: 1.0,
    off: 0,
    lastScore: null
  };

  function computeGameViewBox() {
    const W = 960;
    const H = 540;
    const r = gameState.ratio;
    const z = gameState.zoom;
    let vw;
    let vh;
    if (r >= W / H) {
      vw = W / z;
      vh = vw / r;
    } else {
      vh = H / z;
      vw = vh * r;
    }
    const maxShiftX = Math.max(0, W - vw);
    const t = (gameState.off + 100) / 200;
    const vx = maxShiftX * t;
    const targetWalkerY = 345;
    const vy = Math.max(0, Math.min(H - vh, targetWalkerY - vh * 0.64));
    return { vx, vy, vw, vh };
  }

  function updateGameView() {
    const frame = $('g-frame');
    const svg = $('g-svg');
    const hud = $('g-hud');
    if (!frame || !svg) return;
    frame.style.aspectRatio = String(gameState.ratio);
    const { vx, vy, vw, vh } = computeGameViewBox();
    svg.setAttribute('viewBox', `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    if (hud) {
      hud.textContent = `REC ${gameState.ratioLabel} · ${gameState.zoom.toFixed(1)}×`;
    }
    $('g-zoom-o').textContent = `${gameState.zoom.toFixed(1)}×`;
    $('g-off-o').textContent = gameState.off > 0 ? `+${gameState.off}` : `${gameState.off}`;
  }

  function scoreShot() {
    const p = PROMPTS[gameState.promptIdx];
    const { vx, vw, vh } = computeGameViewBox();
    const walkerX = 330;
    const walkerH = 104;
    const relX = (walkerX - vx) / vw;
    const inFrame = relX >= 0.04 && relX <= 0.96;

    const weightRatio = walkerH / vh;
    const wScore = inFrame
      ? Math.max(15, Math.round(100 - Math.abs(weightRatio - p.idealWeight) * 210))
      : 10;

    const leadRatio = 1 - relX;
    const lScore = inFrame
      ? Math.max(12, Math.round(100 - Math.abs(leadRatio - p.idealLead) * 190))
      : 8;

    const ratioMatch = p.ratios.some((rr) => Math.abs(rr - gameState.ratio) < 0.05) ? 100 : 62;
    const zoomFit = Math.max(20, 100 - Math.abs(gameState.zoom - p.idealZoom) * 32);
    const tScore = inFrame ? Math.round(ratioMatch * 0.55 + zoomFit * 0.45) : 15;

    const total = Math.round(wScore * 0.35 + lScore * 0.35 + tScore * 0.3);
    const grade = total >= 86 ? 'S' : total >= 72 ? 'A' : total >= 55 ? 'B' : 'C';

    const setMeter = (barId, numId, val) => {
      $(barId).style.width = `${val}%`;
      $(numId).textContent = String(val);
    };
    setMeter('m-w', 'm-w-n', wScore);
    setMeter('m-l', 'm-l-n', lScore);
    setMeter('m-t', 'm-t-n', tScore);

    let msg;
    if (!inFrame) {
      msg = '红衣人跑出画框了。把水平取景拉回他身上再拍一次。';
    } else if (grade === 'S') {
      msg = '这一刀准极了，画幅与留白替台词把情绪说透了。';
    } else if (grade === 'A') {
      msg = `情绪已经到位。微调一下引导空间还能更锋利。${p.tip}`;
    } else {
      msg = `还差一口气。${p.tip}`;
    }

    $('g-verdict').innerHTML = `<span class="grade">${grade}</span>${total} 分 · ${msg}`;
    gameState.lastScore = { prompt: p.title, grade, total, ratio: gameState.ratioLabel, zoom: gameState.zoom.toFixed(1) };

    const frame = $('g-frame');
    if (frame) {
      frame.style.outline = '3px solid #D93829';
      setTimeout(() => { frame.style.outline = ''; }, 180);
    }
  }

  function initGame() {
    const promptText = $('g-prompt-text');
    const setPrompt = () => {
      const p = PROMPTS[gameState.promptIdx];
      promptText.textContent = `${gameState.promptIdx + 1}/${PROMPTS.length} 「${p.title}」`;
    };
    setPrompt();

    $('g-ratios').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-r]');
      if (!btn) return;
      $('g-ratios').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      gameState.ratio = Number(btn.dataset.r);
      gameState.ratioLabel = btn.textContent.trim();
      playTick();
      updateGameView();
    });

    $('g-zoom').addEventListener('input', (e) => {
      gameState.zoom = Number(e.target.value) / 100;
      playTick();
      updateGameView();
    });

    $('g-off').addEventListener('input', (e) => {
      gameState.off = Number(e.target.value);
      playTick();
      updateGameView();
    });

    $('g-shutter').addEventListener('click', () => {
      playShutter();
      scoreShot();
    });

    $('g-next').addEventListener('click', () => {
      gameState.promptIdx = (gameState.promptIdx + 1) % PROMPTS.length;
      setPrompt();
      playTick();
      $('g-verdict').textContent = '新便条到了，调整取景后按下快门。';
    });

    $('g-save').addEventListener('click', () => {
      playShutter();
      if (!gameState.lastScore) scoreShot();
      const s = gameState.lastScore;
      addLog('[剪辑台]', `${s.prompt} · ${s.ratio} · ${s.zoom}× · ${s.grade} (${s.total}分)`);
    });

    updateGameView();
  }

  /* ================= Chapter 02: Focal Length Compressor (18mm -> 200mm) ================= */
  const FOCAL_PRESETS = [18, 28, 50, 85, 135, 200];

  function buildFocalScene() {
    const svg = $('f-svg');
    if (!svg) return;
    svg.innerHTML = `
      <rect width="960" height="540" fill="url(#dusk)"/>
      <g id="f-bg-group">
        <circle cx="480" cy="240" r="42" fill="#fbe3b0" opacity=".82"/>
        <g fill="#5b727d" opacity=".62">
          <rect x="110" y="230" width="76" height="190"/>
          <rect x="200" y="190" width="64" height="230"/>
          <rect x="280" y="245" width="88" height="175"/>
          <rect x="595" y="240" width="82" height="180"/>
          <rect x="690" y="195" width="70" height="225"/>
          <rect x="774" y="225" width="80" height="195"/>
        </g>
        <g id="f-tower">
          <rect x="434" y="112" width="92" height="308" fill="#3b535e"/>
          <polygon points="446,112 480,62 514,112" fill="#23343c"/>
          <circle cx="480" cy="158" r="20" fill="#f2f0eb"/>
          <path d="M480 158V145M480 158l9 5" stroke="#101114" stroke-width="2.5"/>
          <g fill="#d49b35">
            <rect x="452" y="205" width="12" height="20"/><rect x="496" y="205" width="12" height="20"/>
            <rect x="452" y="255" width="12" height="20"/><rect x="496" y="255" width="12" height="20"/>
            <rect x="452" y="305" width="12" height="20"/><rect x="496" y="305" width="12" height="20"/>
          </g>
        </g>
        <g stroke="#101114" stroke-width="4" opacity=".75">
          <path d="M350 420V270h20"/><path d="M610 420V270h-20"/>
        </g>
        <polygon points="0,410 960,410 960,540 0,540" fill="#26282e"/>
        <path d="M480 410 L 80 540 M480 410 L 880 540 M480 410 L 320 540 M480 410 L 640 540" stroke="#3A6F82" stroke-width="2" opacity=".45"/>
      </g>
      <g id="f-fg-subject" transform="translate(480 495) scale(1.95)">
        <ellipse cx="0" cy="4" rx="28" ry="5" fill="#000" opacity=".45"/>
        <path d="M-8 0v-34M6 0v-34" stroke="#101114" stroke-width="7" stroke-linecap="round"/>
        <path d="M-15 -34 -11 -84h24l5 50z" fill="#D93829"/>
        <circle cx="1" cy="-96" r="11" fill="#e8c9a8"/>
        <path d="M-10 -99q11-11 22 0" fill="#101114"/>
      </g>
    `;
  }

  let currentFocal = 18;
  let lastNotch = 18;

  function focalFromSlider(v) {
    return Math.round(18 * Math.pow(200 / 18, v / 100));
  }

  function sliderFromFocal(f) {
    return Math.round((Math.log(f / 18) / Math.log(200 / 18)) * 100);
  }

  function updateFocal(f) {
    currentFocal = f;
    const fov = (2 * Math.atan(36 / (2 * f)) * 180) / Math.PI;
    const dist = (f / 50) * 3.0;
    const bgRel = (dist / (dist + 16)) / (1.08 / (1.08 + 16));
    const scale = 0.56 + (bgRel - 1) * 0.36;

    const bg = $('f-bg-group');
    if (bg) {
      bg.setAttribute('transform', `translate(480 340) scale(${scale.toFixed(3)}) translate(-480 -340)`);
    }

    $('f-o').textContent = `${f}mm`;
    $('f-hud').textContent = `${f}mm · DOLLY ZOOM`;
    $('f-fov').textContent = `${fov.toFixed(0)}°`;
    $('f-dist').textContent = `${dist.toFixed(1)}m`;
    $('f-bg').textContent = `${scale.toFixed(2)}×`;

    let cap;
    if (f <= 24) {
      cap = '超广角贴近主体。身后钟楼退到天边，街道纵深被夸张拉长。';
    } else if (f <= 42) {
      cap = '小广角保留了清晰的现场环境，同时开始收拢边缘畸变。';
    } else if (f <= 65) {
      cap = '标准焦段接近人眼自然透视，人物与建筑维持舒服的距离感。';
    } else if (f <= 120) {
      cap = '中长焦把远景拉近，钟楼开始贴在肩后，画面变得克制而集中。';
    } else {
      cap = '长焦彻底压扁了纵深。几百米外的建筑像一堵墙压在人物背后。';
    }
    $('f-cap').textContent = cap;

    $('f-presets').querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.f) - f) <= 2));
    });
  }

  function initFocal() {
    buildFocalScene();
    const presetsEl = $('f-presets');
    presetsEl.innerHTML = FOCAL_PRESETS
      .map((f) => `<button class="chip" data-f="${f}" aria-pressed="${f === 18}">${f}mm</button>`)
      .join('');

    presetsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-f]');
      if (!btn) return;
      const f = Number(btn.dataset.f);
      $('f-range').value = String(sliderFromFocal(f));
      playTick();
      updateFocal(f);
    });

    $('f-range').addEventListener('input', (e) => {
      const f = focalFromSlider(Number(e.target.value));
      if (Math.abs(f - lastNotch) >= 10) {
        lastNotch = f;
        playTick();
      }
      updateFocal(f);
    });

    $('f-save').addEventListener('click', () => {
      playShutter();
      addLog('[焦段实验]', `${currentFocal}mm · 视场 ${$('f-fov').textContent} · 背景 ${$('f-bg').textContent}`);
    });

    updateFocal(18);
  }

  /* ================= Chapter 03: 5 Aspect Ratios Matte Switcher ================= */
  const RATIO_META = {
    '1': { label: '1:1', intimacy: '84%', isolation: '38%', cap: '方形画框把两侧杂物全部切掉，视线被牢牢按在两张脸之间。' },
    '1.3333': { label: '4:3', intimacy: '76%', isolation: '44%', cap: '学院派老电影画幅，房间像一个紧凑的盒子，对话带有私密回响。' },
    '1.7778': { label: '16:9', intimacy: '58%', isolation: '56%', cap: '当代屏幕基准线，人物与背后的窗景各占一半呼吸空间。' },
    '2.39': { label: '2.39:1', intimacy: '34%', isolation: '88%', cap: '变形宽银幕压低了上下边界，两个人中间那段空桌面显得格外疏离。' },
    '0.5625': { label: '9:16', intimacy: '92%', isolation: '72%', cap: '竖屏把对手戏硬生生切出画外，观众只能贴近画面中央的缝隙。' }
  };

  let currentRatioKey = '1.7778';

  function updateRatio(key) {
    currentRatioKey = key;
    const r = Number(key);
    const base = 16 / 9;
    const mt = $('mt');
    const mb = $('mb');
    const ml = $('ml');
    const mr = $('mr');

    let area = 100;
    if (r < base - 0.01) {
      const side = ((1 - r / base) / 2) * 100;
      mt.style.height = '0%';
      mb.style.height = '0%';
      ml.style.width = `${side.toFixed(2)}%`;
      mr.style.width = `${side.toFixed(2)}%`;
      area = Math.round((r / base) * 100);
    } else if (r > base + 0.01) {
      const tb = ((1 - base / r) / 2) * 100;
      mt.style.height = `${tb.toFixed(2)}%`;
      mb.style.height = `${tb.toFixed(2)}%`;
      ml.style.width = '0%';
      mr.style.width = '0%';
      area = Math.round((base / r) * 100);
    } else {
      mt.style.height = '0%';
      mb.style.height = '0%';
      ml.style.width = '0%';
      mr.style.width = '0%';
    }

    const meta = RATIO_META[key];
    $('r-hud').textContent = `${meta.label} MATTE`;
    $('r-area').textContent = `${area}%`;
    $('r-int').textContent = meta.intimacy;
    $('r-iso').textContent = meta.isolation;
    $('r-cap').textContent = meta.cap;
  }

  function initRatio() {
    $('r-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-r]');
      if (!btn) return;
      $('r-chips').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      playTick();
      updateRatio(btn.dataset.r);
    });

    $('r-save').addEventListener('click', () => {
      playShutter();
      const m = RATIO_META[currentRatioKey];
      addLog('[画幅对比]', `${m.label} · 亲密 ${m.intimacy} · 孤立 ${m.isolation}`);
    });

    updateRatio('1.7778');
  }

  /* ================= Chapter 04: Lead Room Demo ================= */
  function initLeadRoom() {
    const range = $('l-range');
    const fig = $('l-fig');
    const room = $('l-room');
    const out = $('l-o');
    const hud = $('l-hud');
    const cap = $('l-cap');

    const update = () => {
      const pct = Number(range.value);
      const x = (960 * pct) / 100;
      const leadPct = 100 - pct;
      fig.setAttribute('transform', `translate(${x.toFixed(1)} 440)`);
      room.setAttribute('x', (x + 42).toFixed(1));
      room.setAttribute('width', Math.max(0, 960 - (x + 42)).toFixed(1));
      out.textContent = `${pct}%`;
      hud.textContent = `LEAD ${leadPct}%`;

      if (leadPct >= 55) {
        cap.textContent = '人物面朝右侧且前方空间宽裕，视线有处安放，画面自然舒展。';
      } else if (leadPct >= 35) {
        cap.textContent = '居中偏右时节奏趋稳，适合客观旁白或平静过渡镜头。';
      } else {
        cap.textContent = '鼻子几乎顶到右画框。留白被留在脑后，观众立刻感到堵车般的压迫或不安。';
      }
    };

    range.addEventListener('input', () => {
      playTick();
      update();
    });
    update();
  }

  /* ================= Boot ================= */
  document.addEventListener('DOMContentLoaded', () => {
    initGame();
    initFocal();
    initRatio();
    initLeadRoom();
    renderArchive();

    const clearBtn = $('a-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        archive = { checks: [], logs: [] };
        saveArchive();
        playTick();
        renderArchive();
      });
    }
  });
})();
