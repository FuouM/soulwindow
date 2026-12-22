// SoulWindow runtime — color-kit.js
// The accent colour maths, as ONE self-contained factory. It must not reference anything outside its
// own body: boot.js serialises it with Function.prototype.toString() into the pre-paint <head> script,
// and the live runtime calls the same function. One source, so the head script and the theme switcher
// can never drift apart again.

/** @returns {import("./color-kit").ColorKit} */
export function createColorKit() {
  var DEFAULT_HEX = "#0078d4";
  var PRESETS = [
    { id: "default", label: "Blue (Default)", hex: "#0078d4" },
    { id: "purple", label: "Purple", hex: "#8b5cf6" },
    { id: "pink", label: "Pink", hex: "#ec4899" },
    { id: "red", label: "Red", hex: "#ef4444" },
    { id: "orange", label: "Orange", hex: "#f97316" },
    { id: "amber", label: "Amber", hex: "#d97706" },
    { id: "green", label: "Green", hex: "#10b981" },
    { id: "teal", label: "Teal", hex: "#06b6d4" },
    { id: "slate", label: "Slate", hex: "#64748b" },
    { id: "green-yuri", label: "GreenYuri", hex: "#b1fe00" },
  ];
  var PRESET_HEX = {};
  for (var i = 0; i < PRESETS.length; i++) PRESET_HEX[PRESETS[i].id] = PRESETS[i].hex;

  function resolveHex(color) {
    if (!color || color === "default") return DEFAULT_HEX;
    var norm = String(color).trim().toLowerCase();
    if (PRESET_HEX[norm]) return PRESET_HEX[norm];
    var clean = norm.replace("#", "");
    if (/^([0-9a-f]{3}|[0-9a-f]{6})$/.test(clean)) {
      if (clean.length === 3) clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
      return "#" + clean;
    }
    return DEFAULT_HEX;
  }
  function parseHex(color) {
    var num = parseInt(resolveHex(color).slice(1), 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }
  function toHex(r, g, b) {
    var c = function (v) { return Math.max(0, Math.min(255, Math.round(v))); };
    var h = ((c(r) << 16) | (c(g) << 8) | c(b)).toString(16);
    return "#" + "000000".slice(h.length) + h;
  }
  /** Mix towards white (percent > 0) or black (percent < 0). */
  function adjust(hex, percent) {
    var f = percent / 100;
    var rgb = parseHex(hex);
    if (f >= 0) return toHex(rgb[0] + (255 - rgb[0]) * f, rgb[1] + (255 - rgb[1]) * f, rgb[2] + (255 - rgb[2]) * f);
    var m = 1 + f;
    return toHex(rgb[0] * m, rgb[1] * m, rgb[2] * m);
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h * 360, s, l];
  }
  function hslToRgb(h, s, l) {
    h = (h % 360) / 360;
    if (h < 0) h += 1;
    if (s === 0) return [Math.round(l * 255), Math.round(l * 255), Math.round(l * 255)];
    var hue2rgb = function (p, q, t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    return [Math.round(hue2rgb(p, q, h + 1 / 3) * 255), Math.round(hue2rgb(p, q, h) * 255), Math.round(hue2rgb(p, q, h - 1 / 3) * 255)];
  }
  /** WCAG 2 relative luminance, 0..1. */
  function luminance(hex) {
    var rgb = parseHex(hex);
    var lin = function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
  }
  /** WCAG 2 contrast ratio of two colours, 1..21. */
  function contrastRatio(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  /** `hex`, moved away from `against` (darker on a light colour, lighter on a dark one) only as far as `min` contrast needs. */
  function ensureContrast(hex, against, min) {
    var dir = contrastRatio(against, "#000000") > contrastRatio(against, "#ffffff") ? -1 : 1;
    var out = resolveHex(hex);
    for (var p = 1; p <= 100 && contrastRatio(out, against) < min; p++) out = adjust(hex, dir * p);
    return out;
  }
  /** Black or white text for a background you cannot change: white when it passes 4.5:1, else the better of the two (always 4.5:1 or more). */
  function contrastText(hex) {
    var white = contrastRatio(hex, "#ffffff");
    return white >= 4.5 || white >= contrastRatio(hex, "#000000") ? "#ffffff" : "#000000";
  }
  /**
   * An accent as a button fill with its text. WCAG alone puts black on saturated mid tones (pink, red,
   * violet), where white reads better; so if white is close (3.2:1), the text is white and the fill is
   * darkened just enough to reach 4.5:1. Brighter accents keep their exact colour and take black text.
   */
  function accentFill(color) {
    var hex = resolveHex(color);
    if (contrastRatio(hex, "#ffffff") >= 3.2) return { bg: ensureContrast(hex, "#ffffff", 4.5), text: "#ffffff" };
    return { bg: hex, text: "#000000" };
  }
  /** A very dark shade of the accent hue, for text on pale accent tints. */
  function deepText(hex, targetL, maxS) {
    if (targetL === undefined) targetL = 0.14;
    if (maxS === undefined) maxS = 0.75;
    var rgb = parseHex(hex);
    var hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    var yellowGreen = hsl[0] >= 45 && hsl[0] <= 95;
    var out = hslToRgb(hsl[0], Math.min(hsl[1], maxS), yellowGreen ? Math.min(targetL, 0.11) : targetL);
    return toHex(out[0], out[1], out[2]);
  }
  /** The accent hue at a lightness that passes contrast as link text on the theme's surface. */
  function linkColor(hex, dark) {
    var rgb = parseHex(hex);
    var hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    var h = hsl[0], s = hsl[1], l, out;
    if (dark) {
      l = h >= 45 && h <= 95 ? 0.6 : 0.7;
      out = hslToRgb(h, Math.max(0.65, Math.min(s, 0.9)), l);
      return toHex(out[0], out[1], out[2]);
    }
    if (h >= 45 && h <= 95) l = 0.22;
    else if (h > 95 && h < 190) l = 0.28;
    else if (h >= 190 && h <= 250) l = 0.36;
    else l = 0.34;
    out = hslToRgb(h, Math.max(0.6, Math.min(s, 0.95)), l);
    return ensureContrast(toHex(out[0], out[1], out[2]), "#ececec", 4.5);
  }

  /**
   * The Aero theme's accent tints (--sw-aero-*): the glass, the 7.css hover and pressed button
   * gradients, the group-box and badge tints. Only themes/aero.css reads them, but every family
   * sets them so a theme switch never leaves stale tints behind.
   */
  function aeroTints(hex) {
    var a = function (p) { return adjust(hex, p); };
    var pressedText = deepText(hex, 0.14, 0.75);
    // Glass is translucent and its text has a glow, so this is a brightness (YIQ) cut, not a contrast ratio.
    var rgb = parseHex(hex);
    var lightGlass = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 >= 125;
    return {
      "--sw-aero-light": a(25),
      "--sw-aero-mid": hex,
      "--sw-aero-dark": linkColor(hex, false),
      "--sw-aero-border": a(-32),
      "--sw-aero-pressed-1": a(90),
      "--sw-aero-pressed-2": a(77),
      "--sw-aero-pressed-3": a(60),
      "--sw-aero-pressed-4": a(41),
      "--sw-aero-pressed-border": a(-25),
      "--sw-aero-pressed-text": pressedText,
      "--sw-aero-hover-1": a(92),
      "--sw-aero-hover-2": a(76),
      "--sw-aero-hover-3": a(66),
      "--sw-aero-hover-border": a(8),
      "--sw-aero-badge-bg": a(68),
      "--sw-aero-badge-border": a(38),
      "--sw-aero-badge-text": deepText(hex, 0.16, 0.7),
      "--sw-aero-box-1": "#ffffff",
      "--sw-aero-box-2": a(75),
      "--sw-aero-box-border": a(40),
      "--sw-aero-divider": a(45),
      "--sw-aero-wall-1": a(60),
      "--sw-aero-wall-2": a(42),
      "--sw-aero-wall-3": a(25),
      "--sw-aero-glass-1": a(32),
      "--sw-aero-glass-2": a(18),
      "--sw-aero-glass-3": hex,
      "--sw-aero-glass-4": a(24),
      "--sw-aero-taskbar-1": a(35),
      "--sw-aero-taskbar-2": a(20),
      "--sw-aero-glass-text": lightGlass ? deepText(hex, 0.12, 0.75) : "#ffffff",
      "--sw-aero-glass-text-shadow": lightGlass
        ? "0 0 8px rgba(255, 255, 255, 0.95), 0 0 3px #ffffff, 0 1px 0 #ffffff"
        : "0 1px 2px rgba(0, 0, 0, 0.65), 0 0 6px rgba(0, 0, 0, 0.35)",
    };
  }

  /**
   * Every CSS custom property the accent drives, for one theme family.
   * family: "light" | "dark" | "high-contrast" | "aero". Aero is a light theme whose primaries sit a
   * little darker; every family returns the same keys. Other add-on themes pick the family closest
   * to them and derive any extra tints themselves from the exported helpers.
   */
  function accentPalette(color, family) {
    var hex = resolveHex(color);
    var a = function (p) { return adjust(hex, p); };
    var dark = family === "dark", hc = family === "high-contrast", aero = family === "aero";
    var onDark = dark || hc;
    var fill = accentFill(hex);
    var f = function (p) { return adjust(fill.bg, p); };
    // Hover and pressed fills move away from the text colour, so they never read worse than the
    // resting button. Black text on a dark theme has room to brighten; pressing always darkens.
    var fillHover = onDark && fill.text === "#000000" ? f(10) : f(-8);
    var link = linkColor(hex, onDark);

    var primary = hex, primaryHover = a(10), primaryActive = a(-12), primaryBorder = a(-22);
    var borderFocus = hex, buttonHover = a(90), buttonActive = a(78);
    var linkHover = onDark ? adjust(link, 15) : adjust(link, -15);
    if (dark) {
      primary = a(18); primaryHover = a(28); primaryActive = a(5); primaryBorder = a(-15);
      borderFocus = a(22); buttonHover = a(-72); buttonActive = a(-55); link = a(18); linkHover = a(32);
      // A deep accent (navy, maroon) would disappear on the dark surfaces.
      primary = ensureContrast(primary, "#2d2d2d", 3);
    } else if (hc) {
      primary = a(25); primaryHover = a(38); primaryActive = a(10); primaryBorder = a(-10);
      borderFocus = a(30); buttonHover = a(-60); buttonActive = a(-45); link = a(25); linkHover = a(40);
      primary = ensureContrast(primary, "#000000", 4.5);
    } else if (aero) {
      primary = a(-5); primaryHover = a(14); primaryActive = a(-18); primaryBorder = a(-25); borderFocus = a(10);
    }

    var fillBorder = f(-15);
    // A fill as dark as the window (navy on the dark theme) needs a lighter edge to show at all.
    if (onDark && contrastRatio(fill.bg, "#1e1e1e") < 2) primaryBorder = fillBorder = ensureContrast(fill.bg, "#2d2d2d", 3);
    if (onDark) {
      var surface = dark ? "#2f3a44" /* --sys-bg-active, the lightest it sits on */ : "#000000", min = dark ? 4.5 : 7;
      link = ensureContrast(link, surface, min);
      linkHover = ensureContrast(linkHover, surface, min);
      // The control text these sit under is near white.
      buttonHover = ensureContrast(buttonHover, "#e0e0e0", 4.5);
      buttonActive = ensureContrast(buttonActive, "#e0e0e0", 4.5);
    }
    // Focus borders are the only focus cue on some controls: 3:1 against the field they surround.
    if (!aero) borderFocus = ensureContrast(borderFocus, dark ? "#2d2d2d" : hc ? "#000000" : "#ffffff", 3);

    var pal = {
      "--sys-accent": hex,
      "--sys-primary": primary,
      "--sys-primary-border": primaryBorder,
      "--sys-primary-hover": primaryHover,
      "--sys-primary-active": primaryActive,
      "--sys-highlight-bg": fill.bg,
      "--sys-highlight-text": fill.text,
      "--sys-border-focus": borderFocus,
      "--sys-button-hover": buttonHover,
      "--sys-button-active": buttonActive,
      "--sys-button-primary-bg": fill.bg,
      "--sys-button-primary-border": aero ? primaryBorder : fillBorder,
      "--sys-button-primary-hover": fillHover,
      "--sys-button-primary-active": f(-15),
      "--sys-link": link,
      "--sys-link-hover": linkHover,
    };
    var tints = aeroTints(hex);
    for (var k in tints) pal[k] = tints[k];
    return pal;
  }

  return {
    DEFAULT_HEX: DEFAULT_HEX,
    PRESETS: PRESETS,
    resolveHex: resolveHex,
    parseHex: parseHex,
    toHex: toHex,
    adjust: adjust,
    rgbToHsl: rgbToHsl,
    hslToRgb: hslToRgb,
    luminance: luminance,
    contrastRatio: contrastRatio,
    ensureContrast: ensureContrast,
    contrastText: contrastText,
    accentFill: accentFill,
    deepText: deepText,
    linkColor: linkColor,
    accentPalette: accentPalette,
    aeroTints: aeroTints,
  };
}
