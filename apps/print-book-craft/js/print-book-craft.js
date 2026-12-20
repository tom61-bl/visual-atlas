(function () {
  "use strict";

  var STORE_KEY = "va_print_book_craft_archive_v1";
  var NS = "http://www.w3.org/2000/svg";

  function $(id) { return document.getElementById(id); }
  function sfx(key, opts) {
    if (window.VisualAtlasAudio && typeof window.VisualAtlasAudio.play === "function") {
      window.VisualAtlasAudio.play(key, opts);
    }
  }
  function el(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    }
    if (text != null) n.textContent = text;
    return n;
  }

  /* =========================================================
     Archive (localStorage)
     ========================================================= */
  function readArchive() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }
  function saveArchive(kind, text) {
    var items = readArchive();
    var now = new Date();
    var stamp = String(now.getMonth() + 1).padStart(2, "0") + "-" +
      String(now.getDate()).padStart(2, "0") + " " +
      String(now.getHours()).padStart(2, "0") + ":" +
      String(now.getMinutes()).padStart(2, "0");
    items.unshift({ kind: kind, text: text, time: stamp });
    if (items.length > 24) items.length = 24;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(items)); } catch (_) {}
    renderArchive();
  }
  function renderArchive() {
    var list = $("arch-list");
    if (!list) return;
    var items = readArchive();
    list.innerHTML = "";
    if (!items.length) {
      var empty = document.createElement("li");
      empty.className = "arch-empty";
      empty.textContent = "台账还是空的，先去装帧工坊或比例仪里收录一条参数吧。";
      list.appendChild(empty);
      return;
    }
    items.forEach(function (it) {
      var li = document.createElement("li");
      var tag = document.createElement("span");
      tag.className = "tag" + (it.kind === "印章" ? " red" : (it.kind === "版心" ? " gold" : ""));
      tag.textContent = it.kind;
      var body = document.createElement("span");
      body.textContent = it.text;
      var tm = document.createElement("time");
      tm.textContent = it.time;
      li.appendChild(tag);
      li.appendChild(body);
      li.appendChild(tm);
      list.appendChild(li);
    });
  }

  /* =========================================================
     01. Playable Mini-Game: Bookbinder's Workshop
     ========================================================= */
  var BRIEFS = [
    {
      id: "cookbook",
      short: "厨房菜谱",
      title: "委托 01 · 厨房家常菜谱",
      pages: 220,
      desc: "主妇做菜时要把书直接摊在案板上看火候，腾不出手一直按着书页，油手翻阅也要够挺括。",
      tags: ["220 页", "必须 180° 平摊", "菜图清晰不透"],
      check: function (c) {
        if (c.bind !== "smyth") return { ok: false, msg: "案板翻菜谱需要双手解放，无线胶装会弹回，精装也难以完全平贴，改用裸脊锁线试试。" };
        if (c.trim === "pocket") return { ok: false, msg: "口袋本太小，站在灶台前看不清步骤图，换常规 16开或大图册更从容。" };
        if (c.gsm === "70") return { ok: false, msg: "70g 轻型纸太薄易透图，油手翻阅也容易起皱，换 100g 或 120g 纸更耐造。" };
        return { ok: true, msg: "验收通过！裸脊锁线稳稳摊平在案板上，纸张挺括不透图，边炒菜边瞄一眼就够。" };
      }
    },
    {
      id: "poetry",
      short: "口袋诗集",
      title: "委托 02 · 牛仔裤口袋诗集",
      pages: 112,
      desc: "诗人希望读者随手塞进牛仔裤后袋，去公园长椅上掏出来就能读，绝对不能沉甸甸或硬邦邦。",
      tags: ["112 页", "塞进后袋", "轻巧耐折"],
      check: function (c) {
        if (c.trim !== "pocket") return { ok: false, msg: "这个开本塞不进牛仔裤口袋，先切回口袋 A6 开本。" };
        if (c.bind === "hardcover") return { ok: false, msg: "精装硬壳塞进后袋会硌人，还会压坏书角，换软封无线胶装或裸脊锁线。" };
        if (c.gsm === "120") return { ok: false, msg: "120g 哑粉纸偏重又滑手，诗集配 70g 轻型纸或 100g 道林纸更轻盈温润。" };
        return { ok: true, msg: "验收通过！A6 口袋尺寸加上轻盈软封，揣在身上几乎忘了重量。" };
      }
    },
    {
      id: "botanical",
      short: "植物图志",
      title: "委托 03 · 百年植物标本图志",
      pages: 320,
      desc: "植物园准备将这部精细铜版插画典藏一百年，画面细节极密，绝不能透出背面文字，书脊要经得起世代翻阅。",
      tags: ["320 页", "典藏百年", "插画零透字"],
      check: function (c) {
        if (c.bind !== "hardcover") return { ok: false, msg: "百年典藏需要硬壳护封与圆脊结构承重，选精装圆脊才能保护三百多页重书芯。" };
        if (c.gsm !== "120") return { ok: false, msg: "精细植物插画对遮盖力和显色要求极高，必须用 120g 哑粉纸才能压住透字。" };
        if (c.trim === "pocket") return { ok: false, msg: "口袋开本会挤碎植物标本的精细脉络，选常规 16开或大图册更合适。" };
        return { ok: true, msg: "验收通过！精装圆脊托住厚重书芯，120g 哑粉纸把每一根叶脉都印得清澈利落。" };
      }
    },
    {
      id: "subway",
      short: "通勤平装",
      title: "委托 04 · 地铁通勤平装小说",
      pages: 280,
      desc: "早高峰挤地铁时单手握持不能压手腕，出版社也把定价卡得很紧，必须控制好装订成本。",
      tags: ["280 页", "单手握持", "低预算定价"],
      check: function (c) {
        if (c.bind !== "perfect") return { ok: false, msg: "锁线与精装会大幅推高单册工费，大众通勤平装用无线胶装才能守住亲民定价。" };
        if (c.trim === "large") return { ok: false, msg: "大图册在地铁里根本无法单手托住，换口袋本或常规 16开才轻便。" };
        if (c.gsm !== "70") return { ok: false, msg: "280 页用高克重纸会压得手腕发酸，换 70g 轻型纸立刻轻掉近一半。" };
        return { ok: true, msg: "验收通过！70g 轻型纸配无线胶装，整本轻盈好拿，定价也能让通勤读者顺手买单。" };
      }
    }
  ];

  var TRIM_SPEC = {
    pocket: { area: 0.105 * 0.148, w: 105, h: 148, label: "口袋 A6" },
    standard: { area: 0.170 * 0.240, w: 170, h: 240, label: "常规 16开" },
    large: { area: 0.210 * 0.285, w: 210, h: 285, label: "大图册" }
  };
  var GSM_SPEC = {
    "70": { gsm: 70, bulk: 1.52, label: "70g 轻型纸" },
    "100": { gsm: 100, bulk: 1.22, label: "100g 道林纸" },
    "120": { gsm: 120, bulk: 0.96, label: "120g 哑粉纸" }
  };
  var BIND_SPEC = {
    perfect: { angle: 122, coverMm: 0.6, coverWeight: 35, label: "无线胶装" },
    smyth: { angle: 180, coverMm: 0.8, coverWeight: 42, label: "裸脊锁线" },
    hardcover: { angle: 158, coverMm: 5.2, coverWeight: 190, label: "精装圆脊" }
  };

  var wsState = {
    idx: 0,
    choice: { trim: "standard", gsm: "100", bind: "smyth" },
    passed: {},
    stampAwarded: false
  };

  function calcBookMetrics(brief, choice) {
    var t = TRIM_SPEC[choice.trim];
    var g = GSM_SPEC[choice.gsm];
    var b = BIND_SPEC[choice.bind];
    var sheets = brief.pages / 2;
    var spine = (sheets * g.gsm * g.bulk) / 1000 + b.coverMm;
    var weight = Math.round(sheets * t.area * g.gsm + b.coverWeight * (t.area / 0.04));
    return {
      angle: b.angle,
      spine: spine.toFixed(1),
      weight: weight
    };
  }

  function renderWorkshopTabs() {
    var wrap = $("ws-tabs");
    if (!wrap) return;
    wrap.innerHTML = "";
    BRIEFS.forEach(function (b, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "brief-tab" + (i === wsState.idx ? " is-current" : "") + (wsState.passed[b.id] ? " is-passed" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", i === wsState.idx ? "true" : "false");
      btn.innerHTML = "<span class=\"b-mark\">" + (wsState.passed[b.id] ? "已通过" : ("委托 0" + (i + 1))) + "</span><strong>" + b.short + "</strong>";
      btn.addEventListener("click", function () {
        wsState.idx = i;
        sfx("paper-rustle", { volume: 0.5 });
        renderWorkshop();
      });
      wrap.appendChild(btn);
    });
  }

  function renderWorkshopSVG(brief, choice, m) {
    var svg = $("ws-svg");
    if (!svg) return;
    svg.innerHTML = "";

    svg.appendChild(el("rect", { width: 400, height: 245, fill: "#12100E" }));
    // Desk surface
    svg.appendChild(el("line", { x1: 24, y1: 196, x2: 376, y2: 196, stroke: "#B59452", "stroke-opacity": 0.45, "stroke-width": 1.5 }));

    var cx = 200;
    var cy = 190;
    var halfW = choice.trim === "pocket" ? 78 : (choice.trim === "standard" ? 115 : 142);
    var spinePx = Math.max(8, Math.min(34, parseFloat(m.spine) * 1.05));
    var lift = choice.bind === "smyth" ? 4 : (choice.bind === "hardcover" ? 26 : 56);

    // Cover & Spine
    if (choice.bind === "hardcover") {
      svg.appendChild(el("path", {
        d: "M " + (cx - halfW - 6) + " " + (cy - 4) + " L " + (cx - spinePx / 2) + " " + (cy - 4) +
           " Q " + cx + " " + (cy + 14) + " " + (cx + spinePx / 2) + " " + (cy - 4) +
           " L " + (cx + halfW + 6) + " " + (cy - 4),
        fill: "none", stroke: "#B8352A", "stroke-width": 6, "stroke-linecap": "round"
      }));
    } else if (choice.bind === "smyth") {
      svg.appendChild(el("path", {
        d: "M " + (cx - halfW) + " " + (cy - 2) + " L " + (cx - spinePx / 2) + " " + (cy - 2) +
           " Q " + cx + " " + (cy - 12) + " " + (cx + spinePx / 2) + " " + (cy - 2) +
           " L " + (cx + halfW) + " " + (cy - 2),
        fill: "none", stroke: "#B59452", "stroke-width": 3
      }));
      // Thread stitches
      [-8, -2.5, 2.5, 8].forEach(function (dx) {
        svg.appendChild(el("circle", { cx: cx + dx, cy: cy - 6, r: 2.2, fill: "#B8352A" }));
      });
    } else {
      // Perfect bound rigid glue block
      svg.appendChild(el("rect", {
        x: cx - spinePx / 2, y: cy - 8, width: spinePx, height: 10, rx: 1,
        fill: "#7D766B"
      }));
      svg.appendChild(el("line", { x1: cx - halfW, y1: cy - 2, x2: cx - spinePx / 2, y2: cy - 2, stroke: "#7D766B", "stroke-width": 2.5 }));
      svg.appendChild(el("line", { x1: cx + spinePx / 2, y1: cy - 2, x2: cx + halfW, y2: cy - 2, stroke: "#7D766B", "stroke-width": 2.5 }));
    }

    // Page stacks (left & right)
    var layers = choice.gsm === "70" ? 5 : (choice.gsm === "100" ? 6 : 7);
    for (var i = 0; i < layers; i++) {
      var t = i / (layers - 1);
      var yOff = 6 + i * 4.5;
      var curveLift = lift * (0.35 + t * 0.65);
      var tipLift = choice.bind === "perfect" ? (22 + t * 34) : (choice.bind === "hardcover" ? (6 + t * 14) : (2 + t * 4));
      var pL = "M " + (cx - 2) + " " + (cy - yOff) +
        " Q " + (cx - halfW * 0.48) + " " + (cy - yOff - curveLift) +
        " " + (cx - halfW + i * 2) + " " + (cy - yOff - tipLift);
      var pR = "M " + (cx + 2) + " " + (cy - yOff) +
        " Q " + (cx + halfW * 0.48) + " " + (cy - yOff - curveLift) +
        " " + (cx + halfW - i * 2) + " " + (cy - yOff - tipLift);
      svg.appendChild(el("path", { d: pL, fill: "none", stroke: "#F5F0E4", "stroke-width": 1.6, "stroke-opacity": 0.45 + t * 0.5 }));
      svg.appendChild(el("path", { d: pR, fill: "none", stroke: "#F5F0E4", "stroke-width": 1.6, "stroke-opacity": 0.45 + t * 0.5 }));
    }

    // Angle arc indicator
    svg.appendChild(el("text", { x: 24, y: 32, fill: "#B59452", "font-family": "JetBrains Mono,monospace", "font-size": 11 },
      TRIM_SPEC[choice.trim].label + " · " + GSM_SPEC[choice.gsm].label + " · " + BIND_SPEC[choice.bind].label));
    svg.appendChild(el("text", { x: 24, y: 50, fill: "#ACA495", "font-family": "JetBrains Mono,monospace", "font-size": 10 },
      brief.pages + "p  |  SPINE " + m.spine + "mm  |  ANGLE " + m.angle + "°"));
  }

  function renderWorkshop() {
    var brief = BRIEFS[wsState.idx];
    renderWorkshopTabs();
    $("ws-title").textContent = brief.title;
    $("ws-desc").textContent = brief.desc;
    var tags = $("ws-tags");
    tags.innerHTML = "";
    brief.tags.forEach(function (t) {
      var sp = document.createElement("span");
      sp.textContent = t;
      tags.appendChild(sp);
    });

    ["trim", "gsm", "bind"].forEach(function (key) {
      var group = $("ws-" + key);
      if (!group) return;
      Array.prototype.forEach.call(group.querySelectorAll(".choice-btn"), function (b) {
        b.classList.toggle("is-selected", b.getAttribute("data-val") === wsState.choice[key]);
      });
    });

    var m = calcBookMetrics(brief, wsState.choice);
    $("ws-m-angle").textContent = m.angle + "°";
    $("ws-m-spine").textContent = m.spine + " mm";
    $("ws-m-weight").textContent = m.weight + " g";
    renderWorkshopSVG(brief, wsState.choice, m);

    var passCount = Object.keys(wsState.passed).length;
    if (passCount === BRIEFS.length) {
      $("ws-master").classList.remove("hidden");
    }
  }

  function initWorkshop() {
    ["trim", "gsm", "bind"].forEach(function (key) {
      var group = $("ws-" + key);
      if (!group) return;
      group.addEventListener("click", function (e) {
        var btn = e.target.closest(".choice-btn");
        if (!btn) return;
        wsState.choice[key] = btn.getAttribute("data-val");
        sfx(key === "bind" ? "wood-tap" : "paper-rustle", { volume: 0.55 });
        renderWorkshop();
      });
    });

    $("ws-submit").addEventListener("click", function () {
      var brief = BRIEFS[wsState.idx];
      var res = brief.check(wsState.choice);
      var st = $("ws-status");
      st.textContent = res.msg;
      st.className = "status " + (res.ok ? "is-pass" : "is-fail");
      if (res.ok) {
        wsState.passed[brief.id] = true;
        sfx("ceramic-clink", { volume: 0.72 });
        var passCount = Object.keys(wsState.passed).length;
        if (passCount === BRIEFS.length && !wsState.stampAwarded) {
          wsState.stampAwarded = true;
          saveArchive("印章", "通关装帧工坊全部 4 份委托，获授「首席装帧师」印章");
        }
        renderWorkshop();
      } else {
        sfx("wood-tap", { volume: 0.6 });
      }
    });

    $("ws-next").addEventListener("click", function () {
      wsState.idx = (wsState.idx + 1) % BRIEFS.length;
      $("ws-status").textContent = "调整三项工艺参数，观察右侧实时剖面。";
      $("ws-status").className = "status";
      sfx("paper-rustle", { volume: 0.5 });
      renderWorkshop();
    });

    renderWorkshop();
  }

  /* =========================================================
     02. Lab 1: Lay-Flat Simulator (Perfect vs Smyth-Sewn)
     ========================================================= */
  var lfAnimId = 0;

  function drawLayFlat(svgId, angle, isSmyth) {
    var svg = $(svgId);
    if (!svg) return;
    svg.innerHTML = "";
    svg.appendChild(el("rect", { width: 340, height: 165, fill: "#FCF9F2" }));
    svg.appendChild(el("line", { x1: 16, y1: 138, x2: 324, y2: 138, stroke: "#191715", "stroke-opacity": 0.25, "stroke-width": 1.5 }));

    var cx = 170;
    var cy = 132;
    var rad = ((180 - angle) / 2) * (Math.PI / 180);
    var len = 122;
    var dx = Math.cos(rad) * len;
    var dy = Math.sin(rad) * len;

    // Spine base
    if (isSmyth) {
      svg.appendChild(el("path", {
        d: "M " + (cx - 12) + " " + cy + " Q " + cx + " " + (cy - 10) + " " + (cx + 12) + " " + cy,
        fill: "none", stroke: "#B59452", "stroke-width": 3
      }));
      [-6, 0, 6].forEach(function (ox) {
        svg.appendChild(el("circle", { cx: cx + ox, cy: cy - 4, r: 2, fill: "#B8352A" }));
      });
    } else {
      svg.appendChild(el("rect", { x: cx - 9, y: cy - 6, width: 18, height: 9, fill: "#191715" }));
    }

    // Pages curving from spine
    var arch = isSmyth ? 4 : Math.max(8, (180 - angle) * 0.42);
    for (var i = 0; i < 5; i++) {
      var off = i * 3.8;
      var cLx = cx - dx * 0.45;
      var cLy = cy - off - dy * 0.55 - arch;
      var eLx = cx - dx;
      var eLy = cy - off - dy;
      var cRx = cx + dx * 0.45;
      var cRy = cy - off - dy * 0.55 - arch;
      var eRx = cx + dx;
      var eRy = cy - off - dy;
      svg.appendChild(el("path", {
        d: "M " + (cx - 2) + " " + (cy - off) + " Q " + cLx.toFixed(1) + " " + cLy.toFixed(1) + " " + eLx.toFixed(1) + " " + eLy.toFixed(1),
        fill: "none", stroke: isSmyth ? "#234766" : "#B8352A", "stroke-width": 1.5, "stroke-opacity": 0.4 + i * 0.14
      }));
      svg.appendChild(el("path", {
        d: "M " + (cx + 2) + " " + (cy - off) + " Q " + cRx.toFixed(1) + " " + cRy.toFixed(1) + " " + eRx.toFixed(1) + " " + eRy.toFixed(1),
        fill: "none", stroke: isSmyth ? "#234766" : "#B8352A", "stroke-width": 1.5, "stroke-opacity": 0.4 + i * 0.14
      }));
    }

    // Angle readout label
    svg.appendChild(el("text", { x: 16, y: 24, fill: "#5E584F", "font-family": "JetBrains Mono,monospace", "font-size": 10 },
      isSmyth ? "SMYTH-SEWN · ZERO SPRINGBACK" : "HOT-MELT GLUE · GUTTER TENSION"));
  }

  function updateLayFlat(force) {
    $("lf-force-out").textContent = Math.round(force) + "%";
    var perfectAng = Math.round(68 + force * 0.88); // max ~156 deg even at 100%
    var smythAng = Math.round(142 + Math.min(100, force * 1.45) * 0.38);
    if (smythAng > 180) smythAng = 180;

    $("lf-ang-p").textContent = perfectAng + "°";
    $("lf-ang-s").textContent = smythAng + "°";

    drawLayFlat("lf-svg-p", perfectAng, false);
    drawLayFlat("lf-svg-s", smythAng, true);

    // Gutter swallow visualization
    var swallow = Math.max(10, Math.round((180 - perfectAng) * 0.72));
    $("lf-shad-p").style.width = swallow + "px";
    var skew = ((180 - perfectAng) / 110) * 14;
    $("lf-txt-pl").style.transform = "translateX(" + (skew * 0.55).toFixed(1) + "px) scaleX(" + (1 - skew * 0.012).toFixed(3) + ")";
    $("lf-txt-pr").style.transform = "translateX(" + (-skew * 0.55).toFixed(1) + "px) scaleX(" + (1 - skew * 0.012).toFixed(3) + ")";

    var sShadow = Math.max(6, Math.round((180 - smythAng) * 0.4));
    $("lf-shad-s").style.width = sShadow + "px";

    $("lf-read-p").textContent = perfectAng < 115
      ? "订口呈深 V 字形，内侧约 2 至 3 个字被弯折吞进阴影。"
      : (perfectAng < 145 ? "单手用力压着勉强可读，一旦松手会立刻弹回。" : "接近热熔胶极限，再往下压书脊就会裂出白痕。");
    $("lf-read-s").textContent = smythAng >= 176
      ? "180° 平贴桌面，订口零吃字，松手后依旧保持水平。"
      : "只需轻拨即可自然舒展，书脊麻线无撕裂风险。";
  }

  function initLayFlat() {
    var slider = $("lf-force");
    if (!slider) return;
    slider.addEventListener("input", function () {
      if (lfAnimId) { cancelAnimationFrame(lfAnimId); lfAnimId = 0; }
      updateLayFlat(Number(slider.value));
    });
    slider.addEventListener("change", function () { sfx("paper-rustle", { volume: 0.45 }); });

    [["lf-p1", 25], ["lf-p2", 65], ["lf-p3", 100]].forEach(function (pair) {
      $(pair[0]).addEventListener("click", function () {
        if (lfAnimId) { cancelAnimationFrame(lfAnimId); lfAnimId = 0; }
        slider.value = String(pair[1]);
        updateLayFlat(pair[1]);
        sfx("paper-rustle", { volume: 0.5 });
      });
    });

    $("lf-release").addEventListener("click", function () {
      sfx("wood-tap", { volume: 0.55 });
      var start = Number(slider.value);
      var target = 22;
      var t0 = performance.now();
      function step(now) {
        var p = Math.min(1, (now - t0) / 520);
        // Springback curve for perfect binding while Smyth stays flat
        var eased = 1 - Math.pow(1 - p, 3);
        var cur = start + (target - start) * eased;
        slider.value = String(Math.round(cur));
        var perfectAng = Math.round(68 + cur * 0.88);
        $("lf-force-out").textContent = "已松手 (胶装回弹)";
        $("lf-ang-p").textContent = perfectAng + "°";
        $("lf-ang-s").textContent = "180°";
        drawLayFlat("lf-svg-p", perfectAng, false);
        drawLayFlat("lf-svg-s", 180, true);
        $("lf-shad-p").style.width = Math.max(10, Math.round((180 - perfectAng) * 0.72)) + "px";
        $("lf-shad-s").style.width = "6px";
        $("lf-read-p").textContent = "松手后热熔胶立刻弹回 " + perfectAng + "°，必须重物压住才能继续读。";
        $("lf-read-s").textContent = "松手后稳稳停在 180°，麻线书帖毫无回弹。";
        if (p < 1) lfAnimId = requestAnimationFrame(step);
        else lfAnimId = 0;
      }
      if (lfAnimId) cancelAnimationFrame(lfAnimId);
      lfAnimId = requestAnimationFrame(step);
    });

    $("lf-save").addEventListener("click", function () {
      saveArchive("平摊", "力度 " + slider.value + "% 下胶装 " + $("lf-ang-p").textContent + " vs 裸脊锁线 " + $("lf-ang-s").textContent);
      sfx("ceramic-clink", { volume: 0.55 });
    });

    updateLayFlat(65);
  }

  /* =========================================================
     03. Lab 2: Margins & Villard de Honnecourt Canon
     ========================================================= */
  var mgState = { canon: true, thumb: true };

  function updateMargins() {
    var mIn = Number($("mg-in").value);
    var mTop = Number($("mg-top").value);
    var mOut = Number($("mg-out").value);
    var mBot = Number($("mg-bot").value);

    $("mg-in-o").textContent = mIn + " mm";
    $("mg-top-o").textContent = mTop + " mm";
    $("mg-out-o").textContent = mOut + " mm";
    $("mg-bot-o").textContent = mBot + " mm";

    var svg = $("mg-svg");
    svg.innerHTML = "";

    // Double page spread geometry: each page 144 x 216 mm (2:3 classical ratio)
    var pw = 180, ph = 270;
    var ox = 60, oy = 25;
    var scale = pw / 144; // 1.25 px per mm

    // Spread backdrop
    svg.appendChild(el("rect", { width: 480, height: 320, fill: "#12100E" }));
    // Left & Right pages
    svg.appendChild(el("rect", { x: ox, y: oy, width: pw, height: ph, fill: "#F5F0E4", stroke: "#191715", "stroke-width": 1 }));
    svg.appendChild(el("rect", { x: ox + pw, y: oy, width: pw, height: ph, fill: "#F5F0E4", stroke: "#191715", "stroke-width": 1 }));
    // Center gutter crease
    svg.appendChild(el("line", { x1: ox + pw, y1: oy, x2: ox + pw, y2: oy + ph, stroke: "#191715", "stroke-opacity": 0.35, "stroke-width": 1.5 }));

    var pIn = mIn * scale;
    var pTop = mTop * scale;
    var pOut = mOut * scale;
    var pBot = mBot * scale;

    var tw = Math.max(24, pw - pIn - pOut);
    var th = Math.max(36, ph - pTop - pBot);

    // Left text block
    var lx = ox + pOut;
    var ly = oy + pTop;
    // Right text block
    var rx = ox + pw + pIn;
    var ry = oy + pTop;

    svg.appendChild(el("rect", { x: lx, y: ly, width: tw, height: th, fill: "#234766", "fill-opacity": 0.14, stroke: "#234766", "stroke-width": 1.2 }));
    svg.appendChild(el("rect", { x: rx, y: ry, width: tw, height: th, fill: "#234766", "fill-opacity": 0.14, stroke: "#234766", "stroke-width": 1.2 }));

    // Simulated text lines inside both text blocks
    var lineStep = 10;
    for (var y = ly + 10; y < ly + th - 6; y += lineStep) {
      svg.appendChild(el("line", { x1: lx + 6, y1: y, x2: lx + tw - 6, y2: y, stroke: "#191715", "stroke-opacity": 0.38, "stroke-width": 1.8 }));
      svg.appendChild(el("line", { x1: rx + 6, y1: y, x2: rx + tw - 6, y2: y, stroke: "#191715", "stroke-opacity": 0.38, "stroke-width": 1.8 }));
    }

    // Villard de Honnecourt diagonal grid
    if (mgState.canon) {
      var gCanon = el("g", { stroke: "#B8352A", "stroke-width": 1, "stroke-opacity": 0.65, "stroke-dasharray": "4 3" });
      // Double-page diagonals
      gCanon.appendChild(el("line", { x1: ox, y1: oy + ph, x2: ox + pw * 2, y2: oy }));
      gCanon.appendChild(el("line", { x1: ox, y1: oy, x2: ox + pw * 2, y2: oy + ph }));
      // Single-page diagonals
      gCanon.appendChild(el("line", { x1: ox, y1: oy + ph, x2: ox + pw, y2: oy }));
      gCanon.appendChild(el("line", { x1: ox + pw, y1: oy, x2: ox + pw * 2, y2: oy + ph }));
      // Ideal 2:3:4:6 canon box outline (inner 16, head 24, outer 32, foot 48 => 1/9th grid)
      var cIn = pw / 9, cTop = ph / 9, cOut = (pw * 2) / 9, cBot = (ph * 2) / 9;
      gCanon.appendChild(el("rect", {
        x: ox + pw + cIn, y: oy + cTop, width: pw - cIn - cOut, height: ph - cTop - cBot,
        fill: "none", stroke: "#B59452", "stroke-width": 1.6, "stroke-dasharray": "none"
      }));
      svg.appendChild(gCanon);
    }

    // Thumb-grip overlay & collision check
    // Right thumb rests at outer-bottom quadrant: x from (ox + pw*2 - 34) to (ox + pw*2 + 6), y from (oy + ph - 66) to (oy + ph - 18)
    var thumbLeftEdge = ox + pw * 2 - 33;
    var thumbTopEdge = oy + ph - 62;
    var textRightEdge = rx + tw;
    var textBottomEdge = ry + th;
    var blockedOuter = textRightEdge > thumbLeftEdge && textBottomEdge > thumbTopEdge;
    var blockedBottom = mBot < 26;

    if (mgState.thumb) {
      var col = (blockedOuter || blockedBottom) ? "#B8352A" : "#2E7D52";
      // Right thumb
      svg.appendChild(el("rect", {
        x: thumbLeftEdge, y: thumbTopEdge, width: 46, height: 34, rx: 17,
        fill: col, "fill-opacity": 0.36, stroke: col, "stroke-width": 1.8
      }));
      // Left thumb
      svg.appendChild(el("rect", {
        x: ox - 13, y: thumbTopEdge, width: 46, height: 34, rx: 17,
        fill: col, "fill-opacity": 0.36, stroke: col, "stroke-width": 1.8
      }));
      svg.appendChild(el("text", { x: thumbLeftEdge + 6, y: thumbTopEdge + 20, fill: "#EDE7D9", "font-family": "JetBrains Mono,monospace", "font-size": 9 }, "THUMB"));
    }

    var alertBox = $("mg-thumb-alert");
    if (blockedOuter || blockedBottom) {
      alertBox.className = "thumb-alert blocked";
      alertBox.textContent = "拇指遮挡警告：外切口或地脚留白过窄，握书时拇指会压住正文边缘。";
    } else {
      alertBox.className = "thumb-alert clear";
      alertBox.textContent = "拇指安全：外切口与地脚留白充裕，翻页握持不挡一行字。";
    }

    var textAreaPct = Math.round(((tw * th) / (pw * ph)) * 100);
    var ratioStr = (mIn / 8).toFixed(1) + " : " + (mTop / 8).toFixed(1) + " : " + (mOut / 8).toFixed(1) + " : " + (mBot / 8).toFixed(1);
    $("mg-read").textContent = "版心占比 " + textAreaPct + "% · 留白比 (订口:天头:切口:地脚) ≈ " + ratioStr;
  }

  function initMargins() {
    ["mg-in", "mg-top", "mg-out", "mg-bot"].forEach(function (id) {
      var inp = $(id);
      if (!inp) return;
      inp.addEventListener("input", updateMargins);
      inp.addEventListener("change", function () { sfx("paper-rustle", { volume: 0.4 }); });
    });

    $("mg-tog-canon").addEventListener("click", function () {
      mgState.canon = !mgState.canon;
      this.setAttribute("aria-pressed", String(mgState.canon));
      sfx("wood-tap", { volume: 0.45 });
      updateMargins();
    });
    $("mg-tog-thumb").addEventListener("click", function () {
      mgState.thumb = !mgState.thumb;
      this.setAttribute("aria-pressed", String(mgState.thumb));
      sfx("wood-tap", { volume: 0.45 });
      updateMargins();
    });

    $("mg-preset-canon").addEventListener("click", function () {
      $("mg-in").value = "16";
      $("mg-top").value = "24";
      $("mg-out").value = "32";
      $("mg-bot").value = "48";
      sfx("ceramic-clink", { volume: 0.5 });
      updateMargins();
    });
    $("mg-preset-tight").addEventListener("click", function () {
      $("mg-in").value = "10";
      $("mg-top").value = "12";
      $("mg-out").value = "12";
      $("mg-bot").value = "14";
      sfx("wood-tap", { volume: 0.5 });
      updateMargins();
    });
    $("mg-save").addEventListener("click", function () {
      saveArchive("版心", "订口 " + $("mg-in").value + " / 天头 " + $("mg-top").value + " / 切口 " + $("mg-out").value + " / 地脚 " + $("mg-bot").value + " mm");
      sfx("ceramic-clink", { volume: 0.55 });
    });

    updateMargins();
  }

  /* =========================================================
     04. Paper GSM, Show-Through & Grain Lab
     ========================================================= */
  var ppState = { backlight: false, grainParallel: true };

  function renderGrainSVG(parallel) {
    var svg = $("pp-grain-svg");
    if (!svg) return;
    svg.innerHTML = "";
    svg.appendChild(el("rect", { width: 320, height: 68, fill: "#FCF9F2" }));
    // Fiber lines
    var g = el("g", { stroke: "#B59452", "stroke-opacity": 0.45, "stroke-width": 1 });
    if (parallel) {
      for (var y = 10; y < 60; y += 8) {
        g.appendChild(el("line", { x1: 12, y1: y, x2: 148, y2: y }));
      }
    } else {
      for (var x = 18; x < 148; x += 10) {
        g.appendChild(el("line", { x1: x, y1: 8, x2: x, y2: 60 }));
      }
    }
    svg.appendChild(g);
    // Page droop preview on right half
    svg.appendChild(el("line", { x1: 180, y1: 52, x2: 306, y2: 52, stroke: "#191715", "stroke-opacity": 0.25 }));
    var droop = parallel
      ? "M 184 50 Q 245 48 302 51"
      : "M 184 50 Q 238 14 296 34";
    svg.appendChild(el("path", { d: droop, fill: "none", stroke: parallel ? "#234766" : "#B8352A", "stroke-width": 2.4 }));
    svg.appendChild(el("text", { x: 184, y: 18, fill: "#5E584F", "font-family": "JetBrains Mono,monospace", "font-size": 9.5 },
      parallel ? "GRAIN PARALLEL · SMOOTH TURN" : "CROSS GRAIN · STIFF SPRING"));
  }

  function updatePaper() {
    var gsm = Number($("pp-gsm").value);
    $("pp-gsm-o").textContent = gsm + " g/m²";

    // Opacity & show-through
    var baseOpacity = Math.min(99, Math.round(74 + (gsm - 55) * 0.24));
    var showThrough = Math.max(0.02, ((100 - baseOpacity) / 100) * (ppState.backlight ? 2.15 : 1.05));
    if (showThrough > 0.58) showThrough = 0.58;

    $("pp-back").style.opacity = showThrough.toFixed(2);
    $("pp-sheet").style.background = ppState.backlight ? "#FFFDF7" : "#F5EFE0";
    $("pp-sheet").style.boxShadow = ppState.backlight ? "inset 0 0 36px rgba(255,244,210,.9)" : "none";

    var bulk = gsm <= 75 ? 1.52 : (gsm <= 105 ? 1.24 : 0.95);
    var caliper = ((100 * gsm * bulk) / 1000).toFixed(1);
    var use = gsm <= 60 ? "字典圣经" : (gsm <= 75 ? "长篇小说" : (gsm <= 105 ? "文学精装" : (gsm <= 130 ? "画册图谱" : "封面环衬")));

    $("pp-opacity").textContent = baseOpacity + "%";
    $("pp-caliper").textContent = caliper + " mm";
    $("pp-use").textContent = use;

    $("pp-grain-read").textContent = ppState.grainParallel
      ? "顺丝缕：纤维平行于书脊，翻页自然垂落不翘边。"
      : "逆丝缕：纤维垂直于书脊，书页发僵且受潮后易起波浪。";
    renderGrainSVG(ppState.grainParallel);
  }

  function initPaper() {
    var slider = $("pp-gsm");
    if (!slider) return;
    slider.addEventListener("input", updatePaper);
    slider.addEventListener("change", function () { sfx("paper-rustle", { volume: 0.5 }); });

    Array.prototype.forEach.call(document.querySelectorAll("[data-pp]"), function (btn) {
      btn.addEventListener("click", function () {
        slider.value = btn.getAttribute("data-pp");
        sfx("paper-rustle", { volume: 0.5 });
        updatePaper();
      });
    });

    $("pp-tog-light").addEventListener("click", function () {
      ppState.backlight = !ppState.backlight;
      this.setAttribute("aria-pressed", String(ppState.backlight));
      sfx("wood-tap", { volume: 0.4 });
      updatePaper();
    });
    $("pp-tog-grain").addEventListener("click", function () {
      ppState.grainParallel = !ppState.grainParallel;
      this.setAttribute("aria-pressed", String(ppState.grainParallel));
      sfx("paper-rustle", { volume: 0.55 });
      updatePaper();
    });

    $("pp-save").addEventListener("click", function () {
      saveArchive("用纸", slider.value + "g (" + $("pp-use").textContent + ") · 不透明度 " + $("pp-opacity").textContent + " · " + (ppState.grainParallel ? "顺丝缕" : "逆丝缕"));
      sfx("ceramic-clink", { volume: 0.55 });
    });

    updatePaper();
  }

  /* =========================================================
     Boot
     ========================================================= */
  function init() {
    initWorkshop();
    initLayFlat();
    initMargins();
    initPaper();
    renderArchive();

    var clearBtn = $("arch-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        try { localStorage.removeItem(STORE_KEY); } catch (_) {}
        sfx("paper-rustle", { volume: 0.45 });
        renderArchive();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
