/*
 * Decides whether the boot sequence is shown, and ends it. The sequence itself is a CSS animation.
 * If anything goes wrong here, the "boot-failsafe" animation in css/style.css uncovers the page anyway.
 */
(function () {
  "use strict";

  var LENGTH = 2500; // milliseconds before the transition; keep in step with the delays in css/style.css
  var WIPE_STEPS = 4;
  var WIPE_STEP_LENGTH = 70;
  var SKIP_EVENTS = ["keydown", "pointerdown", "wheel"];
  // These keys would scroll the page that appears, or move the focus into it.
  var MOVING_KEYS = [" ", "Tab", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

  var root = document.documentElement;
  var timer = 0;
  var isLeaving = false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  try {
    if (sessionStorage.getItem("booted")) {
      return;
    }
    sessionStorage.setItem("booted", "yes");
  } catch (error) {
    // Storage is blocked: the sequence plays at every visit, and can still be skipped.
  }

  /** Dissolves the console into the page, a few big pixels at a time. */
  function wipe(step) {
    if (step > WIPE_STEPS) {
      root.classList.remove("booting");
      root.removeAttribute("data-wipe");
      return;
    }
    root.setAttribute("data-wipe", String(step));
    setTimeout(wipe, WIPE_STEP_LENGTH, step + 1);
  }

  function leave(event) {
    if (event && event.type === "keydown" && MOVING_KEYS.indexOf(event.key) !== -1 && !(event.ctrlKey || event.altKey || event.metaKey)) {
      event.preventDefault();
    }
    if (isLeaving) {
      return;
    }
    isLeaving = true;
    clearTimeout(timer);
    SKIP_EVENTS.forEach(function (name) {
      window.removeEventListener(name, leave, true);
    });
    wipe(1);
  }

  SKIP_EVENTS.forEach(function (name) {
    window.addEventListener(name, leave, { capture: true, passive: name === "wheel" });
  });
  timer = setTimeout(leave, LENGTH);
  root.classList.add("booting");
})();
