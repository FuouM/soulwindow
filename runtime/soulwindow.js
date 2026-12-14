// SoulWindow runtime — soulwindow.js: the live theme / accent / density / layout controller. Framework-free;
// solid/ wraps it in signals, plain-TS apps call it directly.
import { createColorKit } from "./color-kit.js";
import { resolveOptions, DENSITIES, LAYOUTS } from "./config.js";

var kit = createColorKit();

/** @param {import("./config").SoulWindowOptions} [options] @returns {import("./soulwindow").SoulWindow} */
export function createSoulWindow(options) {
  var cfg = resolveOptions(options);
  var ids = Object.keys(cfg.themes);
  var listeners = new Set();
  var hasDom = typeof document !== "undefined";
  var root = hasDom ? document.documentElement : null;
  var guardTimer = null;

  function storageGet(key) {
    try {
      var raw = window.localStorage.getItem(cfg.storagePrefix + key);
      if (raw == null) return null;
      try {
        return JSON.parse(raw);
      } catch (_) {
        return raw.replace(/^["']|["']$/g, "").trim().toLowerCase();
      }
    } catch (_) {
      return null;
    }
  }
  function storageSet(key, value) {
    try {
      window.localStorage.setItem(cfg.storagePrefix + key, JSON.stringify(value));
    } catch (_) {}
  }
  function storageRemove(key) {
    try {
      window.localStorage.removeItem(cfg.storagePrefix + key);
    } catch (_) {}
  }
  function systemDark() {
    return !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function mobileMatches() {
    return !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia(cfg.mobileQuery).matches);
  }
  function savedLayoutPref() {
    var v = storageGet(cfg.layoutKey);
    if (typeof v === "string" && LAYOUTS.indexOf(v) >= 0) return v;
    // The older "UI mode" setting, where "mobile" was the dense mode.
    var old = cfg.legacyLayoutKey ? storageGet(cfg.legacyLayoutKey) : null;
    if (old === "mobile") return "mobile-dense";
    if (old === "auto" || old === "desktop") return old;
    return cfg.layout || "auto";
  }
  function resolveLayout(pref) {
    if (pref !== "auto") return pref;
    return mobileMatches() ? cfg.autoMobile : "desktop";
  }
  function fallbackTheme() {
    if (cfg.defaultTheme !== "system") return cfg.defaultTheme;
    return systemDark() && cfg.themes.dark ? "dark" : cfg.themes.light ? "light" : ids[0];
  }

  function savedTheme() {
    var t = storageGet("theme");
    if (typeof t === "string" && cfg.themeAliases[t] && cfg.themes[cfg.themeAliases[t]]) {
      t = cfg.themeAliases[t];
      storageSet("theme", t);
    }
    return t;
  }

  var saved = savedTheme();
  var followSystem = !(typeof saved === "string" && cfg.themes[saved]);
  var state = {
    theme: followSystem ? fallbackTheme() : saved,
    accent: (function () {
      var a = storageGet("accent-color");
      return typeof a === "string" && a ? a.trim().toLowerCase() : "default";
    })(),
    density: (function () {
      var d = cfg.density;
      if (d === "auto") {
        d = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches ? "touch" : "comfortable";
      }
      return d;
    })(),
    // Off (null) until the app opts in with the `layout` option or calls setLayout().
    layoutPref: cfg.layout ? savedLayoutPref() : null,
    layout: "desktop",
  };
  if (state.layoutPref) state.layout = resolveLayout(state.layoutPref);

  function def() {
    return cfg.themes[state.theme];
  }
  function isDark() {
    var f = def().family;
    return f === "dark" || f === "high-contrast";
  }
  function emit() {
    var snap = {
      theme: state.theme,
      themePref: followSystem ? "system" : state.theme,
      accent: state.accent,
      density: state.density,
      layout: state.layout,
      layoutPref: state.layoutPref || "auto",
    };
    listeners.forEach(function (fn) {
      fn(snap);
    });
  }

  /* Turn transitions off for the frame the theme changes in, or every coloured element animates. */
  function guardTransitions() {
    if (!root) return;
    root.classList.add("ds-disable-transitions");
    void root.offsetHeight;
    if (guardTimer !== null) clearTimeout(guardTimer);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        guardTimer = setTimeout(function () {
          guardTimer = null;
          root.classList.remove("ds-disable-transitions");
        }, 150);
      });
    });
  }

  function applyAccent() {
    if (!root) return;
    var pal = kit.accentPalette(kit.DEFAULT_HEX, "light");
    if (state.accent === "default") {
      for (var k in pal) root.style.removeProperty(k);
      return;
    }
    pal = kit.accentPalette(state.accent, def().family);
    for (var key in pal) root.style.setProperty(key, pal[key]);
  }

  function applyTheme() {
    if (!root) return;
    var t = def();
    guardTransitions();
    // The boot script painted <html> inline; hand control back to the stylesheet.
    root.style.removeProperty("background-color");
    root.style.removeProperty("color");
    root.style.colorScheme = isDark() ? "dark" : "light";
    root.setAttribute("data-theme", state.theme);
    if (cfg.legacyClassPrefix && document.body) {
      var p = cfg.legacyClassPrefix;
      ids.forEach(function (id) {
        document.body.classList.remove(p + id);
      });
      document.body.classList.add(p + state.theme);
      document.body.classList.toggle(p + "dark", isDark());
    }
    var meta = document.getElementById(cfg.metaId);
    if (meta) meta.setAttribute("content", t.meta);
    if (window.AndroidThemeBridge && window.AndroidThemeBridge.updateTheme) {
      try {
        window.AndroidThemeBridge.updateTheme(isDark(), t.meta);
      } catch (_) {}
    }
    applyAccent();
  }

  function applyDensity() {
    if (!root) return;
    if (state.density === "comfortable") root.removeAttribute("data-density");
    else root.setAttribute("data-density", state.density);
  }

  function applyLayout() {
    if (!root || !state.layoutPref) return;
    root.setAttribute("data-layout", state.layout);
  }
  /** Recompute the auto layout; emit only when what is on screen changed. */
  function refreshLayout() {
    if (!state.layoutPref) return;
    var next = resolveLayout(state.layoutPref);
    if (next === state.layout) return;
    state.layout = next;
    applyLayout();
    emit();
  }

  if (hasDom) {
    applyTheme();
    applyDensity();
    applyLayout();
    if (window.matchMedia) {
      var mobileMql = window.matchMedia(cfg.mobileQuery);
      if (mobileMql.addEventListener) mobileMql.addEventListener("change", refreshLayout);
    }
    if (window.matchMedia) {
      var mql = window.matchMedia("(prefers-color-scheme: dark)");
      var onSystem = function () {
        if (!followSystem) return;
        state.theme = fallbackTheme();
        applyTheme();
        emit();
      };
      if (mql.addEventListener) mql.addEventListener("change", onSystem);
    }
    // Keep several windows of the same app in step.
    window.addEventListener("storage", function (ev) {
      if (ev.key === cfg.storagePrefix + "theme" || ev.key === cfg.storagePrefix + "accent-color") {
        var th = savedTheme();
        var ac = storageGet("accent-color");
        if (typeof th === "string" && cfg.themes[th]) {
          state.theme = th;
          followSystem = false;
        } else {
          followSystem = true;
          state.theme = fallbackTheme();
        }
        state.accent = typeof ac === "string" && ac ? ac : "default";
        applyTheme();
        emit();
      } else if (ev.key === cfg.storagePrefix + cfg.layoutKey && state.layoutPref) {
        state.layoutPref = savedLayoutPref();
        state.layout = resolveLayout(state.layoutPref);
        applyLayout();
        emit();
      }
    });
  }

  return {
    kit: kit,
    themes: cfg.themes,
    theme: function () {
      return state.theme;
    },
    themeDef: def,
    isDark: isDark,
    themePref: function () {
      return followSystem ? "system" : state.theme;
    },
    setTheme: function (id) {
      if (id === "system") {
        followSystem = true;
        state.theme = fallbackTheme();
        storageRemove("theme");
      } else {
        if (!cfg.themes[id]) return;
        state.theme = id;
        followSystem = false;
        storageSet("theme", id);
      }
      applyTheme();
      emit();
    },
    cycleTheme: function () {
      this.setTheme(ids[(ids.indexOf(state.theme) + 1) % ids.length]);
    },
    accent: function () {
      return state.accent;
    },
    setAccent: function (color) {
      state.accent = String(color || "default").trim().toLowerCase() || "default";
      storageSet("accent-color", state.accent);
      applyAccent();
      emit();
    },
    density: function () {
      return state.density;
    },
    setDensity: function (d) {
      if (DENSITIES.indexOf(d) < 0) return;
      state.density = d;
      applyDensity();
      emit();
    },
    layout: function () {
      return state.layout;
    },
    layoutPref: function () {
      return state.layoutPref || "auto";
    },
    isMobile: function () {
      return state.layout !== "desktop";
    },
    setLayout: function (pref) {
      if (LAYOUTS.indexOf(pref) < 0) return;
      state.layoutPref = pref;
      state.layout = resolveLayout(pref);
      storageSet(cfg.layoutKey, pref);
      applyLayout();
      emit();
    },
    subscribe: function (fn) {
      listeners.add(fn);
      return function () {
        listeners.delete(fn);
      };
    },
  };
}
