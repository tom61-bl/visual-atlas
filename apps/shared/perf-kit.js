/* Visual Atlas · Shared Performance & HiDPI Canvas Kit (< 3 KB, zero deps)
 * - HiDPI canvas backing store scaled by window.devicePixelRatio (capped at maxDpr)
 * - Dynamic DPI change listener via window.matchMedia('(resolution: Xdppx)')
 * - ResizeObserver triggering immediate synchronous redraw (zero resize flash)
 * - IntersectionObserver helper to pause offscreen animations
 */
(function () {
  "use strict";

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function bindCanvas(canvas, logicalW, logicalH, drawFn, opts) {
    if (!canvas) return null;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    var maxDpr = (opts && opts.maxDpr) || 2;
    var currentDpr = 1;
    var mq = null;
    var destroyed = false;

    function sync(shouldDraw) {
      if (destroyed) return;
      var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      var targetW = Math.round(logicalW * dpr);
      var targetH = Math.round(logicalH * dpr);
      currentDpr = dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (shouldDraw !== false && typeof drawFn === "function") {
        drawFn(ctx, logicalW, logicalH, dpr);
      }
    }

    function watchDpr() {
      if (destroyed || typeof window.matchMedia !== "function") return;
      if (mq && mq._vaHandler) {
        if (mq.removeEventListener) mq.removeEventListener("change", mq._vaHandler);
        else if (mq.removeListener) mq.removeListener(mq._vaHandler);
      }
      mq = window.matchMedia("(resolution: " + (window.devicePixelRatio || 1) + "dppx)");
      mq._vaHandler = function () {
        sync(true);
        watchDpr();
      };
      if (mq.addEventListener) mq.addEventListener("change", mq._vaHandler);
      else if (mq.addListener) mq.addListener(mq._vaHandler);
    }

    var ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(function () {
        sync(true);
      });
      ro.observe(canvas);
    }

    sync(false);
    watchDpr();

    return {
      sync: sync,
      getDpr: function () {
        return currentDpr;
      },
      destroy: function () {
        destroyed = true;
        if (ro) ro.disconnect();
        if (mq && mq._vaHandler) {
          if (mq.removeEventListener) mq.removeEventListener("change", mq._vaHandler);
          else if (mq.removeListener) mq.removeListener(mq._vaHandler);
        }
      },
    };
  }

  function observeVisibility(el, onChange, threshold) {
    if (!el || typeof onChange !== "function") return null;
    if (typeof IntersectionObserver === "undefined") {
      onChange(true);
      return null;
    }
    var io = new IntersectionObserver(
      function (entries) {
        onChange(entries[0].isIntersecting);
      },
      { threshold: threshold == null ? 0.05 : threshold }
    );
    io.observe(el);
    return io;
  }

  window.VisualAtlasPerf = {
    bindCanvas: bindCanvas,
    observeVisibility: observeVisibility,
    prefersReducedMotion: prefersReducedMotion,
  };
})();
