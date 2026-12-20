/* Visual Atlas — ISSUE 17: Synesthesia & Visual Rhythm (Real Acoustic Audio ONLY) */
(function () {
  "use strict";

  var ARCHIVE_KEY = "va_synesthesia_rhythm_archive_v1";
  var SVG_NS = "http://www.w3.org/2000/svg";

  function $(id) { return document.getElementById(id); }

  function playAcoustic(key, opts) {
    if (window.VisualAtlasAudio && typeof window.VisualAtlasAudio.play === "function") {
      window.VisualAtlasAudio.play(key, opts || {});
    }
  }

  /* ================= Action Archive ================= */
  var archList = $("arch-list");
  var archClear = $("arch-clear");

  function loadArchive() {
    try {
      var raw = localStorage.getItem(ARCHIVE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveArchive(kind, text) {
    var items = loadArchive();
    var now = new Date();
    var stamp = now.toISOString().slice(0, 16).replace("T", " ");
    items.unshift({ kind: kind, text: text, time: stamp });
    if (items.length > 24) items.length = 24;
    try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(items)); } catch (_) {}
    renderArchive();
  }

  function renderArchive() {
    if (!archList) return;
    var items = loadArchive();
    archList.innerHTML = "";
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "arch-empty";
      empty.textContent = "还没有收录记录。完成一轮盲测，或在画布与节拍器中点收录。";
      archList.appendChild(empty);
      return;
    }
    items.forEach(function (it) {
      var li = document.createElement("li");
      var tag = document.createElement("span");
      tag.className = "tag" + (it.kind === "盲测" ? " v" : it.kind === "节拍" ? " b" : "");
      tag.textContent = it.kind;
      var txt = document.createElement("span");
      txt.textContent = it.text;
      var tm = document.createElement("time");
      tm.textContent = it.time;
      li.appendChild(tag);
      li.appendChild(txt);
      li.appendChild(tm);
      archList.appendChild(li);
    });
  }

  if (archClear) {
    archClear.addEventListener("click", function () {
      try { localStorage.removeItem(ARCHIVE_KEY); } catch (_) {}
      playAcoustic("wood-tap", { volume: 0.45, rate: 0.9 });
      renderArchive();
    });
  }

  /* ================= 01 Bouba / Kiki Blind Test ================= */
  var BK_SHAPES = {
    boubaCloud: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><path d="M56 96 C38 82 46 46 76 44 C90 24 132 24 148 44 C178 44 186 80 166 98 C154 124 114 130 92 118 C74 122 58 112 56 96 Z" fill="#264C78"/><circle cx="96" cy="74" r="24" fill="#C79A4B" opacity=".52"/></svg>',
    kikiStar: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><polygon points="110,14 128,54 174,30 148,74 196,92 142,102 156,140 112,112 72,138 82,98 28,88 76,70 50,28 96,52" fill="#D44530" stroke="#F5C451" stroke-width="2.2" stroke-linejoin="miter"/></svg>',
    boubaArch: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><circle cx="88" cy="78" r="44" fill="#264C78" opacity=".92"/><circle cx="136" cy="74" r="36" fill="#C79A4B" opacity=".78"/><circle cx="112" cy="80" r="18" fill="#F5F2EA" opacity=".25"/></svg>',
    kikiShards: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><polygon points="34,116 86,24 112,86 154,20 190,118 134,94 108,134 80,90" fill="#D44530"/><polygon points="88,42 126,104 62,106" fill="#F0B94B" opacity=".86"/></svg>',
    boubaPebble: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><ellipse cx="110" cy="76" rx="68" ry="42" fill="#2E5B8E"/><ellipse cx="110" cy="76" rx="42" ry="24" fill="#C79A4B" opacity=".48"/><circle cx="94" cy="68" r="10" fill="#F5F2EA" opacity=".28"/></svg>',
    kikiNeedles: '<svg viewBox="0 0 220 150" aria-hidden="true"><rect width="220" height="150" rx="8" fill="#1B1D26"/><polygon points="110,12 120,64 184,34 134,76 196,104 128,92 138,138 106,96 58,134 84,88 26,80 86,66 48,26 98,58" fill="#F0B94B" stroke="#D44530" stroke-width="2.5"/></svg>'
  };

  var BK_ROUNDS = [
    {
      sound: "cello-c3", rate: 1.0, timbre: "大提琴低音 C3",
      expected: "bouba",
      boubaSvg: BK_SHAPES.boubaCloud, kikiSvg: BK_SHAPES.kikiStar,
      boubaLabel: "靛蓝圆融团块", kikiLabel: "朱红锐角星芒",
      note: "大提琴低频起振平缓，泛音温暖浑厚，全球受试者高度倾向把它配给圆润的深蓝曲线。"
    },
    {
      sound: "violin-pizz", rate: 1.12, timbre: "小提琴拨弦 Pizz.",
      expected: "kiki",
      boubaSvg: BK_SHAPES.boubaCloud, kikiSvg: BK_SHAPES.kikiStar,
      boubaLabel: "深蓝柔弧云团", kikiLabel: "金红尖刺折线",
      note: "拨弦瞬间声能陡升又迅速衰减，这种尖锐的瞬态包络天然呼应锋利的几何尖角。"
    },
    {
      sound: "piano-c4", rate: 0.94, timbre: "钢琴中音 C4",
      expected: "bouba",
      boubaSvg: BK_SHAPES.boubaArch, kikiSvg: BK_SHAPES.kikiShards,
      boubaLabel: "暖金靛蓝双圆", kikiLabel: "朱红碎裂棱片",
      note: "钢琴中音区余韵开阔平稳，音色饱满对称，多数人会把它对应到重叠的柔和圆面。"
    },
    {
      sound: "marimba-c5", rate: 1.06, timbre: "马林巴木琴 C5",
      expected: "kiki",
      boubaSvg: BK_SHAPES.boubaPebble, kikiSvg: BK_SHAPES.kikiShards,
      boubaLabel: "温润鹅卵椭圆", kikiLabel: "琥珀朱红切面",
      note: "马林巴高音区敲击干脆利落，边界清晰，在通感实验中常指向有折角与切面的亮色形体。"
    },
    {
      sound: "ceramic-clink", rate: 1.0, timbre: "瓷器清脆叩击",
      expected: "kiki",
      boubaSvg: BK_SHAPES.boubaPebble, kikiSvg: BK_SHAPES.kikiNeedles,
      boubaLabel: "沉静靛蓝鹅卵", kikiLabel: "高光金针放射",
      note: "瓷器碰撞集中着高频明亮泛音，极短的脉冲波形在视觉上最接近细密放射的亮色针芒。"
    },
    {
      sound: "piano-g4", rate: 1.0, timbre: "钢琴协和 G4",
      expected: "bouba",
      boubaSvg: BK_SHAPES.boubaArch, kikiSvg: BK_SHAPES.kikiNeedles,
      boubaLabel: "共鸣暖弧同心", kikiLabel: "高频锯齿芒星",
      note: "柔和延展的属音共鸣自带稳定包裹感，大脑听觉皮层会优先联结到舒展的圆弧结构。"
    }
  ];

  var bkIdx = 0, bkMatches = 0, bkPlayed = false, bkLocked = false, bkOrder = ["bouba", "kiki"];
  var bkRoundEl = $("bk-round"), bkPipsEl = $("bk-pips"), bkPlayBtn = $("bk-play"), bkMeter = $("bk-meter");
  var bkTimbreEl = $("bk-timbre"), bkStatus = $("bk-status"), bkNextBtn = $("bk-next");
  var bkResult = $("bk-result"), bkChoices = $("bk-choices"), bkReplayBtn = $("bk-replay");
  var bkOptBtns = [$("bk-opt-0"), $("bk-opt-1")];
  var bkSvgWraps = [$("bk-svg-0"), $("bk-svg-1")];
  var bkLbls = [$("bk-lbl-0"), $("bk-lbl-1")];
  var meterTimer = null;

  function renderPips() {
    if (!bkPipsEl) return;
    bkPipsEl.innerHTML = "";
    for (var i = 0; i < BK_ROUNDS.length; i++) {
      var s = document.createElement("span");
      s.className = "pip" + (i < bkIdx ? " on" : i === bkIdx ? " cur" : "");
      bkPipsEl.appendChild(s);
    }
  }

  function loadRound(idx) {
    bkIdx = idx;
    bkPlayed = false;
    bkLocked = false;
    var r = BK_ROUNDS[idx];
    bkOrder = Math.random() < 0.5 ? ["bouba", "kiki"] : ["kiki", "bouba"];
    if (bkRoundEl) bkRoundEl.textContent = String(idx + 1);
    if (bkTimbreEl) bkTimbreEl.textContent = "待播放";
    if (bkStatus) bkStatus.textContent = "点击「聆听这一轮原声」，再选出最契合的图形。";
    if (bkNextBtn) bkNextBtn.classList.add("hidden");
    if (bkResult) bkResult.classList.add("hidden");
    if (bkChoices) bkChoices.classList.remove("hidden");

    bkOrder.forEach(function (kind, slot) {
      var btn = bkOptBtns[slot];
      if (!btn) return;
      btn.disabled = false;
      btn.classList.remove("is-match", "is-miss");
      bkSvgWraps[slot].innerHTML = kind === "bouba" ? r.boubaSvg : r.kikiSvg;
      bkLbls[slot].textContent = kind === "bouba" ? r.boubaLabel : r.kikiLabel;
    });
    renderPips();
  }

  function triggerCurrentSound() {
    var r = BK_ROUNDS[bkIdx];
    bkPlayed = true;
    playAcoustic(r.sound, { volume: 0.85, rate: r.rate });
    if (bkTimbreEl) bkTimbreEl.textContent = r.timbre;
    if (bkMeter) {
      bkMeter.classList.add("is-playing");
      clearTimeout(meterTimer);
      meterTimer = setTimeout(function () { bkMeter.classList.remove("is-playing"); }, 900);
    }
    if (!bkLocked && bkStatus) {
      bkStatus.textContent = "已播放「" + r.timbre + "」。闭眼回味半秒，点击你直觉选中的图形。";
    }
  }

  function pickOption(slot) {
    if (bkLocked) return;
    if (!bkPlayed) triggerCurrentSound();
    bkLocked = true;
    var r = BK_ROUNDS[bkIdx];
    var chosen = bkOrder[slot];
    var matched = chosen === r.expected;
    if (matched) bkMatches++;

    bkOptBtns.forEach(function (btn, i) {
      btn.disabled = true;
      if (bkOrder[i] === r.expected) btn.classList.add("is-match");
      else if (i === slot && !matched) btn.classList.add("is-miss");
    });

    if (bkStatus) {
      bkStatus.textContent = (matched ? "与跨文化通感趋势一致。" : "你给出了独特的反向直觉。") + r.note;
    }
    if (bkNextBtn) {
      bkNextBtn.textContent = bkIdx === BK_ROUNDS.length - 1 ? "查看通感重合率" : "下一轮";
      bkNextBtn.classList.remove("hidden");
    }
  }

  function renderGauge(pct) {
    var svg = $("bk-gauge");
    if (!svg) return;
    var rad = 82, circ = 2 * Math.PI * rad;
    var userOff = circ * (1 - pct / 100);
    var baseOff = circ * (1 - 0.92);
    svg.innerHTML =
      '<circle cx="110" cy="110" r="' + rad + '" fill="none" stroke="rgba(236,232,223,.14)" stroke-width="14"/>' +
      '<circle cx="110" cy="110" r="' + (rad - 18) + '" fill="none" stroke="rgba(199,154,75,.28)" stroke-width="6" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + baseOff.toFixed(1) + '" transform="rotate(-90 110 110)"/>' +
      '<circle cx="110" cy="110" r="' + rad + '" fill="none" stroke="#D44530" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + userOff.toFixed(1) + '" transform="rotate(-90 110 110)"/>' +
      '<text x="110" y="106" text-anchor="middle" font-family="Noto Serif SC,serif" font-weight="900" font-size="34" fill="#ECE8DF">' + pct + '%</text>' +
      '<text x="110" y="128" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#C79A4B">外环 你的重合率</text>' +
      '<text x="110" y="144" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#ADA9A0">内环 全球基线 ~92%</text>';
  }

  function finishBlindTest() {
    var pct = Math.round((bkMatches / BK_ROUNDS.length) * 100);
    if (bkChoices) bkChoices.classList.add("hidden");
    if (bkNextBtn) bkNextBtn.classList.add("hidden");
    if (bkResult) bkResult.classList.remove("hidden");
    renderGauge(pct);
    if ($("bk-score")) $("bk-score").textContent = pct + "%";
    var verdict = pct >= 83
      ? "高度吻合人类跨感官底层直觉"
      : pct >= 50
        ? "在共通通感与个人联觉之间自由摇摆"
        : "极具反叛感的独立联觉雷达";
    if ($("bk-verdict")) $("bk-verdict").textContent = verdict;
    if ($("bk-detail")) {
      $("bk-detail").textContent = "6 轮真实乐器盲测中，你有 " + bkMatches + " 轮与 Köhler (1929) / Ramachandran (2001) 报告的全球跨文化通感趋势重合。";
    }
    saveArchive("盲测", "Bouba/Kiki 六轮盲测重合率 " + pct + "%（" + bkMatches + "/6）");
    playAcoustic("piano-g4", { volume: 0.72, rate: 1.0 });
  }

  if (bkPlayBtn) bkPlayBtn.addEventListener("click", triggerCurrentSound);
  bkOptBtns.forEach(function (btn, slot) {
    if (btn) btn.addEventListener("click", function () { pickOption(slot); });
  });
  if (bkNextBtn) {
    bkNextBtn.addEventListener("click", function () {
      if (bkIdx < BK_ROUNDS.length - 1) loadRound(bkIdx + 1);
      else finishBlindTest();
    });
  }
  if (bkReplayBtn) {
    bkReplayBtn.addEventListener("click", function () {
      bkMatches = 0;
      loadRound(0);
    });
  }

  /* ================= 02 Kandinsky Audio-Visual Canvas ================= */
  var K_W = 640, K_H = 320, K_PAD_X = 24, K_PAD_Y = 22, K_BEATS = 16;
  var kSvg = $("k-svg"), kGrid = $("k-grid"), kShapesG = $("k-shapes"), kRipplesG = $("k-ripples"), kPlayhead = $("k-playhead");
  var kPlayBtn = $("k-play"), kReadout = $("k-readout");
  var kTool = "triangle";
  var kItems = [];
  var kPlaying = false, kRaf = 0, kStartTs = 0, kDuration = 4200, kLastBeat = -1, kVisible = true;

  var K_PRESETS = {
    comp8: [
      { type: "ring", beat: 0, pitch: 0.25 },
      { type: "square", beat: 2, pitch: 0.50 },
      { type: "triangle", beat: 3, pitch: 0.78 },
      { type: "dot", beat: 5, pitch: 0.66 },
      { type: "ring", beat: 6, pitch: 0.34 },
      { type: "square", beat: 8, pitch: 0.72 },
      { type: "triangle", beat: 9, pitch: 0.86 },
      { type: "dot", beat: 11, pitch: 0.56 },
      { type: "square", beat: 12, pitch: 0.42 },
      { type: "triangle", beat: 14, pitch: 0.80 },
      { type: "ring", beat: 15, pitch: 0.30 }
    ],
    minimal: [
      { type: "ring", beat: 0, pitch: 0.28 },
      { type: "square", beat: 4, pitch: 0.58 },
      { type: "dot", beat: 7, pitch: 0.74 },
      { type: "ring", beat: 10, pitch: 0.36 },
      { type: "triangle", beat: 13, pitch: 0.82 }
    ]
  };

  function beatToX(beat) {
    return K_PAD_X + (beat / (K_BEATS - 1)) * (K_W - K_PAD_X * 2);
  }
  function pitchToY(pitch) {
    return K_H - K_PAD_Y - pitch * (K_H - K_PAD_Y * 2);
  }

  function soundForItem(item) {
    var rate = 0.76 + item.pitch * 0.62;
    if (item.type === "triangle") return { key: "violin-pizz", rate: rate, vol: 0.78 };
    if (item.type === "square") return { key: item.pitch >= 0.56 ? "piano-g4" : "piano-c4", rate: 0.86 + item.pitch * 0.36, vol: 0.76 };
    if (item.type === "ring") return { key: "cello-c3", rate: 0.82 + item.pitch * 0.45, vol: 0.82 };
    return { key: "marimba-c5", rate: 0.78 + item.pitch * 0.56, vol: 0.78 };
  }

  function spawnRipple(x, y, color) {
    if (!kRipplesG) return;
    var c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", x.toFixed(1));
    c.setAttribute("cy", y.toFixed(1));
    c.setAttribute("r", "12");
    c.setAttribute("fill", "none");
    c.setAttribute("stroke", color);
    c.setAttribute("stroke-width", "2.2");
    c.setAttribute("opacity", "0.9");
    kRipplesG.appendChild(c);
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / 420);
      c.setAttribute("r", (12 + t * 34).toFixed(1));
      c.setAttribute("opacity", (0.9 * (1 - t)).toFixed(2));
      if (t < 1) requestAnimationFrame(step);
      else if (c.parentNode) c.parentNode.removeChild(c);
    }
    requestAnimationFrame(step);
  }

  function drawKandinskyGrid() {
    if (!kGrid) return;
    kGrid.innerHTML = "";
    for (var s = 0; s < 5; s++) {
      var y = K_PAD_Y + ((K_H - K_PAD_Y * 2) * s) / 4;
      var line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", String(K_PAD_X));
      line.setAttribute("x2", String(K_W - K_PAD_X));
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("stroke", "#141318");
      line.setAttribute("stroke-opacity", "0.14");
      line.setAttribute("stroke-width", "1");
      kGrid.appendChild(line);
    }
    for (var b = 0; b < K_BEATS; b++) {
      var x = beatToX(b);
      var v = document.createElementNS(SVG_NS, "line");
      v.setAttribute("x1", x.toFixed(1));
      v.setAttribute("x2", x.toFixed(1));
      v.setAttribute("y1", String(K_PAD_Y));
      v.setAttribute("y2", String(K_H - K_PAD_Y));
      v.setAttribute("stroke", "#264C78");
      v.setAttribute("stroke-opacity", b % 4 === 0 ? "0.22" : "0.08");
      v.setAttribute("stroke-dasharray", b % 4 === 0 ? "" : "3 4");
      kGrid.appendChild(v);
    }
  }

  function renderKandinskyShapes() {
    if (!kShapesG) return;
    kShapesG.innerHTML = "";
    kItems.forEach(function (it, idx) {
      var x = beatToX(it.beat), y = pitchToY(it.pitch);
      var g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", "k-shape");
      g.setAttribute("data-idx", String(idx));
      var el;
      if (it.type === "triangle") {
        el = document.createElementNS(SVG_NS, "polygon");
        el.setAttribute("points", x.toFixed(1) + "," + (y - 17).toFixed(1) + " " + (x + 16).toFixed(1) + "," + (y + 13).toFixed(1) + " " + (x - 16).toFixed(1) + "," + (y + 13).toFixed(1));
        el.setAttribute("fill", "#C79A4B");
        el.setAttribute("stroke", "#141318");
        el.setAttribute("stroke-width", "1.4");
      } else if (it.type === "square") {
        el = document.createElementNS(SVG_NS, "rect");
        el.setAttribute("x", (x - 14).toFixed(1));
        el.setAttribute("y", (y - 14).toFixed(1));
        el.setAttribute("width", "28");
        el.setAttribute("height", "28");
        el.setAttribute("rx", "2");
        el.setAttribute("fill", "#D44530");
        el.setAttribute("opacity", "0.9");
      } else if (it.type === "ring") {
        el = document.createElementNS(SVG_NS, "circle");
        el.setAttribute("cx", x.toFixed(1));
        el.setAttribute("cy", y.toFixed(1));
        el.setAttribute("r", "16");
        el.setAttribute("fill", "rgba(38,76,120,0.12)");
        el.setAttribute("stroke", "#264C78");
        el.setAttribute("stroke-width", "5.5");
      } else {
        el = document.createElementNS(SVG_NS, "circle");
        el.setAttribute("cx", x.toFixed(1));
        el.setAttribute("cy", y.toFixed(1));
        el.setAttribute("r", "10");
        el.setAttribute("fill", "#D99B38");
        el.setAttribute("stroke", "#141318");
        el.setAttribute("stroke-width", "1.3");
      }
      g.appendChild(el);
      kShapesG.appendChild(g);
    });
    if (kReadout) {
      kReadout.textContent = "画布上共有 " + kItems.length + " 个发声图形。点击空白处落笔，点击已有图形可移除。";
    }
  }

  function stopKandinsky() {
    kPlaying = false;
    if (kRaf) { cancelAnimationFrame(kRaf); kRaf = 0; }
    if (kPlayhead) kPlayhead.setAttribute("opacity", "0");
    if (kPlayBtn) kPlayBtn.textContent = "聆听这张画";
  }

  function tickKandinsky(now) {
    if (!kPlaying || !kVisible) {
      if (!kVisible) stopKandinsky();
      return;
    }
    var elapsed = now - kStartTs;
    var prog = elapsed / kDuration;
    if (prog >= 1) {
      stopKandinsky();
      return;
    }
    var x = K_PAD_X + prog * (K_W - K_PAD_X * 2);
    if (kPlayhead) {
      kPlayhead.setAttribute("x1", x.toFixed(1));
      kPlayhead.setAttribute("x2", x.toFixed(1));
      kPlayhead.setAttribute("opacity", "1");
    }
    var beat = Math.floor(prog * K_BEATS);
    if (beat !== kLastBeat && beat < K_BEATS) {
      kLastBeat = beat;
      kItems.forEach(function (it) {
        if (it.beat === beat) {
          var s = soundForItem(it);
          playAcoustic(s.key, { volume: s.vol, rate: s.rate });
          var col = it.type === "square" ? "#D44530" : it.type === "ring" ? "#264C78" : "#C79A4B";
          spawnRipple(beatToX(it.beat), pitchToY(it.pitch), col);
        }
      });
    }
    kRaf = requestAnimationFrame(tickKandinsky);
  }

  function startKandinsky() {
    if (kPlaying) { stopKandinsky(); return; }
    if (!kItems.length) {
      if (kReadout) kReadout.textContent = "画布还是空的，先点画布放几个几何图形，或载入一套预设。";
      return;
    }
    kPlaying = true;
    kLastBeat = -1;
    kStartTs = performance.now();
    if (kPlayBtn) kPlayBtn.textContent = "停止扫描";
    kRaf = requestAnimationFrame(tickKandinsky);
  }

  if (kSvg) {
    kSvg.addEventListener("click", function (ev) {
      var shapeEl = ev.target && ev.target.closest ? ev.target.closest(".k-shape") : null;
      if (shapeEl) {
        var idx = Number(shapeEl.getAttribute("data-idx"));
        if (!isNaN(idx)) {
          kItems.splice(idx, 1);
          playAcoustic("wood-tap", { volume: 0.4, rate: 0.85 });
          renderKandinskyShapes();
        }
        return;
      }
      var rect = kSvg.getBoundingClientRect();
      var sx = ((ev.clientX - rect.left) / rect.width) * K_W;
      var sy = ((ev.clientY - rect.top) / rect.height) * K_H;
      var beat = Math.round(((sx - K_PAD_X) / (K_W - K_PAD_X * 2)) * (K_BEATS - 1));
      beat = Math.max(0, Math.min(K_BEATS - 1, beat));
      var pitch = 1 - (sy - K_PAD_Y) / (K_H - K_PAD_Y * 2);
      pitch = Math.max(0.08, Math.min(0.95, pitch));
      var item = { type: kTool, beat: beat, pitch: Number(pitch.toFixed(2)) };
      kItems.push(item);
      var s = soundForItem(item);
      playAcoustic(s.key, { volume: s.vol, rate: s.rate });
      renderKandinskyShapes();
      spawnRipple(beatToX(item.beat), pitchToY(item.pitch), item.type === "square" ? "#D44530" : item.type === "ring" ? "#264C78" : "#C79A4B");
    });
  }

  document.querySelectorAll(".tool-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      kTool = btn.getAttribute("data-tool") || "triangle";
      document.querySelectorAll(".tool-btn").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var sample = soundForItem({ type: kTool, pitch: 0.6 });
      playAcoustic(sample.key, { volume: 0.65, rate: sample.rate });
    });
  });

  if (kPlayBtn) kPlayBtn.addEventListener("click", startKandinsky);
  if ($("k-preset-comp8")) {
    $("k-preset-comp8").addEventListener("click", function () {
      stopKandinsky();
      kItems = K_PRESETS.comp8.map(function (o) { return { type: o.type, beat: o.beat, pitch: o.pitch }; });
      renderKandinskyShapes();
      playAcoustic("piano-c4", { volume: 0.6, rate: 1.0 });
    });
  }
  if ($("k-preset-minimal")) {
    $("k-preset-minimal").addEventListener("click", function () {
      stopKandinsky();
      kItems = K_PRESETS.minimal.map(function (o) { return { type: o.type, beat: o.beat, pitch: o.pitch }; });
      renderKandinskyShapes();
      playAcoustic("cello-c3", { volume: 0.6, rate: 1.0 });
    });
  }
  if ($("k-clear")) {
    $("k-clear").addEventListener("click", function () {
      stopKandinsky();
      kItems = [];
      renderKandinskyShapes();
      playAcoustic("wood-tap", { volume: 0.45, rate: 0.8 });
    });
  }
  if ($("k-save")) {
    $("k-save").addEventListener("click", function () {
      if (!kItems.length) return;
      saveArchive("画谱", "康定斯基画布作品（" + kItems.length + " 个几何声部，16 拍总谱）");
      playAcoustic("piano-e4", { volume: 0.65, rate: 1.0 });
    });
  }

  /* Pause off-screen rAF with IntersectionObserver */
  if ("IntersectionObserver" in window && $("k-panel")) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        kVisible = en.isIntersecting;
        if (!kVisible && kPlaying) stopKandinsky();
      });
    }, { threshold: 0.05 });
    io.observe($("k-panel"));
  }

  /* ================= 03 Typography Metronome ================= */
  var mTrack = $("m-track"), mPace = $("m-pace"), oTrack = $("o-track"), oPace = $("o-pace");
  var mExcerpt = $("m-excerpt"), mStrip = $("m-strip"), mReadout = $("m-readout"), mPlayBtn = $("m-play");
  var mTimers = [], mPlaying = false;

  function buildStrip() {
    if (!mStrip) return;
    mStrip.innerHTML = "";
    for (var i = 0; i < 12; i++) {
      var d = document.createElement("span");
      d.className = "beat-tick" + (i % 4 === 0 ? " is-down" : "");
      mStrip.appendChild(d);
    }
  }

  function updateMetronomeUI() {
    if (!mTrack || !mPace) return;
    var tr = parseFloat(mTrack.value);
    var pa = parseFloat(mPace.value);
    if (oTrack) oTrack.textContent = (tr >= 0 ? "+" : "") + tr.toFixed(2) + "em";
    if (oPace) oPace.textContent = pa.toFixed(2);
    if (mExcerpt) {
      mExcerpt.style.letterSpacing = tr.toFixed(2) + "em";
      mExcerpt.style.lineHeight = pa.toFixed(2);
      mExcerpt.style.setProperty("--para-gap", (pa * 0.72).toFixed(2) + "em");
    }
    var stepMs = Math.round(170 + (tr + 0.05) * 720);
    var breathMs = Math.round(180 + (pa - 1.2) * 520);
    var feel = tr < 0.01 && pa < 1.45
      ? "拥挤急促，视觉节拍像密集的鼓点逼近。"
      : tr > 0.14 && pa > 1.95
        ? "疏朗缓慢，每一次换行都留出长长的气口。"
        : "从容均衡，字距与行间呼应刊物阅读呼吸。";
    if (mReadout) {
      mReadout.textContent = "字词步进 " + stepMs + "ms · 换段停顿 " + breathMs + "ms · " + feel;
    }
  }

  function stopMetronome() {
    mPlaying = false;
    mTimers.forEach(clearTimeout);
    mTimers = [];
    if (mPlayBtn) mPlayBtn.textContent = "试听段落节奏";
    document.querySelectorAll(".m-seg.is-active").forEach(function (el) { el.classList.remove("is-active"); });
    document.querySelectorAll(".m-para.is-breath").forEach(function (el) { el.classList.remove("is-breath"); });
    document.querySelectorAll(".beat-tick.is-now").forEach(function (el) { el.classList.remove("is-now"); });
  }

  function playMetronome() {
    if (mPlaying) { stopMetronome(); return; }
    mPlaying = true;
    if (mPlayBtn) mPlayBtn.textContent = "停止试听";
    var tr = parseFloat(mTrack.value);
    var pa = parseFloat(mPace.value);
    var segMs = Math.round(210 + (tr + 0.05) * 900);
    var breathMs = Math.round(160 + (pa - 1.2) * 540);
    var tapRate = Math.max(0.72, Math.min(1.45, 1.32 - (tr + 0.05) * 1.55));
    var pianoRate = Math.max(0.84, Math.min(1.18, 1.12 - (pa - 1.2) * 0.22));
    var segs = Array.prototype.slice.call(document.querySelectorAll(".m-seg"));
    var ticks = Array.prototype.slice.call(document.querySelectorAll(".beat-tick"));

    var cursor = 0;
    segs.forEach(function (seg, i) {
      var isParaStart = i % 2 === 0;
      var t1 = setTimeout(function () {
        segs.forEach(function (s) { s.classList.remove("is-active"); });
        seg.classList.add("is-active");
        ticks.forEach(function (tk) { tk.classList.remove("is-now"); });
        if (ticks[i * 2]) ticks[i * 2].classList.add("is-now");
        if (isParaStart) {
          playAcoustic("piano-e4", { volume: 0.72, rate: pianoRate });
        } else {
          playAcoustic("wood-tap", { volume: 0.78, rate: tapRate });
        }
      }, cursor);
      mTimers.push(t1);

      var mid = cursor + Math.round(segMs * 0.5);
      var tMid = setTimeout(function () {
        ticks.forEach(function (tk) { tk.classList.remove("is-now"); });
        if (ticks[i * 2 + 1]) ticks[i * 2 + 1].classList.add("is-now");
        playAcoustic("wood-tap", { volume: 0.55, rate: tapRate * 1.06 });
      }, mid);
      mTimers.push(tMid);

      cursor += segMs;
      if (i % 2 === 1) {
        var para = seg.closest(".m-para");
        var tBreath = setTimeout(function () {
          if (para) para.classList.add("is-breath");
        }, cursor - 40);
        mTimers.push(tBreath);
        cursor += breathMs;
      }
    });

    mTimers.push(setTimeout(stopMetronome, cursor + 160));
  }

  if (mTrack) mTrack.addEventListener("input", updateMetronomeUI);
  if (mPace) mPace.addEventListener("input", updateMetronomeUI);
  if (mPlayBtn) mPlayBtn.addEventListener("click", playMetronome);

  function setMetroPreset(tr, pa) {
    stopMetronome();
    if (mTrack) mTrack.value = String(tr);
    if (mPace) mPace.value = String(pa);
    updateMetronomeUI();
    playAcoustic("wood-tap", { volume: 0.5, rate: 1.0 });
  }
  if ($("m-pre-tight")) $("m-pre-tight").addEventListener("click", function () { setMetroPreset(-0.04, 1.25); });
  if ($("m-pre-zine")) $("m-pre-zine").addEventListener("click", function () { setMetroPreset(0.06, 1.80); });
  if ($("m-pre-airy")) $("m-pre-airy").addEventListener("click", function () { setMetroPreset(0.20, 2.20); });
  if ($("m-save")) {
    $("m-save").addEventListener("click", function () {
      var tr = parseFloat(mTrack.value).toFixed(2);
      var pa = parseFloat(mPace.value).toFixed(2);
      saveArchive("节拍", "排版节拍器 Tracking " + tr + "em · Pacing " + pa);
      playAcoustic("piano-e4", { volume: 0.62, rate: 1.0 });
    });
  }

  /* ================= 04 SONORA ZINE Finale Chime ================= */
  if ($("sonora-chime")) {
    $("sonora-chime").addEventListener("click", function () {
      playAcoustic("piano-c4", { volume: 0.72, rate: 1.0 });
      setTimeout(function () { playAcoustic("piano-e4", { volume: 0.72, rate: 1.0 }); }, 240);
      setTimeout(function () { playAcoustic("piano-g4", { volume: 0.78, rate: 1.0 }); }, 480);
    });
  }

  /* ================= Boot ================= */
  loadRound(0);
  drawKandinskyGrid();
  kItems = K_PRESETS.comp8.map(function (o) { return { type: o.type, beat: o.beat, pitch: o.pitch }; });
  renderKandinskyShapes();
  buildStrip();
  updateMetronomeUI();
  renderArchive();
})();
