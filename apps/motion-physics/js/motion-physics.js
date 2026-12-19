(() => {
  'use strict';

  const ARCHIVE_KEY = 'va_motion_physics_archive_v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const playCue = (name) => {
    try { window.VisualAtlasAudio?.play(name); } catch (_) {}
  };

  /* -------------------- LocalStorage Action Archive -------------------- */
  const archList = $('#arch-list');
  const readArchive = () => {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  };
  const writeArchive = (items) => {
    try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(items.slice(0, 30))); } catch (_) {}
  };
  const renderArchive = () => {
    if (!archList) return;
    const items = readArchive();
    archList.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'arch-empty';
      li.textContent = '还没有记录。完成一轮盲测，或在上方实验室点击收录。';
      archList.appendChild(li);
      return;
    }
    items.forEach((it) => {
      const li = document.createElement('li');
      const tag = document.createElement('span');
      tag.className = 'tag' + (it.kind === 'game' ? ' g' : '');
      tag.textContent = it.tag || '记录';
      const txt = document.createElement('span');
      txt.textContent = it.text || '';
      const tm = document.createElement('time');
      tm.textContent = it.time || '';
      li.append(tag, txt, tm);
      archList.appendChild(li);
    });
  };
  const addArchive = (kind, tag, text) => {
    const items = readArchive();
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const time = `${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    items.unshift({ kind, tag, text, time });
    writeArchive(items);
    renderArchive();
  };
  $('#arch-clear')?.addEventListener('click', () => {
    try { localStorage.removeItem(ARCHIVE_KEY); } catch (_) {}
    renderArchive();
    playCue('wood-tap');
  });
  renderArchive();

  /* -------------------- Visibility Observer for rAF Loops -------------------- */
  const visibilityMap = new WeakMap();
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const cb = visibilityMap.get(e.target);
          if (cb) cb(e.isIntersecting);
        });
      }, { threshold: 0.05 })
    : null;
  const watchVisibility = (el, cb) => {
    if (!el) return;
    if (io) {
      visibilityMap.set(el, cb);
      io.observe(el);
    } else {
      cb(true);
    }
  };

  /* -------------------- 01 Blind Feel Test Mini-Game -------------------- */
  const gameEl = $('#game');
  if (gameEl) {
    const MODELS = [
      { id: 'linear', name: '匀速直线' },
      { id: 'bezier', name: '生硬贝塞尔' },
      { id: 'spring', name: '真实阻尼弹簧' }
    ];
    const TOTAL_ROUNDS = 5;
    let round = 0;
    let assignment = [];
    let tried = [false, false, false];
    let locked = false;
    let score = 0;
    let picks = []; // { round, pickedId, correct, ms }
    let roundStart = 0;
    let gameVisible = true;
    watchVisibility(gameEl, (vis) => { gameVisible = vis; });

    const lanes = $$('.drawer-lane', gameEl);
    const roundEl = $('#g-round');
    const pipsEl = $('#g-pips');
    const hintEl = $('#g-hint');
    const statusEl = $('#g-status');
    const nextBtn = $('#g-next');
    const resultEl = $('#g-result');
    const lanesWrap = $('#g-lanes');

    const laneStates = lanes.map((lane, idx) => {
      const track = $('.track', lane);
      const card = $('.card', lane);
      const pickBtn = $('.pick-btn', lane);
      return { lane, track, card, pickBtn, idx, x: 0, v: 0, dragging: false, animId: 0 };
    });

    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const renderPips = () => {
      if (!pipsEl) return;
      pipsEl.innerHTML = '';
      for (let i = 0; i < TOTAL_ROUNDS; i++) {
        const s = document.createElement('span');
        s.className = 'pip' + (i < round ? ' on' : (i === round ? ' cur' : ''));
        pipsEl.appendChild(s);
      }
    };

    const stopLaneAnim = (st) => {
      if (st.animId) {
        cancelAnimationFrame(st.animId);
        st.animId = 0;
      }
    };

    const setCardX = (st, x) => {
      st.x = x;
      st.card.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    };

    const maxTravel = (st) => Math.max(80, st.track.clientWidth - st.card.offsetWidth - 16);

    const markTried = (idx) => {
      if (locked) return;
      tried[idx] = true;
      laneStates[idx].card.classList.add('tried');
      const allTried = tried.every(Boolean);
      laneStates.forEach((st) => { st.pickBtn.disabled = !allTried; });
      if (allTried) {
        hintEl.textContent = '三张都试过了，点右侧按钮裁决';
      } else {
        const left = tried.filter((v) => !v).length;
        hintEl.textContent = `还有 ${left} 张未试`;
      }
    };

    const releaseCard = (st, initV) => {
      stopLaneAnim(st);
      const model = assignment[st.idx];
      const startX = st.x;
      if (Math.abs(startX) < 1 && Math.abs(initV) < 1) {
        setCardX(st, 0);
        return;
      }
      markTried(st.idx);
      if (model.id === 'spring') playCue('wood-tap');
      else playCue('wood-tap');

      if (prefersReduced) {
        setCardX(st, 0);
        return;
      }

      if (model.id === 'linear' || model.id === 'bezier') {
        const dur = model.id === 'linear' ? 380 : 320;
        const t0 = performance.now();
        const step = (now) => {
          if (!gameVisible) { setCardX(st, 0); st.animId = 0; return; }
          const u = clamp((now - t0) / dur, 0, 1);
          // linear vs stiff ease-out cubic-bezier(0.15, 0.9, 0.15, 1) approximation
          const eased = model.id === 'linear' ? u : (u < 0.25 ? u * 2.8 : 0.7 + (u - 0.25) * 0.4);
          setCardX(st, startX * (1 - clamp(eased, 0, 1)));
          if (u < 1) st.animId = requestAnimationFrame(step);
          else { setCardX(st, 0); st.animId = 0; }
        };
        st.animId = requestAnimationFrame(step);
      } else {
        // Real damped spring with velocity inheritance
        const k = 220, c = 15, m = 1;
        let x = startX;
        let v = clamp(initV, -1200, 1200);
        let last = performance.now();
        let rang = false;
        const step = (now) => {
          if (!gameVisible) { setCardX(st, 0); st.animId = 0; return; }
          const dt = Math.min((now - last) / 1000, 0.032);
          last = now;
          const a = (-k * x - c * v) / m;
          v += a * dt;
          x += v * dt;
          if (!rang && x < -4) {
            rang = true;
            playCue('metal-ping');
          }
          setCardX(st, x);
          if (Math.abs(x) < 0.35 && Math.abs(v) < 2) {
            setCardX(st, 0);
            st.animId = 0;
          } else {
            st.animId = requestAnimationFrame(step);
          }
        };
        st.animId = requestAnimationFrame(step);
      }
    };

    laneStates.forEach((st) => {
      let startClientX = 0;
      let startPos = 0;
      let lastClientX = 0;
      let lastTime = 0;
      let vel = 0;
      let moved = false;

      st.card.addEventListener('pointerdown', (e) => {
        if (locked) return;
        stopLaneAnim(st);
        st.dragging = true;
        moved = false;
        startClientX = lastClientX = e.clientX;
        startPos = st.x;
        lastTime = performance.now();
        vel = 0;
        st.card.setPointerCapture?.(e.pointerId);
      });

      st.card.addEventListener('pointermove', (e) => {
        if (!st.dragging) return;
        const now = performance.now();
        const dx = e.clientX - startClientX;
        if (Math.abs(dx) > 4) moved = true;
        const dt = Math.max(8, now - lastTime);
        vel = ((e.clientX - lastClientX) / dt) * 1000;
        lastClientX = e.clientX;
        lastTime = now;
        const nextX = clamp(startPos + dx, 0, maxTravel(st));
        setCardX(st, nextX);
      });

      const endDrag = () => {
        if (!st.dragging) return;
        st.dragging = false;
        if (!moved) {
          setCardX(st, maxTravel(st) * 0.78);
          releaseCard(st, 120);
        } else {
          releaseCard(st, vel);
        }
      };
      st.card.addEventListener('pointerup', endDrag);
      st.card.addEventListener('pointercancel', endDrag);

      st.card.addEventListener('keydown', (e) => {
        if (locked) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setCardX(st, maxTravel(st) * 0.78);
          releaseCard(st, 120);
        }
      });

      st.pickBtn.addEventListener('click', () => {
        if (locked || !tried.every(Boolean)) return;
        locked = true;
        const chosen = assignment[st.idx];
        const correct = chosen.id === 'spring';
        if (correct) score += 1;
        picks.push({
          round: round + 1,
          pickedId: chosen.id,
          correct,
          ms: Math.round(performance.now() - roundStart)
        });
        playCue('shutter-click');
        const labels = ['A', 'B', 'C'];
        const springIdx = assignment.findIndex((m) => m.id === 'spring');
        statusEl.textContent = correct
          ? `命中！${labels[st.idx]} 是真实阻尼弹簧（${labels.map((l, i) => `${l}=${assignment[i].name}`).join(' · ')}）。`
          : `选了 ${labels[st.idx]}（${chosen.name}）。真实弹簧是 ${labels[springIdx]}（${labels.map((l, i) => `${l}=${assignment[i].name}`).join(' · ')}）。`;
        laneStates.forEach((s) => { s.pickBtn.disabled = true; });
        nextBtn.textContent = round === TOTAL_ROUNDS - 1 ? '查看手感雷达图' : '下一轮';
        nextBtn.classList.remove('hidden');
      });
    });

    const startRound = () => {
      assignment = shuffle(MODELS);
      tried = [false, false, false];
      locked = false;
      roundStart = performance.now();
      roundEl.textContent = String(round + 1);
      renderPips();
      hintEl.textContent = '每张卡至少试一次再裁决';
      statusEl.textContent = '拖动卡片向右，松手。点击或按回车会自动拉开。';
      nextBtn.classList.add('hidden');
      laneStates.forEach((st) => {
        stopLaneAnim(st);
        setCardX(st, 0);
        st.card.classList.remove('tried');
        st.pickBtn.disabled = true;
      });
    };

    const drawRadar = (axes) => {
      const svg = $('#g-radar');
      if (!svg) return;
      const cx = 130, cy = 130, r = 82;
      const n = axes.length;
      const pt = (i, frac) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        return [cx + Math.cos(ang) * r * frac, cy + Math.sin(ang) * r * frac];
      };
      let html = '';
      [0.33, 0.66, 1].forEach((f) => {
        const pts = axes.map((_, i) => pt(i, f).map((v) => v.toFixed(1)).join(',')).join(' ');
        html += `<polygon points="${pts}" fill="none" stroke="rgba(236,234,227,.2)" stroke-width="1"/>`;
      });
      axes.forEach((ax, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.24);
        html += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(236,234,227,.18)"/>`;
        html += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#ECEAE3" font-family="JetBrains Mono,monospace" font-size="10">${ax.label}</text>`;
      });
      const dataPts = axes.map((ax, i) => pt(i, clamp(ax.val, 0.12, 1)).map((v) => v.toFixed(1)).join(',')).join(' ');
      html += `<polygon points="${dataPts}" fill="rgba(227,82,38,.32)" stroke="#E35226" stroke-width="2.2"/>`;
      axes.forEach((ax, i) => {
        const [dx, dy] = pt(i, clamp(ax.val, 0.12, 1));
        html += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4" fill="#2457D6" stroke="#F4F2EC" stroke-width="1.5"/>`;
      });
      svg.innerHTML = html;
    };

    const showResult = () => {
      lanesWrap.classList.add('hidden');
      nextBtn.classList.add('hidden');
      resultEl.classList.remove('hidden');
      const acc = score / TOTAL_ROUNDS;
      const bezierTraps = picks.filter((p) => p.pickedId === 'bezier').length;
      const linearTraps = picks.filter((p) => p.pickedId === 'linear').length;
      const avgMs = picks.reduce((s, p) => s + p.ms, 0) / Math.max(1, picks.length);
      const speedScore = clamp(1 - (avgMs - 3500) / 15000, 0.35, 1);
      const finalScore = Math.round(acc * 80 + speedScore * 20);

      drawRadar([
        { label: '物理直觉', val: acc },
        { label: '识破匀速', val: 1 - linearTraps / TOTAL_ROUNDS },
        { label: '识破贝塞尔', val: 1 - bezierTraps / TOTAL_ROUNDS },
        { label: '决断速度', val: speedScore },
        { label: '稳定度', val: score >= 4 ? 0.95 : score >= 2 ? 0.65 : 0.35 }
      ]);

      $('#g-score').textContent = `${finalScore} 分`;
      const verdict = score === 5
        ? '物理直觉满格，你的指尖自带阻尼传感器。'
        : score >= 3
          ? '手感敏锐，大部分时候能分辨真实回弹与生硬曲线。'
          : '贝塞尔曲线骗过了眼睛，去下方弹簧工作台再摸几遍。';
      $('#g-verdict').textContent = verdict;
      $('#g-detail').textContent = `5 轮命中 ${score} 次 · 误选贝塞尔 ${bezierTraps} 次 · 误选匀速 ${linearTraps} 次 · 平均每轮 ${(avgMs / 1000).toFixed(1)} 秒`;
      statusEl.textContent = '盲测完成，成绩已自动记入动作档案。';
      addArchive('game', '盲测', `手感雷达 ${finalScore} 分（${score}/5 命中）`);
    };

    nextBtn.addEventListener('click', () => {
      if (round < TOTAL_ROUNDS - 1) {
        round += 1;
        startRound();
      } else {
        showResult();
      }
    });

    $('#g-replay')?.addEventListener('click', () => {
      round = 0;
      score = 0;
      picks = [];
      lanesWrap.classList.remove('hidden');
      resultEl.classList.add('hidden');
      startRound();
    });

    startRound();
  }

  /* -------------------- 02 Spring Physics Workbench -------------------- */
  const curveSvg = $('#curve');
  const puck = $('#puck');
  const puckTrack = $('#puck-track');
  const puckSpring = $('#puck-spring');
  if (curveSvg && puck && puckTrack) {
    const sK = $('#s-k'), sC = $('#s-c'), sM = $('#s-m');
    const oK = $('#o-k'), oC = $('#o-c'), oM = $('#o-m');
    const readEl = $('#spring-read');

    let k = Number(sK.value), c = Number(sC.value), m = Number(sM.value);
    let px = 0, pv = 0, pDrag = false, pAnim = 0;
    let springVisible = true;
    watchVisibility($('#ch-spring'), (vis) => {
      springVisible = vis;
      if (!vis && pAnim) { cancelAnimationFrame(pAnim); pAnim = 0; }
    });

    const renderCurve = () => {
      const wn = Math.sqrt(k / m);
      const zeta = c / (2 * Math.sqrt(k * m));
      const regime = zeta < 0.96 ? '欠阻尼（有回弹）' : zeta <= 1.04 ? '临界阻尼（最快归位）' : '过阻尼（慢速爬回）';
      const settleT = zeta < 1 ? (4 / (zeta * wn)) : (4 / (wn * (zeta - Math.sqrt(Math.max(0.0001, zeta * zeta - 1)))));
      oK.textContent = String(k);
      oC.textContent = String(c);
      oM.textContent = m.toFixed(1);
      readEl.textContent = `阻尼比 ζ = ${zeta.toFixed(2)} · 固有角频率 ω₀ = ${wn.toFixed(1)} rad/s · ${regime} · 稳定约 ${Math.min(9.9, settleT).toFixed(2)}s`;

      const W = 600, H = 240, padL = 36, padR = 16, midY = 126, ampY = 82, totalT = 2.6;
      const steps = 160;
      const dt = totalT / steps;
      let x = 1, v = 0;
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const pxPlot = padL + (i / steps) * (W - padL - padR);
        const pyPlot = midY - clamp(x, -1.25, 1.25) * ampY;
        d += (i === 0 ? 'M' : 'L') + pxPlot.toFixed(1) + ' ' + pyPlot.toFixed(1) + ' ';
        // RK2 integration for smooth accurate plot
        const a1 = (-k * x - c * v) / m;
        const xMid = x + 0.5 * v * dt;
        const vMid = v + 0.5 * a1 * dt;
        const a2 = (-k * xMid - c * vMid) / m;
        x += vMid * dt;
        v += a2 * dt;
      }
      curveSvg.innerHTML =
        `<line x1="${padL}" y1="${midY}" x2="${W - padR}" y2="${midY}" stroke="#131417" stroke-opacity=".3" stroke-dasharray="4 4"/>` +
        `<line x1="${padL}" y1="18" x2="${padL}" y2="${H - 20}" stroke="#131417" stroke-opacity=".3"/>` +
        `<text x="8" y="${midY - ampY + 4}" font-family="JetBrains Mono,monospace" font-size="10" fill="#6C707A">+1</text>` +
        `<text x="12" y="${midY + 4}" font-family="JetBrains Mono,monospace" font-size="10" fill="#6C707A">0</text>` +
        `<text x="8" y="${midY + ampY + 4}" font-family="JetBrains Mono,monospace" font-size="10" fill="#6C707A">-1</text>` +
        `<text x="${W - 58}" y="${H - 8}" font-family="JetBrains Mono,monospace" font-size="10" fill="#6C707A">${totalT}s</text>` +
        `<path d="${d}" fill="none" stroke="${zeta < 1 ? '#E35226' : '#2457D6'}" stroke-width="3" stroke-linecap="round"/>`;
    };

    const drawPuck = () => {
      puck.style.transform = `translate3d(${px.toFixed(2)}px,0,0)`;
      if (puckSpring) {
        const w = Math.abs(px);
        puckSpring.style.width = `${w.toFixed(1)}px`;
        puckSpring.style.transform = px >= 0 ? 'scaleX(1)' : 'scaleX(-1)';
      }
    };

    const runPuck = () => {
      if (pAnim || pDrag || !springVisible) return;
      let last = performance.now();
      let prevSign = Math.sign(px);
      const step = (now) => {
        if (pDrag || !springVisible) { pAnim = 0; return; }
        const dt = Math.min((now - last) / 1000, 0.032);
        last = now;
        const a = (-k * px - c * pv) / m;
        pv += a * dt;
        px += pv * dt;
        const lim = Math.max(80, puckTrack.clientWidth / 2 - 28);
        if (px > lim) { px = lim; pv *= -0.5; }
        if (px < -lim) { px = -lim; pv *= -0.5; }
        const curSign = Math.sign(px);
        if (prevSign !== 0 && curSign !== 0 && curSign !== prevSign && Math.abs(pv) > 120) {
          const zeta = c / (2 * Math.sqrt(k * m));
          playCue(zeta < 0.7 ? 'metal-ping' : 'wood-tap');
        }
        prevSign = curSign;
        drawPuck();
        if (Math.abs(px) < 0.35 && Math.abs(pv) < 2) {
          px = 0; pv = 0; drawPuck(); pAnim = 0;
        } else {
          pAnim = requestAnimationFrame(step);
        }
      };
      pAnim = requestAnimationFrame(step);
    };

    const syncSliders = () => {
      k = Number(sK.value);
      c = Number(sC.value);
      m = Number(sM.value);
      renderCurve();
    };
    [sK, sC, sM].forEach((el) => el.addEventListener('input', syncSliders));

    const applyPreset = (nk, nc, nm) => {
      sK.value = nk; sC.value = nc; sM.value = nm;
      syncSliders();
      px = Math.min(130, puckTrack.clientWidth * 0.32);
      pv = 0;
      drawPuck();
      playCue('wood-tap');
      runPuck();
    };
    $('#spring-preset-snappy')?.addEventListener('click', () => applyPreset(380, 32, 0.9));
    $('#spring-preset-wobbly')?.addEventListener('click', () => applyPreset(220, 8, 1.2));
    $('#spring-preset-heavy')?.addEventListener('click', () => applyPreset(140, 38, 3.2));
    $('#spring-save')?.addEventListener('click', () => {
      const zeta = c / (2 * Math.sqrt(k * m));
      addArchive('spring', '弹簧', `k=${k}, c=${c}, m=${m.toFixed(1)}（ζ=${zeta.toFixed(2)}）`);
      playCue('shutter-click');
    });

    let startX = 0, baseX = 0, lastX = 0, lastT = 0, moved = false;
    puck.addEventListener('pointerdown', (e) => {
      pDrag = true; moved = false;
      if (pAnim) { cancelAnimationFrame(pAnim); pAnim = 0; }
      startX = lastX = e.clientX;
      baseX = px;
      lastT = performance.now();
      pv = 0;
      puck.setPointerCapture?.(e.pointerId);
    });
    puck.addEventListener('pointermove', (e) => {
      if (!pDrag) return;
      const now = performance.now();
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      const dt = Math.max(8, now - lastT);
      pv = ((e.clientX - lastX) / dt) * 1000;
      lastX = e.clientX; lastT = now;
      const lim = Math.max(80, puckTrack.clientWidth / 2 - 28);
      px = clamp(baseX + dx, -lim, lim);
      drawPuck();
    });
    const endPuck = () => {
      if (!pDrag) return;
      pDrag = false;
      if (!moved) {
        pv = (px <= 0 ? 1 : -1) * 760;
      }
      playCue('wood-tap');
      runPuck();
    };
    puck.addEventListener('pointerup', endPuck);
    puck.addEventListener('pointercancel', endPuck);
    puck.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pv = 760;
        playCue('wood-tap');
        runPuck();
      }
    });

    renderCurve();
    drawPuck();
  }

  /* -------------------- 03 Anticipation & Follow-through Lab -------------------- */
  const followSec = $('#ch-follow');
  if (followSec) {
    const flags = { squash: true, over: true, follow: true };
    const ballR = $('#ball-r'), shR = $('#sh-r');
    const ballA = $('#ball-a'), shA = $('#sh-a'), tailL = $('#tail-l'), tailD = $('#tail-d');
    const fRead = $('#follow-read');

    const updateRead = () => {
      const on = [];
      if (flags.squash) on.push('预备+挤压');
      if (flags.over) on.push('过冲回弹');
      if (flags.follow) on.push('次级跟随');
      fRead.textContent = on.length ? `当前开启：${on.join(' · ')}` : '当前全部关闭，右侧已退化为机械运动。';
    };

    $$('.tog', followSec).forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.f;
        flags[key] = !flags[key];
        btn.setAttribute('aria-pressed', String(flags[key]));
        playCue('wood-tap');
        updateRead();
      });
    });

    $('#follow-save')?.addEventListener('click', () => {
      const on = Object.entries(flags).filter(([, v]) => v).map(([k]) => ({ squash: '预备挤压', over: '过冲', follow: '跟随' }[k]));
      addArchive('follow', '预备', on.length ? `鲜活组合：${on.join(' + ')}` : '纯机械对照组');
      playCue('shutter-click');
    });

    updateRead();

    let rafId = 0;
    let visible = false;
    let t0 = performance.now();
    let tailY = 110;
    let tailV = 0;
    let lastNow = performance.now();
    const PERIOD = 1800; // ms
    const GROUND = 184;
    const R = 24;

    const tick = (now) => {
      if (!visible || prefersReduced) { rafId = 0; return; }
      const dt = Math.min((now - lastNow) / 1000, 0.032);
      lastNow = now;
      const p = ((now - t0) % PERIOD) / PERIOD;

      // Left robotic ball: plain parabola between 0.2 and 0.72
      let ry = GROUND - R;
      if (p >= 0.2 && p <= 0.72) {
        const u = (p - 0.2) / 0.52;
        ry = GROUND - R - 4 * u * (1 - u) * 96;
      }
      ballR.setAttribute('cy', ry.toFixed(1));
      const rScale = clamp(1 - (GROUND - R - ry) / 170, 0.45, 1);
      shR.setAttribute('rx', (22 * rScale).toFixed(1));

      // Right alive ball
      let ay = GROUND - R;
      let sx = 1, sy = 1;
      if (p < 0.2) {
        // Anticipation crouch
        if (flags.squash) {
          const u = Math.sin((p / 0.2) * Math.PI);
          sy = 1 - 0.24 * u;
          sx = 1 / sy;
          ay = GROUND - R * sy;
        }
      } else if (p <= 0.72) {
        const u = (p - 0.2) / 0.52;
        ay = GROUND - R - 4 * u * (1 - u) * 96;
        if (flags.squash) {
          const stretch = Math.abs(1 - 2 * u); // high at takeoff & landing
          sy = 1 + 0.22 * stretch;
          sx = 1 / sy;
        }
      } else {
        // Landing impact & overshoot recovery
        const u = (p - 0.72) / 0.28;
        if (flags.over) {
          const damp = Math.exp(-5 * u) * Math.sin(u * Math.PI * 2.5);
          sy = 1 - 0.26 * damp;
          sx = 1 / sy;
          ay = GROUND - R * sy - Math.max(0, -damp) * 14;
        } else if (flags.squash) {
          const s = Math.sin(clamp(u * 2, 0, 1) * Math.PI);
          sy = 1 - 0.18 * s;
          sx = 1 / sy;
          ay = GROUND - R * sy;
        }
      }

      const rxA = R * sx;
      const ryA = R * sy;
      ballA.setAttribute('cy', ay.toFixed(1));
      ballA.setAttribute('rx', rxA.toFixed(1));
      ballA.setAttribute('ry', ryA.toFixed(1));
      const aScale = clamp(1 - (GROUND - R - ay) / 170, 0.45, 1);
      shA.setAttribute('rx', (22 * aScale * sx).toFixed(1));

      // Secondary follow-through antenna/bob
      const anchorY = ay - ryA;
      const targetTailY = anchorY - 26;
      if (flags.follow) {
        const aTail = 140 * (targetTailY - tailY) - 9 * tailV;
        tailV += aTail * dt;
        tailY += tailV * dt;
        tailL.setAttribute('opacity', '1');
        tailD.setAttribute('opacity', '1');
      } else {
        tailY = targetTailY;
        tailV = 0;
        tailL.setAttribute('opacity', '0.25');
        tailD.setAttribute('opacity', '0.25');
      }
      tailL.setAttribute('y1', anchorY.toFixed(1));
      tailL.setAttribute('y2', tailY.toFixed(1));
      tailD.setAttribute('cy', tailY.toFixed(1));

      rafId = requestAnimationFrame(tick);
    };

    watchVisibility(followSec, (vis) => {
      visible = vis;
      if (vis && !rafId && !prefersReduced) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!vis && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
  }

  /* -------------------- 04 Classic Motion Gallery -------------------- */
  // 1) iOS Rubber-band Scroll
  const rbView = $('#rb-view');
  const rbList = $('#rb-list');
  const rbRead = $('#rb-read');
  if (rbView && rbList) {
    const rows = ['01 惯性滑动', '02 阻尼减速', '03 越界阻力', '04 弹簧回弹', '05 触底反馈', '06 手速继承', '07 边界呼吸'];
    rbList.innerHTML = rows.map((t) => `<div class="rb-row"><i></i><span>${t}</span></div>`).join('');
    let y = 0, vy = 0, dragging = false, anim = 0;
    let startY = 0, startScroll = 0, lastY = 0, lastT = 0;
    const minScroll = () => Math.min(0, rbView.clientHeight - rbList.scrollHeight);
    const rubber = (dist, dim) => (1 - 1 / ((Math.abs(dist) * 0.55) / dim + 1)) * dim * Math.sign(dist);
    const applyY = (val) => {
      rbList.style.transform = `translate3d(0,${val.toFixed(1)}px,0)`;
      if (rbRead) {
        const minY = minScroll();
        const over = val > 0 ? val : (val < minY ? val - minY : 0);
        rbRead.textContent = Math.abs(over) > 0.5 ? `越界拉伸 ${Math.abs(over).toFixed(0)}px（橡皮筋生效）` : `列表偏移 ${Math.round(val)}px`;
      }
    };
    const settle = () => {
      if (anim) cancelAnimationFrame(anim);
      let last = performance.now();
      const step = (now) => {
        if (dragging) { anim = 0; return; }
        const dt = Math.min((now - last) / 1000, 0.032);
        last = now;
        const minY = minScroll();
        const target = y > 0 ? 0 : (y < minY ? minY : null);
        if (target !== null) {
          const a = (-240 * (y - target) - 24 * vy);
          vy += a * dt;
          y += vy * dt;
          applyY(y);
          if (Math.abs(y - target) < 0.4 && Math.abs(vy) < 4) {
            y = target; vy = 0; applyY(y); anim = 0; return;
          }
        } else {
          vy *= Math.pow(0.08, dt);
          y += vy * dt;
          applyY(y);
          if (Math.abs(vy) < 6) { vy = 0; anim = 0; return; }
        }
        anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    rbView.addEventListener('pointerdown', (e) => {
      dragging = true;
      if (anim) { cancelAnimationFrame(anim); anim = 0; }
      startY = lastY = e.clientY;
      startScroll = y;
      lastT = performance.now();
      vy = 0;
      rbView.setPointerCapture?.(e.pointerId);
    });
    rbView.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const now = performance.now();
      const raw = startScroll + (e.clientY - startY);
      const minY = minScroll();
      const dim = rbView.clientHeight || 200;
      if (raw > 0) y = rubber(raw, dim);
      else if (raw < minY) y = minY + rubber(raw - minY, dim);
      else y = raw;
      const dt = Math.max(8, now - lastT);
      vy = ((e.clientY - lastY) / dt) * 1000;
      lastY = e.clientY; lastT = now;
      applyY(y);
    });
    const endRb = () => {
      if (!dragging) return;
      dragging = false;
      const minY = minScroll();
      if (y > 0 || y < minY) playCue('wood-tap');
      settle();
    };
    rbView.addEventListener('pointerup', endRb);
    rbView.addEventListener('pointercancel', endRb);
  }

  // 2) Dynamic Island Morph
  const island = $('#island');
  const islandBtn = $('#island-btn');
  if (island && islandBtn) {
    let state = 0;
    const renderIsland = () => {
      island.dataset.s = String(state);
      if (state === 0) {
        island.innerHTML = '<span class="isl-dot"></span>';
      } else if (state === 1) {
        island.innerHTML = '<span class="isl-dot"></span><span>播放中 · 02:14</span><span class="isl-bars"><b></b><b></b><b></b></span>';
      } else {
        island.innerHTML = '<span>正在录音 · 00:48</span><span class="isl-bars"><b></b><b></b><b></b></span>';
      }
    };
    islandBtn.addEventListener('click', () => {
      state = (state + 1) % 3;
      renderIsland();
      playCue('metal-ping');
    });
  }

  // 3) macOS Genie Effect
  const genie = $('#genie');
  const genieBtn = $('#genie-btn');
  if (genie && genieBtn) {
    let minimized = false;
    let genieAnim = 0;
    const setGenie = (t) => {
      // t=0 open, t=1 tucked in dock
      const topPinch = clamp((t - 0.25) / 0.75, 0, 1) * 44;
      const botPinch = clamp(t / 0.55, 0, 1) * 44;
      const ty = t * 145;
      const sy = 1 - t * 0.88;
      genie.style.clipPath = `polygon(${topPinch}% 0%, ${100 - topPinch}% 0%, ${100 - botPinch}% 100%, ${botPinch}% 100%)`;
      genie.style.transform = `translate3d(0,${ty.toFixed(1)}px,0) scaleY(${sy.toFixed(3)})`;
      genie.style.opacity = String(clamp(1.2 - t, 0, 1));
    };
    genieBtn.addEventListener('click', () => {
      if (genieAnim) cancelAnimationFrame(genieAnim);
      const from = minimized ? 1 : 0;
      const to = minimized ? 0 : 1;
      minimized = !minimized;
      genieBtn.textContent = minimized ? '从 Dock 弹出' : '收进 Dock';
      playCue('wood-tap');
      if (prefersReduced) { setGenie(to); return; }
      const dur = 480;
      const t0 = performance.now();
      const step = (now) => {
        const u = clamp((now - t0) / dur, 0, 1);
        const eased = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        setGenie(from + (to - from) * eased);
        if (u < 1) genieAnim = requestAnimationFrame(step);
        else genieAnim = 0;
      };
      genieAnim = requestAnimationFrame(step);
    });
  }
})();
