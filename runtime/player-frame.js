// The behaviour of a .daw-player frame that needs the DOM but no framework: clicks and taps on the picture, fullscreen,
// the controls that show after a tap, the settings sheet of a phone, and a screen that stays awake while it plays.
import { TRANSPORT_ICONS } from "./player.js";

/** How long the controls stay after a tap in fullscreen while it plays (ms). */
var SHOWN_FOR = 3000;
/** The wait for a second click of the mouse (ms). A tap does not wait. */
var DOUBLE_CLICK = 220;
/** A phone held sideways. */
var TURNED = "(orientation: landscape) and (max-height: 550px) and (pointer: coarse)";

/** Wires a `.daw-player` frame: see player-frame.d.ts. */
export function attachPlayer(frame, opts) {
  var doc = document, view = frame.querySelector(".daw-player-view"), controls = frame.querySelector(".daw-player-controls");
  var more = frame.querySelector(".daw-player-more"), moreBtn = frame.querySelector(".daw-player-more-btn");
  var full = opts.fullButton, labels = Object.assign({ fullscreen: "Fullscreen", exitFullscreen: "Exit fullscreen", settings: "Settings", done: "Done" }, opts.labels);
  var playing = false, touch = false, turned = false, left = false, hideTimer = 0, clickTimer = 0, closing = null, eatClick = false;
  var lock = null, asking = false, undo = [];
  var on = function (target, type, fn, capture) {
    target.addEventListener(type, fn, capture);
    undo.push(function () {
      target.removeEventListener(type, fn, capture);
    });
  };
  var wide = function () {
    return !opts.wide || opts.wide();
  };

  // ── Controls over the picture ──
  var isShown = function () {
    return controls.classList.contains("is-shown");
  };
  var hideControls = function () {
    clearTimeout(hideTimer);
    controls.classList.remove("is-shown");
    // a tapped button keeps the focus on some phones, and controls with the focus stay on the screen
    if (touch && controls.contains(doc.activeElement)) doc.activeElement.blur();
  };
  var showControls = function () {
    controls.classList.add("is-shown");
    clearTimeout(hideTimer);
    if (playing) hideTimer = setTimeout(function () {
      var busy = isMoreOpen() || controls.classList.contains("is-active") || (controls.contains(doc.activeElement) && doc.activeElement.tagName === "SELECT");
      if (busy) showControls();
      else hideControls();
    }, SHOWN_FOR);
  };
  // a tap on the shown controls keeps them
  on(controls, "pointerdown", function (ev) {
    touch = ev.pointerType !== "mouse";
    if (isShown()) showControls();
  });

  // ── Fullscreen: of the browser, or (Safari on iPhone) the frame over the whole window ──
  var isFull = function () {
    return doc.fullscreenElement === frame || frame.classList.contains("is-full");
  };
  var nameButton = function (now) {
    if (!full) return;
    full.innerHTML = now ? TRANSPORT_ICONS.fsOff : TRANSPORT_ICONS.fsOn;
    full.setAttribute("aria-label", now ? labels.exitFullscreen : labels.fullscreen);
  };
  var wasFull = isFull();
  nameButton(wasFull);
  var showFull = function () {
    var now = isFull();
    if (now === wasFull) return;
    wasFull = now;
    nameButton(now);
    if (!now) {
      turned = false;
      left = sideways.matches;
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
      hideControls();
    } else if (touch) showControls();
    if (opts.onFullChange) opts.onFullChange(now);
  };
  var cover = function (yes) {
    frame.classList.toggle("is-full", yes);
    showFull();
  };
  var toggleFull = function () {
    if (doc.fullscreenElement === frame) return void doc.exitFullscreen();
    if (isFull()) return cover(false);
    if (!frame.requestFullscreen || doc.fullscreenEnabled === false) return cover(true);
    frame.requestFullscreen().then(function () {
      // Chrome on Android turns to landscape for a wide picture. Others have no lock and say so.
      if (!wide() || !matchMedia("(pointer: coarse)").matches || !screen.orientation || !screen.orientation.lock) return;
      screen.orientation.lock("landscape").catch(function () {});
    }, function () {
      cover(true);
    });
  };
  on(doc, "fullscreenchange", showFull);
  if (full) on(full, "click", toggleFull);
  // A wide picture that plays on a phone held sideways fills the window, until the phone is turned back or the user
  // leaves it (`left`: then it stays small until the next turn).
  var sideways = matchMedia(TURNED);
  var fillSideways = function () {
    if (!sideways.matches || !playing || left || isFull() || !wide() || opts.turnToFull === false) return;
    touch = turned = true;
    cover(true);
  };
  on(sideways, "change", function () {
    if (!sideways.matches && turned) cover(false);
    left = false;
    fillSideways();
  });

  // ── The picture: click or tap plays and pauses, double click is fullscreen ──
  var onPicture = function (ev) {
    return ev.target === view || (ev.target.parentNode === view && /^(canvas|video)$/i.test(ev.target.tagName));
  };
  on(view, "pointerdown", function (ev) {
    touch = ev.pointerType !== "mouse";
    eatClick = closing === ev;
  });
  on(view, "click", function (ev) {
    clearTimeout(clickTimer);
    if (!onPicture(ev) || eatClick) return;
    if (!touch) clickTimer = setTimeout(opts.onToggle, DOUBLE_CLICK);
    // at once: a phone has no double click to wait for, and iOS starts sound only inside the tap
    else if (!isFull()) opts.onToggle();
    else {
      if (isShown()) opts.onToggle();
      showControls();
    }
  });
  on(view, "dblclick", function (ev) {
    clearTimeout(clickTimer);
    if (!touch && onPicture(ev)) toggleFull();
  });

  // ── The settings sheet of the mobile layout; in the others its fields are part of the bar ──
  var isMoreOpen = function () {
    return !!more && more.classList.contains("is-open");
  };
  var openMore = function (yes) {
    more.classList.toggle("is-open", yes);
    moreBtn.setAttribute("aria-expanded", String(yes));
    if (!yes && isShown()) showControls();
  };
  if (more && moreBtn) {
    var head = doc.createElement("div"), title = doc.createElement("span"), done = doc.createElement("button");
    head.className = "daw-player-more-head";
    title.textContent = labels.settings;
    done.type = "button";
    done.className = "win-button";
    done.textContent = labels.done;
    head.append(title, done);
    more.prepend(head);
    undo.push(function () {
      head.remove();
    });
    if (!moreBtn.firstChild) moreBtn.innerHTML = TRANSPORT_ICONS.more;
    if (!moreBtn.getAttribute("aria-label")) moreBtn.setAttribute("aria-label", labels.settings);
    openMore(false);
    on(done, "click", function () {
      openMore(false);
    });
    on(moreBtn, "click", function () {
      openMore(!isMoreOpen());
    });
    on(doc, "pointerdown", function (ev) {
      if (!isMoreOpen() || more.contains(ev.target) || moreBtn.contains(ev.target)) return;
      closing = ev; // the tap that closes the sheet does not play or pause as well
      openMore(false);
    }, true);
  }
  on(doc, "keydown", function (ev) {
    if (ev.key !== "Escape") return;
    if (isMoreOpen()) openMore(false);
    else if (frame.classList.contains("is-full")) cover(false);
    else return;
    ev.preventDefault();
    ev.stopPropagation();
  }, true);

  // ── The screen stays on while it plays: a phone dims after half a minute without a touch, except over a <video> ──
  var stayAwake = function () {
    var want = playing && !doc.hidden;
    if (!want && lock) {
      lock.release().catch(function () {});
      lock = null;
    } else if (want && !lock && !asking && navigator.wakeLock) {
      asking = true;
      navigator.wakeLock.request("screen").then(function (l) {
        asking = false;
        lock = l;
        // the browser releases it when the page is hidden
        l.addEventListener("release", function () {
          if (lock === l) lock = null;
        });
        stayAwake();
      }, function () {
        asking = false; // low battery, or not allowed here
      });
    }
  };
  on(doc, "visibilitychange", stayAwake);

  return {
    isFull: isFull,
    toggleFull: toggleFull,
    showControls: showControls,
    hideControls: hideControls,
    setPlaying: function (yes) {
      if (yes === playing) return;
      playing = yes;
      clearTimeout(hideTimer);
      if (isShown()) showControls();
      fillSideways();
      stayAwake();
    },
    destroy: function () {
      playing = false;
      stayAwake();
      clearTimeout(hideTimer);
      clearTimeout(clickTimer);
      undo.forEach(function (f) {
        f();
      });
      undo = [];
    },
  };
}
