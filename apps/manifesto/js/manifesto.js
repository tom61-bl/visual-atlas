(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. East & West Coordinates of Beauty (Interactive 1)
     ------------------------------------------------------------------------ */
  const COORDINATE_PAIRS = {
    classical: {
      label: "古典本源",
      east: {
        era: "先秦 · 公元前 4 世纪",
        thinker: "庄子",
        work: "《庄子·知北游》《庄子·人间世》",
        quote: "天地有大美而不言，四时有明法而不议。人皆知有用之用，而莫知无用之用也。",
        reading:
          "庄子把最高的审美经验交还给自然运行本身。大美从不靠喧闹的修辞兜售自己，一旦陷入赤裸的功利盘算，人就会像木匠看待散木一样，只见材积不见生机。",
        source: "溯源：中国哲学书电子化计划（ctext.org/zhuangzi）",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="东方留白与山水气韵示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <path d="M 18 96 Q 74 42 132 76 T 248 64 T 288 86" fill="none" stroke="#161614" stroke-width="1.8" opacity="0.82"/>
            <path d="M 38 102 Q 112 68 186 90 T 282 78" fill="none" stroke="#161614" stroke-width="1" opacity="0.35"/>
            <circle cx="232" cy="34" r="14" fill="none" stroke="#C83E2B" stroke-width="1.4"/>
            <text x="26" y="30" fill="#524F48" font-size="10" font-family="Noto Serif SC, serif">空阔留白 · 无言大美</text>
          </svg>
        `,
      },
      west: {
        era: "古希腊 · 公元前 6 至 4 世纪",
        thinker: "毕达哥拉斯、柏拉图与亚里士多德",
        work: "和谐数理 ·《大希庇阿斯篇》·《诗学》",
        quote: "美在于恰当的体积与秩序，在于各部分之间可被感知的匀称比例。",
        reading:
          "古希腊人相信宇宙底层藏着数学骨架。琴弦的整数比奏出协和音程，建筑的柱式遵循黄金比例，悲剧的结构讲究起承转合的完整。美在西方一开始就与清晰、理性、可测量结盟。",
        source: "溯源：Stanford Encyclopedia of Philosophy (Beauty)",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="古希腊黄金比例与秩序网格示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <rect x="52" y="18" width="146" height="90" fill="none" stroke="#161614" stroke-width="1.2"/>
            <line x1="142" y1="18" x2="142" y2="108" stroke="#161614" stroke-width="0.9"/>
            <line x1="142" y1="74" x2="198" y2="74" stroke="#161614" stroke-width="0.9"/>
            <path d="M 52 108 A 90 90 0 0 1 142 18 A 56 56 0 0 1 198 74 A 34 34 0 0 1 164 108" fill="none" stroke="#C83E2B" stroke-width="1.6"/>
            <text x="212" y="46" fill="#524F48" font-size="10" font-family="Inter, sans-serif">1 : 1.618</text>
            <text x="212" y="64" fill="#524F48" font-size="10" font-family="Noto Serif SC, serif">比例与秩序</text>
          </svg>
        `,
      },
      bridge:
        "庄子向往无言的自然法度，亚里士多德推崇有机的结构秩序。两千多年前的东西方，共同把「和谐」写进了美的基因。",
    },
    enlightenment: {
      label: "心智转向",
      east: {
        era: "中国现代 · 1930 至 1981 年",
        thinker: "宗白华",
        work: "《美学散步》",
        quote: "中国画最重空白处，空白处并非真空，恰是宇宙灵气往来呼吸的所在。",
        reading:
          "宗白华打通了书法、园林与山水画的空间密码。他把中国艺术的灵魂概括为「虚实相生」与「空灵」：笔墨落下的「实」只占三分，剩下七分「虚」交给观者的想象去漫游，画面因此活了起来。",
        source: "溯源：宗白华《美学散步》（上海人民出版社）",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="宗白华虚实相生留白构图示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <rect x="24" y="24" width="66" height="72" fill="#161614" opacity="0.88"/>
            <rect x="114" y="24" width="162" height="72" fill="none" stroke="rgba(22,22,20,0.28)" stroke-dasharray="4 4"/>
            <circle cx="242" cy="48" r="7" fill="#C83E2B"/>
            <text x="57" y="64" text-anchor="middle" fill="#F6F2EA" font-size="11" font-family="Noto Serif SC, serif">实</text>
            <text x="184" y="64" text-anchor="middle" fill="#524F48" font-size="11" font-family="Noto Serif SC, serif">虚 · 气韵往来</text>
          </svg>
        `,
      },
      west: {
        era: "欧洲启蒙 · 1751 至 1790 年",
        thinker: "狄德罗与康德",
        work: "《百科全书·美》·《判断力批判》",
        quote: "美诞生于事物之间的关系；审美判断带来无利害的愉悦，让想象力与知性自由嬉戏。",
        reading:
          "狄德罗率先打破孤立客体的迷思，指出孤零零的一条线谈不上美，线条与线条的呼应才生出美。康德进一步完成美学史的转向：美无关占有欲，当你卸下功利算计，心智在纯粹形式里获得自由，愉悦便随之而来。",
        source: "溯源：Stanford Encyclopedia of Philosophy (Kant's Aesthetics)",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="狄德罗关系与康德自由嬉戏示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <circle cx="124" cy="60" r="36" fill="none" stroke="#161614" stroke-width="1.3"/>
            <circle cx="176" cy="60" r="36" fill="none" stroke="#C83E2B" stroke-width="1.3"/>
            <text x="104" y="64" text-anchor="middle" fill="#161614" font-size="10" font-family="Noto Serif SC, serif">想象力</text>
            <text x="196" y="64" text-anchor="middle" fill="#C83E2B" font-size="10" font-family="Noto Serif SC, serif">知性</text>
            <text x="150" y="106" text-anchor="middle" fill="#524F48" font-size="9.5" font-family="Noto Serif SC, serif">无利害的自由嬉戏</text>
          </svg>
        `,
      },
      bridge:
        "宗白华的「虚实留白」与康德的「无利害嬉戏」指向同一件事：只有给心灵留出不被实用填满的空地，美感才真正发生。",
    },
    modern: {
      label: "现代觉醒",
      east: {
        era: "二十世纪中国 · 1932 至 1981 年",
        thinker: "朱光潜与李泽厚",
        work: "《谈美》·《美的历程》",
        quote: "看一棵古松，木商算它的价钱，唯有拉开心理距离的人，才看见它苍翠倔强的姿态。",
        reading:
          "朱光潜用「心理距离」与「移情」解释普通人如何进入审美：把利害推远半步，让自我情感流入对象。李泽厚则把镜头拉远到五千年文明史，以「积淀说」说明：青铜器的狞厉、盛唐的昂扬、宋元的淡远，都是人类实践沉淀在文化心理里的深层结构。",
        source: "溯源：朱光潜《谈美》；李泽厚《美的历程》（1981）",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="心理距离与历史积淀示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <line x1="28" y1="62" x2="272" y2="62" stroke="#161614" stroke-width="1"/>
            <polygon points="86,20 66,58 106,58" fill="none" stroke="#161614" stroke-width="1.3"/>
            <polygon points="86,104 66,66 106,66" fill="none" stroke="#C83E2B" stroke-width="1.1" stroke-dasharray="3 2"/>
            <line x1="146" y1="34" x2="256" y2="34" stroke="#161614" stroke-width="2" opacity="0.25"/>
            <line x1="146" y1="48" x2="256" y2="48" stroke="#161614" stroke-width="2" opacity="0.48"/>
            <line x1="146" y1="62" x2="256" y2="62" stroke="#161614" stroke-width="2" opacity="0.72"/>
            <line x1="146" y1="76" x2="256" y2="76" stroke="#C83E2B" stroke-width="2"/>
            <text x="86" y="114" text-anchor="middle" fill="#524F48" font-size="9" font-family="Noto Serif SC, serif">水中倒影 · 心理距离</text>
            <text x="201" y="98" text-anchor="middle" fill="#524F48" font-size="9" font-family="Noto Serif SC, serif">文明积淀层理</text>
          </svg>
        `,
      },
      west: {
        era: "现代交互与认知科学 · 1995 至 2004 年",
        thinker: "黑须正明、鹿村香织与 Donald Norman",
        work: "日立 ATM 实验（1995）·《情感化设计》（2004）",
        quote: "好看的工具确实更好用。视觉上的和谐会降低认知阻力，让用户更从容地解决问题。",
        reading:
          "一九九五年日立设计中心的实证研究改写了工程界对美学的偏见：相同逻辑的界面，美观版本被用户一致判定为更易操作。Donald Norman 将其推演为情感化设计理论，证明美感通过情绪通道直接作用于人的认知效率。",
        source: "溯源：Laws of UX & NN/g (Aesthetic-Usability Effect)",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="认知流畅度与审美可用性曲线">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <line x1="36" y1="96" x2="266" y2="96" stroke="#161614" stroke-width="1"/>
            <line x1="36" y1="22" x2="36" y2="96" stroke="#161614" stroke-width="1"/>
            <path d="M 42 86 C 95 82, 145 50, 256 26" fill="none" stroke="#C83E2B" stroke-width="2"/>
            <circle cx="256" cy="26" r="4" fill="#C83E2B"/>
            <text x="48" y="34" fill="#524F48" font-size="9.5" font-family="Noto Serif SC, serif">感知易用性与信任</text>
            <text x="264" y="109" text-anchor="end" fill="#524F48" font-size="9.5" font-family="Noto Serif SC, serif">视觉秩序与流畅度</text>
          </svg>
        `,
      },
      bridge:
        "朱光潜解释审美如何松弛心境，认知科学则测出了这种松弛在真实界面里带来的结果：更低的失误率与更持久的耐心。",
    },
    contemporary: {
      label: "器物与脑科学",
      east: {
        era: "日本民艺运动 · 1926 至 1961 年",
        thinker: "柳宗悦",
        work: "《工艺之道》· 日本民艺馆",
        quote: "最健康的美长在每天被双手摩挲的茶碗与布匹里，忠诚于用途，美便不请自来。",
        reading:
          "柳宗悦反对把美锁进博物馆的玻璃柜。他走遍乡野收集无名匠人制作的日用器皿，提出「用之美」：去掉炫耀与矫饰，老老实实把一只碗做好，器物就会呈现出朴素、诚实、经得起时间检验的尊严。",
        source: "溯源：Japan Folk Crafts Museum (mingeikan.or.jp)",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="民艺茶碗轮廓示意图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <path d="M 88 38 C 88 82, 118 92, 150 92 C 182 92, 212 82, 212 38 Z" fill="none" stroke="#161614" stroke-width="1.6"/>
            <line x1="126" y1="92" x2="122" y2="100" stroke="#161614" stroke-width="1.5"/>
            <line x1="174" y1="92" x2="178" y2="100" stroke="#161614" stroke-width="1.5"/>
            <line x1="120" y1="100" x2="180" y2="100" stroke="#161614" stroke-width="1.5"/>
            <path d="M 96 52 Q 150 62 204 52" fill="none" stroke="#C83E2B" stroke-width="1.2"/>
            <text x="150" y="26" text-anchor="middle" fill="#524F48" font-size="10" font-family="Noto Serif SC, serif">日常器物 · 诚实用之美</text>
          </svg>
        `,
      },
      west: {
        era: "当代工业设计与神经美学 · 1970s 至 2011 年",
        thinker: "Dieter Rams 与 Semir Zeki",
        work: "《好设计十原则》·《神经美学：大脑的美学理论》",
        quote: "少即更好（Weniger, aber besser）。无论面对画作还是公式，体验到美时大脑 mOFC 同步激活。",
        reading:
          "Dieter Rams 在博朗用克制的网格与极简按钮定义了现代工业美学；神经科学家 Semir Zeki 的脑成像实验则从生物学上印证了克制的威力：清晰、诚实、低冗余的结构能让大脑的奖赏中枢高效响应。",
        source: "溯源：Vitsoe (Good Design) & Frontiers in Human Neuroscience (2011)",
        svg: `
          <svg viewBox="0 0 300 120" role="img" aria-label="Dieter Rams 极简网格与 mOFC 神经共振图">
            <rect x="4" y="4" width="292" height="112" fill="#F6F2EA" stroke="rgba(22,22,20,0.18)"/>
            <rect x="34" y="24" width="100" height="72" fill="none" stroke="#161614" stroke-width="1.3"/>
            <circle cx="64" cy="60" r="18" fill="none" stroke="#161614" stroke-width="1.2"/>
            <circle cx="110" cy="46" r="5" fill="#C83E2B"/>
            <circle cx="110" cy="64" r="5" fill="#161614"/>
            <circle cx="110" cy="82" r="5" fill="none" stroke="#161614" stroke-width="1.2"/>
            <path d="M 156 60 Q 176 28 196 60 T 236 60 T 274 60" fill="none" stroke="#C83E2B" stroke-width="1.6"/>
            <text x="215" y="96" text-anchor="middle" fill="#524F48" font-size="9.5" font-family="Inter, sans-serif">mOFC Resonance</text>
          </svg>
        `,
      },
      bridge:
        "柳宗悦的民艺茶碗、Dieter Rams 的博朗收音机与 Semir Zeki 的脑成像共享同一条铁律：剥去虚饰，忠于本质，大脑自然会为之鼓掌。",
    },
  };

  const THINKER_INDEX = [
    { name: "庄子", era: "classical" },
    { name: "毕达哥拉斯 / 亚里士多德", era: "classical" },
    { name: "宗白华", era: "enlightenment" },
    { name: "狄德罗 / 康德", era: "enlightenment" },
    { name: "朱光潜 / 李泽厚", era: "modern" },
    { name: "Donald Norman", era: "modern" },
    { name: "柳宗悦", era: "contemporary" },
    { name: "Semir Zeki / Dieter Rams", era: "contemporary" },
  ];

  function initEastWestExplorer() {
    const tabs = document.querySelectorAll(".era-tab");
    const pillsWrap = document.getElementById("thinker-pills");
    if (!tabs.length || !pillsWrap) return;

    function renderEra(eraKey) {
      const pair = COORDINATE_PAIRS[eraKey];
      if (!pair) return;

      tabs.forEach((btn) => {
        const active = btn.dataset.era === eraKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      pillsWrap.querySelectorAll(".thinker-pill").forEach((pill) => {
        pill.classList.toggle("is-active", pill.dataset.era === eraKey);
      });

      document.getElementById("east-era").textContent = pair.east.era;
      document.getElementById("east-thinker").textContent = pair.east.thinker;
      document.getElementById("east-work").textContent = pair.east.work;
      document.getElementById("east-quote").textContent = pair.east.quote;
      document.getElementById("east-svg").innerHTML = pair.east.svg;
      document.getElementById("east-reading").textContent = pair.east.reading;
      document.getElementById("east-source").textContent = pair.east.source;

      document.getElementById("west-era").textContent = pair.west.era;
      document.getElementById("west-thinker").textContent = pair.west.thinker;
      document.getElementById("west-work").textContent = pair.west.work;
      document.getElementById("west-quote").textContent = pair.west.quote;
      document.getElementById("west-svg").innerHTML = pair.west.svg;
      document.getElementById("west-reading").textContent = pair.west.reading;
      document.getElementById("west-source").textContent = pair.west.source;

      document.getElementById("ew-bridge").textContent = pair.bridge;
    }

    THINKER_INDEX.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thinker-pill";
      btn.dataset.era = item.era;
      btn.textContent = item.name;
      btn.addEventListener("click", () => renderEra(item.era));
      pillsWrap.appendChild(btn);
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderEra(tab.dataset.era));
    });

    renderEra("classical");
  }

  /* ------------------------------------------------------------------------
     2. "Utility of the Useless" Contrast Lab (Interactive 2)
     ------------------------------------------------------------------------ */
  const SPECIMENS = {
    poster: {
      kicker: "秋季特别展 · 2026.10.12 至 12.20",
      title: "器物与光：东方日常造物展",
      lead: "精选一百二十件民艺陶皿、手作木器与纸本图录，在自然天光下重新凝视日常之物的结构与比例。",
      items: [
        { label: "展厅位置", val: "西岸艺廊 · 二层东厅", note: "自然采光中庭，每日限流 300 人" },
        { label: "开放时间", val: "周二至周日 10:00–18:00", note: "周一闭馆维护，17:30 停止入场" },
        { label: "导览与手册", val: "免费领取纸质图录", note: "每周六下午提供策展人现场导览" },
      ],
      cta: "预约入场时段",
      foot: "主办：Visual Atlas 视觉档案馆 · 免费向公众开放",
      banner60: "【重磅特展!! 免费预约!! 限流300人先到先得!! 错过等一年!!】",
      diffs60: [
        "留白比例仅 14%：文字紧贴边框，所有信息在同一平面争抢视线。",
        "色彩未校准：高饱和纯红配纯黄横幅与纯蓝下划线标题，造成强烈视觉刺痛。",
        "零字号层级：展期、场馆与导览挤在同等粗框盒子里，读者需要逐字排查。",
        "功利噪音过载：感叹号与促销横幅把一场安静的器物展拉低成清仓大甩卖。",
      ],
      diffs95: [
        "留白提升至 46%：页面四周与段落间留出呼吸缓冲，视线自然落在主标题。",
        "纸墨朱三色克制：以低对比暖灰承托正文，仅用一处朱砂色标出展期焦点。",
        "三层清晰字阶：宋体主标题建立气场，无衬线小字清晰托底功能信息。",
        "信任感自然浮现：克制的版式本身就预告了展览的品质，预约意愿显著抬高。",
      ],
      metric60: "预估首屏扫读阻力：高 · 视觉留白：14% · 信任感：低",
      metric95: "预估首屏扫读阻力：低 · 视觉留白：46% · 信任感：高",
    },
    pricing: {
      kicker: "团队设计系统年卡 · 透明定价",
      title: "把一套经得起细看的视觉基座，装进产品里",
      lead: "涵盖中英文字体排版规范、OKLCH 感知色板与可访问性对比度校验工具，无隐藏附加费。",
      items: [
        { label: "个人创作者", val: "¥0 / 永久开源", note: "MIT 代码协议，包含全套色彩与字阶令牌" },
        { label: "成长型团队", val: "¥299 / 月", note: "不限项目数量，附带每月一次设计评审" },
        { label: "企业定制版", val: "按需报价", note: "私有化部署、品牌几何审计与专项培训" },
      ],
      cta: "开始使用开源版",
      foot: "随时可取消 · 完整源码公开于 GitHub",
      banner60: "限时特惠!!! 全网最低价!!! 立即下单立省50%!!! 仅剩最后3个名额!!!",
      diffs60: [
        "虚假紧迫感破坏信任：刺眼横幅让专业工具看起来像低质弹窗广告。",
        "价格与权益混成一团：粗黑边框割裂视线，用户难以横向比较三个档位。",
        "绿色立体按钮与页面脱节：视觉重心漂移，核心行动入口反而不够稳重。",
        "认知负荷陡增：用户把精力花在辨别真假优惠，无暇理解产品真实价值。",
      ],
      diffs95: [
        "去掉一切焦虑营销：用平实清晰的文字替代感叹号，瞬间建立专业体面感。",
        "细线网格横向对齐：档位名称、价格与说明形成整齐视线轨道，三秒完成对比。",
        "主次克制分明：深墨色实心按钮稳稳锚定在左下视线终点，点击路径顺滑。",
        "审美可用性生效：克制透明的报价页让用户潜意识相信其底层工程同样严谨。",
      ],
      metric60: "决策犹豫度：高 · 视觉留白：12% · 专业可信度：低",
      metric95: "决策犹豫度：低 · 视觉留白：44% · 专业可信度：高",
    },
    brief: {
      kicker: "产品研发周报 · 第 42 周",
      title: "本周核心进展：首屏渲染耗时压降 38%",
      lead: "完成图片懒加载与 CSS 关键路径拆分，移动端在弱网环境下的可交互时间回到两秒以内。",
      items: [
        { label: "首屏 LCP", val: "1.42 秒（降 38%）", note: "覆盖 iOS 与 Android 主流机型实测均值" },
        { label: "线上报错率", val: "0.03%（降 0.11%）", note: "修复低版本浏览器字体回退引起的布局抖动" },
        { label: "下周焦点", val: "结账流无障碍审计", note: "补全键盘焦点环与对比度 AAA 校验" },
      ],
      cta: "查看完整指标日志",
      foot: "整理：前端体验组 · 周五 17:00 同步",
      banner60: "【紧急必看!! 周报汇总!! 请各位领导务必全部读完并回复收到!!】",
      diffs60: [
        "重点被彻底淹没：标题、指标与备注挤成一团灰字，高管十秒内找不到核心结论。",
        "情绪压迫感强：红色通栏把正常的进度同步变成了事故告警。",
        "数字缺乏呼吸空间：关键涨幅埋在密集文本里，无法一眼扫出业务价值。",
        "团队阅读疲劳：每周面对这类密不透风的简报，久而久之所有人都会跳过不看。",
      ],
      diffs95: [
        "结论前置一眼看清：大字号标题直接亮出 38% 降幅，两秒完成向上同步。",
        "三栏指标模数清晰：标签、数值、补充说明形成固定节奏，扫读零阻力。",
        "安静克制的阅读底色：暖白纸底配合深墨字色，长时间阅读毫无眩光负担。",
        "好排版就是好沟通：多花三分钟整理版式，替团队二十个人每人省下五分钟。",
      ],
      metric60: "十秒抓重点成功率：低 · 视觉留白：15% · 阅读意愿：低",
      metric95: "十秒抓重点成功率：高 · 视觉留白：48% · 阅读意愿：高",
    },
  };

  function initUselessLab() {
    const viewport = document.getElementById("lab-viewport");
    const diffLabel = document.getElementById("diff-mode-label");
    const diffMetric = document.getElementById("diff-metric");
    const diffList = document.getElementById("diff-list");
    const scenarioTabs = document.querySelectorAll(".scenario-tab");
    const modeBtns = document.querySelectorAll(".mode-btn");
    if (!viewport || !diffList) return;

    let currentScenario = "poster";
    let currentMode = "utilitarian";

    function renderLab() {
      const data = SPECIMENS[currentScenario];
      const isBeautified = currentMode === "beautified";
      viewport.dataset.mode = currentMode;

      scenarioTabs.forEach((btn) => {
        const active = btn.dataset.scenario === currentScenario;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      modeBtns.forEach((btn) => {
        const active = btn.dataset.mode === currentMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (!isBeautified) {
        viewport.innerHTML = `
          <div class="specimen-60">
            <div class="s60-banner">${data.banner60}</div>
            <div><b>${data.kicker}</b></div>
            <h4>${data.title}</h4>
            <div>${data.lead}</div>
            <div class="s60-grid">
              ${data.items
                .map(
                  (it) =>
                    `<div class="s60-box"><b>${it.label}：</b>${it.val}<br>${it.note}</div>`
                )
                .join("")}
            </div>
            <span class="s60-cta">${data.cta} &gt;&gt;&gt;</span>
            <div class="s60-foot">${data.foot}</div>
          </div>
        `;
        diffLabel.textContent = "当前状态：60分 纯功利版（信息全在，认知过载）";
        diffMetric.textContent = data.metric60;
        diffList.innerHTML = data.diffs60.map((d) => `<li>${d}</li>`).join("");
      } else {
        viewport.innerHTML = `
          <div class="specimen-95">
            <p class="s95-kicker">${data.kicker}</p>
            <h4>${data.title}</h4>
            <p class="s95-lead">${data.lead}</p>
            <div class="s95-grid">
              ${data.items
                .map(
                  (it) => `
                  <div>
                    <div class="s95-item-label">${it.label}</div>
                    <div class="s95-item-val">${it.val}</div>
                    <div class="s95-item-note">${it.note}</div>
                  </div>
                `
                )
                .join("")}
            </div>
            <div class="s95-footer">
              <span class="s95-cta">${data.cta}</span>
              <span class="s95-meta">${data.foot}</span>
            </div>
          </div>
        `;
        diffLabel.textContent = "当前状态：95分 无用之用版（注入比例、字阶、色彩与呼吸）";
        diffMetric.textContent = data.metric95;
        diffList.innerHTML = data.diffs95.map((d) => `<li>${d}</li>`).join("");
      }
    }

    scenarioTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentScenario = btn.dataset.scenario;
        renderLab();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentMode = btn.dataset.mode;
        renderLab();
      });
    });

    renderLab();
  }

  /* ------------------------------------------------------------------------
     3A. Visual Atlas Master Directory (Interactive 3A)
     ------------------------------------------------------------------------ */
  const ATLAS_VOLUMES = [
    {
      id: "manifesto",
      num: "00",
      title: "美的宣言",
      subtitle: "哲思与全刊总录",
      en: "Manifesto of Beauty",
      tag: "当前阅读",
      question: "核心命题：当效率已经足够高，我们为什么依然需要看似无用的美？",
      summary:
        "作为 Visual Atlas 丛书的开篇卷，本刊梳理两千五百年中西美学脉络，用可交互的反差实验证明审美力是大脑识别秩序与尊严的底层雷达，并统览全套五卷知识版图。",
      highlights: [
        "中西古今美学坐标谱（庄子、康德、宗白华、朱光潜、柳宗悦、Semir Zeki、Dieter Rams）",
        "60分纯功利版 vs 95分无用之用版实时反差实验",
        "个人美的宣言书签卡生成与高清 PNG 导出",
      ],
      href: "#main-content",
      cta: "正在阅读本卷",
      isCurrent: true,
    },
    {
      id: "type-atlas",
      num: "01",
      title: "字 · 字研室",
      subtitle: "秩序与呼吸",
      en: "Type Atlas",
      tag: "第一卷",
      question: "核心命题：同样一句话，换一种字形与行宽，语气为什么会彻底改变？",
      summary:
        "从汉字的中宫、字怀、衬线与西文 x 高度出发，在真实阅读场景里检验字体如何塑造信任、庄重、克制或幽默感。",
      highlights: [
        "字形解剖放大镜：近距离观察笔画终端与视觉重心",
        "违和感喜剧实验室：看错配字体如何瞬间毁掉场景氛围",
        "中英混排节奏与行宽舒适区间实证",
      ],
      href: "https://tom61-bl.github.io/font-magazine-v1/",
      cta: "前往 01 字研室",
      isCurrent: false,
    },
    {
      id: "chromatic-atlas",
      num: "02",
      title: "色 · 色彩志",
      subtitle: "情绪与感知",
      en: "Chromatic Atlas",
      tag: "第二卷",
      question: "核心命题：为什么同样标称 50% 亮度的颜色，人眼看起来明暗悬殊？",
      summary:
        "穿透传统 HSL 色彩空间的数学幻觉，进入基于人眼感知的 OKLCH 空间，重新理解色相温度、明度对比与配色落地的底层规律。",
      highlights: [
        "OKLCH vs HSL 感知亮度对照实验",
        "配色一键上墙：在海报、咖啡馆与产品界面中实时检验色板",
        "无障碍对比度与色彩情绪图谱",
      ],
      href: "https://tom61-bl.github.io/color-atlas/",
      cta: "前往 02 色彩志",
      isCurrent: false,
    },
    {
      id: "light-shadow",
      num: "03",
      title: "光 · 光影志",
      subtitle: "体积与时间",
      en: "Light & Shadow",
      tag: "第三卷",
      question: "核心命题：光如何把二维平面雕刻出体积、质感与流逝的时间感？",
      summary:
        "回到经典物理光学：光源尺寸决定的本影与半影、距离平方反比衰减规律、冷暖色温交互，用可拖拽光源建立直觉。",
      highlights: [
        "光源尺寸、距离与本影半影物理模拟器",
        "日常人像与静物布光实验室",
        "从伦勃朗光到界面微光影的空间层次",
      ],
      href: "https://tom61-bl.github.io/light-shadow/",
      cta: "前往 03 光影志",
      isCurrent: false,
    },
    {
      id: "brand-anatomy",
      num: "04",
      title: "品牌 · 品牌美学解剖",
      subtitle: "从哲学到代码",
      en: "Brand Anatomy",
      tag: "第四卷",
      question: "核心命题：顶级品牌如何把抽象的审美主张，写进曲率、像素与设计令牌？",
      summary:
        "把抽象美学落回工程现场：透视 G2 连续超椭圆曲率与普通圆角的差别，拆解世界级产品如何用系统化的几何与代码守住一致气质。",
      highlights: [
        "卡片蓝图 X 光透视：直接叠加标尺、超椭圆弧线与像素标注",
        "盲测 A/B 像素眼挑战：测试你对细微比例与曲率的直觉",
        "从设计哲学到前端 CSS Tokens 的完整转译",
      ],
      href: "https://tom61-bl.github.io/brand-aesthetics-deconstruction/",
      cta: "前往 04 品牌美学解剖",
      isCurrent: false,
    },
  ];

  function initMasterIndex() {
    const listEl = document.querySelector(".atlas-list");
    const detailEl = document.getElementById("atlas-detail");
    if (!listEl || !detailEl) return;

    function renderDetail(volId) {
      const vol = ATLAS_VOLUMES.find((v) => v.id === volId) || ATLAS_VOLUMES[0];

      listEl.querySelectorAll(".atlas-row").forEach((row) => {
        const active = row.dataset.vol === vol.id;
        row.classList.toggle("is-active", active);
        row.setAttribute("aria-selected", String(active));
      });

      const linkAttrs = vol.isCurrent
        ? `href="${vol.href}"`
        : `href="${vol.href}" target="_blank" rel="noopener noreferrer"`;

      detailEl.innerHTML = `
        <p class="detail-issue">ISSUE ${vol.num} · ${vol.tag}</p>
        <h3 class="detail-title">${vol.title}</h3>
        <p class="detail-en" lang="en">${vol.en} · ${vol.subtitle}</p>
        <p class="detail-question">${vol.question}</p>
        <p class="detail-summary">${vol.summary}</p>
        <ul class="detail-highlights">
          ${vol.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <a class="btn-primary" ${linkAttrs}>${vol.cta}</a>
      `;
    }

    ATLAS_VOLUMES.forEach((vol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "atlas-row";
      btn.role = "tab";
      btn.dataset.vol = vol.id;
      btn.innerHTML = `
        <span class="atlas-row-num">${vol.num}</span>
        <span>
          <span class="atlas-row-title">${vol.title}</span>
          <span class="atlas-row-sub">${vol.subtitle}</span>
        </span>
        <span class="atlas-row-tag">${vol.tag}</span>
      `;
      btn.addEventListener("click", () => renderDetail(vol.id));
      listEl.appendChild(btn);
    });

    renderDetail("manifesto");
  }

  /* ------------------------------------------------------------------------
     3B. Shareable Manifesto Card Studio (Interactive 3B + Canvas PNG Export)
     ------------------------------------------------------------------------ */
  const CURATED_AXIOMS = [
    "功利算计带你拿到六十分。剩下拉开十倍距离的，全是看似无用的美。",
    "天地有大美而不言。删去多余的装饰，留白处才长出呼吸。",
    "审美是大脑识别秩序、安全与尊严的底层雷达。",
    "少即更好。把一件事做到诚实、克制、恰如其分，美会自己走过来。",
    "在琐碎日常里守住三分留白与秩序，是对自己最体面的善待。",
    "好看的东西确实更好用。清晰的比例替人省下每一份无谓的消耗。",
  ];

  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    let current = "";
    for (const ch of text) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function exportManifestoPng(quote, seal, author) {
    const canvas = document.createElement("canvas");
    const width = 1200;
    const height = 1600;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    // Archival ivory paper background
    ctx.fillStyle = "#F5F1E8";
    ctx.fillRect(0, 0, width, height);

    // Subtle warm tonal wash at top
    const grad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
    grad.addColorStop(0, "rgba(237, 230, 216, 0.65)");
    grad.addColorStop(1, "rgba(246, 242, 234, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Outer & inner gallery monograph rules
    ctx.strokeStyle = "#161614";
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, width - 128, height - 128);

    ctx.strokeStyle = "rgba(22, 22, 20, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(86, 86, width - 172, height - 172);

    // Top issue label
    ctx.fillStyle = "#524F48";
    ctx.font = '500 26px "Inter", "PingFang SC", sans-serif';
    ctx.fillText("VISUAL ATLAS · ISSUE 00", 140, 176);

    // Vermilion seal stamp
    const sealSize = 112;
    const sealX = width - 140 - sealSize;
    const sealY = 126;
    ctx.strokeStyle = "#C83E2B";
    ctx.lineWidth = 4;
    ctx.strokeRect(sealX, sealY, sealSize, sealSize);

    ctx.fillStyle = "#C83E2B";
    ctx.font = '700 40px "Noto Serif SC", "Songti SC", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(seal, sealX + sealSize / 2, sealY + sealSize / 2 + 2);

    // Main quote
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#161614";
    ctx.font = '700 62px "Noto Serif SC", "Songti SC", Georgia, serif';

    const maxTextWidth = width - 280;
    const lines = wrapCanvasText(ctx, quote, maxTextWidth);
    const lineHeight = 104;
    const totalHeight = lines.length * lineHeight;
    let startY = Math.max(360, Math.round((height - totalHeight) / 2) - 40);

    lines.forEach((line) => {
      ctx.fillText(line, 140, startY);
      startY += lineHeight;
    });

    // Subtle vermilion accent bar beneath quote
    ctx.fillStyle = "#C83E2B";
    ctx.fillRect(140, startY + 34, 84, 5);

    // Footer divider & attribution
    const footY = height - 220;
    ctx.strokeStyle = "rgba(22, 22, 20, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(140, footY);
    ctx.lineTo(width - 140, footY);
    ctx.stroke();

    ctx.fillStyle = "#161614";
    ctx.font = '600 30px "Noto Serif SC", "PingFang SC", sans-serif';
    ctx.fillText(`署名：${author}`, 140, footY + 42);

    ctx.fillStyle = "#524F48";
    ctx.font = '400 26px "Inter", "PingFang SC", sans-serif';
    ctx.textAlign = "right";
    ctx.fillText("美的宣言 · Manifesto of Beauty", width - 140, footY + 45);

    const link = document.createElement("a");
    link.download = `visual-atlas-manifesto-${seal}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    return true;
  }

  function initCardStudio() {
    const chipsWrap = document.getElementById("axiom-chips");
    const customInput = document.getElementById("custom-axiom");
    const sealWrap = document.getElementById("seal-choices");
    const authorInput = document.getElementById("card-author");
    const previewQuote = document.getElementById("preview-quote");
    const previewSeal = document.getElementById("preview-seal");
    const previewAuthor = document.getElementById("preview-author");
    const downloadBtn = document.getElementById("btn-download-card");
    const copyBtn = document.getElementById("btn-copy-quote");
    const feedback = document.getElementById("action-feedback");

    if (!chipsWrap || !previewQuote) return;

    const state = {
      quote: CURATED_AXIOMS[0],
      seal: "大美",
      author: "视觉地图读者",
    };

    function syncPreview() {
      previewQuote.textContent = state.quote || CURATED_AXIOMS[0];
      previewSeal.textContent = state.seal;
      previewAuthor.textContent = `署名：${state.author.trim() || "视觉地图读者"}`;
    }

    function flashFeedback(msg) {
      if (!feedback) return;
      feedback.textContent = msg;
      window.clearTimeout(flashFeedback._timer);
      flashFeedback._timer = window.setTimeout(() => {
        feedback.textContent = "";
      }, 2800);
    }

    CURATED_AXIOMS.forEach((axiom, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "axiom-chip" + (idx === 0 ? " is-active" : "");
      btn.textContent = axiom.length > 22 ? axiom.slice(0, 22) + "…" : axiom;
      btn.title = axiom;
      btn.addEventListener("click", () => {
        chipsWrap.querySelectorAll(".axiom-chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.quote = axiom;
        customInput.value = axiom;
        syncPreview();
      });
      chipsWrap.appendChild(btn);
    });

    customInput.value = state.quote;
    customInput.addEventListener("input", () => {
      chipsWrap.querySelectorAll(".axiom-chip").forEach((c) => c.classList.remove("is-active"));
      state.quote = customInput.value.trim() || CURATED_AXIOMS[0];
      syncPreview();
    });

    sealWrap.querySelectorAll(".seal-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        sealWrap.querySelectorAll(".seal-choice").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-checked", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-checked", "true");
        state.seal = btn.dataset.seal;
        syncPreview();
      });
    });

    authorInput.addEventListener("input", () => {
      state.author = authorInput.value.trim() || "视觉地图读者";
      syncPreview();
    });

    downloadBtn.addEventListener("click", () => {
      const ok = exportManifestoPng(state.quote, state.seal, state.author);
      flashFeedback(ok ? "已生成并下载 1200×1600 高清宣言卡 PNG。" : "当前浏览器不支持 Canvas 导出。");
    });

    copyBtn.addEventListener("click", async () => {
      const text = `「${state.quote}」\n— ${state.author} · Visual Atlas 00《美的宣言》`;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const temp = document.createElement("textarea");
          temp.value = text;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
        }
        flashFeedback("已复制宣言文字到剪贴板。");
      } catch (_err) {
        flashFeedback("复制未获权限，可直接在左侧输入框复制文字。");
      }
    });

    syncPreview();
  }

  /* ------------------------------------------------------------------------
     4. Zine Action Archive (localStorage Persisted Checklist)
     ------------------------------------------------------------------------ */
  const ARCHIVE_STORAGE_KEY = "visual-atlas:manifesto:action-archive:v1";

  const ARCHIVE_ACTIONS = [
    {
      id: "measure-whitespace",
      code: "ACT-01",
      text: "挑一份本周最重要的文档或方案书，把正文行宽收束在 38 字以内，并主动腾出三成留白。",
    },
    {
      id: "clear-visual-noise",
      code: "ACT-02",
      text: "清理工作桌面或手机主屏上五个纯制造焦虑与红点噪音的杂物或图标。",
    },
    {
      id: "calm-palette",
      code: "ACT-03",
      text: "把常用表格或演示文稿里一处刺眼的纯红、纯蓝，替换成低饱和暖灰与深墨色。",
    },
    {
      id: "psychical-distance",
      code: "ACT-04",
      text: "今天停下三分钟，带着朱光潜所说的心理距离，安静凝视窗外光影或手边一只日常器物。",
    },
    {
      id: "open-issue-01",
      code: "ACT-05",
      text: "带着「字形如何改写语气」的问题，翻开丛书下一卷《01 字研室》。",
    },
  ];

  function loadArchiveState() {
    try {
      const raw = window.localStorage.getItem(ARCHIVE_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveArchiveState(state) {
    try {
      window.localStorage.setItem(ARCHIVE_STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota or private-mode restriction
    }
  }

  function initActionArchive() {
    const listEl = document.getElementById("archive-list");
    const counterEl = document.getElementById("archive-counter");
    const fillEl = document.getElementById("archive-progress-fill");
    const noteEl = document.getElementById("archive-hand-note");
    const resetBtn = document.getElementById("btn-reset-archive");
    if (!listEl || !counterEl || !fillEl || !noteEl) return;

    let checkedMap = loadArchiveState();

    function updateProgress() {
      const total = ARCHIVE_ACTIONS.length;
      const doneCount = ARCHIVE_ACTIONS.filter((a) => Boolean(checkedMap[a.id])).length;
      counterEl.textContent = `${doneCount} / ${total} 已归档`;
      fillEl.style.width = `${Math.round((doneCount / total) * 100)}%`;

      if (doneCount === 0) {
        noteEl.textContent = "编者注：先挑最小的一件动手，秩序感会自己蔓延开来。";
      } else if (doneCount < total) {
        noteEl.textContent = `已替今天赢回 ${doneCount} 寸清爽与秩序，继续保持。`;
      } else {
        noteEl.textContent = "全部归档完成。你已经用行动签下了自己的美的宣言。";
      }
    }

    function renderList() {
      listEl.innerHTML = "";
      ARCHIVE_ACTIONS.forEach((action) => {
        const isDone = Boolean(checkedMap[action.id]);
        const li = document.createElement("li");
        li.className = "archive-item" + (isDone ? " is-done" : "");

        const label = document.createElement("label");
        label.className = "archive-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "archive-checkbox";
        checkbox.checked = isDone;
        checkbox.addEventListener("change", () => {
          checkedMap[action.id] = checkbox.checked;
          li.classList.toggle("is-done", checkbox.checked);
          saveArchiveState(checkedMap);
          updateProgress();
        });

        const code = document.createElement("span");
        code.className = "archive-index";
        code.textContent = action.code;

        const text = document.createElement("span");
        text.className = "archive-text";
        text.textContent = action.text;

        label.appendChild(checkbox);
        label.appendChild(code);
        label.appendChild(text);
        li.appendChild(label);
        listEl.appendChild(li);
      });
      updateProgress();
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        checkedMap = {};
        saveArchiveState(checkedMap);
        renderList();
      });
    }

    renderList();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEastWestExplorer();
    initUselessLab();
    initMasterIndex();
    initCardStudio();
    initActionArchive();
  });
})();
