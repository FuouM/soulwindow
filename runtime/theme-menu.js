/** Items of a Theme menu: see theme-menu.d.ts. */
export function themeMenuItems(sw, opts) {
  opts = opts || {};
  var state = opts.state || sw, system = opts.system !== false, items = [];
  var radio = function (label, checked, action) {
    items.push({ label: label, radio: true, checked: checked, action: action });
  };
  // Without a System row the theme on screen is the choice, also while it still follows the OS.
  var theme = system ? state.themePref() : state.theme();
  if (system) radio(opts.systemLabel || "System", theme === "system", function () {
    sw.setTheme("system");
  });
  Object.keys(sw.themes).forEach(function (id) {
    radio(sw.themes[id].label, theme === id, function () {
      sw.setTheme(id);
    });
  });
  if (opts.layouts && opts.layouts.length) {
    var layout = state.layoutPref();
    items.push("separator");
    opts.layouts.forEach(function (l) {
      radio(l.label, layout === l.pref, function () {
        sw.setLayout(l.pref);
      });
    });
  }
  return items;
}
