// SoulWindow runtime — config.js: theme registry and option defaults shared by boot.js and soulwindow.js.

/**
 * Built-in themes. `bg` / `text` paint <html> before the CSS loads (no white flash in dark mode);
 * `meta` is the browser / Android status-bar colour.
 * @type {Record<string, import("./config").ThemeDef>}
 */
export const DEFAULT_THEMES = {
  light: { family: "light", label: "Light", meta: "#f5f5f5", bg: "#ececec", text: "#000000" },
  dark: { family: "dark", label: "Dark", meta: "#181818", bg: "#1e1e1e", text: "#e0e0e0" },
  "high-contrast": { family: "high-contrast", label: "High Contrast", meta: "#000000", bg: "#000000", text: "#ffffff" },
};

/**
 * Add-on themes SoulWindow ships beside the core three. Not in DEFAULT_THEMES, so an app opts in:
 *   themes: { ...DEFAULT_THEMES, aero: AERO_THEME }   and   import "soulwindow/css/themes/aero.css"
 * @type {import("./config").ThemeDef}
 */
export const AERO_THEME = { family: "aero", label: "Aero", meta: "#3a8bdc", bg: "#d2e6f9", text: "#162030" };

export const DENSITIES = /** @type {const} */ (["compact", "comfortable", "touch"]);

/**
 * Layout preferences: "auto" follows MOBILE_QUERY, the others are a manual override.
 *   desktop        the desktop UI
 *   mobile         the phone UI: Apple HIG sizes in the WinForms look
 *   mobile-dense   the desktop UI made tappable (touch density): the older, denser mobile mode
 */
export const LAYOUTS = /** @type {const} */ (["auto", "desktop", "mobile", "mobile-dense"]);

/** When the "auto" layout picks mobile: narrow windows, phones held sideways, and touch tablets up to 1024px. */
export const MOBILE_QUERY =
  "(max-width: 768px), (max-height: 550px) and (orientation: landscape), (pointer: coarse) and (max-width: 1024px)";

/** @param {import("./config").SoulWindowOptions} [o] @returns {import("./config").ResolvedOptions} */
export function resolveOptions(o) {
  o = o || {};
  var themes = o.themes || DEFAULT_THEMES;
  return {
    storagePrefix: o.storagePrefix == null ? "sw-" : o.storagePrefix,
    themes: themes,
    defaultTheme: o.defaultTheme && (o.defaultTheme === "system" || themes[o.defaultTheme]) ? o.defaultTheme : "system",
    density: o.density || "comfortable",
    layout: o.layout && LAYOUTS.indexOf(o.layout) >= 0 ? o.layout : null,
    mobileQuery: o.mobileQuery || MOBILE_QUERY,
    autoMobile: o.autoMobile === "mobile-dense" ? "mobile-dense" : "mobile",
    layoutKey: o.layoutKey || "layout",
    legacyLayoutKey: o.legacyLayoutKey === undefined ? "ui-mode" : o.legacyLayoutKey,
    metaId: o.metaId || "sw-theme-color-meta",
    themeAliases: o.themeAliases || {},
    legacyClassPrefix: o.legacyClassPrefix || null,
  };
}
