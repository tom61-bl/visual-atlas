(function () {
  "use strict";

  var STORE_KEY = "va_patterns_nature_archive_v1";
  var GOLDEN_ANGLE = 137.50776405;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function playAudio(key, opts) {
    if (window.VisualAtlasAudio && typeof window.VisualAtlasAudio.play === "function") {
      window.VisualAtlasAudio.play(key, opts);
    }
  }

  function formatTime(ts) {
    var d = new Date(ts);
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    return pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  /* ---------- Action Archive (localStorage) ---------- */
  var archList = document.getElementById("arch-list");
  var archClear = document.getElementById("arch-clear");

  function loadArchive() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveArchive(items) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(items.slice(0, 20))); } catch (_) {}
  }

  function renderArchive() {
    if (!archList) return;
    var items = loadArchive();
    archList.textContent = "";
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "arch-empty";
      empty.textContent = "标本夹还是空的，去上面锁定黄金角、种一棵树或点画一块斑图吧。";
      archList.appendChild(empty);
      return;
    }
    items.forEach(function (item) {
      var li = document.createElement("li");
      var tag = document.createElement("span");
      tag.className = "tag" + (item.tone ? " " + item.tone : "");
      tag.textContent = item.tag;
      var txt = document.createElement("span");
      txt.textContent = item.text;
      var tm = document.createElement("time");
      tm.textContent = formatTime(item.ts);
      li.appendChild(tag);
      li.appendChild(txt);
      li.appendChild(tm);
      archList.appendChild(li);
    });
  }

  function addArchive(tag, tone, text) {
    var items = loadArchive();
    items.unshift({ tag: tag, tone: tone, text: text, ts: Date.now() });
    saveArchive(items);
    renderArchive();
  }

  if (archClear) {
    archClear.addEventListener("click", function () {
      saveArchive([]);
      renderArchive();
      playAudio("wood-tap", { volume: 0.4 });
    });
  }
  renderArchive();

  /* ---------- Hero Herbarium SVG ---------- */
  (function initHeroSpecimen() {
    var g = document.getElementById("hero-seeds");
    if (!g) return;
    var ns = "http://www.w3.org/2000/svg";
    var frag = document.createDocumentFragment();
    for (var i = 1; i <= 120; i++) {
      var r = 10.2 * Math.sqrt(i);
      var a = i * GOLDEN_ANGLE * Math.PI / 180;
      var x = 200 + r * Math.cos(a);
      var y = 160 + r * Math.sin(a);
      var c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("r", (2.2 + (i / 120) * 2.4).toFixed(1));
      c.setAttribute("fill", i % 21 === 0 ? "#D4523B" : (i % 8 === 0 ? "#D69828" : "#2E7A56"));
      c.setAttribute("fill-opacity", (0.55 + (i / 120) * 0.42).toFixed(2));
      frag.appendChild(c);
    }
    g.appendChild(frag);
  })();

  /* ---------- 01 Sunflower Phyllotaxis Game ---------- */
  (function initSunflower() {
    var canvas = document.getElementById("sunflower-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var SF_W = canvas.width;
    var SF_H = canvas.height;
    var slider = document.getElementById("sf-slider");
    var out = document.getElementById("sf-out");
    var angleVal = document.getElementById("sf-angle-val");
    var scoreVal = document.getElementById("sf-score-val");
    var badge = document.getElementById("sf-badge");
    var status = document.getElementById("sf-status");
    var minusBtn = document.getElementById("sf-minus");
    var plusBtn = document.getElementById("sf-plus");
    var shuffleBtn = document.getElementById("sf-shuffle");
    var saveBtn = document.getElementById("sf-save");

    var SEEDS = 300;
    var wasLocked = false;
    var lastTap = 0;

    function computePackingScore(deg) {
      var rad = deg * Math.PI / 180;
      var pts = new Float32Array(SEEDS * 2);
      var scale = 12.6;
      for (var i = 0; i < SEEDS; i++) {
        var r = scale * Math.sqrt(i + 0.5);
        var t = i * rad;
        pts[i * 2] = r * Math.cos(t);
        pts[i * 2 + 1] = r * Math.sin(t);
      }
      var minRatioSum = 0;
      var count = 0;
      var ideal = scale * Math.sqrt(Math.PI) * 0.92;
      for (var j = 40; j < SEEDS; j += 2) {
        var xj = pts[j * 2];
        var yj = pts[j * 2 + 1];
        var bestSq = 1e9;
        var lo = Math.max(0, j - 60);
        var hi = Math.min(SEEDS - 1, j + 60);
        for (var k = lo; k <= hi; k++) {
          if (k === j) continue;
          var dx = pts[k * 2] - xj;
          var dy = pts[k * 2 + 1] - yj;
          var d2 = dx * dx + dy * dy;
          if (d2 < bestSq) bestSq = d2;
        }
        minRatioSum += Math.min(1, Math.sqrt(bestSq) / ideal);
        count++;
      }
      var raw = (minRatioSum / count) * 100;
      var diff = Math.abs(deg - GOLDEN_ANGLE);
      if (diff <= 0.12) return 100;
      if (diff <= 0.25) return Math.max(98, Math.round(raw));
      return Math.max(24, Math.min(96, Math.round(raw * 0.96)));
    }

    function draw(deg, playFeedback) {
      var w = SF_W;
      var h = SF_H;
      var cx = w / 2;
      var cy = h / 2;
      var scale = 12.6;
      var rad = deg * Math.PI / 180;
      var locked = deg >= 137.4 && deg <= 137.6;
      var score = computePackingScore(deg);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#0B100E";
      ctx.fillRect(0, 0, w, h);

      /* Subtle botanical dish rings */
      ctx.strokeStyle = locked ? "rgba(214,152,40,0.22)" : "rgba(46,122,86,0.16)";
      ctx.lineWidth = 1;
      for (var ring = 75; ring <= 225; ring += 75) {
        ctx.beginPath();
        ctx.arc(cx, cy, ring, 0, Math.PI * 2);
        ctx.stroke();
      }

      /* Draw Fibonacci parastichy guides when locked */
      if (locked) {
        ctx.lineWidth = 1.25;
        for (var s21 = 0; s21 < 21; s21 += 3) {
          ctx.beginPath();
          ctx.strokeStyle = "rgba(214,152,40,0.28)";
          for (var n = s21 + 10; n < SEEDS; n += 21) {
            var rn = scale * Math.sqrt(n + 0.5);
            var tn = n * rad;
            var xn = cx + rn * Math.cos(tn);
            var yn = cy + rn * Math.sin(tn);
            if (n === s21 + 10) ctx.moveTo(xn, yn); else ctx.lineTo(xn, yn);
          }
          ctx.stroke();
        }
        for (var s34 = 0; s34 < 34; s34 += 5) {
          ctx.beginPath();
          ctx.strokeStyle = "rgba(46,122,86,0.34)";
          for (var m = s34 + 12; m < SEEDS; m += 34) {
            var rm = scale * Math.sqrt(m + 0.5);
            var tm = m * rad;
            var xm = cx + rm * Math.cos(tm);
            var ym = cy + rm * Math.sin(tm);
            if (m === s34 + 12) ctx.moveTo(xm, ym); else ctx.lineTo(xm, ym);
          }
          ctx.stroke();
        }
      }

      /* Draw 300 seeds */
      for (var i = 0; i < SEEDS; i++) {
        var r = scale * Math.sqrt(i + 0.5);
        var a = i * rad;
        var x = cx + r * Math.cos(a);
        var y = cy + r * Math.sin(a);
        var sz = 3.2 + (i / SEEDS) * 3.8;
        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        if (locked) {
          ctx.fillStyle = i < 90 ? "#D69828" : (i % 21 === 0 ? "#D4523B" : "#44A877");
        } else {
          ctx.fillStyle = i < 90 ? "#B8842A" : "#2E7A56";
        }
        ctx.fill();
      }

      var degText = deg.toFixed(1) + "°";
      out.textContent = degText;
      angleVal.textContent = degText;
      scoreVal.textContent = score + "%";

      if (locked) {
        badge.textContent = "黄金角锁定 · 21×34 双螺旋";
        badge.classList.add("is-locked");
        status.textContent = "完美咬合。三百颗种子自动编出 21 条顺时针与 34 条逆时针斐波那契螺旋，零废料。";
        if (!wasLocked) {
          wasLocked = true;
          playAudio("marimba-c5", { volume: 0.78 });
          addArchive("黄金角", "amber", "锁定 " + degText + "，空间密铺分 " + score + "%");
        }
      } else {
        wasLocked = false;
        badge.textContent = score > 85 ? "非常接近" : "存在径向空隙";
        badge.classList.remove("is-locked");
        if (deg < 137.4) {
          status.textContent = "角度偏小，种子排成向左甩开的稀疏辐条，试着往大微调。";
        } else {
          status.textContent = "角度偏大，外圈空隙重新裂开，试着往回拨一点。";
        }
        if (playFeedback) {
          var now = performance.now();
          if (now - lastTap > 90) {
            lastTap = now;
            playAudio("wood-tap", { volume: 0.28, rate: 0.9 + (score / 100) * 0.35 });
          }
        }
      }
    }

    function setAngle(next, feedback) {
      var clamped = Math.max(130.0, Math.min(145.0, Math.round(next * 10) / 10));
      slider.value = clamped.toFixed(1);
      draw(clamped, feedback);
    }

    slider.addEventListener("input", function () { draw(parseFloat(slider.value), true); });
    minusBtn.addEventListener("click", function () { setAngle(parseFloat(slider.value) - 0.1, true); });
    plusBtn.addEventListener("click", function () { setAngle(parseFloat(slider.value) + 0.1, true); });
    shuffleBtn.addEventListener("click", function () {
      var picks = [131.4, 133.2, 135.0, 139.8, 141.6, 143.5];
      var chosen = picks[Math.floor(Math.random() * picks.length)];
      wasLocked = false;
      setAngle(chosen, true);
    });
    saveBtn.addEventListener("click", function () {
      var deg = parseFloat(slider.value);
      var score = computePackingScore(deg);
      addArchive("花盘", deg >= 137.4 && deg <= 137.6 ? "amber" : "", "角度 " + deg.toFixed(1) + "°，密铺分 " + score + "%");
      playAudio("wood-tap", { volume: 0.45 });
    });

    if (window.VisualAtlasPerf) {
      window.VisualAtlasPerf.bindCanvas(canvas, SF_W, SF_H, function () {
        draw(parseFloat(slider.value), false);
      });
    }
    draw(parseFloat(slider.value), false);
  })();

  /* ---------- Visibility Helper for rAF Pausing ---------- */
  function observeActive(el, onChange) {
    if (!("IntersectionObserver" in window)) { onChange(true); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { onChange(entry.isIntersecting); });
    }, { threshold: 0.05 });
    io.observe(el);
  }

  /* ---------- 02 Lab 1: Fractal Tree Wind Lab ---------- */
  (function initFractalTree() {
    var canvas = document.getElementById("tree-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var TR_W = canvas.width;
    var TR_H = canvas.height;
    var sAngle = document.getElementById("tr-angle");
    var sDecay = document.getElementById("tr-decay");
    var sDepth = document.getElementById("tr-depth");
    var sWind = document.getElementById("tr-wind");
    var oAngle = document.getElementById("tr-angle-o");
    var oDecay = document.getElementById("tr-decay-o");
    var oDepth = document.getElementById("tr-depth-o");
    var oWind = document.getElementById("tr-wind-o");
    var readout = document.getElementById("tr-readout");
    var saveBtn = document.getElementById("tr-save");
    var presetBtns = document.querySelectorAll("[data-tree]");

    var PRESETS = {
      winter: { name: "冬日枯树", angle: 24, decay: 0.72, depth: 8, wind: 35, bg: "#EAE6DA", bark: "#1D2420", tip: "#3A443E", leaves: false, coral: false },
      ginkgo: { name: "银杏", angle: 29, decay: 0.74, depth: 8, wind: 42, bg: "#EFECE1", bark: "#3B3124", tip: "#D69828", leaves: true, coral: false },
      coral:  { name: "珊瑚", angle: 34, decay: 0.76, depth: 7, wind: 58, bg: "#13211E", bark: "#D4523B", tip: "#F08C6E", leaves: false, coral: true }
    };

    var activePreset = "winter";
    var visible = false;
    var rafId = 0;
    var phase = 0;

    function updateReadout() {
      var depth = parseInt(sDepth.value, 10);
      var decay = parseFloat(sDecay.value);
      var segments = Math.pow(2, depth) - 1;
      var dim = Math.log(2) / Math.log(1 / decay);
      oAngle.textContent = sAngle.value + "°";
      oDecay.textContent = decay.toFixed(2);
      oDepth.textContent = String(depth);
      oWind.textContent = sWind.value + "%";
      readout.textContent = "物种 " + PRESETS[activePreset].name + " · 枝段数 " + segments + " · 分形维数 D ≈ " + dim.toFixed(2);
    }

    function drawTree(t) {
      var p = PRESETS[activePreset];
      var w = TR_W;
      var h = TR_H;
      var branchRad = parseFloat(sAngle.value) * Math.PI / 180;
      var decay = parseFloat(sDecay.value);
      var maxDepth = parseInt(sDepth.value, 10);
      var windAmp = (parseFloat(sWind.value) / 100) * 0.22;

      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      /* Horizon baseline */
      ctx.strokeStyle = p.coral ? "rgba(244,242,234,0.16)" : "rgba(17,22,20,0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(36, h - 34);
      ctx.lineTo(w - 36, h - 34);
      ctx.stroke();

      var baseLen = p.coral ? 82 : 96;

      function branch(x, y, len, ang, depth) {
        var sway = windAmp * Math.sin(t * 1.4 + depth * 0.55 + x * 0.01) * ((maxDepth - depth + 1) / maxDepth);
        var nextAng = ang + sway;
        var nx = x + Math.cos(nextAng) * len;
        var ny = y + Math.sin(nextAng) * len;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.lineCap = "round";
        ctx.lineWidth = Math.max(1.1, depth * (p.coral ? 1.5 : 1.25));
        ctx.strokeStyle = depth <= 2 ? p.tip : p.bark;
        ctx.stroke();

        if (depth <= 1) {
          if (p.leaves) {
            ctx.fillStyle = (Math.floor(x + y) % 2 === 0) ? "#D69828" : "#E6B64E";
            ctx.beginPath();
            ctx.arc(nx, ny, 4.2, nextAng - 0.8, nextAng + 0.8);
            ctx.lineTo(nx, ny);
            ctx.fill();
          } else if (p.coral) {
            ctx.fillStyle = "#F4B499";
            ctx.beginPath();
            ctx.arc(nx, ny, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          return;
        }
        var asym = p.coral ? 0.04 : 0.06;
        branch(nx, ny, len * decay, nextAng - branchRad - asym, depth - 1);
        branch(nx, ny, len * decay * 0.97, nextAng + branchRad - asym * 0.5, depth - 1);
      }

      branch(w / 2, h - 34, baseLen, -Math.PI / 2, maxDepth);
    }

    function loop() {
      if (!visible) { rafId = 0; return; }
      if (!reduceMotion && parseFloat(sWind.value) > 0) phase += 0.025;
      drawTree(phase);
      rafId = requestAnimationFrame(loop);
    }

    function ensureLoop() {
      if (visible && !rafId) rafId = requestAnimationFrame(loop);
      else if (!visible) drawTree(phase);
    }

    [sAngle, sDecay, sDepth, sWind].forEach(function (inp) {
      inp.addEventListener("input", function () {
        updateReadout();
        drawTree(phase);
      });
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tree");
        if (!PRESETS[key]) return;
        activePreset = key;
        var p = PRESETS[key];
        sAngle.value = String(p.angle);
        sDecay.value = String(p.decay);
        sDepth.value = String(p.depth);
        sWind.value = String(p.wind);
        presetBtns.forEach(function (b) { b.classList.toggle("is-selected", b === btn); });
        updateReadout();
        drawTree(phase);
        playAudio("wood-tap", { volume: 0.4 });
      });
    });

    saveBtn.addEventListener("click", function () {
      var p = PRESETS[activePreset];
      addArchive("分形树", "", p.name + " · 角 " + sAngle.value + "° · 衰减 " + sDecay.value + " · 深 " + sDepth.value);
      playAudio("wood-tap", { volume: 0.45 });
    });

    if (window.VisualAtlasPerf) {
      window.VisualAtlasPerf.bindCanvas(canvas, TR_W, TR_H, function () {
        drawTree(phase);
      });
    }
    updateReadout();
    drawTree(0);

    observeActive(document.getElementById("ch-fractal"), function (isVis) {
      visible = isVis;
      if (visible) ensureLoop();
      else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    });
  })();

  /* ---------- 03 Lab 2: Gray-Scott Reaction-Diffusion ---------- */
  (function initTuring() {
    var canvas = document.getElementById("turing-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var TU_W = canvas.width;
    var TU_H = canvas.height;
    var status = document.getElementById("tu-status");
    var readout = document.getElementById("tu-readout");
    var toggleBtn = document.getElementById("tu-toggle");
    var reseedBtn = document.getElementById("tu-reseed");
    var saveBtn = document.getElementById("tu-save");
    var presetBtns = document.querySelectorAll("[data-turing]");

    var N = 76;
    var SIZE = N * N;
    var u = new Float32Array(SIZE);
    var v = new Float32Array(SIZE);
    var u2 = new Float32Array(SIZE);
    var v2 = new Float32Array(SIZE);

    var off = document.createElement("canvas");
    off.width = N;
    off.height = N;
    var offCtx = off.getContext("2d");
    var img = offCtx.createImageData(N, N);
    var px = img.data;

    var PRESETS = {
      zebra:   { name: "斑马条纹", f: 0.0350, k: 0.0600, c1: [17, 22, 20], c2: [244, 242, 234], c3: [46, 122, 86] },
      cheetah: { name: "猎豹斑点", f: 0.0300, k: 0.0620, c1: [20, 22, 18], c2: [214, 152, 40], c3: [244, 242, 234] },
      coral:   { name: "脑纹珊瑚", f: 0.0545, k: 0.0620, c1: [17, 24, 22], c2: [212, 82, 59],  c3: [244, 228, 210] },
      maze:    { name: "迷宫纹",   f: 0.0290, k: 0.0570, c1: [14, 20, 18], c2: [46, 122, 86],  c3: [214, 152, 40] }
    };

    var curKey = "zebra";
    var running = true;
    var visible = false;
    var rafId = 0;
    var painting = false;

    function dropSeed(cx, cy, radius) {
      for (var dy = -radius; dy <= radius; dy++) {
        for (var dx = -radius; dx <= radius; dx++) {
          if (dx * dx + dy * dy > radius * radius) continue;
          var x = (cx + dx + N) % N;
          var y = (cy + dy + N) % N;
          var idx = y * N + x;
          u[idx] = 0.5;
          v[idx] = 0.25 + Math.random() * 0.1;
        }
      }
    }

    function step(iters) {
      var p = PRESETS[curKey];
      var f = p.f;
      var k = p.k;
      var dA = 1.0;
      var dB = 0.5;
      for (var it = 0; it < iters; it++) {
        for (var y = 0; y < N; y++) {
          var ym = (y === 0 ? N - 1 : y - 1) * N;
          var y0 = y * N;
          var yp = (y === N - 1 ? 0 : y + 1) * N;
          for (var x = 0; x < N; x++) {
            var xm = x === 0 ? N - 1 : x - 1;
            var xp = x === N - 1 ? 0 : x + 1;
            var i = y0 + x;
            var a = u[i];
            var b = v[i];
            var lapA = -a
              + 0.2 * (u[y0 + xm] + u[y0 + xp] + u[ym + x] + u[yp + x])
              + 0.05 * (u[ym + xm] + u[ym + xp] + u[yp + xm] + u[yp + xp]);
            var lapB = -b
              + 0.2 * (v[y0 + xm] + v[y0 + xp] + v[ym + x] + v[yp + x])
              + 0.05 * (v[ym + xm] + v[ym + xp] + v[yp + xm] + v[yp + xp]);
            var abb = a * b * b;
            var na = a + (dA * lapA - abb + f * (1 - a));
            var nb = b + (dB * lapB + abb - (k + f) * b);
            u2[i] = na < 0 ? 0 : (na > 1 ? 1 : na);
            v2[i] = nb < 0 ? 0 : (nb > 1 ? 1 : nb);
          }
        }
        var tu = u; u = u2; u2 = tu;
        var tv = v; v = v2; v2 = tv;
      }
    }

    function render() {
      var p = PRESETS[curKey];
      var c1 = p.c1, c2 = p.c2, c3 = p.c3;
      for (var i = 0; i < SIZE; i++) {
        var val = Math.min(1, v[i] * 2.5);
        var r, g, b;
        if (val < 0.5) {
          var t1 = val * 2;
          r = c1[0] + (c2[0] - c1[0]) * t1;
          g = c1[1] + (c2[1] - c1[1]) * t1;
          b = c1[2] + (c2[2] - c1[2]) * t1;
        } else {
          var t2 = (val - 0.5) * 2;
          r = c2[0] + (c3[0] - c2[0]) * t2;
          g = c2[1] + (c3[1] - c2[1]) * t2;
          b = c2[2] + (c3[2] - c2[2]) * t2;
        }
        var o = i * 4;
        px[o] = r;
        px[o + 1] = g;
        px[o + 2] = b;
        px[o + 3] = 255;
      }
      offCtx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, TU_W, TU_H);
    }

    function reseed() {
      u.fill(1);
      v.fill(0);
      var spots = curKey === "zebra" ? 9 : 14;
      for (var s = 0; s < spots; s++) {
        dropSeed(Math.floor(12 + Math.random() * (N - 24)), Math.floor(12 + Math.random() * (N - 24)), 3);
      }
      step(200);
      render();
      var p = PRESETS[curKey];
      readout.textContent = "网格 " + N + "×" + N + " · Feed f = " + p.f.toFixed(4) + " · Kill k = " + p.k.toFixed(4);
      status.textContent = "当前预设 " + p.name + "，在左侧画布涂抹即可播撒化学试剂 B。";
    }

    function paintAt(e) {
      var rect = canvas.getBoundingClientRect();
      var gx = Math.floor(((e.clientX - rect.left) / rect.width) * N);
      var gy = Math.floor(((e.clientY - rect.top) / rect.height) * N);
      dropSeed(gx, gy, 3);
      render();
    }

    canvas.addEventListener("pointerdown", function (e) {
      painting = true;
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
      paintAt(e);
      playAudio("wood-tap", { volume: 0.32 });
    });
    canvas.addEventListener("pointermove", function (e) {
      if (painting) paintAt(e);
    });
    window.addEventListener("pointerup", function () { painting = false; });

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-turing");
        if (!PRESETS[key]) return;
        curKey = key;
        presetBtns.forEach(function (b) { b.classList.toggle("is-selected", b === btn); });
        reseed();
        playAudio("wood-tap", { volume: 0.4 });
      });
    });

    toggleBtn.addEventListener("click", function () {
      running = !running;
      toggleBtn.textContent = running ? "暂停演化" : "继续演化";
      if (running && visible && !rafId) rafId = requestAnimationFrame(loop);
      playAudio("wood-tap", { volume: 0.35 });
    });

    reseedBtn.addEventListener("click", function () {
      reseed();
      playAudio("wood-tap", { volume: 0.4 });
    });

    saveBtn.addEventListener("click", function () {
      var p = PRESETS[curKey];
      addArchive("图灵斑图", "coral", p.name + " · f=" + p.f.toFixed(4) + ", k=" + p.k.toFixed(4));
      playAudio("wood-tap", { volume: 0.45 });
    });

    function loop() {
      if (!visible || !running) { rafId = 0; return; }
      step(7);
      render();
      rafId = requestAnimationFrame(loop);
    }

    if (window.VisualAtlasPerf) {
      window.VisualAtlasPerf.bindCanvas(canvas, TU_W, TU_H, function () {
        render();
      });
    }
    reseed();
    observeActive(document.getElementById("ch-turing"), function (isVis) {
      visible = isVis;
      if (visible && running && !rafId) rafId = requestAnimationFrame(loop);
      else if (!visible && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    });
  })();

  /* ---------- 04 Bio-Design & Parametric Architecture Gallery ---------- */
  (function initGallery() {
    /* 4.1 Gaudi Catenary Arch */
    var catPath = document.getElementById("cat-path");
    var catWeights = document.getElementById("cat-weights");
    var catBtn = document.getElementById("cat-flip");
    var isArch = false;

    function renderCatenary(arch) {
      if (!catPath || !catWeights) return;
      var ns = "http://www.w3.org/2000/svg";
      catWeights.textContent = "";
      var pts = [];
      for (var i = 0; i <= 16; i++) {
        var u = (i / 16) * 2 - 1;
        var x = 140 + u * 100;
        var coshVal = (Math.cosh(u * 1.45) - 1) / (Math.cosh(1.45) - 1);
        var y = arch ? (30 + coshVal * 140) : (170 - coshVal * 140);
        pts.push(x.toFixed(1) + "," + y.toFixed(1));
        if (i % 4 === 0 && i > 0 && i < 16) {
          var c = document.createElementNS(ns, "circle");
          c.setAttribute("cx", x.toFixed(1));
          c.setAttribute("cy", (arch ? y : y + 10).toFixed(1));
          c.setAttribute("r", arch ? "3.5" : "4.5");
          catWeights.appendChild(c);
        }
      }
      catPath.setAttribute("d", "M " + pts.join(" L "));
      catPath.setAttribute("stroke", arch ? "#2E7A56" : "#D69828");
      if (catBtn) catBtn.textContent = arch ? "还原倒挂软链" : "翻转重力成拱";
    }

    if (catBtn) {
      catBtn.addEventListener("click", function () {
        isArch = !isArch;
        renderCatenary(isArch);
        playAudio("wood-tap", { volume: 0.4 });
      });
    }
    renderCatenary(false);

    /* 4.2 Voronoi Foam Lattice */
    var vorCanvas = document.getElementById("gal-voronoi");
    var vorRelax = document.getElementById("vor-relax");
    var vorReset = document.getElementById("vor-reset");
    if (vorCanvas) {
      var vctx = vorCanvas.getContext("2d");
      var vw = vorCanvas.width;
      var vh = vorCanvas.height;
      var vImg = vctx.createImageData(vw, vh);
      var palette = [
        [26, 46, 38], [38, 86, 63], [46, 122, 86],
        [72, 108, 84], [148, 114, 48], [186, 134, 44], [156, 70, 54]
      ];
      var sites = [];

      function seedVoronoi() {
        sites = [];
        for (var i = 0; i < 14; i++) {
          sites.push({ x: 20 + Math.random() * (vw - 40), y: 20 + Math.random() * (vh - 40), c: palette[i % palette.length] });
        }
        drawVoronoi();
      }

      function drawVoronoi() {
        var d = vImg.data;
        var n = sites.length;
        for (var y = 0; y < vh; y++) {
          for (var x = 0; x < vw; x++) {
            var b1 = 1e9, b2 = 1e9, bi = 0;
            for (var i = 0; i < n; i++) {
              var dx = x - sites[i].x;
              var dy = y - sites[i].y;
              var dist = dx * dx + dy * dy;
              if (dist < b1) { b2 = b1; b1 = dist; bi = i; }
              else if (dist < b2) { b2 = dist; }
            }
            var edge = Math.sqrt(b2) - Math.sqrt(b1) < 1.6;
            var col = sites[bi].c;
            var o = (y * vw + x) * 4;
            d[o] = edge ? 244 : col[0];
            d[o + 1] = edge ? 242 : col[1];
            d[o + 2] = edge ? 234 : col[2];
            d[o + 3] = 255;
          }
        }
        vctx.putImageData(vImg, 0, 0);
        vctx.fillStyle = "#F4F2EA";
        sites.forEach(function (s) {
          vctx.beginPath();
          vctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
          vctx.fill();
        });
      }

      function relaxVoronoi() {
        var n = sites.length;
        var sx = new Float32Array(n);
        var sy = new Float32Array(n);
        var cnt = new Float32Array(n);
        for (var y = 0; y < vh; y += 2) {
          for (var x = 0; x < vw; x += 2) {
            var best = 1e9, bi = 0;
            for (var i = 0; i < n; i++) {
              var dx = x - sites[i].x;
              var dy = y - sites[i].y;
              var d2 = dx * dx + dy * dy;
              if (d2 < best) { best = d2; bi = i; }
            }
            sx[bi] += x; sy[bi] += y; cnt[bi]++;
          }
        }
        for (var j = 0; j < n; j++) {
          if (cnt[j] > 0) { sites[j].x = sx[j] / cnt[j]; sites[j].y = sy[j] / cnt[j]; }
        }
        drawVoronoi();
      }

      vorCanvas.addEventListener("click", function (e) {
        if (sites.length >= 28) return;
        var r = vorCanvas.getBoundingClientRect();
        sites.push({
          x: ((e.clientX - r.left) / r.width) * vw,
          y: ((e.clientY - r.top) / r.height) * vh,
          c: palette[sites.length % palette.length]
        });
        drawVoronoi();
        playAudio("wood-tap", { volume: 0.3 });
      });
      if (vorRelax) vorRelax.addEventListener("click", function () { relaxVoronoi(); playAudio("wood-tap", { volume: 0.35 }); });
      if (vorReset) vorReset.addEventListener("click", function () { seedVoronoi(); playAudio("wood-tap", { volume: 0.35 }); });
      seedVoronoi();
    }

    /* 4.3 Heliostat Phyllotaxis Field */
    var helioCanvas = document.getElementById("gal-helio");
    var helioSlider = document.getElementById("helio-sun");
    var helioOut = document.getElementById("helio-sun-o");
    if (helioCanvas && helioSlider) {
      var hctx = helioCanvas.getContext("2d");
      function drawHelio(sunDeg) {
        var w = helioCanvas.width, h = helioCanvas.height;
        var cx = w / 2, cy = h / 2;
        var sunRad = sunDeg * Math.PI / 180;
        hctx.fillStyle = "#111614";
        hctx.fillRect(0, 0, w, h);

        /* Sun indicator */
        var sx = cx + Math.cos(sunRad) * 88;
        var sy = cy + Math.sin(sunRad) * 88;
        hctx.fillStyle = "#D69828";
        hctx.beginPath();
        hctx.arc(sx, sy, 6, 0, Math.PI * 2);
        hctx.fill();

        /* 72 golden-spiral mirrors */
        for (var i = 5; i <= 76; i++) {
          var r = 9.4 * Math.sqrt(i);
          var a = i * GOLDEN_ANGLE * Math.PI / 180;
          var x = cx + r * Math.cos(a);
          var y = cy + r * Math.sin(a);
          var toCenter = Math.atan2(cy - y, cx - x);
          var bisect = (toCenter + sunRad) / 2;
          hctx.save();
          hctx.translate(x, y);
          hctx.rotate(bisect + Math.PI / 2);
          hctx.fillStyle = "#2E7A56";
          hctx.strokeStyle = "#F4F2EA";
          hctx.lineWidth = 1;
          hctx.fillRect(-4.5, -1.6, 9, 3.2);
          hctx.strokeRect(-4.5, -1.6, 9, 3.2);
          hctx.restore();
        }

        /* Central receiver tower */
        hctx.fillStyle = "#D4523B";
        hctx.beginPath();
        hctx.arc(cx, cy, 8, 0, Math.PI * 2);
        hctx.fill();
        helioOut.textContent = sunDeg + "°";
      }
      helioSlider.addEventListener("input", function () { drawHelio(parseInt(helioSlider.value, 10)); });
      drawHelio(parseInt(helioSlider.value, 10));
    }
  })();
})();
