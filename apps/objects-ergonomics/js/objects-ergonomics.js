(() => {
  'use strict';

  const ARCHIVE_KEY = 'va_objects_ergonomics_archive_v1';
  const playAudio = (key, opts) => {
    try {
      window.VisualAtlasAudio?.play(key, opts);
    } catch (_) {
      // Ignore audio errors on locked autoplay contexts
    }
  };

  /* -------------------- 05 Action Archive -------------------- */
  const archList = document.getElementById('arch-list');
  const archClear = document.getElementById('arch-clear');

  const loadArchive = () => {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  };

  const renderArchive = () => {
    if (!archList) return;
    const items = loadArchive();
    archList.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'arch-empty';
      li.textContent = '档案柜还是空的。去上面做完一次倾倒测试，或收录一组尺寸参数吧。';
      archList.appendChild(li);
      return;
    }
    items.slice(0, 24).forEach((item) => {
      const li = document.createElement('li');
      const tag = document.createElement('span');
      tag.className = 'tag' + (item.tone ? ' ' + item.tone : '');
      tag.textContent = item.tag || '记录';
      const txt = document.createElement('span');
      txt.textContent = item.text || '';
      const tm = document.createElement('time');
      tm.textContent = item.time || '';
      li.append(tag, txt, tm);
      archList.appendChild(li);
    });
  };

  const addArchive = (tag, text, tone = '') => {
    const items = loadArchive();
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const time = `${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    items.unshift({ tag, text, tone, time });
    try {
      localStorage.setItem(ARCHIVE_KEY, JSON.stringify(items.slice(0, 30)));
    } catch (_) {
      // Ignore quota errors
    }
    renderArchive();
  };

  archClear?.addEventListener('click', () => {
    try {
      localStorage.removeItem(ARCHIVE_KEY);
    } catch (_) {
      // Ignore
    }
    playAudio('wood-tap');
    renderArchive();
  });

  /* -------------------- 01 Teapot Dribble Mini-Game -------------------- */
  const canvas = document.getElementById('teapot-canvas');
  const ctx = canvas?.getContext('2d');
  const TP_W = canvas ? canvas.width : 560;
  const TP_H = canvas ? canvas.height : 340;
  const sAngle = document.getElementById('s-angle');
  const sLip = document.getElementById('s-lip');
  const sCg = document.getElementById('s-cg');
  const oAngle = document.getElementById('o-angle');
  const oLip = document.getElementById('o-lip');
  const oCg = document.getElementById('o-cg');
  const tpBadge = document.getElementById('tp-badge');
  const tpFillEl = document.getElementById('tp-fill');
  const tpDribbleEl = document.getElementById('tp-dribble');
  const tpBalanceEl = document.getElementById('tp-balance');
  const tpStatus = document.getElementById('tp-status');
  const tpPourBtn = document.getElementById('tp-pour');
  const tpResetBtn = document.getElementById('tp-reset');
  const tpSaveBtn = document.getElementById('tp-save');

  const tpState = {
    angle: 36,
    lip: 4,
    cg: -8,
    pouring: false,
    pourTimer: 0,
    tilt: 0,
    cupFill: 0,
    dribbleCount: 0,
    missCount: 0,
    puddleW: 0,
    particles: [],
    lastScore: 0,
    passed: false,
    visible: true,
    rafId: 0
  };

  const CUP = { x: 465, y: 238, w: 96, h: 66 };
  const TABLE_Y = 306;

  const updateTeapotReadouts = () => {
    tpState.angle = Number(sAngle.value);
    tpState.lip = Number(sLip.value);
    tpState.cg = Number(sCg.value);
    oAngle.textContent = `${tpState.angle}°`;
    oLip.textContent = `${tpState.lip} / 10`;
    oCg.textContent = `${tpState.cg > 0 ? '+' : ''}${tpState.cg} mm`;
    const absCg = Math.abs(tpState.cg);
    tpBalanceEl.textContent = absCg <= 4 ? '极稳' : absCg <= 10 ? '中等' : '偏手酸';
  };

  const resetTeapot = (quiet = false) => {
    tpState.pouring = false;
    tpState.pourTimer = 0;
    tpState.tilt = 0;
    tpState.cupFill = 0;
    tpState.dribbleCount = 0;
    tpState.missCount = 0;
    tpState.puddleW = 0;
    tpState.particles = [];
    tpState.passed = false;
    tpFillEl.textContent = '0%';
    tpDribbleEl.textContent = '0 滴';
    tpBadge.textContent = '待测试 · 0 / 100';
    tpBadge.className = 'score-pill';
    tpSaveBtn.disabled = true;
    tpStatus.textContent = '调整参数后点击「倾倒测试」，观察水流抛物线与表面张力滴漏。';
    if (!quiet) playAudio('wood-tap');
    drawTeapotScene();
  };

  const evaluateTeapot = () => {
    const fillPct = Math.round(Math.min(100, tpState.cupFill));
    const absCg = Math.abs(tpState.cg);
    let score = Math.round(fillPct * 0.65);
    score -= tpState.dribbleCount * 6;
    score -= Math.round(tpState.missCount * 0.45);
    score += Math.max(0, 35 - absCg * 1.4);
    score = Math.max(0, Math.min(100, Math.round(score)));
    tpState.lastScore = score;

    const cleanPass = fillPct >= 75 && tpState.dribbleCount === 0 && tpState.missCount <= 12;
    tpState.passed = cleanPass;
    tpSaveBtn.disabled = false;

    if (cleanPass) {
      tpBadge.textContent = `零滴漏工匠 · ${score} / 100`;
      tpBadge.className = 'score-pill pass';
      tpStatus.textContent = `通关！水流利落断口落入杯心，零滴漏注满 ${fillPct}%。可以收录这套壶嘴配方。`;
      playAudio('ceramic-clink');
    } else if (tpState.dribbleCount > 0) {
      tpBadge.textContent = `壶底挂水 · ${score} / 100`;
      tpBadge.className = 'score-pill fail';
      tpStatus.textContent = `表面张力拉住了水流，共滴漏 ${tpState.dribbleCount} 滴。试着提高嘴唇锐度（≥ 7）并收拢倾角。`;
    } else {
      tpBadge.textContent = `抛物线偏离 · ${score} / 100`;
      tpBadge.className = 'score-pill fail';
      tpStatus.textContent = `虽然没挂壁滴漏，但茶杯只接到 ${fillPct}%。微调壶嘴倾角（42°–54°）与重心让水柱对准杯口。`;
    }
  };

  const getSpoutTip = (tiltRad) => {
    const pivotX = 215;
    const pivotY = 175;
    const rad = (tpState.angle * Math.PI) / 180;
    const localX = 96 + Math.cos(rad) * 34;
    const localY = -12 - Math.sin(rad) * 44;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    return {
      x: pivotX + localX * cosT - localY * sinT,
      y: pivotY + localX * sinT + localY * cosT,
      pivotX,
      pivotY
    };
  };

  const stepTeapot = () => {
    if (!tpState.visible) {
      tpState.rafId = 0;
      return;
    }

    if (tpState.pouring) {
      tpState.pourTimer += 1;
      const cgJitter = Math.abs(tpState.cg) > 8 ? Math.sin(tpState.pourTimer * 0.28) * (Math.abs(tpState.cg) - 6) * 0.0045 : 0;
      const targetTilt = tpState.pourTimer < 145 ? 0.42 + tpState.cg * 0.004 + cgJitter : 0;
      tpState.tilt += (targetTilt - tpState.tilt) * 0.12;

      if (tpState.pourTimer > 14 && tpState.pourTimer < 142) {
        const tip = getSpoutTip(tpState.tilt);
        // Surface tension Coanda dribble probability
        const sharpFactor = tpState.lip; // 1..10
        const anglePenalty = tpState.angle < 34 ? (34 - tpState.angle) * 0.015 : tpState.angle > 62 ? (tpState.angle - 62) * 0.012 : 0;
        const dribbleProb = Math.max(0, (7 - sharpFactor) * 0.055 + anglePenalty);

        for (let k = 0; k < 2; k++) {
          const isDribble = Math.random() < dribbleProb;
          if (isDribble) {
            tpState.particles.push({
              x: tip.x - 4,
              y: tip.y + 4,
              vx: -0.45 - Math.random() * 0.35,
              vy: 0.7 + Math.random() * 0.4,
              dribble: true,
              r: 3.1
            });
          } else {
            // Parabolic exit speed shaped by spout angle and CG balance
            const speed = 3.25 + (tpState.angle - 35) * 0.058 + tpState.cg * 0.025 + (Math.random() - 0.5) * 0.22;
            const outAngle = 0.24 - (tpState.angle - 45) * 0.012 + tpState.tilt * 0.42;
            tpState.particles.push({
              x: tip.x,
              y: tip.y,
              vx: Math.cos(outAngle) * speed,
              vy: Math.sin(outAngle) * speed - 0.45,
              dribble: false,
              r: 2.7
            });
          }
        }
      }

      if (tpState.pourTimer >= 188 && tpState.particles.length === 0) {
        tpState.pouring = false;
        evaluateTeapot();
      }
    } else {
      tpState.tilt += (0 - tpState.tilt) * 0.14;
    }

    // Update particles
    for (let i = tpState.particles.length - 1; i >= 0; i--) {
      const p = tpState.particles[i];
      p.vy += p.dribble ? 0.15 : 0.18;
      p.x += p.vx;
      p.y += p.vy;

      // Cup catch check
      const liquidTop = CUP.y + CUP.h - (tpState.cupFill / 100) * (CUP.h - 10);
      if (!p.dribble && p.x > CUP.x + 7 && p.x < CUP.x + CUP.w - 7 && p.y >= CUP.y && p.y <= liquidTop + 8) {
        tpState.cupFill = Math.min(100, tpState.cupFill + 0.58);
        tpState.particles.splice(i, 1);
        continue;
      }

      // Table hit
      if (p.y >= TABLE_Y) {
        if (p.dribble) {
          tpState.dribbleCount += 1;
          tpState.puddleW = Math.min(115, tpState.puddleW + 4.5);
        } else {
          tpState.missCount += 1;
        }
        tpState.particles.splice(i, 1);
      }
    }

    tpFillEl.textContent = `${Math.round(tpState.cupFill)}%`;
    tpDribbleEl.textContent = `${tpState.dribbleCount} 滴`;
    drawTeapotScene();

    if (tpState.pouring || tpState.particles.length > 0 || Math.abs(tpState.tilt) > 0.004) {
      tpState.rafId = requestAnimationFrame(stepTeapot);
    } else {
      tpState.rafId = 0;
    }
  };

  const drawTeapotScene = () => {
    if (!ctx) return;
    const W = TP_W;
    const H = TP_H;
    ctx.clearRect(0, 0, W, H);

    // Drafting grid backdrop
    ctx.strokeStyle = 'rgba(46,102,140,0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 34) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Workbench table
    ctx.fillStyle = '#24262B';
    ctx.fillRect(0, TABLE_Y, W, H - TABLE_Y);
    ctx.strokeStyle = '#8C5E3C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, TABLE_Y);
    ctx.lineTo(W, TABLE_Y);
    ctx.stroke();

    // Dribble puddle on table
    if (tpState.puddleW > 0) {
      ctx.fillStyle = 'rgba(224,83,36,0.55)';
      ctx.beginPath();
      ctx.ellipse(316, TABLE_Y + 3, tpState.puddleW * 0.55, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Teacup & saucer
    ctx.fillStyle = '#ECE9E2';
    ctx.fillRect(CUP.x - 12, TABLE_Y - 6, CUP.w + 24, 6);
    ctx.strokeStyle = '#ECE9E2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(CUP.x, CUP.y);
    ctx.lineTo(CUP.x + 8, CUP.y + CUP.h - 4);
    ctx.lineTo(CUP.x + CUP.w - 8, CUP.y + CUP.h - 4);
    ctx.lineTo(CUP.x + CUP.w, CUP.y);
    ctx.stroke();

    // Cup handle
    ctx.beginPath();
    ctx.arc(CUP.x + CUP.w + 10, CUP.y + 30, 14, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();

    // Tea liquid inside cup
    if (tpState.cupFill > 0) {
      const h = ((CUP.h - 10) * tpState.cupFill) / 100;
      const topY = CUP.y + CUP.h - 5 - h;
      ctx.fillStyle = '#C97B36';
      ctx.beginPath();
      ctx.moveTo(CUP.x + 6, topY);
      ctx.lineTo(CUP.x + CUP.w - 6, topY);
      ctx.lineTo(CUP.x + CUP.w - 9, CUP.y + CUP.h - 6);
      ctx.lineTo(CUP.x + 9, CUP.y + CUP.h - 6);
      ctx.closePath();
      ctx.fill();
    }

    // Target zone guide above cup
    ctx.strokeStyle = 'rgba(127,181,217,0.4)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(CUP.x + 12, CUP.y - 10);
    ctx.lineTo(CUP.x + CUP.w - 12, CUP.y - 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Teapot (rotated around pivot)
    const pivotX = 215;
    const pivotY = 175;
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(tpState.tilt);

    // Handle (shifts slightly with CG parameter)
    const cgShift = tpState.cg * 0.7;
    ctx.strokeStyle = '#8C5E3C';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-66, -34);
    ctx.bezierCurveTo(-116 - cgShift, -34, -116 - cgShift, 42, -64, 42);
    ctx.stroke();

    // Pot body
    ctx.fillStyle = '#2B2E35';
    ctx.strokeStyle = '#ECE9E2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-68, -52, 136, 108, 22);
    ctx.fill();
    ctx.stroke();

    // Lid
    ctx.fillStyle = '#3B3F48';
    ctx.beginPath();
    ctx.roundRect(-42, -62, 84, 12, 6);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -68, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spout geometry reflecting angle & lip sharpness
    const rad = (tpState.angle * Math.PI) / 180;
    const tipX = 96 + Math.cos(rad) * 34;
    const tipY = -12 - Math.sin(rad) * 44;
    const lipThickness = Math.max(1.8, 12 - tpState.lip * 1.0);

    ctx.fillStyle = '#2B2E35';
    ctx.beginPath();
    ctx.moveTo(64, -12);
    ctx.quadraticCurveTo(84, -14, tipX, tipY);
    ctx.lineTo(tipX - 5, tipY + lipThickness);
    ctx.quadraticCurveTo(82, 24, 64, 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lip sharpness highlight dot
    ctx.fillStyle = tpState.lip >= 7 ? '#45C486' : '#E05324';
    ctx.beginPath();
    ctx.arc(tipX, tipY + 1, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // CG Crosshair
    ctx.strokeStyle = '#E05324';
    ctx.lineWidth = 1.6;
    const cgX = -tpState.cg * 1.1;
    ctx.beginPath();
    ctx.moveTo(cgX - 7, 6);
    ctx.lineTo(cgX + 7, 6);
    ctx.moveTo(cgX, -1);
    ctx.lineTo(cgX, 13);
    ctx.stroke();

    ctx.restore();

    // Water stream & dribble droplets
    tpState.particles.forEach((p) => {
      ctx.fillStyle = p.dribble ? '#E05324' : '#7FB5D9';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Drafting labels
    ctx.fillStyle = '#A6AAB3';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText(`SPOUT ${tpState.angle}°  LIP ${tpState.lip}/10  CG ${tpState.cg > 0 ? '+' : ''}${tpState.cg}mm`, 16, 22);
    ctx.fillText('TARGET CUP', CUP.x + 12, CUP.y - 18);
  };

  if (canvas && window.VisualAtlasPerf) {
    window.VisualAtlasPerf.bindCanvas(canvas, TP_W, TP_H, drawTeapotScene);
  }
  if (canvas && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      tpState.visible = entries[0].isIntersecting;
      if (tpState.visible && (tpState.pouring || tpState.particles.length > 0) && !tpState.rafId) {
        tpState.rafId = requestAnimationFrame(stepTeapot);
      }
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  [sAngle, sLip, sCg].forEach((el) => {
    el?.addEventListener('input', () => {
      updateTeapotReadouts();
      if (!tpState.pouring) drawTeapotScene();
    });
  });

  tpPourBtn?.addEventListener('click', () => {
    resetTeapot(true);
    tpState.pouring = true;
    tpStatus.textContent = '倾倒中，观察液柱分离与壶嘴底部是否挂水...';
    playAudio('water-pour');
    if (!tpState.rafId) tpState.rafId = requestAnimationFrame(stepTeapot);
  });

  tpResetBtn?.addEventListener('click', () => resetTeapot(false));

  document.getElementById('tp-preset-old')?.addEventListener('click', () => {
    sAngle.value = '28';
    sLip.value = '2';
    sCg.value = '-14';
    updateTeapotReadouts();
    resetTeapot(false);
  });

  document.getElementById('tp-preset-pro')?.addEventListener('click', () => {
    sAngle.value = '48';
    sLip.value = '9';
    sCg.value = '0';
    updateTeapotReadouts();
    resetTeapot(false);
  });

  tpSaveBtn?.addEventListener('click', () => {
    const label = tpState.passed ? '零滴漏通关' : '水壶试验';
    addArchive(
      label,
      `倾角 ${tpState.angle}° · 嘴唇锐度 ${tpState.lip}/10 · 重心 ${tpState.cg}mm → 注满 ${Math.round(tpState.cupFill)}%，滴漏 ${tpState.dribbleCount} 滴（${tpState.lastScore} 分）`,
      tpState.passed ? 'o' : ''
    );
    playAudio('ceramic-clink');
    tpStatus.textContent = '已收录到本卷底部的器物档案。';
  });

  /* -------------------- 02 Lab 1: Thumb Reach Heatmap -------------------- */
  const thumbSvg = document.getElementById('thumb-svg');
  const sDiag = document.getElementById('s-diag');
  const oDiag = document.getElementById('o-diag');
  const handLeftBtn = document.getElementById('hand-left');
  const handRightBtn = document.getElementById('hand-right');
  const thGreen = document.getElementById('th-green');
  const thYellow = document.getElementById('th-yellow');
  const thRed = document.getElementById('th-red');
  const thVerdict = document.getElementById('th-verdict');

  const thumbState = { diag: 6.1, hand: 'right', g: 0, y: 0, r: 0 };

  const renderThumbMap = () => {
    if (!thumbSvg) return;
    const diag = Number(sDiag.value);
    thumbState.diag = diag;
    oDiag.textContent = `${diag.toFixed(1)}"`;

    // Phone physical aspect ratio (~19.5:9 modern, scaling linearly from diagonal)
    const pxPerInch = 40;
    const diagPx = diag * pxPerInch;
    const w = Math.round(diagPx * 0.435);
    const h = Math.round(diagPx * 0.9);
    const x = Math.round((320 - w) / 2);
    const y = Math.round(352 - h);

    // Human thumb pivot at lower corner (constant ergonomic radius in px, ~50th percentile)
    const pivotX = thumbState.hand === 'right' ? x + w + 8 : x - 8;
    const pivotY = y + h - 34;
    const rNatural = 134;
    const rStretch = 196;

    // Sample grid inside screen to compute exact zone area percentages
    const cols = 20;
    const rows = 36;
    let cG = 0;
    let cY = 0;
    let cR = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const px = x + ((i + 0.5) / cols) * w;
        const py = y + ((j + 0.5) / rows) * h;
        const d = Math.hypot(px - pivotX, py - pivotY);
        if (d <= rNatural) cG += 1;
        else if (d <= rStretch) cY += 1;
        else cR += 1;
      }
    }
    const tot = cols * rows;
    const gPct = Math.round((cG / tot) * 100);
    const yPct = Math.round((cY / tot) * 100);
    const rPct = Math.max(0, 100 - gPct - yPct);
    thumbState.g = gPct;
    thumbState.y = yPct;
    thumbState.r = rPct;

    thGreen.textContent = `${gPct}%`;
    thYellow.textContent = `${yPct}%`;
    thRed.textContent = `${rPct}%`;

    if (rPct <= 10) {
      thVerdict.textContent = `${diag.toFixed(1)}" 几乎全屏落在单手舒适弧内，顶栏返回键无需换手。`;
    } else if (rPct <= 35) {
      thVerdict.textContent = `${diag.toFixed(1)}" 处于单手与视觉面积的折中点，顶部对角已有 ${rPct}% 死区。`;
    } else {
      thVerdict.textContent = `${diag.toFixed(1)}" 超过 ${rPct}% 的屏幕落入红色双手死区，单手操作需频繁下滑机身。`;
    }

    const handLabel = thumbState.hand === 'right' ? '右手掌根支点' : '左手掌根支点';
    thumbSvg.innerHTML = `
      <defs>
        <clipPath id="phone-screen-clip">
          <rect x="${x + 6}" y="${y + 8}" width="${w - 12}" height="${h - 16}" rx="14"/>
        </clipPath>
      </defs>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#1A1B1E" stroke="#1A1B1E" stroke-width="2"/>
      <rect x="${x + 6}" y="${y + 8}" width="${w - 12}" height="${h - 16}" rx="14" fill="#E05324" opacity="0.82"/>
      <g clip-path="url(#phone-screen-clip)">
        <circle cx="${pivotX}" cy="${pivotY}" r="${rStretch}" fill="#D99B26" opacity="0.9"/>
        <circle cx="${pivotX}" cy="${pivotY}" r="${rNatural}" fill="#2E8B57" opacity="0.92"/>
        <circle cx="${pivotX}" cy="${pivotY}" r="${rNatural}" fill="none" stroke="#F3F1EC" stroke-width="1.5" stroke-dasharray="5 4"/>
        <circle cx="${pivotX}" cy="${pivotY}" r="${rStretch}" fill="none" stroke="#F3F1EC" stroke-width="1.5" stroke-dasharray="5 4"/>
      </g>
      <rect x="${Math.round(x + w / 2 - 22)}" y="${y + 13}" width="44" height="6" rx="3" fill="#1A1B1E"/>
      <circle cx="${pivotX}" cy="${pivotY}" r="7" fill="#2E668C" stroke="#F3F1EC" stroke-width="2"/>
      <text x="160" y="24" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#1A1B1E">${diag.toFixed(1)}" · ${handLabel}</text>
      <text x="160" y="370" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#5B5F66">自然舒适 ${gPct}% / 伸展 ${yPct}% / 死区 ${rPct}%</text>
    `;
  };

  sDiag?.addEventListener('input', renderThumbMap);

  const setHand = (h) => {
    thumbState.hand = h;
    handLeftBtn.classList.toggle('is-on', h === 'left');
    handRightBtn.classList.toggle('is-on', h === 'right');
    handLeftBtn.setAttribute('aria-pressed', String(h === 'left'));
    handRightBtn.setAttribute('aria-pressed', String(h === 'right'));
    playAudio('wood-tap');
    renderThumbMap();
  };

  handLeftBtn?.addEventListener('click', () => setHand('left'));
  handRightBtn?.addEventListener('click', () => setHand('right'));

  document.querySelectorAll('[data-diag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sDiag.value = btn.getAttribute('data-diag');
      playAudio('wood-tap');
      renderThumbMap();
    });
  });

  document.getElementById('th-save')?.addEventListener('click', () => {
    const side = thumbState.hand === 'right' ? '右手' : '左手';
    addArchive('拇指热区', `${thumbState.diag.toFixed(1)}" (${side}) · 舒适 ${thumbState.g}% / 伸展 ${thumbState.y}% / 死区 ${thumbState.r}%`, '');
    playAudio('metal-ping');
  });

  /* -------------------- 03 Lab 2: Grip Diameter & Lever Torque -------------------- */
  const gripSvg = document.getElementById('grip-svg');
  const sDia = document.getElementById('s-dia');
  const sArm = document.getElementById('s-arm');
  const oDia = document.getElementById('o-dia');
  const oArm = document.getElementById('o-arm');
  const grPinch = document.getElementById('gr-pinch');
  const grTorque = document.getElementById('gr-torque');
  const grComfort = document.getElementById('gr-comfort');
  const grVerdict = document.getElementById('gr-verdict');
  const gripBar = document.getElementById('grip-bar');

  const gripState = { dia: 18, arm: 110, pinch: 0, torque: 0, comfort: 0 };

  const renderGripLab = () => {
    if (!gripSvg) return;
    const dia = Number(sDia.value);
    const arm = Number(sArm.value);
    gripState.dia = dia;
    gripState.arm = arm;
    oDia.textContent = `${dia} mm`;
    oArm.textContent = `${arm} mm`;

    // Biomechanical simplified model:
    // Optimal cylindrical power grip diameter ~34mm (OXO Good Grips zone).
    // Longer lever arm reduces wrist force needed for a fixed 18N task resistance.
    const taskLoad = 18; // N
    const bladeOffset = 0.048; // m
    const mechAdvantage = Math.max(0.55, arm / 100);
    const diaFactor = 1 + Math.abs(dia - 34) / 28;
    const pinchForce = +(taskLoad * diaFactor / Math.pow(mechAdvantage, 0.72)).toFixed(1);
    const wristTorque = +((taskLoad * bladeOffset) / (0.45 + mechAdvantage * 0.55) * (dia < 22 ? 1.28 : 1)).toFixed(2);
    const comfort = Math.max(12, Math.min(98, Math.round(100 - Math.abs(dia - 34) * 2.1 - Math.max(0, 140 - arm) * 0.22)));

    gripState.pinch = pinchForce;
    gripState.torque = wristTorque;
    gripState.comfort = comfort;

    grPinch.textContent = `${pinchForce} N`;
    grTorque.textContent = `${wristTorque} N·m`;
    grComfort.textContent = `${comfort} / 100`;

    const stressColor = comfort >= 78 ? '#45C486' : comfort >= 50 ? '#D99B26' : '#E05324';
    gripBar.style.width = `${comfort}%`;
    gripBar.style.background = stressColor;

    if (dia < 20) {
      grVerdict.textContent = '握把过细，指节被迫紧抠，虎口局部压强陡增，极易勒手疲劳。';
    } else if (dia >= 30 && dia <= 39 && arm >= 120) {
      grVerdict.textContent = '落入 OXO 通用设计黄金区间，全掌受力均匀，手腕杠杆省力且不压迫关节。';
    } else if (dia > 40) {
      grVerdict.textContent = '握把略微过粗，小手掌无法充分合拢包裹，微调灵活性开始下降。';
    } else {
      grVerdict.textContent = '手感尚可。把直径微调到 32–38 mm 并适度延长力臂，手腕负担会继续下降。';
    }

    // SVG: Left side cross-section hand wrap + Right side lever diagram
    const cx = 132;
    const cy = 138;
    const rPx = dia * 1.45;
    const leverLen = 65 + ((arm - 60) / 160) * 165;
    const fulcrumX = 310;
    const leverY = 148;

    gripSvg.innerHTML = `
      <text x="20" y="24" font-family="JetBrains Mono,monospace" font-size="11" fill="#A6AAB3">SECTION A · 握柄横截面 (${dia}mm)</text>
      <text x="295" y="24" font-family="JetBrains Mono,monospace" font-size="11" fill="#A6AAB3">LEVER B · 施力臂 (${arm}mm)</text>
      <line x1="274" y1="36" x2="274" y2="250" stroke="rgba(236,233,226,0.16)" stroke-dasharray="4 4"/>

      <!-- Hand wrap halo & pressure zones -->
      <circle cx="${cx}" cy="${cy}" r="${rPx + 18}" fill="none" stroke="${stressColor}" stroke-width="14" stroke-dasharray="${Math.round((rPx + 18) * 4.5)} 120" stroke-linecap="round" opacity="0.32" transform="rotate(-120 ${cx} ${cy})"/>
      <circle cx="${cx}" cy="${cy}" r="${rPx}" fill="#2E668C" stroke="#ECE9E2" stroke-width="2.2"/>
      <circle cx="${cx}" cy="${cy}" r="${Math.max(4, rPx * 0.25)}" fill="#121316"/>
      <line x1="${cx - rPx}" y1="${cy + rPx + 26}" x2="${cx + rPx}" y2="${cy + rPx + 26}" stroke="#E05324" stroke-width="1.5"/>
      <text x="${cx}" y="${cy + rPx + 42}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#ECE9E2">Ø ${dia} mm</text>

      <!-- Lever arm -->
      <polygon points="${fulcrumX},${leverY + 8} ${fulcrumX - 11},${leverY + 28} ${fulcrumX + 11},${leverY + 28}" fill="#8C5E3C"/>
      <line x1="${fulcrumX - 36}" y1="${leverY}" x2="${fulcrumX + leverLen}" y2="${leverY}" stroke="#ECE9E2" stroke-width="${Math.max(6, dia * 0.36)}" stroke-linecap="round"/>
      <line x1="${fulcrumX - 36}" y1="${leverY}" x2="${fulcrumX - 36}" y2="${leverY - 46}" stroke="#E05324" stroke-width="2"/>
      <text x="${fulcrumX - 36}" y="${leverY - 54}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#E05324">负载 18N</text>
      <circle cx="${fulcrumX + leverLen}" cy="${leverY}" r="9" fill="${stressColor}" stroke="#121316" stroke-width="2"/>
      <line x1="${fulcrumX + leverLen}" y1="${leverY + 14}" x2="${fulcrumX + leverLen}" y2="${leverY + 56}" stroke="${stressColor}" stroke-width="2"/>
      <text x="${fulcrumX + leverLen}" y="${leverY + 72}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="${stressColor}">施力点 ${pinchForce}N</text>
      <text x="${fulcrumX}" y="${leverY + 46}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#A6AAB3">支点</text>
    `;
  };

  [sDia, sArm].forEach((el) => el?.addEventListener('input', renderGripLab));

  document.getElementById('gr-pre-wire')?.addEventListener('click', () => {
    sDia.value = '13';
    sArm.value = '85';
    playAudio('metal-ping');
    renderGripLab();
  });
  document.getElementById('gr-pre-oxo')?.addEventListener('click', () => {
    sDia.value = '35';
    sArm.value = '145';
    playAudio('wood-tap');
    renderGripLab();
  });
  document.getElementById('gr-pre-long')?.addEventListener('click', () => {
    sDia.value = '32';
    sArm.value = '205';
    playAudio('metal-ping');
    renderGripLab();
  });

  document.getElementById('gr-save')?.addEventListener('click', () => {
    addArchive('握柄杠杆', `直径 ${gripState.dia}mm · 力臂 ${gripState.arm}mm → 捏力 ${gripState.pinch}N，扭矩 ${gripState.torque}N·m（舒适度 ${gripState.comfort}）`, 'l');
    playAudio('wood-tap');
  });

  /* -------------------- 04 Five Ergonomic Classics Gallery -------------------- */
  const CLASSICS = [
    {
      id: 'butterfly-stool',
      year: '1954 · Sori Yanagi',
      name: '柳宗理 蝴蝶凳',
      audio: 'wood-tap',
      desc: '两片完全对称的热压曲木胶合板，只用一根黄铜拉杆和两颗螺丝在底部扣合。坐面中央自然微凹，贴合人体坐骨承重曲率。',
      spec: '结构亮点：对称曲木弹性承重，单模成型兼顾轻盈与稳定。',
      svg: `<svg viewBox="0 0 240 130" role="img" aria-label="蝴蝶凳侧视结构图"><path d="M 46 32 C 66 44, 92 48, 114 48 L 106 106 C 88 108, 68 106, 56 100" fill="none" stroke="#8C5E3C" stroke-width="6" stroke-linecap="round"/><path d="M 194 32 C 174 44, 148 48, 126 48 L 134 106 C 152 108, 172 106, 184 100" fill="none" stroke="#8C5E3C" stroke-width="6" stroke-linecap="round"/><line x1="88" y1="84" x2="152" y2="84" stroke="#E05324" stroke-width="3"/><circle cx="120" cy="48" r="5" fill="#ECE9E2"/></svg>`
    },
    {
      id: 'oxo-peeler',
      year: '1990 · Sam Farber & Smart Design',
      name: 'OXO Good Grips 削皮器',
      audio: 'metal-ping',
      desc: '创始人为了帮患有关节炎的妻子轻松削皮，弃用细铁片，改用饱满的椭圆软质弹性体握柄，并在虎口两侧加入防滑散热鳍片。',
      spec: '结构亮点：35mm 椭圆软握柄，把局部指尖捏力分散到整个掌心。',
      svg: `<svg viewBox="0 0 240 130" role="img" aria-label="OXO 削皮器结构图"><rect x="30" y="48" width="112" height="34" rx="17" fill="#2E668C" stroke="#ECE9E2" stroke-width="2"/><line x1="68" y1="52" x2="68" y2="78" stroke="#ECE9E2" stroke-width="1.5"/><line x1="76" y1="52" x2="76" y2="78" stroke="#ECE9E2" stroke-width="1.5"/><line x1="84" y1="52" x2="84" y2="78" stroke="#ECE9E2" stroke-width="1.5"/><path d="M 142 65 L 204 54 L 204 76 Z" fill="none" stroke="#E05324" stroke-width="2.6"/><line x1="158" y1="65" x2="196" y2="65" stroke="#ECE9E2" stroke-width="1.8"/></svg>`
    },
    {
      id: 'aeron-chair',
      year: '1994 · Bill Stumpf & Don Chadwick',
      name: 'Herman Miller Aeron 座椅',
      audio: 'metal-ping',
      desc: '拆掉厚重闷热的海绵坐垫，改用高张力透气网布按躯干重量分区承托，倾仰时骨盆与踝关节同步旋转不压迫大腿血管。',
      spec: '结构亮点：Pellicle 张力网布配合三档尺寸（A / B / C）对应不同体格。',
      svg: `<svg viewBox="0 0 240 130" role="img" aria-label="Aeron 人体工学椅侧视图"><path d="M 88 22 C 74 44, 78 68, 92 84 L 154 84" fill="none" stroke="#7FB5D9" stroke-width="5" stroke-linecap="round"/><path d="M 92 84 L 116 104 L 116 118 M 86 118 L 146 118" fill="none" stroke="#ECE9E2" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="56" r="10" fill="none" stroke="#E05324" stroke-width="1.8" stroke-dasharray="3 3"/></svg>`
    },
    {
      id: 'muji-sock',
      year: '2006 · MUJI 无印良品',
      name: '无印良品 直角袜',
      audio: 'wood-tap',
      desc: '传统袜机为了走线顺畅把脚跟织成 120°，套在 90° 的人脚上就会把布料往前拽。把织角改回直角后，脚后跟终于不再往下滑。',
      spec: '结构亮点：90° 贴合脚踝自然夹角，告别袜跟拉扯与褶皱堆积。',
      svg: `<svg viewBox="0 0 240 130" role="img" aria-label="直角袜 90 度脚跟示意图"><path d="M 86 20 L 86 92 L 166 92" fill="none" stroke="#ECE9E2" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M 86 76 L 102 76 L 102 92" fill="none" stroke="#E05324" stroke-width="2"/><text x="112" y="72" font-family="JetBrains Mono,monospace" font-size="11" fill="#E05324">90°</text></svg>`
    },
    {
      id: 'kikkoman-bottle',
      year: '1961 · 荣久庵宪司 GK Design',
      name: '龟甲万 桌上酱油瓶',
      audio: 'ceramic-clink',
      desc: '红盖下藏着一对微内倾的对称斜切注口。倾斜倒出时空气从另一侧补入保持流畅，收手回正的瞬间内切口切断液膜绝不挂壁。',
      spec: '结构亮点：双孔气流平衡 + 内倾切口防滴漏，单手按住气孔即可控量。',
      svg: `<svg viewBox="0 0 240 130" role="img" aria-label="龟甲万酱油瓶剖面示意图"><path d="M 104 44 L 84 108 L 156 108 L 136 44 Z" fill="rgba(140,94,60,0.45)" stroke="#ECE9E2" stroke-width="2.2"/><path d="M 104 44 L 106 26 L 134 26 L 136 44 Z" fill="#E05324"/><line x1="94" y1="30" x2="106" y2="34" stroke="#7FB5D9" stroke-width="2.4"/><line x1="146" y1="30" x2="134" y2="34" stroke="#7FB5D9" stroke-width="2.4"/></svg>`
    }
  ];

  const classicsGrid = document.getElementById('classics-grid');
  if (classicsGrid) {
    CLASSICS.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'gal-card';
      card.innerHTML = `
        <p class="gal-meta">${item.year}</p>
        <h3>${item.name}</h3>
        <div class="gal-plate">${item.svg}</div>
        <p>${item.desc}</p>
        <p class="gal-spec">${item.spec}</p>
        <div class="btn-row">
          <button class="btn" type="button" data-act="inspect">听声细看</button>
          <button class="btn primary" type="button" data-act="save">收藏器物</button>
        </div>
      `;
      card.querySelector('[data-act="inspect"]').addEventListener('click', () => {
        document.querySelectorAll('.gal-card.is-inspected').forEach((el) => el.classList.remove('is-inspected'));
        card.classList.add('is-inspected');
        playAudio(item.audio);
      });
      card.querySelector('[data-act="save"]').addEventListener('click', () => {
        addArchive('经典器物', `${item.name} (${item.year}) · ${item.spec.replace('结构亮点：', '')}`, 'o');
        playAudio(item.audio);
      });
      classicsGrid.appendChild(card);
    });
  }

  /* -------------------- Init -------------------- */
  updateTeapotReadouts();
  drawTeapotScene();
  renderThumbMap();
  renderGripLab();
  renderArchive();
})();
