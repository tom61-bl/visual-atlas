/* Visual Atlas — Shared Real Acoustic Audio Kit (Zero Oscillator) */
(function () {
  "use strict";
  var KEYS = ["wood-tap","ceramic-clink","metal-ping","paper-rustle","shutter-click","room-dry","room-hall","piano-c4","piano-e4","piano-g4","cello-c3","marimba-c5","violin-pizz","water-pour"];
  var STORE = "va_acoustic_muted_v1", base = "../shared/audio/";
  if (document.currentScript && document.currentScript.src) {
    try { base = new URL("./audio/", document.currentScript.src).href; } catch (_) {}
  }
  var muted = false;
  try { muted = localStorage.getItem(STORE) === "1"; } catch (_) {}
  var ctx = null, cache = Object.create(null), loading = Object.create(null), pool = Object.create(null);
  var curNode = null, curEl = null, pill = null;

  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }
  function stop() {
    if (curNode) { try { curNode.stop(); } catch (_) {} curNode = null; }
    if (curEl) { try { curEl.pause(); curEl.currentTime = 0; } catch (_) {} curEl = null; }
  }
  function playEl(k, vol, rate) {
    var el = pool[k] || (pool[k] = new Audio());
    if (!el.src) { el.preload = "none"; el.src = base + k + ".mp3"; }
    stop();
    el.volume = vol; el.playbackRate = rate; el.currentTime = 0; curEl = el;
    el.play().catch(function () {});
  }
  function playBuf(buf, vol, rate) {
    var c = ac(); if (!c) return;
    stop();
    var s = c.createBufferSource(), g = c.createGain();
    s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol;
    s.connect(g); g.connect(c.destination); curNode = s;
    s.onended = function () { if (curNode === s) curNode = null; };
    s.start(0);
  }
  function play(k, opts) {
    if (muted || KEYS.indexOf(k) === -1) return;
    var o = opts || {};
    var vol = typeof o.volume === "number" ? Math.max(0, Math.min(1, o.volume)) : 0.72;
    var rate = typeof o.rate === "number" ? Math.max(0.5, Math.min(2, o.rate)) : 1;
    if (cache[k]) { playBuf(cache[k], vol, rate); return; }
    var c = ac();
    if (!c || typeof fetch !== "function" || location.protocol === "file:") { playEl(k, vol, rate); return; }
    if (!loading[k]) {
      loading[k] = fetch(base + k + ".mp3")
        .then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
        .then(function (ab) { return c.decodeAudioData(ab); })
        .then(function (buf) { cache[k] = buf; return buf; })
        .catch(function () { delete loading[k]; return null; });
    }
    loading[k].then(function (buf) { if (!muted) { if (buf) playBuf(buf, vol, rate); else playEl(k, vol, rate); } });
  }
  function sync() {
    if (!pill) return;
    pill.setAttribute("aria-pressed", muted ? "true" : "false");
    pill.textContent = muted ? "静音" : "原声开";
    pill.style.opacity = muted ? "0.68" : "0.94";
  }
  function toggleMute() {
    muted = !muted; if (muted) stop();
    try { localStorage.setItem(STORE, muted ? "1" : "0"); } catch (_) {}
    sync(); return muted;
  }
  function mount() {
    if (!document.body || document.getElementById("va-acoustic-toggle")) return;
    var b = document.createElement("button");
    b.id = "va-acoustic-toggle"; b.type = "button"; b.setAttribute("aria-label", "切换原声交互音效");
    b.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:998;padding:6px 12px;border-radius:999px;border:1px solid rgba(22,22,20,.22);background:rgba(245,241,232,.92);color:#161614;backdrop-filter:blur(6px);font:600 12px/1.2 'JetBrains Mono','Noto Sans SC',sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 4px 14px rgba(0,0,0,.12);";
    b.addEventListener("click", function () { if (!toggleMute()) play("wood-tap", { volume: 0.45 }); });
    document.body.appendChild(b); pill = b; sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true }); else mount();
  window.VisualAtlasAudio = { play: play, isMuted: function () { return muted; }, toggleMute: toggleMute };
})();
