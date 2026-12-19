(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 'va_material_tactility_archive_v1';
  function play(n, o) { try { if (window.VisualAtlasAudio && window.VisualAtlasAudio.play) window.VisualAtlasAudio.play(n, o); } catch (e) {} }

  /* ---------- Archive ---------- */
  var arch = { acts: {}, best: 0, felt: [], games: 0 };
  try { var raw = JSON.parse(localStorage.getItem(KEY)); if (raw && typeof raw === 'object') arch = Object.assign(arch, raw); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(arch)); } catch (e) {} renderArch(); }
  function mark(k) { if (!arch.acts[k]) { arch.acts[k] = true; save(); } }
  function renderArch() {
    var n = 0;
    $$('#acts input').forEach(function (c) { c.checked = !!arch.acts[c.dataset.k]; if (c.checked) n++; });
    $('#arch-stat').textContent = '已完成 ' + n + ' / 6 · 小游戏最佳 ' + arch.best + ' / 6 · 已触摸样本 ' + arch.felt.length + ' / 6 · 对局 ' + arch.games;
    $$('.sw').forEach(function (b) { b.classList.toggle('felt', arch.felt.indexOf(b.dataset.n) > -1); });
  }
  $('#acts').addEventListener('change', function (e) { var c = e.target; if (c.dataset.k) { arch.acts[c.dataset.k] = c.checked; save(); } });
  $('#arch-clear').addEventListener('click', function () { arch = { acts: {}, best: 0, felt: [], games: 0 }; save(); });

  /* ---------- Game ---------- */
  var MATS = {
    pottery: { name: '粗陶', snd: 'ceramic-clink', rate: 0.96, hint: '清脆带一点釉面的回响。' },
    walnut: { name: '胡桃木', snd: 'wood-tap', rate: 0.92, hint: '短而闷，像敲在厚实的桌面。' },
    paper: { name: '宣纸', snd: 'paper-rustle', rate: 1.0, hint: '沙沙的，几乎没有共鸣。' },
    aluminum: { name: '拉丝铝', snd: 'metal-ping', rate: 1.06, hint: '细长的金属余音。' }
  };
  var REVEAL = { pottery: '#A86442', walnut: '#5a3d2b', paper: '#F3EFE6', aluminum: '#8D949B' };
  var keys = Object.keys(MATS), seq, round, score, streak, answered, tapped;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function start() {
    seq = shuffle(keys.slice()).concat(shuffle(keys.slice()).slice(0, 2));
    seq = shuffle(seq);
    round = 0; score = 0; streak = 0;
    $('#g-badge').hidden = true; $('#g-restart').hidden = true; $('#g-tap').disabled = false;
    next();
  }
  function hud() { $('#g-round').textContent = Math.min(round + 1, 6); $('#g-score').textContent = score; $('#g-streak').textContent = streak; }
  function next() {
    answered = false; tapped = false; hud();
    var m = $('#mask'); m.style.background = ''; $('#mask-q').textContent = '?';
    $$('#g-opts .opt').forEach(function (b) { b.disabled = false; b.className = 'opt'; });
    $('#g-msg').textContent = '先轻敲，再猜。';
  }
  $('#g-tap').addEventListener('click', function () {
    if (round > 5) return;
    tapped = true; play(MATS[seq[round]].snd, { playbackRate: MATS[seq[round]].rate });
    var m = $('#mask'); m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit');
    mark('tap');
  });
  $('#g-opts').addEventListener('click', function (e) {
    var b = e.target.closest('.opt'); if (!b || answered || round > 5) return;
    if (!tapped) { $('#g-msg').textContent = '还没听到声音，先轻敲一下。'; return; }
    answered = true;
    var ans = seq[round], ok = b.dataset.m === ans;
    $$('#g-opts .opt').forEach(function (o) { o.disabled = true; if (o.dataset.m === ans) o.classList.add('ok'); });
    if (ok) { score++; streak++; } else { streak = 0; b.classList.add('bad'); }
    var mk = $('#mask'); mk.style.background = 'radial-gradient(circle at 30% 25%,#fff8 0,' + REVEAL[ans] + ' 45%,#000a 140%)';
    $('#mask-q').textContent = MATS[ans].name;
    $('#g-msg').textContent = (ok ? '听对了。' : '这次是' + MATS[ans].name + '。') + MATS[ans].hint;
    round++; hud();
    if (round > 5) return finish();
    setTimeout(next, 1700);
  });
  function finish() {
    var t = score >= 6 ? '金耳 · 触觉通感徽章' : score >= 4 ? '银耳 · 触觉通感徽章' : score >= 2 ? '铜耳 · 触觉通感徽章' : '待磨耳 · 再敲一轮';
    var bd = $('#g-badge'); bd.textContent = t + '（' + score + ' / 6）'; bd.hidden = false;
    $('#g-restart').hidden = false; $('#g-tap').disabled = true;
    arch.games++; if (score > arch.best) arch.best = score; save();
  }
  $('#g-restart').addEventListener('click', start);

  /* ---------- Lab 1 sphere ---------- */
  var cv = $('#sphere'), ctx = cv.getContext('2d'), N = cv.width;
  var img = ctx.createImageData(N, N), noise = new Float32Array(N * N);
  for (var i = 0; i < noise.length; i++) noise[i] = Math.random() - 0.5;
  var PRE = {
    paper: { c: [240, 232, 214], r: 85, s: 12, g: 70, t: 30 },
    pottery: { c: [168, 100, 66], r: 68, s: 28, g: 80, t: 0 },
    alu: { c: [141, 148, 155], r: 38, s: 78, g: 35, t: 0 },
    glass: { c: [106, 147, 155], r: 62, s: 48, g: 18, t: 72 }
  };
  var st = { c: PRE.pottery.c, r: 68, s: 28, g: 80, t: 0 }, lx = -0.5, ly = -0.55, pointer = false, dirty = true;
  var R = { r: $('#r-rough'), s: $('#r-spec'), g: $('#r-grain'), t: $('#r-trans') };
  function syncUI() {
    ['r', 's', 'g', 't'].forEach(function (k) { R[k].value = st[k]; });
    $('#o-rough').textContent = st.r; $('#o-spec').textContent = st.s; $('#o-grain').textContent = st.g; $('#o-trans').textContent = st.t;
  }
  function applyPreset(p) {
    var v = PRE[p]; st = { c: v.c, r: v.r, s: v.s, g: v.g, t: v.t }; syncUI(); dirty = true;
    $$('#presets .btn').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === p ? 'true' : 'false'); });
  }
  $('#presets').addEventListener('click', function (e) {
    var b = e.target.closest('.btn'); if (!b) return;
    applyPreset(b.dataset.p);
    play({ paper: 'paper-rustle', pottery: 'ceramic-clink', alu: 'metal-ping', glass: 'ceramic-clink' }[b.dataset.p]);
    mark('touch');
  });
  Object.keys(R).forEach(function (k) {
    R[k].addEventListener('input', function () {
      st[k] = +R[k].value; syncUI(); dirty = true;
      $$('#presets .btn').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    });
  });
  function render() {
    var d = img.data, rough = st.r / 100, sp = st.s / 100, gr = st.g / 100, tr = st.t / 100;
    var L = [lx, ly, 0.75], ll = Math.hypot(L[0], L[1], L[2]); L = [L[0] / ll, L[1] / ll, L[2] / ll];
    var H = [L[0], L[1], L[2] + 1], hl = Math.hypot(H[0], H[1], H[2]); H = [H[0] / hl, H[1] / hl, H[2] / hl];
    var shin = 6 + sp * sp * 360, specAmt = (1 - rough * 0.75) * (0.12 + sp * 0.95), w = tr * 0.6, c = st.c;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var px = (x + 0.5) / N * 2 - 1, py = (y + 0.5) / N * 2 - 1, r2 = px * px + py * py, o = (y * N + x) * 4;
      if (r2 > 1) { d[o] = 34; d[o + 1] = 33; d[o + 2] = 32; d[o + 3] = 255; continue; }
      var nz = Math.sqrt(1 - r2), nn = noise[y * N + x] * gr * (0.15 + rough * 0.7);
      var nx = px + nn, ny = py - nn * 0.8, nzz = nz + noise[(x * 7 + y * 13) % noise.length] * gr * 0.1, nl = Math.hypot(nx, ny, nzz);
      nx /= nl; ny /= nl; nzz /= nl;
      var ndl = nx * L[0] + ny * L[1] + nzz * L[2];
      var dif = Math.max(0, (ndl + w) / (1 + w)) * (0.88 - rough * 0.08) + 0.12;
      var ndh = Math.max(0, nx * H[0] + ny * H[1] + nzz * H[2]);
      var spc = Math.pow(ndh, shin) * specAmt * (ndl > -w ? 1 : 0) * (1 + noise[y * N + x] * gr * 0.9);
      var rim = Math.pow(1 - nz, 2.2) * tr * 0.7, back = Math.max(0, -ndl) * tr * 0.5;
      var rr = c[0] * dif, gg = c[1] * dif, bb = c[2] * dif;
      rr += 255 * spc + 200 * rim * 0.4 + c[0] * back; gg += 255 * spc + 220 * rim * 0.4 + c[1] * back; bb += 255 * spc + 230 * rim * 0.45 + c[2] * back;
      var a = 1 - tr * 0.28 * nz; // translucent: let backdrop show
      d[o] = rr * a + 34 * (1 - a); d[o + 1] = gg * a + 33 * (1 - a); d[o + 2] = bb * a + 32 * (1 - a); d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  var wrap = $('#sphere-wrap');
  function mv(e) {
    var b = wrap.getBoundingClientRect();
    lx = ((e.clientX - b.left) / b.width) * 2 - 1; ly = ((e.clientY - b.top) / b.height) * 2 - 1; dirty = true; pointer = true;
  }
  wrap.addEventListener('pointermove', mv);
  wrap.addEventListener('pointerdown', mv);
  wrap.addEventListener('pointerleave', function () { pointer = false; });
  var vis = true, t0 = 0, raf = 0;
  function loop(t) {
    raf = 0; if (!vis) return;
    if (!pointer) { lx = Math.cos(t / 2200) * 0.7; ly = Math.sin(t / 2600) * 0.6 - 0.2; dirty = true; }
    if (dirty && t - t0 > 33) { dirty = false; t0 = t; render(); }
    raf = requestAnimationFrame(loop);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.05 }).observe(wrap);
  } else { raf = requestAnimationFrame(loop); }
  syncUI(); render();

  /* ---------- Lab 2 ---------- */
  var stage = $('#stage'), cut = $('#cut');
  cut.addEventListener('input', function () { stage.style.setProperty('--cut', cut.value + '%'); $('#o-cut').textContent = cut.value + '%'; });
  [['t-rim', 'rim', 'ui'], ['t-grain', 'grain', 'grain'], ['t-shadow', 'shadow', 'shadow']].forEach(function (a) {
    $('#' + a[0]).addEventListener('change', function (e) {
      stage.classList.toggle(a[1], e.target.checked);
      var on = ['rim', 'grain', 'shadow'].filter(function (k) { return stage.classList.contains(k); }).length;
      $('#l2-msg').textContent = on === 0 ? '三层全关，右侧与塑料原样几乎一致。' : on === 3 ? '三层齐全，卡片有了纸的重量。' : '已叠加 ' + on + ' 层，继续打开其余几层对比。';
      if (e.target.checked) { play('paper-rustle'); mark(a[2]); }
    });
  });

  /* ---------- Swatches ---------- */
  $$('.sw').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
    b.addEventListener('click', function () {
      play(b.dataset.s);
      if (arch.felt.indexOf(b.dataset.n) < 0) arch.felt.push(b.dataset.n);
      arch.acts.swatch = arch.felt.length >= 3 ? true : arch.acts.swatch;
      save();
    });
  });

  renderArch(); start();
})();
