/* Visual Atlas — ISSUE 16: Ugly & Anti-Design (Real Acoustic Audio Only) */
(function () {
  "use strict";

  var STORE = "va_ugly_anti_design_archive_v1";
  var $ = function (id) { return document.getElementById(id); };
  var audio = function (key, opts) {
    if (window.VisualAtlasAudio && typeof window.VisualAtlasAudio.play === "function") {
      window.VisualAtlasAudio.play(key, opts);
    }
  };

  /* ── Action Archive (localStorage) ───────────────────────────────── */
  function readArchive() {
    try {
      var raw = localStorage.getItem(STORE);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }
  function saveArchive(tag, kind, text) {
    var list = readArchive();
    var now = new Date();
    var stamp = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    list.unshift({ tag: tag, kind: kind, text: text, time: stamp });
    if (list.length > 18) list = list.slice(0, 18);
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (_) {}
    renderArchive();
  }
  function renderArchive() {
    var ul = $("arch-list");
    if (!ul) return;
    var list = readArchive();
    if (!list.length) {
      ul.innerHTML = '<li class="arch-empty">还没有收录任何反叛记录。去做一次 0.5 秒突围测试，或收下你的椰树风配方。</li>';
      return;
    }
    ul.innerHTML = list.map(function (item) {
      return '<li><span class="tag ' + item.kind + '">' + item.tag + '</span><span>' + item.text + '</span><time>' + item.time + '</time></li>';
    }).join("");
  }
  if ($("arch-clear")) {
    $("arch-clear").addEventListener("click", function () {
      try { localStorage.removeItem(STORE); } catch (_) {}
      audio("paper-rustle", { volume: 0.6 });
      renderArchive();
    });
  }
  renderArchive();

  /* ── Hero Live Hook: Order <-> Chaos Rebellion Slider ────────────── */
  var rebelSlider = $("rebel-slider");
  var rebelVal = $("rebel-val");
  var rebelState = $("rebel-state");
  var rmBw = $("rm-bw"), rmTilt = $("rm-tilt"), rmSat = $("rm-sat");

  function applyRebellion(val) {
    var r = Math.max(0, Math.min(100, Number(val) || 0)) / 100;
    var root = document.documentElement.style;
    root.setProperty("--rebel", r.toFixed(2));
    var bw = (1 + r * 2.5).toFixed(1);
    var tilt = (r * 2).toFixed(1);
    var sat = Math.round(100 + r * 32);
    if (rmBw) rmBw.textContent = bw + "px";
    if (rmTilt) rmTilt.textContent = tilt + "°";
    if (rmSat) rmSat.textContent = sat + "%";
    var label = r < 0.25 ? "秩序" : (r < 0.7 ? "孔版反叛" : "全面失控");
    if (rebelVal) rebelVal.textContent = label + " " + Math.round(r * 100) + "%";
    if (rebelState) {
      rebelState.textContent = r < 0.25
        ? "当前处于克制排版状态，正文始终保持高可读。"
        : (r < 0.7
          ? "边框加厚并出现孔版错位投影，印章与徽标开始轻度倾斜。"
          : "粗黑硬框与高饱和撞色接管全页骨架，正文依旧稳稳可读。");
    }
  }
  if (rebelSlider) {
    rebelSlider.addEventListener("input", function () { applyRebellion(rebelSlider.value); });
    rebelSlider.addEventListener("change", function () { audio("paper-rustle", { volume: 0.55 }); });
  }
  if ($("rebel-reset")) {
    $("rebel-reset").addEventListener("click", function () {
      if (rebelSlider) rebelSlider.value = "0";
      applyRebellion(0);
      audio("wood-tap", { volume: 0.7 });
    });
  }
  applyRebellion(0);

  /* ── Chapter 01: 0.5s Subway Salience Mini-Game ──────────────────── */
  var MORANDI = [
    { bg: "#D9D6CE", k: "EXHIBITION", t: "静默之器", f: "OCT · GALLERY A" },
    { bg: "#CFD5CF", k: "TEA HOUSE", t: "空山白露", f: "WEST LAKE · 09" },
    { bg: "#DDD3CC", k: "CERAMIC", t: "素坯日常", f: "STUDIO · 14" },
    { bg: "#D4D8DC", k: "MINIMAL", t: "灰调呼吸", f: "SPACE · 03" },
    { bg: "#E0D9CE", k: "BAKERY", t: "慢发酵麦", f: "MORNING · 07" },
    { bg: "#D5D0D8", k: "PERFUME", t: "微雾雪松", f: "NO. 04 · 50ML" },
    { bg: "#D8D6C8", k: "BOOKSHOP", t: "留白诗选", f: "READING · 21" },
    { bg: "#D3CCC8", k: "COFFEE", t: "浅烘手冲", f: "ROAST · 11" }
  ];
  var yourSlot = 4;
  var lastSalience = null;
  var salTimer = null;

  var slSat = $("sl-sat"), slStroke = $("sl-stroke"), slDensity = $("sl-density"), slTilt = $("sl-tilt");
  var oSat = $("o-sat"), oStroke = $("o-stroke"), oDensity = $("o-density"), oTilt = $("o-tilt");

  function getSalParams() {
    return {
      sat: Number(slSat.value),
      stroke: Number(slStroke.value),
      density: Number(slDensity.value),
      tilt: Number(slTilt.value)
    };
  }

  function renderWall() {
    var wall = $("poster-wall");
    if (!wall) return;
    var p = getSalParams();
    oSat.textContent = p.sat + "%";
    oStroke.textContent = p.stroke + "px";
    oDensity.textContent = p.density + "%";
    oTilt.textContent = p.tilt + "°";

    var mIdx = 0;
    var html = "";
    for (var i = 0; i < 9; i++) {
      if (i === yourSlot) {
        var hueBg = p.sat < 30 ? "#DCD8CE" : (p.sat < 68 ? "#F5D82B" : "#F02E24");
        var inkCol = p.sat < 68 ? "#0F0F0F" : "#F5D82B";
        var subBg = p.sat < 45 ? "transparent" : (p.sat < 75 ? "#0044FF" : "#0F0F0F");
        var subCol = p.sat < 45 ? "#494742" : "#F2EFE6";
        var fSize = (0.76 + (p.density / 100) * 0.72).toFixed(2);
        var style = [
          "background:" + hueBg,
          "color:" + inkCol,
          "border:" + Math.max(1, p.stroke) + "px solid #0F0F0F",
          "transform:rotate(" + (-p.tilt) + "deg)"
        ].join(";");
        var extra = p.density > 58 ? '<em style="background:' + subBg + ';color:' + subCol + ';padding:1px 4px;font-style:normal;font-family:var(--f-mono);font-size:.54rem;font-weight:700">今夜直降 · 限量</em>' : '<em style="font-style:normal;font-family:var(--f-mono);font-size:.52rem;opacity:.65">LIMITED</em>';
        html += '<div class="p-slot yours" data-idx="' + i + '" style="' + style + '">'
          + '<span class="you-pin">你的</span>'
          + '<small style="font-family:var(--f-mono);font-size:.54rem;font-weight:700">NO.09</small>'
          + '<strong style="font-family:var(--f-display);font-weight:900;line-height:1.05;font-size:' + fSize + 'rem">午夜<br>特卖</strong>'
          + extra
          + '</div>';
      } else {
        var m = MORANDI[mIdx++];
        html += '<div class="p-slot morandi" data-idx="' + i + '" style="background:' + m.bg + '">'
          + '<small>' + m.k + '</small><strong>' + m.t + '</strong><em>' + m.f + '</em></div>';
      }
    }
    wall.innerHTML = html;
  }

  function computeSalience(p) {
    // Reward contrast, stroke, density (with slight penalty if overcrowded without contrast), and moderate-high tilt
    var cSat = Math.round(p.sat * 0.42);
    var cStroke = Math.round((p.stroke / 8) * 22);
    var cDensity = Math.round(Math.min(1, p.density / 85) * 22);
    var cTilt = Math.round(Math.min(1, p.tilt / 9) * 14);
    var total = Math.max(8, Math.min(99, cSat + cStroke + cDensity + cTilt));
    var rank = total >= 78 ? 1 : (total >= 58 ? 2 : (total >= 38 ? 4 : 7));
    var verdict = total >= 80
      ? "0.5 秒内首眼锁死！在八张温柔极简墙纸里，你的粗框撞色把视线强行拽了过来。"
      : (total >= 55
        ? "已经能被余光扫到，再加一点描边或撞色反差，就能稳拿第一落点。"
        : "太礼貌了，眼睛像滑过磨砂玻璃一样直接略过，彻底隐身在莫兰迪墙里。");
    return { total: total, rank: rank, cSat: Math.round(cSat / 42 * 100), cStroke: Math.round(cStroke / 22 * 100), cDensity: Math.round(cDensity / 22 * 100), cTilt: Math.round(cTilt / 14 * 100), verdict: verdict };
  }

  function runSalienceTest() {
    var wall = $("poster-wall");
    var ring = $("saccade-ring");
    var timerEl = $("sal-timer");
    if (!wall || !ring) return;
    if (salTimer) clearTimeout(salTimer);
    audio("shutter-click", { volume: 0.72 });

    var p = getSalParams();
    var res = computeSalience(p);
    lastSalience = { params: p, res: res };

    var slots = wall.querySelectorAll(".p-slot");
    slots.forEach(function (el) { el.classList.remove("is-winner"); });
    wall.classList.add("is-flash");
    ring.classList.remove("hidden");
    timerEl.textContent = "扫视中 · 0.0s → 0.5s";

    function moveRingTo(slotIndex) {
      var target = wall.querySelector('[data-idx="' + slotIndex + '"]');
      if (!target) return;
      var wRect = wall.parentElement.getBoundingClientRect();
      var tRect = target.getBoundingClientRect();
      ring.style.left = (tRect.left - wRect.left + tRect.width / 2) + "px";
      ring.style.top = (tRect.top - wRect.top + tRect.height / 2) + "px";
    }

    var decoyA = (yourSlot + 3) % 9;
    var decoyB = (yourSlot + 6) % 9;
    var winnerIdx = res.rank === 1 ? yourSlot : decoyB;

    moveRingTo(decoyA);
    setTimeout(function () { moveRingTo(res.rank <= 2 ? yourSlot : decoyB); }, 180);
    salTimer = setTimeout(function () {
      moveRingTo(winnerIdx);
      wall.classList.remove("is-flash");
      var winEl = wall.querySelector('[data-idx="' + winnerIdx + '"]');
      if (winEl) winEl.classList.add("is-winner");
      timerEl.textContent = "完成 · 500ms 捕获";

      $("sal-score").textContent = String(res.total);
      $("sal-rank").textContent = "眼动首落点：第 " + res.rank + " / 9 位 · 0.5 秒命中率 " + Math.min(98, res.total + 4) + "%";
      $("sal-verdict").textContent = res.verdict;
      $("b-sat").style.width = res.cSat + "%";
      $("b-stroke").style.width = res.cStroke + "%";
      $("b-density").style.width = res.cDensity + "%";
      $("b-tilt").style.width = res.cTilt + "%";
      $("sal-save").disabled = false;
    }, 500);
  }

  [slSat, slStroke, slDensity, slTilt].forEach(function (el) {
    if (el) el.addEventListener("input", renderWall);
  });
  if ($("sal-run")) $("sal-run").addEventListener("click", runSalienceTest);
  if ($("sal-shuffle")) {
    $("sal-shuffle").addEventListener("click", function () {
      yourSlot = (yourSlot + 2) % 9;
      audio("paper-rustle", { volume: 0.55 });
      renderWall();
    });
  }
  if ($("sal-save")) {
    $("sal-save").addEventListener("click", function () {
      if (!lastSalience) return;
      var lp = lastSalience.params;
      saveArchive("突围 " + lastSalience.res.total + "分", "r", "饱和 " + lp.sat + "% / 描边 " + lp.stroke + "px / 字密 " + lp.density + "% / 倾角 " + lp.tilt + "°（第 " + lastSalience.res.rank + " 位）");
      audio("wood-tap", { volume: 0.65 });
    });
  }
  renderWall();

  /* ── Chapter 02: Minimalism -> Coconut Billboard Lab ─────────────── */
  var cocoSlider = $("coco-slider");
  var oCoco = $("o-coco");

  function renderCoconut(raw) {
    var v = Math.max(0, Math.min(100, Number(raw) || 0));
    var t = v / 100;
    var poster = $("bev-poster");
    var top = $("bev-top");
    var badge = $("bev-badge");
    var can = $("bev-can");
    var canBody = can ? can.querySelector(".can-body") : null;
    var canTitle = $("can-title"), canSub = $("can-sub"), canMini = $("can-mini");
    var claims = $("bev-claims"), price = $("bev-price");
    if (!poster) return;

    var stageName = v < 30 ? "极简画廊" : (v < 72 ? "孔版印刷" : "街头椰树风");
    oCoco.textContent = v + "% · " + stageName;

    // Interpolate poster surface
    var pad = Math.round(30 - t * 22);
    var edge = Math.round(1 + t * 5);
    poster.style.padding = pad + "px";
    poster.style.border = edge + "px solid #0F0F0F";
    poster.style.background = v < 35 ? "#F8F6F0" : (v < 72 ? "#F2EFE6" : "#0F0F0F");
    poster.style.boxShadow = t > 0.35 ? (Math.round(t * 8) + "px " + Math.round(t * 8) + "px 0 " + (v > 72 ? "#F02E24" : "#0044FF")) : "none";

    top.style.fontSize = (0.64 + t * 0.3).toFixed(2) + "rem";
    top.style.padding = v > 65 ? "6px 8px" : "2px 0";
    top.style.background = v > 65 ? "#F5D82B" : "transparent";
    top.style.color = v > 65 ? "#0F0F0F" : (v > 35 ? "#0044FF" : "#7A776E");
    top.style.fontWeight = v > 35 ? "700" : "400";

    badge.style.opacity = t < 0.2 ? "0" : "1";
    badge.style.background = v > 68 ? "#F02E24" : "#0044FF";
    badge.style.color = v > 68 ? "#F5D82B" : "#F2EFE6";
    badge.style.padding = (3 + t * 4).toFixed(0) + "px " + (6 + t * 6).toFixed(0) + "px";
    badge.style.fontSize = (0.66 + t * 0.24).toFixed(2) + "rem";
    badge.style.border = edge > 2 ? "2px solid #0F0F0F" : "none";
    badge.style.transform = "rotate(" + (t * 10).toFixed(1) + "deg)";

    can.style.transform = "scale(" + (0.9 + t * 0.22).toFixed(2) + ") rotate(" + (v > 40 && v < 75 ? -3 : 0) + "deg)";
    if (canBody) {
      canBody.style.background = v < 35 ? "#ECEAE3" : (v < 72 ? "#F5D82B" : "#0044FF");
      canBody.style.color = v < 72 ? "#0F0F0F" : "#F5D82B";
      canBody.style.border = edge + "px solid #0F0F0F";
    }
    canMini.style.fontSize = (0.58 + t * 0.14).toFixed(2) + "rem";
    canTitle.style.fontSize = (1.1 + t * 0.65).toFixed(2) + "rem";
    canTitle.style.fontWeight = v > 35 ? "900" : "700";
    canSub.style.fontSize = (0.62 + t * 0.22).toFixed(2) + "rem";
    canSub.style.background = v > 70 ? "#F02E24" : "transparent";
    canSub.style.color = v > 70 ? "#fff" : "inherit";
    canSub.style.padding = v > 70 ? "2px 6px" : "0";

    var spans = claims.querySelectorAll("span");
    spans.forEach(function (sp, idx) {
      sp.style.fontSize = (0.66 + t * 0.28).toFixed(2) + "rem";
      sp.style.fontWeight = v > 35 ? "900" : "400";
      if (v < 35) {
        sp.style.background = "transparent";
        sp.style.color = "#7A776E";
        sp.style.border = "1px solid rgba(15,15,15,.15)";
      } else if (v < 72) {
        sp.style.background = idx === 1 ? "#F02E24" : "#F5D82B";
        sp.style.color = idx === 1 ? "#fff" : "#0F0F0F";
        sp.style.border = "2px solid #0F0F0F";
      } else {
        sp.style.background = idx === 0 ? "#F5D82B" : (idx === 1 ? "#F02E24" : "#0044FF");
        sp.style.color = idx === 0 ? "#0F0F0F" : "#FFFFFF";
        sp.style.border = "3px solid #F2EFE6";
      }
    });

    price.style.fontSize = (0.78 + t * 0.62).toFixed(2) + "rem";
    price.style.background = v < 35 ? "transparent" : (v < 72 ? "#0F0F0F" : "#F5D82B");
    price.style.color = v < 35 ? "#5C5B55" : (v < 72 ? "#F5D82B" : "#F02E24");
    price.style.padding = v < 35 ? "4px 0" : "6px 10px";
    price.style.border = v > 68 ? "3px solid #F02E24" : "none";

    // Metrics
    $("cm-space").textContent = Math.round(68 - t * 62) + "%";
    $("cm-clash").textContent = Math.round(8 + t * 90) + "%";
    $("cm-text").textContent = Math.round(14 + t * 68) + "%";
    $("cm-edge").textContent = edge + "px";

    var rules = [
      { broken: v >= 28, text: v >= 28 ? "已打破「60% 呼吸留白」：信息铺满画幅，十米外也能一眼读完卖点。" : "遵守「60% 呼吸留白」：画面干净体面，路过货架时容易被淹没。" },
      { broken: v >= 52, text: v >= 52 ? "已打破「三色上限与低饱和」：红黄蓝原色正面对撞，强制触发视觉警报。" : "遵守「同色系克制配色」：色调统一柔和，远距离识别力较弱。" },
      { broken: v >= 76, text: v >= 76 ? "已打破「克制字重与无描边」：黑红硬边把每个卖点焊成路牌，直接换取街边成交率。" : "遵守「轻量字重与细线框」：适合安静翻阅，在嘈杂冰柜里缺乏嗓门。" }
    ];
    $("coco-rules").innerHTML = rules.map(function (r) {
      return '<li><span class="rule-tag ' + (r.broken ? "broken" : "") + '">' + (r.broken ? "已破戒" : "守规矩") + '</span><span>' + r.text + '</span></li>';
    }).join("");
  }

  if (cocoSlider) {
    cocoSlider.addEventListener("input", function () { renderCoconut(cocoSlider.value); });
    cocoSlider.addEventListener("change", function () { audio("paper-rustle", { volume: 0.55 }); });
  }
  document.querySelectorAll("[data-coco]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var v = btn.getAttribute("data-coco");
      if (cocoSlider) cocoSlider.value = v;
      renderCoconut(v);
      audio("wood-tap", { volume: 0.6 });
    });
  });
  if ($("coco-save")) {
    $("coco-save").addEventListener("click", function () {
      var v = cocoSlider ? cocoSlider.value : "0";
      saveArchive("椰树滑块 " + v + "%", "", "留白 " + $("cm-space").textContent + " · 撞色 " + $("cm-clash").textContent + " · 描边 " + $("cm-edge").textContent);
      audio("wood-tap", { volume: 0.65 });
    });
  }
  renderCoconut(0);

  /* ── Chapter 03: True Brutalism vs Chaotic Ugly Lab ──────────────── */
  var SCENES = {
    ticket: {
      name: "演出购票",
      goodTime: "0.8s",
      badTime: "4.6s",
      goodHtml: '<div class="g-kicker"><span>LIVE · 016</span><span>12/24 20:00</span></div>'
        + '<h3 class="g-h1">午夜孔版展</h3>'
        + '<div class="g-meta"><span>地点 · 东四胡同 14 号</span><span>余票 · 18 张</span></div>'
        + '<div class="g-cta"><span>立即购票 →</span><span>¥40</span></div>',
      badHtml: '<div class="b-row"><span class="b-shout">余票18张!!</span><span class="b-box">东四胡同14号</span></div>'
        + '<div class="b-row"><span class="b-noise">12/24 20:00 午夜孔版展</span></div>'
        + '<div class="b-row"><span class="b-box">¥40 全场通票</span><span class="b-shout">LIVE 016</span></div>'
        + '<span class="b-buried">[点这里购票]</span>'
    },
    classified: {
      name: "二手公告",
      goodTime: "0.6s",
      badTime: "4.1s",
      goodHtml: '<div class="g-kicker"><span>BIKE · BEIJING</span><span>TODAY 14:20</span></div>'
        + '<h3 class="g-h1">捷安特通勤公路车</h3>'
        + '<div class="g-meta"><span>成色 · 九成新</span><span>自提 · 朝阳门</span></div>'
        + '<div class="g-cta"><span>联系卖家 →</span><span>¥1,250</span></div>',
      badHtml: '<div class="b-row"><span class="b-box">朝阳门自提</span><span class="b-noise">TODAY 14:20</span></div>'
        + '<div class="b-row"><span class="b-shout">¥1,250 急出!!</span><span class="b-box">九成新</span></div>'
        + '<div class="b-row"><span class="b-noise">捷安特通勤公路车</span></div>'
        + '<span class="b-buried">点此查看卖家电话</span>'
    },
    market: {
      name: "实时行情",
      goodTime: "0.7s",
      badTime: "5.2s",
      goodHtml: '<div class="g-kicker"><span>NVDA · NASDAQ</span><span>REALTIME</span></div>'
        + '<h3 class="g-h1">138.42 USD</h3>'
        + '<div class="g-meta"><span>涨跌 · +4.18%</span><span>成交 · 48.2M</span></div>'
        + '<div class="g-cta"><span>立即下单 →</span><span>BUY / SELL</span></div>',
      badHtml: '<div class="b-row"><span class="b-shout">48.2M 成交</span><span class="b-box">NASDAQ</span></div>'
        + '<div class="b-row"><span class="b-noise">NVDA +4.18% 暴涨</span></div>'
        + '<div class="b-row"><span class="b-box">138.42 USD</span><span class="b-shout">REALTIME</span></div>'
        + '<span class="b-buried">下单入口 →</span>'
    }
  };
  var activeScene = "ticket";

  function renderBrutalScene(key) {
    activeScene = key;
    var s = SCENES[key] || SCENES.ticket;
    $("canvas-good").innerHTML = s.goodHtml;
    $("canvas-bad").innerHTML = s.badHtml;
    $("bt-good-time").textContent = s.goodTime;
    $("bt-bad-time").textContent = s.badTime;
    document.querySelectorAll("[data-scene]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-scene") === key);
    });
  }
  document.querySelectorAll("[data-scene]").forEach(function (b) {
    b.addEventListener("click", function () {
      renderBrutalScene(b.getAttribute("data-scene"));
      audio("paper-rustle", { volume: 0.55 });
    });
  });
  var xrayBtn = $("xray-toggle");
  if (xrayBtn) {
    xrayBtn.addEventListener("click", function () {
      var pair = $("brutal-pair");
      var on = pair.classList.toggle("xray-on");
      xrayBtn.setAttribute("aria-pressed", on ? "true" : "false");
      xrayBtn.textContent = on ? "关闭信息动线透视" : "开启信息动线透视";
      $("brutal-note").textContent = on
        ? "蓝线 1→2→3→4 直达行动按钮，红线则在互相抢话的字块里反复打转。"
        : "点击透视按钮，直接查看视线在两个粗糙界面里的真实路径。";
      audio("shutter-click", { volume: 0.7 });
    });
  }
  if ($("brutal-save")) {
    $("brutal-save").addEventListener("click", function () {
      var s = SCENES[activeScene];
      saveArchive("粗野透视", "c", s.name + "：真粗野 " + s.goodTime + " 直达 CTA vs 瞎胡闹 " + s.badTime + " 迷路");
      audio("wood-tap", { volume: 0.65 });
    });
  }
  renderBrutalScene("ticket");

  /* ── Chapter 04: Anti-Design Case Archive ────────────────────────── */
  var CASES = {
    craigslist: {
      meta: "CASE 01 · 1995 — PRESENT · WEB UTILITY",
      title: "Craigslist · 拒绝改版三十年的纯蓝超链接",
      desc: "没有圆角卡片，没有大图瀑布流，甚至没有一条多余装饰线。它把网页压回纯文本目录，换来毫秒级加载和零学习成本的分类检索。",
      pills: ["0.1s 极速加载", "纯蓝默认链接", "信息密度优先"],
      source: "参考视角：Reyner Banham《The New Brutalism》(1966) 诚实结构原则",
      svg: '<svg viewBox="0 0 360 220" role="img" aria-label="Craigslist 极简纯文本多栏列表示意">'
        + '<rect width="360" height="220" fill="#F2EFE6"/>'
        + '<rect x="14" y="14" width="332" height="26" fill="#E5E1D4" stroke="#0F0F0F" stroke-width="1.5"/>'
        + '<text x="24" y="31" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#0044FF">craigslist &gt; san francisco bay area</text>'
        + '<g font-family="JetBrains Mono,monospace" font-size="10" fill="#0044FF" text-decoration="underline">'
        + '<text x="20" y="64" font-weight="700" fill="#0F0F0F" text-decoration="none">community</text>'
        + '<text x="20" y="84">activities</text><text x="20" y="102">artists</text><text x="20" y="120">musicians</text><text x="20" y="138">volunteers</text>'
        + '<text x="135" y="64" font-weight="700" fill="#0F0F0F" text-decoration="none">housing</text>'
        + '<text x="135" y="84">apts / housing</text><text x="135" y="102">rooms / shared</text><text x="135" y="120">sublets</text><text x="135" y="138">parking</text>'
        + '<text x="255" y="64" font-weight="700" fill="#0F0F0F" text-decoration="none">for sale</text>'
        + '<text x="255" y="84">bicycles</text><text x="255" y="102">books</text><text x="255" y="120">electronics</text><text x="255" y="138">free stuff</text>'
        + '</g>'
        + '<rect x="14" y="164" width="332" height="40" fill="#F5D82B" stroke="#0F0F0F" stroke-width="2"/>'
        + '<text x="24" y="188" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#0F0F0F">ZERO ORNAMENT · 12KB HTML · 100% SCAN SPEED</text>'
        + '</svg>'
    },
    bloomberg: {
      meta: "CASE 02 · 1981 — PRESENT · FINANCIAL TERMINAL",
      title: "Bloomberg Terminal · 每年两万美元的黑底琥珀屏",
      desc: "消费级审美会觉得它密密麻麻像上世纪电报机，交易员却离不开它。高对比黑底琥珀字让上百条实时报价在单屏共存，少翻一次页就可能多赚一笔。",
      pills: ["极致屏效密度", "琥珀高对比", "键盘肌肉记忆"],
      source: "参考视角：高密度专业界面的人因工程与功能诚实性",
      svg: '<svg viewBox="0 0 360 220" role="img" aria-label="彭博终端黑底琥珀高密度行情屏示意">'
        + '<rect width="360" height="220" fill="#0F0F0F"/>'
        + '<rect x="10" y="10" width="340" height="24" fill="#0044FF"/>'
        + '<text x="18" y="26" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#F5D82B">TOP &lt;GO&gt;  EQUITY MONITOR  LIVE FEED</text>'
        + '<g font-family="JetBrains Mono,monospace" font-size="10">'
        + '<text x="16" y="56" fill="#F5D82B">AAPL US   228.40   +1.42%   VOL 31.2M</text>'
        + '<text x="16" y="76" fill="#4ADE80">NVDA US   138.42   +4.18%   VOL 48.2M</text>'
        + '<text x="16" y="96" fill="#F02E24">TSLA US   241.10   -2.05%   VOL 62.9M</text>'
        + '<text x="16" y="116" fill="#F5D82B">US10Y      4.218   +0.04%   YLD CURVE</text>'
        + '</g>'
        + '<polyline points="16,184 58,172 96,178 142,150 190,158 244,132 302,140 344,118" fill="none" stroke="#F5D82B" stroke-width="2.5"/>'
        + '<line x1="16" y1="196" x2="344" y2="196" stroke="#F02E24" stroke-width="1.5" stroke-dasharray="4 3"/>'
        + '</svg>'
    },
    raygun: {
      meta: "CASE 03 · 1992 — 1995 · DAVID CARSON",
      title: "Ray Gun 杂志 · 把整篇专访排成乱码符号",
      desc: "大卫·卡尔森曾把一篇觉得无聊的专访直接换成 Zapf Dingbats 符号字体印刷。他撕碎瑞士网格，证明情绪沟通和规矩易读是两回事。",
      pills: ["反瑞士网格", "情绪大于易读", "垃圾摇滚排版"],
      source: "一手文献：David Carson & Lewis Blackwell《The End of Print》(1995)",
      svg: '<svg viewBox="0 0 360 220" role="img" aria-label="Ray Gun 反网格倾斜拼贴排版示意">'
        + '<rect width="360" height="220" fill="#F2EFE6"/>'
        + '<rect x="18" y="20" width="160" height="84" fill="#0F0F0F" transform="rotate(-4 98 62)"/>'
        + '<text x="30" y="76" font-family="Syne,sans-serif" font-size="38" font-weight="800" fill="#F5D82B" transform="rotate(-4 98 62)">RAYGUN</text>'
        + '<rect x="170" y="64" width="170" height="58" fill="#F02E24" transform="rotate(5 255 93)"/>'
        + '<text x="184" y="100" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700" fill="#F2EFE6" transform="rotate(5 255 93)">DON&apos;T MISTAKE</text>'
        + '<text x="26" y="152" font-family="Noto Serif SC,serif" font-size="18" font-weight="900" fill="#0044FF">LEGIBILITY ≠ COMMUNICATION</text>'
        + '<line x1="20" y1="176" x2="340" y2="168" stroke="#0F0F0F" stroke-width="4"/>'
        + '<text x="24" y="200" font-family="JetBrains Mono,monospace" font-size="10" fill="#0F0F0F">ISSUE 19 · BROKEN GRID · ZERO APOLOGY</text>'
        + '</svg>'
    },
    vegas: {
      meta: "CASE 04 · 1972 · VENTURI, SCOTT BROWN & IZENOUR",
      title: "拉斯维加斯大道 · 为时速八十公里设计的巨型招牌",
      desc: "现代主义建筑师曾鄙视拉斯维加斯的霓虹灯箱太俗气。文丘里带学生实地测绘后指出，在宽阔公路的高速车流里，巨型符号招牌比克制的建筑立面更诚实有效。",
      pills: ["装饰棚屋", "高速可读性", "通俗商业美学"],
      source: "一手文献：Robert Venturi 等《Learning from Las Vegas》(1972)",
      svg: '<svg viewBox="0 0 360 220" role="img" aria-label="拉斯维加斯公路巨型招牌与建筑比例示意">'
        + '<rect width="360" height="220" fill="#0F0F0F"/>'
        + '<polygon points="0,220 140,148 220,148 360,220" fill="#2A2926"/>'
        + '<line x1="180" y1="150" x2="180" y2="220" stroke="#F5D82B" stroke-width="3" stroke-dasharray="10 8"/>'
        + '<rect x="52" y="114" width="90" height="44" fill="#5C5B55" stroke="#F2EFE6" stroke-width="1.5"/>'
        + '<text x="64" y="140" font-family="JetBrains Mono,monospace" font-size="9" fill="#F2EFE6">SHED 建筑</text>'
        + '<line x1="252" y1="154" x2="252" y2="96" stroke="#F2EFE6" stroke-width="5"/>'
        + '<rect x="172" y="22" width="160" height="78" fill="#F02E24" stroke="#F5D82B" stroke-width="4"/>'
        + '<text x="190" y="66" font-family="Syne,sans-serif" font-size="24" font-weight="800" fill="#F5D82B">BIG SIGN</text>'
        + '<text x="190" y="88" font-family="JetBrains Mono,monospace" font-size="10" fill="#F2EFE6">80 KM/H LEGIBILITY</text>'
        + '</svg>'
    }
  };

  function renderCase(key) {
    var c = CASES[key] || CASES.craigslist;
    $("case-visual").innerHTML = c.svg;
    $("case-meta").textContent = c.meta;
    $("case-title").textContent = c.title;
    $("case-desc").textContent = c.desc;
    $("case-pills").innerHTML = c.pills.map(function (p) { return "<span>" + p + "</span>"; }).join("");
    $("case-source").textContent = c.source;
    document.querySelectorAll(".case-tab").forEach(function (tab) {
      var on = tab.getAttribute("data-case") === key;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  document.querySelectorAll(".case-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      renderCase(tab.getAttribute("data-case"));
      audio("paper-rustle", { volume: 0.6 });
    });
  });
  renderCase("craigslist");
})();
