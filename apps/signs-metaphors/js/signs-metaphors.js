(() => {
  "use strict";

  /* ==========================================================================
     1. INTERACTIVE LAB 01: Norman Door Blind Test (4 Rounds)
     ========================================================================== */
  const NORMAN_ROUNDS = [
    {
      id: "door",
      tab: "01 玻璃门",
      title: "推开还是拉动这扇咖啡馆玻璃门？",
      desc: "面前是一扇光洁的无框玻璃门，右侧装有一根厚实的竖直不锈钢圆管把手。凭第一直觉选出你的动作。",
      choices: [
        { id: "pull", label: "A. 握住把手向后拉" },
        { id: "push", label: "B. 抵住门面向前推" },
      ],
      correctId: "push",
      verdictOk: "直觉警觉：你识破了这扇诺曼门",
      verdictFail: "中招了：门把手骗了你的手",
      explain:
        "竖直圆管把手发出强烈的「抓握并拉动」意符，但合页结构只允许向外推开。设计师最后只好贴上一张「推」字胶带补救。",
      renderSvg(fixed) {
        if (!fixed) {
          return `
            <svg viewBox="0 0 420 270" role="img" aria-label="装有竖直拉手却只能推开的诺曼门示意图">
              <rect width="420" height="270" fill="#EBE7DE"/>
              <!-- Door frame -->
              <rect x="86" y="20" width="248" height="230" fill="#DDE4E6" stroke="#121317" stroke-width="2.5"/>
              <!-- Glass sheen -->
              <polygon points="104,24 176,24 114,246 88,246" fill="rgba(255,255,255,0.45)"/>
              <polygon points="196,24 224,24 162,246 134,246" fill="rgba(255,255,255,0.28)"/>
              <!-- Left concealed hinges -->
              <rect x="82" y="54" width="8" height="28" fill="#555863"/>
              <rect x="82" y="186" width="8" height="28" fill="#555863"/>
              <!-- Misleading vertical pull handle -->
              <g class="svg-clickable" data-choice="pull">
                <rect x="284" y="84" width="22" height="102" rx="11" fill="rgba(18,19,23,0.08)"/>
                <rect x="292" y="96" width="12" height="78" rx="6" fill="#2C2E35" stroke="#121317" stroke-width="1.5"/>
                <rect x="295" y="102" width="3" height="66" rx="1.5" fill="rgba(255,255,255,0.4)"/>
              </g>
              <!-- Awkward taped paper sign -->
              <g transform="rotate(-3 240 132)" class="svg-clickable" data-choice="push">
                <rect x="208" y="106" width="54" height="50" fill="#FAF8F4" stroke="#E04F26" stroke-width="1.2" stroke-dasharray="3 2"/>
                <rect x="225" y="100" width="20" height="8" fill="#E8C547" opacity="0.8"/>
                <text x="235" y="137" text-anchor="middle" fill="#E04F26" font-size="18" font-family="Noto Serif SC, serif" font-weight="900">推</text>
              </g>
              <text x="20" y="256" fill="#555863" font-size="10" font-family="JetBrains Mono, monospace">SIGNIFIER CONFLICT: PULL HANDLE ON PUSH DOOR</text>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 420 270" role="img" aria-label="修复为平推金属板的诚实玻璃门示意图">
            <rect width="420" height="270" fill="#E5EFEA"/>
            <rect x="86" y="20" width="248" height="230" fill="#DDE8E4" stroke="#1C7C6B" stroke-width="2.5"/>
            <polygon points="104,24 176,24 114,246 88,246" fill="rgba(255,255,255,0.48)"/>
            <rect x="82" y="54" width="8" height="28" fill="#1C7C6B"/>
            <rect x="82" y="186" width="8" height="28" fill="#1C7C6B"/>
            <!-- Flat Push Plate: impossible to pull -->
            <rect x="256" y="96" width="52" height="86" rx="3" fill="#1C7C6B" stroke="#121317" stroke-width="1.5"/>
            <rect x="262" y="102" width="40" height="74" fill="none" stroke="rgba(245,243,238,0.45)" stroke-width="1"/>
            <text x="282" y="136" text-anchor="middle" fill="#F5F3EE" font-size="12" font-family="JetBrains Mono, monospace" font-weight="600">PUSH</text>
            <path d="M 274 148 L 282 140 L 290 148" fill="none" stroke="#E8C547" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="20" y="256" fill="#1C7C6B" font-size="10" font-family="JetBrains Mono, monospace">FIXED: FLAT PUSH PLATE · ZERO STICKERS NEEDED</text>
          </svg>
        `;
      },
    },
    {
      id: "stove",
      tab: "02 燃气灶",
      title: "请点亮左后方的高亮灶眼",
      desc: "四个灶眼按两行两列排列，底部的四个旋钮却排成一字长蛇。你会拧哪一颗旋钮？",
      choices: [
        { id: "k1", label: "旋钮 1（最左侧）" },
        { id: "k2", label: "旋钮 2（左二）" },
        { id: "k3", label: "旋钮 3（右二）" },
        { id: "k4", label: "旋钮 4（最右侧）" },
      ],
      correctId: "k2",
      verdictOk: "侥幸命中：你在脑内完成了二维到一维翻译",
      verdictFail: "拧错了：线性旋钮摧毁了自然映射",
      explain:
        "炉面是二维空间，旋钮却强行压成一维横排。即使天天做饭的人，也常常先拧错再低头看火苗，这就是自然映射断裂。",
      renderSvg(fixed) {
        if (!fixed) {
          return `
            <svg viewBox="0 0 420 270" role="img" aria-label="四眼燃气灶与一字排列旋钮的错位映射示意图">
              <rect width="420" height="270" fill="#EBE7DE"/>
              <rect x="50" y="18" width="320" height="232" rx="6" fill="#23262F" stroke="#121317" stroke-width="2"/>
              <!-- 2x2 Burners -->
              <circle cx="136" cy="74" r="32" fill="#121317" stroke="#E04F26" stroke-width="3"/>
              <circle cx="136" cy="74" r="14" fill="#E04F26" opacity="0.35"/>
              <text x="136" y="78" text-anchor="middle" fill="#E8C547" font-size="10" font-family="Noto Sans SC, sans-serif" font-weight="700">目标灶</text>

              <circle cx="284" cy="74" r="28" fill="#121317" stroke="#555863" stroke-width="2"/>
              <circle cx="136" cy="146" r="28" fill="#121317" stroke="#555863" stroke-width="2"/>
              <circle cx="284" cy="146" r="32" fill="#121317" stroke="#555863" stroke-width="2"/>

              <!-- Linear ambiguous knobs -->
              <line x1="68" y1="194" x2="352" y2="194" stroke="rgba(245,243,238,0.16)" stroke-width="1"/>
              ${[
                { id: "k1", x: 108, n: "1" },
                { id: "k2", x: 176, n: "2" },
                { id: "k3", x: 244, n: "3" },
                { id: "k4", x: 312, n: "4" },
              ]
                .map(
                  (k) => `
                <g class="svg-clickable" data-choice="${k.id}">
                  <circle cx="${k.x}" cy="220" r="16" fill="#F5F3EE" stroke="#121317" stroke-width="1.5"/>
                  <line x1="${k.x}" y1="208" x2="${k.x}" y2="216" stroke="#121317" stroke-width="2.2"/>
                  <text x="${k.x}" y="228" text-anchor="middle" fill="#121317" font-size="10" font-family="JetBrains Mono, monospace" font-weight="700">${k.n}</text>
                </g>
              `
                )
                .join("")}
              <text x="20" y="264" fill="#555863" font-size="9.5" font-family="JetBrains Mono, monospace">MAPPING FAILURE: 2D BURNERS → 1D KNOBS</text>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 420 270" role="img" aria-label="修复为空间错落自然映射的燃气灶示意图">
            <rect width="420" height="270" fill="#E5EFEA"/>
            <rect x="40" y="18" width="340" height="232" rx="6" fill="#1A2623" stroke="#1C7C6B" stroke-width="2"/>
            <!-- Burners left -->
            <circle cx="116" cy="84" r="30" fill="#121317" stroke="#2CA38E" stroke-width="3"/>
            <circle cx="116" cy="84" r="12" fill="#2CA38E" opacity="0.45"/>
            <circle cx="212" cy="84" r="26" fill="#121317" stroke="#555863" stroke-width="2"/>
            <circle cx="116" cy="174" r="26" fill="#121317" stroke="#555863" stroke-width="2"/>
            <circle cx="212" cy="174" r="30" fill="#121317" stroke="#555863" stroke-width="2"/>

            <!-- Dashed mapping link -->
            <line x1="146" y1="84" x2="278" y2="84" stroke="#E8C547" stroke-width="1.4" stroke-dasharray="4 3"/>

            <!-- Spatial 2x2 knobs on right -->
            <rect x="266" y="42" width="96" height="176" rx="4" fill="#121317" stroke="rgba(44,163,142,0.5)"/>
            <circle cx="294" cy="84" r="15" fill="#2CA38E" stroke="#F5F3EE" stroke-width="2"/>
            <circle cx="336" cy="84" r="14" fill="#F5F3EE"/>
            <circle cx="294" cy="174" r="14" fill="#F5F3EE"/>
            <circle cx="336" cy="174" r="14" fill="#F5F3EE"/>
            <text x="315" y="134" text-anchor="middle" fill="#E8C547" font-size="9" font-family="JetBrains Mono, monospace">2×2 SYNC</text>
            <text x="20" y="264" fill="#1C7C6B" font-size="9.5" font-family="JetBrains Mono, monospace">FIXED: NATURAL SPATIAL MAPPING · ZERO GUESSWORK</text>
          </svg>
        `;
      },
    },
    {
      id: "modal",
      tab: "03 退订窗",
      title: "请在 1 秒内真正取消会员自动续费",
      desc: "弹窗问你是否放弃特权。不仔细读字时，手指最容易落在哪个区域？请选出真正能取消续费的操作。",
      choices: [
        { id: "big-orange", label: "A. 点击醒目的橙色主按钮" },
        { id: "tiny-grey", label: "B. 点击右下角极淡小灰字" },
      ],
      correctId: "tiny-grey",
      verdictOk: "冷静反杀：你躲过了视觉重心陷阱",
      verdictFail: "被反向续费了：大按钮写的是「保留会员」",
      explain:
        "界面利用人对主色大按钮的条件反射，把「不取消」伪装成确认键，把真正的取消藏在低对比度角落，属于典型的视觉误导暗黑模式。",
      renderSvg(fixed) {
        if (!fixed) {
          return `
            <svg viewBox="0 0 420 270" role="img" aria-label="诱导保留会员的暗黑模式退订弹窗示意图">
              <rect width="420" height="270" fill="#2A2D36"/>
              <rect x="48" y="28" width="324" height="206" rx="6" fill="#FAF8F4" stroke="#121317" stroke-width="1.5"/>
              <text x="210" y="70" text-anchor="middle" fill="#121317" font-size="16" font-family="Noto Serif SC, serif" font-weight="900">真的要放弃尊享黄金特权吗？</text>
              <text x="210" y="96" text-anchor="middle" fill="#555863" font-size="11" font-family="Noto Sans SC, sans-serif">取消后将立即失去 18 项无感免密折扣</text>
              <!-- Giant misleading primary CTA -->
              <g class="svg-clickable" data-choice="big-orange">
                <rect x="82" y="122" width="256" height="48" rx="4" fill="#E04F26"/>
                <text x="210" y="151" text-anchor="middle" fill="#FAF8F4" font-size="14" font-family="Noto Sans SC, sans-serif" font-weight="700">继续保留会员并开启续费</text>
              </g>
              <!-- Hidden tiny cancel link -->
              <g class="svg-clickable" data-choice="tiny-grey">
                <rect x="232" y="190" width="124" height="24" fill="transparent"/>
                <text x="348" y="206" text-anchor="end" fill="#B6B8BE" font-size="9.5" font-family="Noto Sans SC, sans-serif">残忍确认取消自动续费</text>
              </g>
              <text x="20" y="258" fill="#E8C547" font-size="9.5" font-family="JetBrains Mono, monospace">DECEPTIVE PATTERN: VISUAL INTERFERENCE</text>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 420 270" role="img" aria-label="修复为信息对等的诚实退订弹窗示意图">
            <rect width="420" height="270" fill="#1F2B28"/>
            <rect x="48" y="28" width="324" height="206" rx="6" fill="#FAF8F4" stroke="#1C7C6B" stroke-width="2"/>
            <text x="210" y="72" text-anchor="middle" fill="#121317" font-size="16" font-family="Noto Serif SC, serif" font-weight="900">确认取消自动续费？</text>
            <text x="210" y="98" text-anchor="middle" fill="#555863" font-size="11" font-family="Noto Sans SC, sans-serif">取消后本期会员仍可使用至月底到期，不再扣款。</text>
            <!-- Equal visual weight honest buttons -->
            <rect x="74" y="138" width="128" height="44" rx="4" fill="#FAF8F4" stroke="#121317" stroke-width="1.5"/>
            <text x="138" y="165" text-anchor="middle" fill="#121317" font-size="13" font-family="Noto Sans SC, sans-serif" font-weight="600">暂不取消</text>
            <rect x="218" y="138" width="128" height="44" rx="4" fill="#1C7C6B"/>
            <text x="282" y="165" text-anchor="middle" fill="#FAF8F4" font-size="13" font-family="Noto Sans SC, sans-serif" font-weight="600">确认取消续费</text>
            <text x="20" y="258" fill="#9DE0D2" font-size="9.5" font-family="JetBrains Mono, monospace">FIXED: SYMMETRIC HIERARCHY · HONEST LABELS</text>
          </svg>
        `;
      },
    },
    {
      id: "elevator",
      tab: "04 电梯板",
      title: "电梯门正要夹到快递，快按「开门」键",
      desc: "金属面板上并排着两个只有抽象箭头、没有中文标注的按钮。紧急关头你会按哪一颗？",
      choices: [
        { id: "open", label: "A. 左侧 ◀| |▶" },
        { id: "close", label: "B. 右侧 ▶| |◀" },
      ],
      correctId: "open",
      verdictOk: "反应精准：三角形向外展开代表门向两侧退开",
      verdictFail: "门关得更快了：两个符号轮廓太像",
      explain:
        "在零点五秒的紧急反应下，两组方向相反的细小三角极易在视觉上混淆。清晰的动作意符需要拉开图形距离并辅以清晰标注。",
      renderSvg(fixed) {
        if (!fixed) {
          return `
            <svg viewBox="0 0 420 270" role="img" aria-label="开关门图标高度相似的电梯金属面板示意图">
              <rect width="420" height="270" fill="#EBE7DE"/>
              <rect x="110" y="18" width="200" height="232" rx="4" fill="#C9CDD4" stroke="#121317" stroke-width="2"/>
              <!-- Ambiguous floors -->
              <circle cx="164" cy="64" r="18" fill="#F5F3EE" stroke="#555863" stroke-width="1.5"/>
              <text x="164" y="69" text-anchor="middle" fill="#121317" font-size="12" font-family="JetBrains Mono, monospace">M</text>
              <circle cx="256" cy="64" r="18" fill="#F5F3EE" stroke="#555863" stroke-width="1.5"/>
              <text x="256" y="69" text-anchor="middle" fill="#121317" font-size="12" font-family="JetBrains Mono, monospace">G</text>
              <circle cx="164" cy="116" r="18" fill="#F5F3EE" stroke="#555863" stroke-width="1.5"/>
              <text x="164" y="121" text-anchor="middle" fill="#121317" font-size="12" font-family="JetBrains Mono, monospace">1</text>
              <circle cx="256" cy="116" r="18" fill="#F5F3EE" stroke="#555863" stroke-width="1.5"/>
              <text x="256" y="121" text-anchor="middle" fill="#121317" font-size="12" font-family="JetBrains Mono, monospace">B1</text>

              <!-- Confusing Open/Close identical circles -->
              <g class="svg-clickable" data-choice="open">
                <circle cx="164" cy="186" r="24" fill="#E6E8EC" stroke="#555863" stroke-width="1.8"/>
                <text x="164" y="191" text-anchor="middle" fill="#121317" font-size="13" font-family="JetBrains Mono, monospace" font-weight="700">◀||▶</text>
              </g>
              <g class="svg-clickable" data-choice="close">
                <circle cx="256" cy="186" r="24" fill="#E6E8EC" stroke="#555863" stroke-width="1.8"/>
                <text x="256" y="191" text-anchor="middle" fill="#121317" font-size="13" font-family="JetBrains Mono, monospace" font-weight="700">▶||◀</text>
              </g>
              <text x="20" y="264" fill="#555863" font-size="9.5" font-family="JetBrains Mono, monospace">LOW DISCRIMINABILITY UNDER TIME PRESSURE</text>
            </svg>
          `;
        }
        return `
          <svg viewBox="0 0 420 270" role="img" aria-label="修复为清晰分区与强语义标注的电梯面板示意图">
            <rect width="420" height="270" fill="#E5EFEA"/>
            <rect x="96" y="18" width="228" height="232" rx="4" fill="#1A1C22" stroke="#1C7C6B" stroke-width="2"/>
            <!-- Clear floor row -->
            <text x="120" y="46" fill="#A9ADB8" font-size="9" font-family="JetBrains Mono, monospace">FLOORS</text>
            <rect x="120" y="56" width="44" height="32" rx="3" fill="#23262F" stroke="#555863"/>
            <text x="142" y="77" text-anchor="middle" fill="#F5F3EE" font-size="12" font-family="JetBrains Mono, monospace">B1</text>
            <rect x="174" y="56" width="60" height="32" rx="3" fill="#23262F" stroke="#E8C547"/>
            <text x="204" y="77" text-anchor="middle" fill="#E8C547" font-size="11" font-family="Noto Sans SC, sans-serif">1F 大堂</text>
            <rect x="244" y="56" width="56" height="32" rx="3" fill="#23262F" stroke="#555863"/>
            <text x="272" y="77" text-anchor="middle" fill="#F5F3EE" font-size="12" font-family="JetBrains Mono, monospace">2F</text>

            <line x1="120" y1="112" x2="300" y2="112" stroke="rgba(245,243,238,0.2)"/>
            <text x="120" y="132" fill="#A9ADB8" font-size="9" font-family="JetBrains Mono, monospace">DOOR CONTROL</text>

            <!-- High contrast Open (green) vs Close (neutral) -->
            <rect x="120" y="144" width="84" height="72" rx="4" fill="#1C7C6B" stroke="#F5F3EE" stroke-width="1.5"/>
            <text x="162" y="176" text-anchor="middle" fill="#F5F3EE" font-size="16" font-family="JetBrains Mono, monospace" font-weight="700">◀   ▶</text>
            <text x="162" y="200" text-anchor="middle" fill="#E8C547" font-size="12" font-family="Noto Sans SC, sans-serif" font-weight="700">开门 OPEN</text>

            <rect x="216" y="144" width="84" height="72" rx="4" fill="#2B2F3A" stroke="#A9ADB8" stroke-width="1.2"/>
            <text x="258" y="176" text-anchor="middle" fill="#F5F3EE" font-size="16" font-family="JetBrains Mono, monospace" font-weight="700">▶|◀</text>
            <text x="258" y="200" text-anchor="middle" fill="#A9ADB8" font-size="12" font-family="Noto Sans SC, sans-serif">关门 CLOSE</text>
            <text x="20" y="264" fill="#1C7C6B" font-size="9.5" font-family="JetBrains Mono, monospace">FIXED: COLOR + SHAPE + BILINGUAL SIGNIFIER</text>
          </svg>
        `;
      },
    },
  ];

  function initNormanLab() {
    const stepperEl = document.getElementById("norman-stepper");
    const svgWrapEl = document.getElementById("norman-svg-wrap");
    const statusBadgeEl = document.getElementById("norman-status-badge");
    const roundTagEl = document.getElementById("norman-round-tag");
    const titleEl = document.getElementById("norman-prompt-title");
    const descEl = document.getElementById("norman-prompt-desc");
    const choicesEl = document.getElementById("norman-choices");
    const feedbackEl = document.getElementById("norman-feedback");
    const verdictEl = document.getElementById("norman-verdict");
    const explainEl = document.getElementById("norman-explain");
    const btnFix = document.getElementById("btn-fix-affordance");
    const btnNext = document.getElementById("btn-next-round");
    const scorecardEl = document.getElementById("norman-scorecard");
    const scoreNumEl = document.getElementById("score-num");
    const scoreRankEl = document.getElementById("scorecard-rank");
    const scoreSummaryEl = document.getElementById("scorecard-summary");
    const btnReplay = document.getElementById("btn-replay-norman");

    if (!stepperEl || !svgWrapEl) return;

    let currentIdx = 0;
    const answers = new Array(NORMAN_ROUNDS.length).fill(null);
    const fixedState = new Array(NORMAN_ROUNDS.length).fill(false);

    function renderRound() {
      const round = NORMAN_ROUNDS[currentIdx];
      const userAnswer = answers[currentIdx];
      const isFixed = fixedState[currentIdx];

      // Stepper pills
      stepperEl.querySelectorAll(".step-pill").forEach((pill, i) => {
        pill.classList.toggle("is-active", i === currentIdx);
        pill.setAttribute("aria-selected", i === currentIdx ? "true" : "false");
        pill.classList.remove("is-done", "is-tricked");
        if (answers[i] !== null) {
          pill.classList.add(answers[i] === NORMAN_ROUNDS[i].correctId ? "is-done" : "is-tricked");
        }
      });

      roundTagEl.textContent = `ROUND ${currentIdx + 1} / ${NORMAN_ROUNDS.length}`;
      statusBadgeEl.textContent = isFixed ? "状态：示能已修复 ✓" : "状态：原始陷阱现场";
      statusBadgeEl.classList.toggle("is-fixed", isFixed);

      svgWrapEl.innerHTML = round.renderSvg(isFixed);

      // Bind direct SVG click if not yet answered
      if (userAnswer === null && !isFixed) {
        svgWrapEl.querySelectorAll(".svg-clickable").forEach((el) => {
          el.addEventListener("click", () => {
            const c = el.getAttribute("data-choice");
            if (c) submitAnswer(c);
          });
        });
      }

      titleEl.textContent = round.title;
      descEl.textContent = round.desc;

      choicesEl.innerHTML = round.choices
        .map((ch) => {
          let cls = "choice-btn touch-manipulation";
          if (userAnswer !== null) {
            if (ch.id === round.correctId) cls += " is-correct";
            else if (ch.id === userAnswer) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-choice="${ch.id}" ${
            userAnswer !== null ? "disabled" : ""
          }>${ch.label}</button>`;
        })
        .join("");

      choicesEl.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          submitAnswer(btn.getAttribute("data-choice"));
        });
      });

      if (userAnswer !== null) {
        const survived = userAnswer === round.correctId;
        feedbackEl.hidden = false;
        feedbackEl.classList.toggle("is-survived", survived);
        verdictEl.textContent = survived ? round.verdictOk : round.verdictFail;
        explainEl.textContent = round.explain;
        btnFix.textContent = isFixed ? "还原陷阱现场" : "一键修复示能";
        btnFix.classList.toggle("is-fixed", isFixed);
        btnNext.textContent = currentIdx < NORMAN_ROUNDS.length - 1 ? "下一题 →" : "查看成绩单";
      } else {
        feedbackEl.hidden = true;
      }

      checkScorecard();
    }

    function submitAnswer(choiceId) {
      if (answers[currentIdx] !== null) return;
      answers[currentIdx] = choiceId;
      renderRound();
    }

    function checkScorecard() {
      const doneCount = answers.filter((a) => a !== null).length;
      if (doneCount < NORMAN_ROUNDS.length) {
        scorecardEl.hidden = true;
        return;
      }
      const survivedCount = answers.reduce(
        (acc, ans, i) => acc + (ans === NORMAN_ROUNDS[i].correctId ? 1 : 0),
        0
      );
      scoreNumEl.textContent = String(survivedCount);
      if (survivedCount === 4) {
        scoreRankEl.textContent = "直觉排雷大师 · 零失误通关";
        scoreSummaryEl.textContent = "你对空间映射与视觉陷阱高度警觉，几乎不会被拙劣的日常设计牵着鼻子走。";
      } else if (survivedCount >= 2) {
        scoreRankEl.textContent = "警觉观察者 · 偶有误判";
        scoreSummaryEl.textContent = "你能识破大多数陷阱，但面对紧急场景或高强度视觉误导时，依然会替糟糕设计买单。";
      } else {
        scoreRankEl.textContent = "诺曼门头号受害者 · 请怪设计师";
        scoreSummaryEl.textContent = "完全无需自责！唐·诺曼早就说过：当普通人频繁按错时，错在设计，不在使用者。";
      }
      scorecardEl.hidden = false;
    }

    stepperEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".step-pill");
      if (!btn) return;
      currentIdx = Number(btn.getAttribute("data-round"));
      renderRound();
    });

    btnFix.addEventListener("click", () => {
      fixedState[currentIdx] = !fixedState[currentIdx];
      renderRound();
    });

    btnNext.addEventListener("click", () => {
      if (currentIdx < NORMAN_ROUNDS.length - 1) {
        currentIdx += 1;
        renderRound();
      } else {
        scorecardEl.hidden = false;
        scorecardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    btnReplay.addEventListener("click", () => {
      answers.fill(null);
      fixedState.fill(false);
      currentIdx = 0;
      scorecardEl.hidden = true;
      renderRound();
    });

    renderRound();
  }

  /* ==========================================================================
     2. INTERACTIVE LAB 02: Icon Evolution Archaeology Slider (1984 -> 2026)
     ========================================================================== */
  const FOSSIL_ICONS = {
    floppy: {
      name: "保存 · 软盘",
      stages: [
        {
          caption: "物理原型：金属滑片、写保护缺口与纸质标签清晰可见",
          kicker: "1984 · 物理实物参照期",
          note: "索尼 3.5 寸软盘刚刚普及，早期桌面系统直接把整张塑料磁盘画进菜单，借实体经验教用户「存入外设」。",
        },
        {
          caption: "拟物高光：塑料反光、金属拉丝渐变与立体投影",
          kicker: "2007 · 拟物高光期",
          note: "高分辨率屏幕出现后，设计师用光泽与阴影还原塑料质感，让用户隔着玻璃屏幕也能「摸到」材质。",
        },
        {
          caption: "扁平几何：删去光影材质，只留高辨识度色块剪影",
          kicker: "2014 · 扁平化转折期",
          note: "软盘早已淡出电脑机箱，但切角方形、顶部滑窗与底部标签的几何组合，已经牢牢锁死了「保存」语义。",
        },
        {
          caption: "极简符号：单线条象形文字，彻底脱离原始物理载体",
          kicker: "2026 · 纯粹象形符号期",
          note: "如今连切角与细节都缩减为三笔极简线条。Z 世代从未见过软盘，却把它当成天然的保存汉字来读。",
        },
      ],
      render(t) {
        const p = t / 100;
        const bevelOp = Math.max(0, 1 - p * 1.65).toFixed(2);
        const glossOp = Math.max(0, Math.sin(Math.min(1, p * 1.45) * Math.PI) * 0.72).toFixed(2);
        const fillOp = Math.max(0, 1 - Math.max(0, (p - 0.55) / 0.45)).toFixed(2);
        const detailOp = Math.max(0, 1 - p * 1.4).toFixed(2);
        const strokeW = (2 + p * 3.2).toFixed(1);
        const rad = (4 + p * 10).toFixed(1);
        return `
          <svg viewBox="0 0 240 240" role="img" aria-label="保存图标从3.5寸软盘演化至极简线条">
            <defs>
              <linearGradient id="floppyBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#384457"/>
                <stop offset="100%" stop-color="#1E2530"/>
              </linearGradient>
              <linearGradient id="floppyGloss" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
                <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.05"/>
                <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <!-- Soft 3D shadow (fades out) -->
            <rect x="44" y="46" width="158" height="158" rx="${rad}" fill="rgba(0,0,0,0.45)" opacity="${bevelOp}"/>
            <!-- Main outer shell -->
            <path d="M 42 40 H 176 L 198 62 V 198 H 42 Z" fill="url(#floppyBody)" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}" stroke-linejoin="round"/>
            <!-- Gloss overlay -->
            <path d="M 42 40 H 176 L 198 62 V 115 L 42 145 Z" fill="url(#floppyGloss)" opacity="${glossOp}"/>
            <!-- Top metal shutter -->
            <rect x="74" y="40" width="84" height="54" rx="2" fill="#B8C0CC" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${(strokeW * 0.75).toFixed(1)}"/>
            <rect x="132" y="48" width="16" height="36" rx="1" fill="#121317" fill-opacity="${fillOp}" stroke="#E04F26" stroke-width="${(1.5 + p * 1.5).toFixed(1)}"/>
            <!-- Write-protect notch (early physical detail) -->
            <rect x="52" y="52" width="10" height="10" fill="#121317" opacity="${detailOp}"/>
            <rect x="178" y="176" width="10" height="10" fill="#121317" opacity="${detailOp}"/>
            <!-- Bottom paper label -->
            <rect x="64" y="124" width="112" height="74" rx="2" fill="#F5F3EE" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${(strokeW * 0.75).toFixed(1)}"/>
            <rect x="64" y="124" width="112" height="14" fill="#E04F26" opacity="${(1 - p * 0.85).toFixed(2)}"/>
            <line x1="78" y1="154" x2="162" y2="154" stroke="#555863" stroke-width="2" opacity="${detailOp}"/>
            <line x1="78" y1="170" x2="146" y2="170" stroke="#555863" stroke-width="2" opacity="${detailOp}"/>
            <line x1="78" y1="184" x2="128" y2="184" stroke="#555863" stroke-width="2" opacity="${detailOp}"/>
          </svg>
        `;
      },
    },
    phone: {
      name: "通话 · 听筒",
      stages: [
        {
          caption: "物理原型：带螺旋电话线与厚重话筒底座的座机听筒",
          kicker: "1984 · 物理实物参照期",
          note: "旋转拨号盘与笨重的胶木听筒，是人类第一次用「拿起并贴近耳朵」建立远距离通话动作记忆。",
        },
        {
          caption: "拟物高光：饱满绿色玻璃按键与柔和弧面反光",
          kicker: "2007 · 拟物高光期",
          note: "初代智能手机早已没有电话线，但图标依然保留饱满圆润的弧形听筒，降低触屏拨号的陌生感。",
        },
        {
          caption: "扁平几何：去掉底座与卷线，只留 45 度倾斜实心听筒",
          kicker: "2014 · 扁平化转折期",
          note: "实心几何听筒被压缩进极小像素格里，成为全球通信软件毋庸置疑的通用符号。",
        },
        {
          caption: "极简符号：一根弯曲弧线加两个端点，纯线性指令",
          kicker: "2026 · 纯粹象形符号期",
          note: "即便今天的手机只是一块平板玻璃，这根弯曲弧线依然比画一台智能手机更容易被瞬间读懂。",
        },
      ],
      render(t) {
        const p = t / 100;
        const cordOp = Math.max(0, 1 - p * 2.1).toFixed(2);
        const bgOp = Math.max(0, 1 - Math.max(0, (p - 0.5) / 0.5)).toFixed(2);
        const glossOp = Math.max(0, Math.sin(Math.min(1, p * 1.4) * Math.PI) * 0.55).toFixed(2);
        const strokeW = (2 + p * 3.8).toFixed(1);
        const fillOp = Math.max(0, 1 - Math.max(0, (p - 0.6) / 0.4)).toFixed(2);
        return `
          <svg viewBox="0 0 240 240" role="img" aria-label="通话图标从座机听筒演化至极简弧线">
            <!-- Coiled cord (1984 physical only) -->
            <path d="M 64 172 C 42 186, 56 206, 74 198 C 90 190, 96 212, 114 204" fill="none" stroke="#A9ADB8" stroke-width="5" stroke-linecap="round" opacity="${cordOp}"/>
            <!-- App badge backing (fades at minimal) -->
            <rect x="38" y="38" width="164" height="164" rx="${(18 + p * 24).toFixed(1)}" fill="#1C7C6B" fill-opacity="${(bgOp * 0.85).toFixed(2)}" stroke="rgba(245,243,238,0.22)" stroke-width="1.5"/>
            <ellipse cx="120" cy="72" rx="68" ry="30" fill="#FFFFFF" opacity="${glossOp}"/>
            <!-- Handset silhouette morphing to monoline -->
            <path d="M 78 68 C 68 78, 66 96, 86 126 C 106 156, 134 174, 152 174 C 166 174, 176 164, 178 152 L 154 136 C 148 132, 142 136, 136 142 C 122 134, 108 118, 100 104 C 106 98, 110 92, 106 86 Z"
              fill="#F5F3EE" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- Earpiece dots (early physical detail) -->
            <circle cx="88" cy="84" r="3" fill="#121317" opacity="${cordOp}"/>
            <circle cx="158" cy="154" r="3" fill="#121317" opacity="${cordOp}"/>
          </svg>
        `;
      },
    },
    camera: {
      name: "拍照 · 快门",
      stages: [
        {
          caption: "物理原型：机械取景器、快门按钮、闪光灯与多层镜片",
          kicker: "1984 · 物理实物参照期",
          note: "胶片单反与旁轴相机的棱角机身、快门凸起与同心镜头环，奠定了人类对「捕捉影像」的视觉锚点。",
        },
        {
          caption: "拟物高光：皮革纹理机身与蓝紫光学镀膜反光",
          kicker: "2007 · 拟物高光期",
          note: "拟物时代甚至在手机里配上了机械快门「咔嚓」声，用听觉与视觉双重隐喻强化拍照确定感。",
        },
        {
          caption: "扁平几何：梯形顶盖加居中大圆，高度提纯的相机剪影",
          kicker: "2014 · 扁平化转折期",
          note: "镜头圈成为唯一主角，哪怕手机背面已经长出三四颗摄像头，图标依旧固守单反居中大圆。",
        },
        {
          caption: "极简符号：外框与中心圆环，两笔完成全部语义",
          kicker: "2026 · 纯粹象形符号期",
          note: "矩形加圆形组成最稳定的视觉密码，无需任何机械细节，一眼即可触发「拍摄」反射。",
        },
      ],
      render(t) {
        const p = t / 100;
        const detailOp = Math.max(0, 1 - p * 1.55).toFixed(2);
        const fillOp = Math.max(0, 1 - Math.max(0, (p - 0.55) / 0.45)).toFixed(2);
        const strokeW = (2 + p * 3.5).toFixed(1);
        const rx = (8 + p * 12).toFixed(1);
        return `
          <svg viewBox="0 0 240 240" role="img" aria-label="拍照图标从胶片相机演化至极简几何">
            <!-- Shutter button (early) -->
            <rect x="56" y="64" width="22" height="10" rx="2" fill="#E04F26" opacity="${detailOp}"/>
            <!-- Top pentaprism hump -->
            <path d="M 86 74 L 98 52 H 142 L 154 74" fill="#323642" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}" stroke-linejoin="round"/>
            <!-- Main camera body -->
            <rect x="34" y="74" width="172" height="114" rx="${rx}" fill="#282C36" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}"/>
            <!-- Grip strip -->
            <rect x="34" y="96" width="172" height="68" fill="#171920" opacity="${(detailOp * 0.85).toFixed(2)}"/>
            <!-- Flash & viewfinder -->
            <rect x="166" y="88" width="20" height="12" rx="2" fill="#E8C547" opacity="${(1 - p * 0.65).toFixed(2)}"/>
            <!-- Outer lens ring -->
            <circle cx="120" cy="132" r="38" fill="#121317" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}"/>
            <!-- Inner optical glass -->
            <circle cx="120" cy="132" r="22" fill="#1C7C6B" fill-opacity="${(fillOp * 0.7).toFixed(2)}" stroke="#E8C547" stroke-width="1.5" opacity="${(1 - p * 0.85).toFixed(2)}"/>
            <circle cx="111" cy="123" r="6" fill="#FFFFFF" opacity="${(detailOp * 0.7).toFixed(2)}"/>
          </svg>
        `;
      },
    },
    folder: {
      name: "归档 · 文件夹",
      stages: [
        {
          caption: "物理原型：牛皮纸马尼拉档案夹，探出白色文件页与回形针",
          kicker: "1984 · 物理实物参照期",
          note: "施乐 PARC 与苹果把整间实体办公室搬进桌面：文件、垃圾桶与牛皮纸夹，让文员零成本理解目录树。",
        },
        {
          caption: "拟物高光：半透明立体质感，清晰区分前后两片夹板",
          kicker: "2007 · 拟物高光期",
          note: "通过微妙的纸页阴影与斜面光照，营造出「可以把文件塞进去」的物理空间纵深感。",
        },
        {
          caption: "扁平几何：标志性的左上角凸起标签，瞬间建立容器隐喻",
          kicker: "2014 · 扁平化转折期",
          note: "虽然云盘早已按标签和索引存数据，但这个凸起的小耳朵依然是「收纳容器」最直观的视觉暗号。",
        },
        {
          caption: "极简符号：一笔画折线闭合轮廓，彻底抽象为层级符号",
          kicker: "2026 · 纯粹象形符号期",
          note: "删去纸张、颜色与厚度，只留下那道独一无二的左上角折线。这就是符号提纯的终极力量。",
        },
      ],
      render(t) {
        const p = t / 100;
        const paperOp = Math.max(0, 1 - p * 1.75).toFixed(2);
        const fillOp = Math.max(0, 1 - Math.max(0, (p - 0.55) / 0.45)).toFixed(2);
        const strokeW = (2 + p * 3.5).toFixed(1);
        return `
          <svg viewBox="0 0 240 240" role="img" aria-label="文件夹图标从牛皮纸档案夹演化至极简折线">
            <!-- Back flap -->
            <path d="M 34 62 H 96 L 112 80 H 206 V 186 H 34 Z" fill="#C49A3A" fill-opacity="${fillOp}" stroke="#F5F3EE" stroke-width="${strokeW}" stroke-linejoin="round"/>
            <!-- Peeking paper sheets (1984-2007) -->
            <rect x="52" y="74" width="136" height="90" fill="#F5F3EE" opacity="${paperOp}"/>
            <line x1="68" y1="94" x2="156" y2="94" stroke="#555863" stroke-width="2" opacity="${paperOp}"/>
            <line x1="68" y1="108" x2="140" y2="108" stroke="#555863" stroke-width="2" opacity="${paperOp}"/>
            <!-- Front flap -->
            <path d="M 34 94 H 206 L 198 186 H 42 Z" fill="#E8C547" fill-opacity="${(fillOp * 0.92).toFixed(2)}" stroke="#F5F3EE" stroke-width="${(strokeW * (1 - p * 0.5)).toFixed(1)}" opacity="${(1 - p * 0.75).toFixed(2)}"/>
            <!-- Clean monoline overlay at high abstraction -->
            <path d="M 34 62 H 96 L 112 80 H 206 V 186 H 34 Z" fill="none" stroke="#F5F3EE" stroke-width="${strokeW}" stroke-linejoin="round" opacity="${p.toFixed(2)}"/>
          </svg>
        `;
      },
    },
  };

  function initFossilLab() {
    const tabsEl = document.getElementById("fossil-tabs");
    const hostEl = document.getElementById("fossil-svg-host");
    const sliderEl = document.getElementById("fossil-slider");
    const yearTagEl = document.getElementById("fossil-year-tag");
    const captionEl = document.getElementById("fossil-stage-caption");
    const readoutEl = document.getElementById("fossil-readout");
    const teleElementsEl = document.getElementById("tele-elements");
    const telePhysicalEl = document.getElementById("tele-physical");
    const teleRecognitionEl = document.getElementById("tele-recognition");
    const noteKickerEl = document.getElementById("fossil-note-kicker");
    const noteTextEl = document.getElementById("fossil-note-text");
    const stopBtns = document.querySelectorAll(".stop-btn");

    if (!tabsEl || !sliderEl || !hostEl) return;

    let activeIcon = "floppy";

    function updateFossil(val) {
      const t = Number(val);
      const iconData = FOSSIL_ICONS[activeIcon];
      const year = Math.round(1984 + (t / 100) * 42);
      const stageIdx = t < 20 ? 0 : t < 55 ? 1 : t < 85 ? 2 : 3;
      const stageLabels = ["物理原型", "拟物高光", "扁平几何", "极简符号"];
      const stageCodes = ["PHYSICAL", "SKEUOMORPHIC", "FLAT", "MINIMAL SIGN"];

      hostEl.innerHTML = iconData.render(t);
      yearTagEl.textContent = `${year} · ${stageCodes[stageIdx]}`;
      readoutEl.textContent = `${t}% · ${stageLabels[stageIdx]}`;
      captionEl.textContent = iconData.stages[stageIdx].caption;
      noteKickerEl.textContent = iconData.stages[stageIdx].kicker;
      noteTextEl.textContent = iconData.stages[stageIdx].note;

      // Telemetry metrics
      teleElementsEl.textContent = String(Math.max(3, Math.round(15 - (t / 100) * 12)));
      telePhysicalEl.textContent = `${Math.max(0, Math.round(100 - t))}%`;
      teleRecognitionEl.textContent = `${Math.round(92 + Math.sin((t / 100) * Math.PI) * 5 + (t / 100) * 4)}%`;

      stopBtns.forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === stageIdx);
      });
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".fossil-tab");
      if (!btn) return;
      activeIcon = btn.getAttribute("data-icon");
      tabsEl.querySelectorAll(".fossil-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateFossil(sliderEl.value);
    });

    sliderEl.addEventListener("input", () => {
      updateFossil(sliderEl.value);
    });

    stopBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sliderEl.value = btn.getAttribute("data-val");
        updateFossil(sliderEl.value);
      });
    });

    updateFossil(0);
  }

  /* ==========================================================================
     3. INTERACTIVE LAB 03: 2 Yuan vs 288 Yuan Water Bottle Semiotic Console
     ========================================================================== */
  const DIAL_SCORES = {
    silhouette: { pet: 0, alu: 1, glass: 2 },
    label: { gloss: 0, cotton: 1, direct: 2 },
    typography: { promo: 0, swiss: 1, serif: 2 },
    whitespace: { crowded: 0, balanced: 1, minimal: 2 },
    copy: { thirst: 0, mineral: 1, glacier: 2 },
  };

  const PRICE_TABLE = [2, 4, 7, 12, 19, 28, 48, 78, 128, 198, 288];

  const WATER_PRESETS = {
    convenience: {
      silhouette: "pet",
      label: "gloss",
      typography: "promo",
      whitespace: "crowded",
      copy: "thirst",
    },
    boutique: {
      silhouette: "alu",
      label: "cotton",
      typography: "swiss",
      whitespace: "balanced",
      copy: "mineral",
    },
    myth: {
      silhouette: "glass",
      label: "direct",
      typography: "serif",
      whitespace: "minimal",
      copy: "glacier",
    },
  };

  function initWaterLab() {
    const dialsEl = document.getElementById("water-dials");
    const showcaseEl = document.getElementById("bottle-showcase");
    const priceValEl = document.getElementById("price-value");
    const priceMultEl = document.getElementById("price-mult");
    const tierBadgeEl = document.getElementById("price-tier-badge");
    const barFillEl = document.getElementById("price-bar-fill");
    const tagsEl = document.getElementById("signal-tags");
    const decodeTextEl = document.getElementById("myth-decode-text");
    const presetBtns = document.querySelectorAll(".preset-btn");

    if (!dialsEl || !showcaseEl) return;

    const state = { ...WATER_PRESETS.convenience };
    let displayedPrice = 2;
    let rafId = null;

    function animatePriceTo(target) {
      if (rafId) cancelAnimationFrame(rafId);
      const start = displayedPrice;
      const startTime = performance.now();
      const duration = 260;

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (target - start) * eased);
        displayedPrice = current;
        priceValEl.textContent = String(current);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      }
      rafId = requestAnimationFrame(step);
    }

    function renderBottleSvg() {
      const { silhouette, label, typography, whitespace, copy } = state;

      // Vessel geometry
      let vesselPath = "";
      let capMarkup = "";
      let vesselFill = "#DCEBF2";
      let vesselStroke = "#58707D";
      let extraDetails = "";

      if (silhouette === "pet") {
        vesselPath = "M 104 72 C 84 82, 82 102, 82 126 V 298 C 82 310, 92 318, 104 318 H 176 C 188 318, 198 310, 198 298 V 126 C 198 102, 196 82, 176 72 Z";
        vesselFill = "url(#petGrad)";
        vesselStroke = "#698799";
        capMarkup = `<rect x="118" y="34" width="44" height="24" rx="3" fill="#1D6FE2" stroke="#121317" stroke-width="1.2"/>
          <rect x="115" y="58" width="50" height="8" rx="2" fill="#1557B5"/>`;
        extraDetails = `
          <line x1="86" y1="124" x2="194" y2="124" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>
          <line x1="86" y1="274" x2="194" y2="274" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>
          <line x1="86" y1="286" x2="194" y2="286" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"/>
        `;
      } else if (silhouette === "glass") {
        vesselPath = "M 118 68 L 118 82 L 84 96 V 308 C 84 316, 90 320, 98 320 H 182 C 190 320, 196 316, 196 308 V 96 L 162 82 L 162 68 Z";
        vesselFill = "url(#glassGrad)";
        vesselStroke = "#121317";
        capMarkup = `<rect x="118" y="32" width="44" height="34" rx="2" fill="#121317"/>
          <line x1="118" y1="58" x2="162" y2="58" stroke="#E8C547" stroke-width="1.5"/>`;
        extraDetails = `
          <rect x="86" y="294" width="108" height="24" fill="rgba(255,255,255,0.48)"/>
          <line x1="96" y1="100" x2="96" y2="306" stroke="rgba(255,255,255,0.75)" stroke-width="4"/>
          <line x1="184" y1="100" x2="184" y2="306" stroke="rgba(18,19,23,0.12)" stroke-width="3"/>
        `;
      } else {
        vesselPath = "M 116 68 L 92 86 V 306 C 92 314, 98 320, 108 320 H 172 C 182 320, 188 314, 188 306 V 86 L 164 68 Z";
        vesselFill = "url(#aluGrad)";
        vesselStroke = "#383B44";
        capMarkup = `<rect x="120" y="36" width="40" height="28" rx="3" fill="#B5B9C2" stroke="#121317" stroke-width="1.2"/>
          <line x1="126" y1="42" x2="126" y2="58" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>`;
        extraDetails = `
          <line x1="106" y1="88" x2="106" y2="314" stroke="rgba(255,255,255,0.45)" stroke-width="5"/>
        `;
      }

      // Label geometry & texture
      const labelY = whitespace === "crowded" ? 132 : whitespace === "balanced" ? 148 : 162;
      const labelH = whitespace === "crowded" ? 130 : whitespace === "balanced" ? 104 : 84;
      const labelX = silhouette === "alu" ? 93 : 85;
      const labelW = silhouette === "alu" ? 94 : 110;

      let labelBg = "";
      let inkColor = "#121317";
      let accentColor = "#E04F26";

      if (label === "gloss") {
        labelBg = `<rect x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" fill="#0F63D8" stroke="#121317" stroke-width="1"/>
          <rect x="${labelX}" y="${labelY}" width="${labelW}" height="14" fill="#E04F26"/>`;
        inkColor = "#FFFFFF";
        accentColor = "#E8C547";
      } else if (label === "cotton") {
        labelBg = `<rect x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" fill="#F5F1E6" stroke="rgba(18,19,23,0.35)" stroke-width="1"/>
          <rect x="${labelX + 5}" y="${labelY + 5}" width="${labelW - 10}" height="${labelH - 10}" fill="none" stroke="rgba(18,19,23,0.18)" stroke-width="0.75"/>`;
        inkColor = "#121317";
        accentColor = "#1C7C6B";
      } else {
        labelBg = `<rect x="${labelX + 4}" y="${labelY}" width="${labelW - 8}" height="${labelH}" fill="transparent" stroke="${silhouette === "alu" ? "rgba(255,255,255,0.28)" : "rgba(18,19,23,0.18)"}" stroke-width="0.75" stroke-dasharray="2 3"/>`;
        inkColor = silhouette === "alu" ? "#F5F3EE" : "#121317";
        accentColor = silhouette === "alu" ? "#E8C547" : "#1C7C6B";
      }

      // Typography & Copy rendering on bottle
      const fontFamily =
        typography === "promo"
          ? "Noto Sans SC, sans-serif"
          : typography === "serif"
          ? "Instrument Serif, Noto Serif SC, serif"
          : "JetBrains Mono, monospace";
      const fontWeight = typography === "promo" ? "900" : typography === "serif" ? "500" : "600";
      const letterSpacing = typography === "promo" ? "0" : typography === "serif" ? "0.14em" : "0.08em";

      const mainTitle =
        copy === "thirst" ? "冰爽解渴" : copy === "mineral" ? "天然弱碱" : "ALPS 3000";
      const subTitle =
        copy === "thirst" ? "劲爽饮用水 500ML" : copy === "mineral" ? "pH 7.8 · 深层矿泉" : "ZERO CARBON GLACIER";

      const promoClutter =
        whitespace === "crowded"
          ? `
            <circle cx="${labelX + labelW - 18}" cy="${labelY + 26}" r="14" fill="#E8C547"/>
            <text x="${labelX + labelW - 18}" y="${labelY + 30}" text-anchor="middle" fill="#121317" font-size="9" font-weight="900">爽!</text>
            <rect x="${labelX + 8}" y="${labelY + labelH - 22}" width="${labelW - 16}" height="14" fill="#E04F26"/>
            <text x="140" y="${labelY + labelH - 12}" text-anchor="middle" fill="#FFFFFF" font-size="7.5" font-weight="700">买二赠一 · 畅饮装</text>
          `
          : "";

      const minimalRule =
        whitespace === "minimal"
          ? `<line x1="126" y1="${labelY + 46}" x2="154" y2="${labelY + 46}" stroke="${accentColor}" stroke-width="1"/>`
          : "";

      return `
        <svg viewBox="0 0 280 350" role="img" aria-label="实时符号调音矿泉水瓶身渲染图">
          <defs>
            <linearGradient id="petGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#CBE3F0"/>
              <stop offset="35%" stop-color="#EDF7FC"/>
              <stop offset="80%" stop-color="#C2DFEE"/>
              <stop offset="100%" stop-color="#9AC1D6"/>
            </linearGradient>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#D7E6E4"/>
              <stop offset="28%" stop-color="#F7FBFA"/>
              <stop offset="72%" stop-color="#D0E1DF"/>
              <stop offset="100%" stop-color="#A8C2BE"/>
            </linearGradient>
            <linearGradient id="aluGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2B2E36"/>
              <stop offset="32%" stop-color="#515663"/>
              <stop offset="68%" stop-color="#2D313A"/>
              <stop offset="100%" stop-color="#191B21"/>
            </linearGradient>
          </defs>
          <!-- Ground shadow -->
          <ellipse cx="140" cy="328" rx="64" ry="10" fill="rgba(18,19,23,0.16)"/>
          <!-- Cap -->
          ${capMarkup}
          <!-- Bottle silhouette -->
          <path d="${vesselPath}" fill="${vesselFill}" stroke="${vesselStroke}" stroke-width="1.6"/>
          ${extraDetails}
          <!-- Dynamic Label -->
          ${labelBg}
          <text x="140" y="${labelY + (whitespace === "minimal" ? 38 : 54)}" text-anchor="middle" fill="${inkColor}" font-size="${whitespace === "minimal" ? "13" : "15"}" font-family="${fontFamily}" font-weight="${fontWeight}" letter-spacing="${letterSpacing}">${mainTitle}</text>
          ${minimalRule}
          <text x="140" y="${labelY + (whitespace === "minimal" ? 62 : 76)}" text-anchor="middle" fill="${accentColor}" font-size="8" font-family="JetBrains Mono, monospace" letter-spacing="0.06em">${subTitle}</text>
          ${promoClutter}
          <!-- Constant H2O truth watermark -->
          <text x="140" y="344" text-anchor="middle" fill="#555863" font-size="9" font-family="JetBrains Mono, monospace">INTERNAL CONTENT: H₂O (CONSTANT)</text>
        </svg>
      `;
    }

    function updateWaterUI() {
      const score =
        DIAL_SCORES.silhouette[state.silhouette] +
        DIAL_SCORES.label[state.label] +
        DIAL_SCORES.typography[state.typography] +
        DIAL_SCORES.whitespace[state.whitespace] +
        DIAL_SCORES.copy[state.copy];

      const targetPrice = PRICE_TABLE[score];
      animatePriceTo(targetPrice);

      const mult = Math.round(targetPrice / 2);
      priceMultEl.textContent = `${mult}× 基准价`;

      // Logarithmic bar fill so ¥2 -> ¥28 -> ¥288 spreads nicely
      const pct = Math.max(6, Math.round((score / 10) * 100));
      barFillEl.style.width = `${pct}%`;

      // Tier badge & Barthes decode text
      if (score <= 2) {
        tierBadgeEl.textContent = "便利店基础解渴";
        decodeTextEl.textContent =
          "符号停留在第一层直指意义：透明塑料与醒目促销字只负责告诉你「便宜、能解渴」，几乎没有附加神话溢价。";
      } else if (score <= 6) {
        tierBadgeEl.textContent = "中产品位入场券";
        decodeTextEl.textContent =
          "留白与材质开始悄悄替换实用功能。这瓶水不再只解渴，它替你在会议桌与健身房里声明审美克制。";
      } else {
        tierBadgeEl.textContent = "高阶消费神话图腾";
        decodeTextEl.textContent =
          "罗兰·巴特所说的二次编码彻底完成：冰川海拔、零碳道德与极简留白叠加在一起，把三毛钱的 H2O 升格为阶层社交货币。";
      }

      // Social signal tags
      const tags = [];
      if (state.silhouette === "pet") tags.push({ text: "实用主义刚需", myth: false });
      if (state.silhouette === "alu") tags.push({ text: "工业极客美学", myth: false });
      if (state.silhouette === "glass") tags.push({ text: "餐桌仪式感", myth: true });

      if (state.label === "gloss") tags.push({ text: "货架低价信号", myth: false });
      if (state.label === "cotton") tags.push({ text: "手工精酿隐喻", myth: true });
      if (state.label === "direct") tags.push({ text: "画廊收藏气质", myth: true });

      if (state.whitespace === "minimal") tags.push({ text: "奢侈品级留白", myth: true });
      if (state.copy === "glacier") tags.push({ text: "稀缺产地 + 零碳光环", myth: true });
      if (state.copy === "mineral") tags.push({ text: "健康中产焦虑", myth: false });
      if (state.copy === "thirst") tags.push({ text: "即时解渴功能", myth: false });

      tagsEl.innerHTML = tags
        .map((t) => `<span class="signal-tag ${t.myth ? "is-myth" : ""}">${t.text}</span>`)
        .join("");

      showcaseEl.innerHTML = renderBottleSvg();

      // Sync dial button active states
      dialsEl.querySelectorAll(".dial-group").forEach((group) => {
        const key = group.getAttribute("data-dial");
        group.querySelectorAll(".dial-btn").forEach((btn) => {
          const active = btn.getAttribute("data-value") === state[key];
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-checked", active ? "true" : "false");
        });
      });

      // Sync preset buttons
      presetBtns.forEach((btn) => {
        const presetKey = btn.getAttribute("data-preset");
        const p = WATER_PRESETS[presetKey];
        const matches = Object.keys(p).every((k) => state[k] === p[k]);
        btn.classList.toggle("is-active", matches);
      });
    }

    dialsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".dial-btn");
      if (!btn) return;
      const group = btn.closest(".dial-group");
      const key = group.getAttribute("data-dial");
      state[key] = btn.getAttribute("data-value");
      updateWaterUI();
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const presetKey = btn.getAttribute("data-preset");
        Object.assign(state, WATER_PRESETS[presetKey]);
        updateWaterUI();
      });
    });

    updateWaterUI();
  }

  /* ==========================================================================
     4. ZINE ACTION ARCHIVE: Street Observation Checklist (localStorage)
     ========================================================================== */
  const ARCHIVE_KEY = "visual-atlas-signs-archive-v1";
  const ARCHIVE_ITEMS = [
    "在商场或咖啡馆拍下一扇让你推拉犹豫的「诺曼门」，看它是否贴了补救纸条。",
    "打开手机首屏，数出至少 3 个实体早已退出日常、却仍在服役的活化石图标。",
    "走进便利店，把 2 元矿泉水与 15 元以上进口水并排对比，观察留白与字体的差别。",
    "在日常 App 里截下一张「大按钮诱导续费、灰字隐藏拒绝」的暗黑模式弹窗。",
    "留意地铁站或写字楼里最容易让人走错路的导视牌，在脑中为它画一版修复草图。",
  ];

  function initActionArchive() {
    const listEl = document.getElementById("archive-list");
    const counterEl = document.getElementById("archive-counter");
    const fillEl = document.getElementById("archive-progress-fill");
    const noteEl = document.getElementById("archive-hand-note");
    const resetBtn = document.getElementById("btn-reset-archive");

    if (!listEl) return;

    let checked = [];
    try {
      const saved = JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]");
      if (Array.isArray(saved)) checked = saved;
    } catch {
      checked = [];
    }

    function save() {
      try {
        localStorage.setItem(ARCHIVE_KEY, JSON.stringify(checked));
      } catch {
        // Ignore storage quota errors in private browsing
      }
    }

    function render() {
      listEl.innerHTML = ARCHIVE_ITEMS.map((text, idx) => {
        const isDone = checked.includes(idx);
        return `
          <li class="archive-item ${isDone ? "is-done" : ""}">
            <label class="archive-label touch-manipulation">
              <input type="checkbox" class="archive-checkbox" data-idx="${idx}" ${isDone ? "checked" : ""}>
              <span class="archive-index">0${idx + 1}</span>
              <span class="archive-text">${text}</span>
            </label>
          </li>
        `;
      }).join("");

      const count = checked.length;
      const total = ARCHIVE_ITEMS.length;
      counterEl.textContent = `${count} / ${total} 已归档`;
      fillEl.style.width = `${(count / total) * 100}%`;

      if (count === 0) {
        noteEl.textContent = "街头才是最好的符号学实验室，从今天的第一扇门开始。";
      } else if (count < total) {
        noteEl.textContent = `已捕获 ${count} 枚现场符号，继续保持怀疑与好奇。`;
      } else {
        noteEl.textContent = "五件样本全部归档！世界在你眼里从此自带解码字幕。";
      }
    }

    listEl.addEventListener("change", (e) => {
      const cb = e.target.closest(".archive-checkbox");
      if (!cb) return;
      const idx = Number(cb.getAttribute("data-idx"));
      if (cb.checked && !checked.includes(idx)) {
        checked.push(idx);
      } else if (!cb.checked) {
        checked = checked.filter((i) => i !== idx);
      }
      save();
      render();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checked = [];
        save();
        render();
      });
    }

    render();
  }

  /* Initialize all labs on DOMContentLoaded */
  document.addEventListener("DOMContentLoaded", () => {
    initNormanLab();
    initFossilLab();
    initWaterLab();
    initActionArchive();
  });
})();
