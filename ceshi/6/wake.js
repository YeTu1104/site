/* ===== 【第7轮新增】开场对话框 + 【第8轮】揭幕后的屋里引导 =====
 *
 * 一、开场（黑幕上）：
 *   进站先黑屏，屏幕下方摆一个对话框 + 头像框（待机图）。
 *   点一下任意处 → 头像换成说话图、三行自我介绍一个字一个字打出来，伴随哔哔声。
 *   三行打完停住（右下角闪烁 ▼），再点一下才把黑幕从中间滑开。
 *   全程没有任何自动计时推进，读得慢的人可以一直停在那里。
 *
 * 二、引导（屋里）：
 *   黑幕滑开后自动弹出同一个对话框（说话头像），打出三句指路：
 *   作品集 / 价目表 / 备忘板。打完停住，点一下或用鼠标等 10 秒就收起来。
 *   它不挡鼠标：点哪里都照常点得到屋子，只有「点一下」这个动作让它收起来。
 *
 * 三、尺寸：
 *   两个框一开始就是最终大小（先按整段文字量一遍高度留好位置），
 *   打字过程中框不会变大变小，读者不会觉得框在跳。
 *
 * 四、声音：
 *   只有在对话框真的显示在屏幕上时才会响；对话框不在就不出声。
 *
 * 文字直接写在这个文件里（中/日/英三份），不交给翻译插件，
 * 免得逐字打的时候被翻成中英混排。词条改这里即可。
 */
(function () {
  "use strict";

  // ===== 节奏 =====
  var CHAR_MS = 46;          // 每个字之间隔多久（毫秒）
  var LATIN_MS = 26;         // 英文字母打快一点，不然一句英文要等很久
  var BEEP_MS = 110;         // 哔哔声最短间隔，太密会吵
  var START_DELAY = 180;     // 开口前停一下，像深吸一口气
  var GUIDE_DELAY = 420;     // 黑幕滑完到引导开口
  var GUIDE_HOLD_MS = 10000; // 引导打完停留多久自动收起来

  // ===== 只播一次 =====
  // 揭幕那一刻记一笔，之后（从作品集/电脑桌/备忘板返回、或者刷新）都不再播。
  // 想再看一遍：网址后面加 ?intro=1，或者在浏览器里清掉这个站点的数据。
  var SEEN_KEY = "yetu-wake-seen";

  function hasSeen() {
    try { return window.localStorage.getItem(SEEN_KEY) === "1"; }
    catch (e) { return false; }
  }

  function markSeen() {
    try { window.localStorage.setItem(SEEN_KEY, "1"); }
    catch (e) { /* 无痕模式之类的存不了，就当没记，下次还播 */ }
  }

  function forceReplay() {
    try { return /[?&](intro|wake)=/.test(window.location.search); }
    catch (e) { return false; }
  }

  // ===== 文案：改动请改这里 =====
  var COPY = {
    zh: [
      "你好哦，欢迎你来到我的个人网站。",
      "我是叶荼！一只黑色的猫猫！",
      "我是一名全职绘师、Vtuber（大概）以及万事屋。"
    ],
    en: [
      "Hello there, and welcome to my personal website.",
      "I'm Yetu! A black kitty!",
      "I'm a full-time illustrator, a Vtuber (sort of), and a general handyperson."
    ],
    ja: [
      "こんにちは、私の個人サイトへようこそ。",
      "私は葉荼（イエツ）！黒い猫です！",
      "本業はイラストレーターで、Vtuber（たぶん）、そして何でも屋です。"
    ]
  };

  var GUIDE = {
    zh: [
      "右边墙面有我的作品集哦。",
      "要委托的话，价目表在电脑桌里。",
      "想看最近的安排可以看看备忘板。"
    ],
    en: [
      "The art gallery is on the wall to your right.",
      "Looking for a commission? The price list is on the computer desk.",
      "For what I've been up to, check the memo board."
    ],
    ja: [
      "右側の壁に作品集があります。",
      "ご依頼の価格表はパソコンデスクの中に。",
      "最近の予定はメモ板で見られます。"
    ]
  };

  // ===== 开场这边 =====
  var overlay = null;   // #intro-overlay
  var stage = null;     // #wake-stage
  var textEl = null;    // #wake-text
  var nextEl = null;    // #wake-next 那个闪烁的 ▼
  var imgEl = null;     // #wake-portrait-img
  var state = "idle";   // idle → typing → wait → revealing → done
  var full = "";

  // ===== 引导这边 =====
  var gStage = null;    // #guide-stage
  var gTextEl = null;   // #guide-text
  var gNextEl = null;   // #guide-next
  var gImgEl = null;    // #guide-portrait-img
  var guideState = "off"; // off → typing → wait → closed

  // ===== 打字机（两段共用，同一时间只会有一段在打）=====
  var timer = null;
  var typer = null;     // { el, text, pos, onDone }
  var lastBeep = 0;
  var audioCtx = null;

  // ---------- 语言 ----------
  function currentLang() {
    try {
      var v = localStorage.getItem("yetu-lang");
      if (v && COPY[v]) { return v; }
    } catch (e) { /* 隐私模式下读不到，按中文走 */ }
    return "zh";
  }

  function lines() {
    return COPY[currentLang()] || COPY.zh;
  }

  function guideLines() {
    return GUIDE[currentLang()] || GUIDE.zh;
  }

  function guideText() {
    return guideLines().join("\n");
  }

  // ---------- 声音（Web Audio 合成，不加载音频文件） ----------
  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
      }
    }
    if (audioCtx && audioCtx.state === "suspended") { audioCtx.resume(); }
  }

  // 对话框不在屏幕上就不出声：这样「听见打字声却看不到框」的情况不会发生
  function dialogOnScreen(el) {
    return !!el && el.getClientRects().length > 0;
  }

  function beep() {
    if (!audioCtx || !typer || !dialogOnScreen(typer.el)) { return; }
    var t = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(320 + Math.random() * 340, t);
    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  // ---------- 尺寸：先量好整段文字的高度，空框一开始就占这么大 ----------
  function reserveHeight(el, text) {
    if (!el) { return; }
    el.style.minHeight = "";
    var previous = el.textContent;
    el.textContent = text;
    var height = Math.ceil(el.getBoundingClientRect().height);
    el.textContent = previous;
    if (height > 0) { el.style.minHeight = height + "px"; }
  }

  function relayout() {
    if (state === "idle" || state === "wait") {
      reserveHeight(textEl, full);
    }
    if (guideState === "off" || guideState === "wait") {
      reserveHeight(gTextEl, guideText());
    }
  }

  // ---------- 打字机 ----------
  function stopTyping() {
    if (timer) { clearTimeout(timer); timer = null; }
    typer = null;
  }

  function typeStart(el, text, onDone) {
    stopTyping();
    typer = { el: el, text: text, pos: 0, onDone: onDone || null };
    lastBeep = 0;
    if (el) { el.textContent = ""; }
    timer = setTimeout(typeStep, START_DELAY);
  }

  function typeStep() {
    timer = null;
    var t = typer;
    if (!t) { return; }
    if (t.pos >= t.text.length) { typeEnd(); return; }
    var ch = t.text.charAt(t.pos);
    t.pos += 1;
    if (t.el) { t.el.textContent = t.text.slice(0, t.pos); }
    // 标点和换行不出声，其余每 BEEP_MS 最多哔一次
    if (!/[\s，。！？、,.!?…「」]/.test(ch)) {
      var now = Date.now();
      if (now - lastBeep >= BEEP_MS) {
        lastBeep = now;
        beep();
      }
    }
    timer = setTimeout(typeStep, /[A-Za-z]/.test(ch) ? LATIN_MS : CHAR_MS);
  }

  function typeEnd() {
    var t = typer;
    stopTyping();
    if (!t) { return; }
    if (t.el) { t.el.textContent = t.text; }
    if (typeof t.onDone === "function") { t.onDone(); }
  }

  // 点一下：把剩下的全打出来，不用等
  function typeSkip() {
    var t = typer;
    if (!t) { return false; }
    stopTyping();
    if (t.el) { t.el.textContent = t.text; }
    if (typeof t.onDone === "function") { t.onDone(); }
    return true;
  }

  // ---------- 开场：打字 / 揭幕 ----------
  function resetToIdle() {
    stopTyping();
    state = "idle";
    full = lines().join("\n");
    if (textEl) { textEl.textContent = ""; }
    if (nextEl) { nextEl.hidden = false; }
    if (imgEl) { imgEl.src = "wake/idle.gif"; }
    reserveHeight(textEl, full);
  }

  function startTyping() {
    if (state !== "idle") { return; }
    state = "typing";
    ensureAudio();
    if (imgEl) { imgEl.src = "wake/talk.gif"; }   // 待机 → 说话
    if (nextEl) { nextEl.hidden = true; }
    typeStart(textEl, full, function () {
      state = "wait";
      if (nextEl) { nextEl.hidden = false; }
    });
  }

  function reveal() {
    if (state !== "wait") { return; }
    state = "revealing";
    markSeen();                                       // 看过一遍了，下次进站不再播
    if (nextEl) { nextEl.hidden = true; }
    stopTyping();                                     // 揭幕之后绝不会再有哔声
    if (stage) { stage.classList.add("is-gone"); }     // 对话框先淡出
    overlay.removeEventListener("click", onClick);
    overlay.style.cursor = "default";

    setTimeout(function () {                          // 对话框淡完，黑幕从中间滑开
      overlay.classList.add("is-revealing");
    }, 240);

    setTimeout(function () {                          // 滑完彻底移除，不再拦鼠标
      overlay.classList.add("is-hidden");
      overlay.classList.remove("is-armed");
      state = "done";
      startGuide();                                   // 屋里接着引导
    }, 800);
  }

  function onClick() {
    if (state === "idle") { startTyping(); return; }
    if (state === "typing") { typeSkip(); return; }
    if (state === "wait") { reveal(); return; }
  }

  // ---------- 引导 ----------
  function onGuidePointer() {
    if (guideState === "typing") { typeSkip(); return; }
    if (guideState === "wait") { dismissGuide(); }
  }

  function startGuide() {
    if (!gStage || !gTextEl) { return; }
    gStage.hidden = false;
    gTextEl.textContent = "";
    reserveHeight(gTextEl, guideText());
    if (gNextEl) { gNextEl.hidden = true; }
    if (gImgEl) { gImgEl.src = "wake/talk.gif"; }
    guideState = "typing";
    document.body.classList.add("guide-on");   // 竖屏的「滑动屏幕」手势先让开

    // 先让框淡进来，再开口
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (gStage) { gStage.classList.add("is-on"); }
      });
    });

    setTimeout(function () {
      if (guideState !== "typing") { return; }
      ensureAudio();
      typeStart(gTextEl, guideText(), function () {
        guideState = "wait";
        if (gNextEl) { gNextEl.hidden = false; }
        guideTimer = setTimeout(dismissGuide, GUIDE_HOLD_MS);
      });
    }, GUIDE_DELAY);

    // 只听话地记着点击，不拦屋子（监听挂在 document 上，透传）
    document.addEventListener("pointerdown", onGuidePointer, true);
  }

  var guideTimer = null;

  function dismissGuide() {
    if (guideTimer) { clearTimeout(guideTimer); guideTimer = null; }
    if (guideState === "closed" || guideState === "off") { return; }
    guideState = "closed";
    document.body.classList.remove("guide-on");
    document.removeEventListener("pointerdown", onGuidePointer, true);
    stopTyping();
    if (gStage) {
      gStage.classList.remove("is-on");
      setTimeout(function () {
        if (gStage) { gStage.hidden = true; }
      }, 400);
    }
  }

  // ---------- 入口 ----------
  // 看过的人（或 ?intro=1 以外的情况）直接跳过整段开场
  function shouldSkip() {
    return hasSeen() && !forceReplay();
  }

  function begin(ov) {
    overlay = ov || document.getElementById("intro-overlay");
    if (!overlay) { return false; }

    stage = document.getElementById("wake-stage");
    textEl = document.getElementById("wake-text");
    nextEl = document.getElementById("wake-next");
    imgEl = document.getElementById("wake-portrait-img");
    if (!stage || !textEl || !imgEl) { return false; }

    gStage = document.getElementById("guide-stage");
    gTextEl = document.getElementById("guide-text");
    gNextEl = document.getElementById("guide-next");
    gImgEl = document.getElementById("guide-portrait-img");
    if (gStage) { gStage.hidden = true; }

    overlay.classList.remove("is-hidden", "is-revealing");
    overlay.classList.add("is-armed");   // 这一段里遮罩吞掉所有点击，别让人点到屋子
    overlay.style.cursor = "pointer";

    full = lines().join("\n");
    textEl.textContent = "";
    textEl.setAttribute("translate", "no");
    reserveHeight(textEl, full);         // 空框先按整段文字留好高度，打字时不跳

    if (imgEl.getAttribute("src") !== "wake/idle.gif") {
      imgEl.src = "wake/idle.gif";
    }
    if (nextEl) { nextEl.hidden = false; }   // 空框先亮着 ▼，等人点

    // 提前把说话图取过来，点下去就能立刻换
    var pre = new Image();
    pre.src = "wake/talk.gif";

    // 开场期间语言条是露在外面的：还没开始打字时切语言，就换一套语言等他点。
    // 已经在打字 / 已经打完的不动，免得读到一半被打断。
    if (window.i18n && typeof window.i18n.onChange === "function") {
      window.i18n.onChange(function () {
        if (state === "idle" || state === "typing") { resetToIdle(); }
      });
    }

    window.addEventListener("resize", relayout);

    state = "idle";
    overlay.addEventListener("click", onClick);
    return true;
  }

  window.YetuWake = {
    begin: begin,
    shouldSkip: shouldSkip,
    afterReveal: null,
    state: function () { return state; },
    guideState: function () { return guideState; }
  };
})();
