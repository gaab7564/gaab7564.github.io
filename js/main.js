/* Moves the sky, sends a shooting star now and then, helps the pop-ups with the focus, and copies the email address. */
(function () {
  "use strict";

  var root = document.documentElement;
  var stillness = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Sky */

  var layers = Array.prototype.map.call(document.querySelectorAll(".layer"), function (element) {
    return { element: element, speed: Number(element.dataset.speed), tile: Number(element.dataset.tile) || 0 };
  });
  var frame = 0;

  function moveSky() {
    frame = 0;
    var ratio = window.devicePixelRatio || 1;
    layers.forEach(function (layer) {
      var distance = stillness.matches ? 0 : Math.max(0, window.scrollY) * layer.speed;
      if (layer.tile) {
        distance %= layer.tile;
      }
      // Whole device pixels keep the pixel art sharp.
      distance = Math.round(distance * ratio) / ratio;
      layer.element.style.transform = distance ? "translate3d(0, " + -distance + "px, 0)" : "";
    });
  }

  function requestSky() {
    if (!frame && !document.hidden) {
      frame = requestAnimationFrame(moveSky);
    }
  }

  /* Shooting star */

  var meteor = document.querySelector(".meteor");
  var meteorTimer = 0;

  function planMeteor() {
    clearTimeout(meteorTimer);
    if (meteor && !document.hidden && !stillness.matches) {
      meteorTimer = setTimeout(sendMeteor, 9000 + Math.random() * 16000);
    }
  }

  function sendMeteor() {
    meteor.style.left = Math.round(Math.random() * 70) + "%";
    meteor.style.top = Math.round(Math.random() * 45) + "%";
    meteor.classList.add("falls");
    planMeteor();
  }

  if (meteor) {
    meteor.addEventListener("animationend", function () {
      meteor.classList.remove("falls");
    });
  }

  document.addEventListener("visibilitychange", function () {
    root.classList.toggle("asleep", document.hidden);
    planMeteor();
    requestSky();
  });
  stillness.addEventListener("change", function () {
    planMeteor();
    requestSky();
  });
  window.addEventListener("scroll", requestSky, { passive: true });
  requestSky();
  planMeteor();

  /* Pop-ups of the interests: the browser opens and closes them, this only keeps the focus in the right place */

  Array.prototype.forEach.call(document.querySelectorAll(".popup"), function (popup) {
    var box = document.querySelector('.interest[popovertarget="' + popup.id + '"]');

    // The X is the only control of a pop-up: the Tab key must not reach the page behind it.
    popup.addEventListener("keydown", function (event) {
      if (event.key === "Tab") {
        event.preventDefault();
        popup.querySelector(".popup-close").focus();
      }
    });

    // Some browsers do not focus a button when it is pressed, so they do not know where to go back.
    popup.addEventListener("toggle", function (event) {
      if (event.newState === "closed" && document.activeElement === document.body) {
        box.focus({ preventScroll: true });
      }
    });
  });

  /* Copy button */

  var button = document.getElementById("copy");
  var label = document.getElementById("copy-label");
  var status = document.getElementById("copy-status");
  var address = document.getElementById("address");
  var labelTimer = 0;

  function select(element) {
    var range = document.createRange();
    range.selectNodeContents(element);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  /** For browsers without the Clipboard API, or that refuse it. */
  function copyOldWay() {
    select(address);
    var hasCopied = false;
    try {
      hasCopied = document.execCommand("copy");
    } catch (error) {
      hasCopied = false;
    }
    if (hasCopied) {
      window.getSelection().removeAllRanges();
    }
    return hasCopied;
  }

  function report(hasCopied) {
    clearTimeout(labelTimer);
    button.classList.toggle("is-done", hasCopied);
    label.textContent = hasCopied ? "Copied" : "Failed";
    status.textContent = hasCopied ? "Email address copied" : "Could not copy. The address is selected: copy it by hand.";
    labelTimer = setTimeout(function () {
      button.classList.remove("is-done");
      label.textContent = "Copy";
      status.textContent = "";
    }, 2500);
  }

  if (button && label && status && address) {
    button.hidden = false;
    button.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(button.dataset.copy).then(function () {
          report(true);
        }, function () {
          report(copyOldWay());
        });
      } else {
        report(copyOldWay());
      }
    });
  }
})();
