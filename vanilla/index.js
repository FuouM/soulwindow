// SoulWindow vanilla — DOM factories for apps without a framework (Curator dashboard,
// probable-video-editor). They build exactly the markup the Solid components render, so the CSS is
// shared and the two worlds look identical.
import { nextListRow, nextMenuIndex } from "../runtime/menu.js";
import { pianoLayout } from "../runtime/piano.js";
import { formatTime, sectionAt } from "../runtime/player.js";
import { clampSize, splitterKeySize } from "../runtime/splitter.js";

/** The words the helpers say themselves; setLabels() translates them. */
var LABELS = {
  close: "Close",
  dismiss: "Dismiss",
  delete: "Delete",
  increase: "Increase",
  decrease: "Decrease",
  mute: "Mute",
  muteShort: "M",
  solo: "Solo",
  soloShort: "S",
  recordArm: "Record arm",
  recordArmShort: "R",
  monitor: "Input monitoring",
  monitorShort: "I",
};
/** Translations for elements made from now on. */
export function setLabels(next) {
  for (var k in next) LABELS[k] = next[k];
}
function isTouch() {
  var r = document.documentElement;
  return r.getAttribute("data-density") === "touch" || (r.getAttribute("data-layout") || "").indexOf("mobile") === 0;
}
var lastId = 0;
function uid() {
  return "sw-v" + ++lastId;
}

function el(tag, cls, attrs) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (attrs) for (var k in attrs) if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
  return e;
}
function append(parent, child) {
  if (child == null) return;
  if (typeof child === "string") parent.appendChild(document.createTextNode(child));
  else parent.appendChild(child);
}

/** <i class="bi bi-NAME">. */
export function icon(name) {
  return el("i", "bi bi-" + name, { "aria-hidden": "true" });
}

/** Inline SVG icon from a Lucide `IconNode` tuple array (`.sw-icon-svg`). */
export function svgIcon(node, opts) {
  opts = opts || {};
  var span = el("span", "sw-icon-svg" + (opts.struck ? " sw-icon-svg--struck" : "") + (opts.class ? " " + opts.class : ""), {
    title: opts.title,
    "aria-hidden": opts.title ? null : "true",
  });
  if (opts.size != null) span.style.fontSize = typeof opts.size === "number" ? opts.size + "px" : opts.size;
  if (opts.color) span.style.color = opts.color;
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  if (opts.strokeWidth != null) svg.style.strokeWidth = String(opts.strokeWidth);
  for (var i = 0; i < node.length; i++) {
    var entry = node[i];
    var child = document.createElementNS("http://www.w3.org/2000/svg", entry[0]);
    var attrs = entry[1];
    for (var k in attrs) child.setAttribute(k, String(attrs[k]));
    svg.appendChild(child);
  }
  span.appendChild(svg);
  return span;
}

/** A `.win-button`. size: "compact" (default with text) | "sm" | "xs" | "icon" (default without text) | "icon-sm". */
export function button(opts) {
  var hasText = opts.text != null && opts.text !== "";
  var size = opts.size || (opts.icon && !hasText ? "icon" : "compact");
  var cls = "win-button ds-btn-" + size;
  if (opts.variant === "primary") cls += " primary";
  if (opts.variant === "danger") cls += " ds-btn-danger";
  if (opts.active) cls += " active";
  if (opts.class) cls += " " + opts.class;
  var b = el("button", cls, { type: "button", title: opts.title, "aria-label": opts.ariaLabel || (hasText ? null : opts.title) });
  b.disabled = !!opts.disabled;
  if (opts.icon) {
    var w = el("span", "ds-btn-icon-wrap");
    append(w, typeof opts.icon === "string" ? icon(opts.icon) : opts.icon);
    b.appendChild(w);
  }
  if (hasText) {
    var t = el("span", "ds-btn-text");
    append(t, opts.text);
    b.appendChild(t);
  }
  if (opts.onClick) b.addEventListener("click", opts.onClick);
  return b;
}

/** [icon] text. */
export function iconText(iconName, text) {
  var s = el("span", "ds-icon-text");
  var i = el("span", "ds-icon-inline");
  i.appendChild(icon(iconName));
  s.appendChild(i);
  var t = el("span");
  append(t, text);
  s.appendChild(t);
  return s;
}

/** A `.group-box`; returns the box and its body (put content in `body`). */
export function groupBox(opts) {
  var box = el("div", "group-box" + (opts.flush ? " group-box--flush" : "") + (opts.class ? " " + opts.class : ""));
  var title = el("div", "group-box-title");
  append(title, opts.icon ? iconText(opts.icon, opts.title) : opts.title);
  box.appendChild(title);
  if (opts.actions && opts.actions.length) {
    var a = el("div", "group-box-actions");
    opts.actions.forEach(function (x) { a.appendChild(x); });
    box.appendChild(a);
    box.classList.add("group-box--has-actions");
  }
  var body = el("div", "group-box-body");
  box.appendChild(body);
  return { root: box, body: body };
}

/** A `.ds-switch`. Returns the button; call `.set(checked)` on the result to update it. */
export function toggle(opts) {
  var b = el("button", "ds-switch", { type: "button", role: "switch", "aria-label": opts.ariaLabel, title: opts.title });
  var track = el("span", "ds-switch-track");
  track.appendChild(el("span", "ds-switch-thumb"));
  b.appendChild(track);
  if (opts.label) {
    var l = el("span", "ds-switch-label");
    append(l, opts.label);
    b.appendChild(l);
  }
  var checked = !!opts.checked;
  var set = function (v) {
    checked = !!v;
    b.classList.toggle("checked", checked);
    b.setAttribute("aria-checked", String(checked));
  };
  set(checked);
  b.disabled = !!opts.disabled;
  b.addEventListener("click", function () {
    set(!checked);
    if (opts.onChange) opts.onChange(checked);
  });
  b.set = set;
  return b;
}

/** A `.ds-segmented-switch`. Returns the group; call `.set(value)` to change the selection. */
export function segmented(opts) {
  var g = el("div", "ds-segmented-switch" + (opts.fill ? " ds-segmented-switch--fill" : ""), { role: "radiogroup", "aria-label": opts.ariaLabel });
  var value = opts.value;
  var btns = opts.options.map(function (o) {
    var b = button({ icon: o.icon, text: o.text, title: o.title, class: "ds-segmented-btn", onClick: function () {
      set(o.value);
      if (opts.onChange) opts.onChange(o.value);
    } });
    b.className = b.className.replace(/ ds-btn-\S+/, "");
    b.setAttribute("role", "radio");
    b.dataset.value = o.value;
    g.appendChild(b);
    return b;
  });
  var set = function (v) {
    value = v;
    btns.forEach(function (b) {
      var on = b.dataset.value === v;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", String(on));
    });
  };
  set(value);
  g.set = set;
  return g;
}

/** A `.ds-banner`. tone: "info" | "ok" | "warn" | "error". */
export function banner(opts) {
  var b = el("div", "ds-banner" + (opts.tone && opts.tone !== "info" ? " ds-banner--" + opts.tone : ""), { role: opts.tone === "error" ? "alert" : "status" });
  if (opts.icon) b.appendChild(icon(opts.icon));
  var t = el("span");
  append(t, opts.text);
  b.appendChild(t);
  if (opts.actions && opts.actions.length) {
    var a = el("span", "ds-banner-actions");
    opts.actions.forEach(function (x) { a.appendChild(x); });
    b.appendChild(a);
  }
  return b;
}

/** The spinning yin-yang with a message (an ellipsis is added). */
export function loading(message, inline) {
  var d = el("div", "ds-loading-screen" + (inline ? " ds-loading-screen--inline" : ""), { role: "status", "aria-live": "polite" });
  d.innerHTML =
    '<svg class="ds-yinyang-spinner" viewBox="0 0 100 100" width="18" height="18" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#c62828" stroke-width="4"/>' +
    '<path d="M 50 4 A 46 46 0 0 1 50 96 A 23 23 0 0 1 50 50 A 23 23 0 0 0 50 4 Z" fill="#e53935"/>' +
    '<circle cx="50" cy="27" r="7.5" fill="#e53935"/><circle cx="50" cy="73" r="7.5" fill="#ffffff"/></svg>';
  var t = el("span", "ds-loading-text");
  t.textContent = (message || "Loading") + "…";
  d.appendChild(t);
  return d;
}

/** A `.ds-progress-track`. value: 0..1, or undefined for indeterminate. Call `.set(value)` on the result to update it. */
export function progressBar(opts) {
  opts = opts || {};
  var cls = "ds-progress-track" + (opts.thin ? " ds-progress-track--thin" : "") + (opts.error ? " ds-progress-track--error" : "") + (opts.class ? " " + opts.class : "");
  var d = el("div", cls, { role: "progressbar", "aria-label": opts.ariaLabel, "aria-valuemin": "0", "aria-valuemax": "100" });
  var fill = el("div", "ds-progress-fill");
  d.appendChild(fill);
  var set = function (value) {
    var busy = value == null;
    d.classList.toggle("ds-progress-track--indeterminate", busy);
    if (busy) {
      d.removeAttribute("aria-valuenow");
      fill.style.removeProperty("width");
    } else {
      var pct = Math.min(100, Math.max(0, value * 100));
      d.setAttribute("aria-valuenow", String(Math.round(pct)));
      fill.style.width = pct + "%";
    }
  };
  set(opts.value);
  d.set = set;
  return d;
}

/** A `.ds-drop-zone` (icon defaults to "image"). Call `.setActive(on)` on the result while files are dragged over it. */
export function dropZone(opts) {
  opts = opts || {};
  var d = el("div", "ds-drop-zone" + (opts.class ? " " + opts.class : ""));
  var box = el("div", "ds-drop-icon");
  box.appendChild(icon(opts.icon || "image"));
  d.appendChild(box);
  var t = el("span");
  append(t, opts.text);
  d.appendChild(t);
  d.setActive = function (on) {
    d.classList.toggle("ds-drop-active", !!on);
  };
  d.setActive(opts.active);
  return d;
}

/** A `.daw-seek` bar (pro layer), the plain-DOM twin of SeekBar in soulwindow/solid/pro: integer positions
 * 0..max, fill to the value, marks, a hover tip when `format` is given. Drag or click to seek; arrows step
 * one, Page Up/Down ten, Home/End jump. Returns the root; `.set(value)`, `.setMax(max)`, `.setMarks(marks)`,
 * `.setDisabled(on)` update it. A seek also moves the bar itself, so `onInput` need not call `.set()`. */
export function seekBar(opts) {
  var value = 0, max = 0, marks = [], disabled = !!opts.disabled, hover = null, dragging = false;
  var d = el("div", "daw-seek" + (opts.class ? " " + opts.class : ""), { role: "slider", "aria-label": opts.ariaLabel, "aria-valuemin": "0" });
  var fill = el("div", "daw-seek-fill");
  var tip = el("div", "daw-seek-tip");
  var markEls = [];
  d.appendChild(fill);

  var clampValue = function (v) {
    return Math.min(max, Math.max(0, Math.round(v)));
  };
  var pct = function (v) {
    return max > 0 ? (clampValue(v) / max) * 100 : 0;
  };
  var inert = function () {
    return disabled || max <= 0;
  };
  var renderTip = function () {
    var at = dragging ? value : hover;
    if (!opts.format || at === null) {
      if (tip.parentNode) tip.parentNode.removeChild(tip);
      return;
    }
    tip.style.left = Math.min(94, Math.max(6, pct(at))) + "%";
    tip.textContent = opts.format(at);
    if (!tip.parentNode) d.appendChild(tip);
  };
  var render = function () {
    var off = inert();
    d.tabIndex = off ? -1 : 0;
    d.setAttribute("aria-valuemax", String(max));
    d.setAttribute("aria-valuenow", String(value));
    if (opts.format) d.setAttribute("aria-valuetext", opts.format(value));
    if (off) d.setAttribute("aria-disabled", "true");
    else d.removeAttribute("aria-disabled");
    d.classList.toggle("is-dragging", dragging);
    fill.style.width = pct(value) + "%";
    for (var i = 0; i < markEls.length; i++) markEls[i].style.left = pct(marks[i].value) + "%";
    renderTip();
  };
  var renderMarks = function () {
    for (var i = 0; i < markEls.length; i++) d.removeChild(markEls[i]);
    markEls = [];
    for (var j = 0; j < marks.length; j++) {
      var m = el("div", "daw-seek-mark", { title: marks[j].title });
      d.insertBefore(m, tip.parentNode ? tip : null);
      markEls.push(m);
    }
  };
  var emit = function (v) {
    var next = clampValue(v);
    if (next === value) return;
    value = next;
    render();
    opts.onInput(next);
  };
  var at = function (ev) {
    var r = d.getBoundingClientRect();
    return clampValue(((ev.clientX - r.left) / Math.max(r.width, 1)) * max);
  };
  var end = function (ev) {
    if (!d.hasPointerCapture(ev.pointerId)) return;
    d.releasePointerCapture(ev.pointerId);
    dragging = false;
    render();
    if (opts.onScrubEnd) opts.onScrubEnd();
  };

  d.addEventListener("pointerdown", function (ev) {
    if (inert() || ev.button !== 0) return;
    d.setPointerCapture(ev.pointerId);
    d.focus();
    dragging = true;
    render();
    if (opts.onScrubStart) opts.onScrubStart();
    emit(at(ev));
  });
  d.addEventListener("pointermove", function (ev) {
    if (inert()) return;
    var v = at(ev);
    hover = v;
    renderTip();
    if (d.hasPointerCapture(ev.pointerId)) emit(v);
  });
  d.addEventListener("pointerleave", function () {
    hover = null;
    renderTip();
  });
  d.addEventListener("pointerup", end);
  d.addEventListener("pointercancel", end);
  d.addEventListener("keydown", function (ev) {
    if (inert()) return;
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1, PageDown: -10, PageUp: 10 }[ev.key];
    if (step !== undefined) emit(value + step);
    else if (ev.key === "Home") emit(0);
    else if (ev.key === "End") emit(max);
    else return;
    ev.preventDefault();
    ev.stopPropagation();
  });

  d.set = function (v) {
    value = clampValue(v);
    render();
  };
  d.setMax = function (m) {
    max = Math.max(0, Math.round(m));
    value = clampValue(value);
    render();
  };
  d.setMarks = function (list) {
    marks = list ? list.slice() : [];
    renderMarks();
    render();
  };
  d.setDisabled = function (on) {
    disabled = !!on;
    render();
  };
  max = Math.max(0, Math.round(opts.max));
  value = clampValue(opts.value || 0);
  d.setMarks(opts.marks);
  return d;
}

/** Positions of a timeSeek bar per second. */
var SEEK_RES = 10;
/**
 * A seekBar over a song or movie in seconds: the tip shows the time and the section under the pointer, and each section
 * after the first gets a mark. After a drag the bar gives the focus back, so the arrow keys stay the page's own.
 * Returns the bar with `setSong(duration, sections)` and `setTime(t)`, which is cheap to call every frame.
 */
export function timeSeek(opts) {
  var sections = [], shown = -1;
  var bar = seekBar({
    max: 0,
    class: opts.class,
    ariaLabel: opts.ariaLabel,
    format: function (v) {
      var t = v / SEEK_RES, s = sectionAt(sections, t);
      return s ? formatTime(t) + "  " + s.name : formatTime(t);
    },
    onInput: function (v) {
      shown = v; // the bar has moved itself
      opts.onSeek(v / SEEK_RES);
    },
    onScrubStart: opts.onScrubStart,
    onScrubEnd: function () {
      bar.blur();
      if (opts.onScrubEnd) opts.onScrubEnd();
    },
  });
  if (opts.id) bar.id = opts.id;
  bar.setSong = function (duration, list) {
    sections = list || [];
    shown = -1;
    bar.setMax(Math.max(0, Math.floor(duration * SEEK_RES)));
    bar.setMarks(sections.slice(1).map(function (s) {
      return { value: Math.round(s.start * SEEK_RES), title: s.name };
    }));
  };
  bar.setTime = function (t) {
    // The epsilon keeps v / SEEK_RES, a seek from the bar, on its own position.
    var v = Math.floor(t * SEEK_RES + 1e-6);
    if (v === shown) return;
    shown = v;
    bar.set(v);
  };
  return bar;
}

/**
 * The layout toggle bound to a controller: Auto / Desktop / Mobile / Mobile dense. Follows changes made
 * elsewhere (another window, the app); call `destroy()` when removing it.
 */
export function layoutSwitch(sw, opts) {
  opts = opts || {};
  var labels = opts.labels || {};
  var text = function (key, fallback) {
    return opts.iconsOnly ? undefined : labels[key] || fallback;
  };
  var g = segmented({
    value: sw.layoutPref(),
    fill: opts.fill,
    ariaLabel: labels.layout || "Layout",
    options: [
      { value: "auto", icon: "display", text: text("auto", "Auto"), title: labels.auto || "Auto" },
      { value: "desktop", icon: "pc-display", text: text("desktop", "Desktop"), title: labels.desktop || "Desktop" },
      { value: "mobile", icon: "phone", text: text("mobile", "Mobile"), title: labels.mobile || "Mobile" },
      { value: "mobile-dense", icon: "grid-3x3-gap", text: text("mobileDense", "Mobile dense"), title: labels.mobileDense || "Mobile dense" },
    ],
    onChange: function (v) {
      sw.setLayout(v);
      if (opts.onChange) opts.onChange(v);
    },
  });
  g.destroy = sw.subscribe(function (s) {
    g.set(s.layoutPref);
  });
  return g;
}

/** Top bar of a screen (`.sw-appbar`): title, optional back button and actions. `setTitle()` changes the title. */
export function appBar(opts) {
  var h = el("header", "sw-appbar" + (opts.class ? " " + opts.class : ""));
  var lead = el("div", "sw-appbar-leading");
  if (opts.onBack) {
    lead.appendChild(button({ icon: "chevron-left", text: opts.backText || "Back", size: "sm", class: "sw-appbar-back", onClick: opts.onBack }));
  } else if (opts.leading) {
    opts.leading.forEach(function (n) {
      lead.appendChild(n);
    });
  }
  var title = el("h1", "sw-appbar-title");
  append(title, opts.title);
  var actions = el("div", "sw-appbar-actions");
  (opts.actions || []).forEach(function (n) {
    actions.appendChild(n);
  });
  h.append(lead, title, actions);
  h.setTitle = function (t) {
    title.textContent = "";
    append(title, t);
  };
  return h;
}

/** Tab bar for the top-level views (`.sw-bottom-nav`). `set(value)` moves the highlight, `setBadge(value, n)` sets a count. */
export function bottomNav(opts) {
  var nav = el("nav", "sw-bottom-nav" + (opts.class ? " " + opts.class : ""), { "aria-label": opts.ariaLabel });
  var items = opts.items.map(function (it) {
    var b = el("button", "sw-bottom-nav-item", { type: "button", id: it.id });
    b.disabled = !!it.disabled;
    b.dataset.value = it.value;
    var ic = el("span", "sw-bottom-nav-icon");
    append(ic, typeof it.icon === "string" ? icon(it.icon) : it.icon);
    var badge = el("span", "sw-bottom-nav-badge");
    ic.appendChild(badge);
    var tx = el("span", "sw-bottom-nav-text");
    append(tx, it.text);
    b.append(ic, tx);
    b.addEventListener("click", function () {
      if (opts.onChange) opts.onChange(it.value);
    });
    nav.appendChild(b);
    return { value: it.value, btn: b, badge: badge };
  });
  nav.set = function (v) {
    items.forEach(function (i) {
      var on = i.value === v;
      i.btn.classList.toggle("active", on);
      if (on) i.btn.setAttribute("aria-current", "page");
      else i.btn.removeAttribute("aria-current");
    });
  };
  nav.setBadge = function (v, n) {
    items.forEach(function (i) {
      if (i.value !== v) return;
      var show = n != null && n !== 0 && n !== "";
      i.badge.textContent = show ? String(n) : "";
      i.badge.hidden = !show;
    });
  };
  opts.items.forEach(function (it) {
    nav.setBadge(it.value, it.badge);
  });
  nav.set(opts.value == null ? null : opts.value);
  return nav;
}

/** Checkbox (`.sw-check`). `set(checked, indeterminate)` and `setDisabled(on)` update it; `input` is the native one. */
export function checkbox(opts) {
  var l = el("label", "sw-check" + (opts.class ? " " + opts.class : ""), { title: opts.title });
  var input = el("input", "sw-check-input", { type: "checkbox", id: opts.id, "aria-label": opts.ariaLabel });
  l.appendChild(input);
  if (opts.text != null) {
    var t = el("span", "sw-check-text");
    append(t, opts.text);
    l.appendChild(t);
  }
  input.addEventListener("change", function () {
    if (opts.onChange) opts.onChange(input.checked);
  });
  l.input = input;
  l.set = function (checked, indeterminate) {
    input.checked = !!checked;
    input.indeterminate = !!indeterminate;
  };
  l.setDisabled = function (on) {
    input.disabled = !!on;
    l.classList.toggle("is-disabled", !!on);
  };
  l.set(opts.checked, opts.indeterminate);
  l.setDisabled(opts.disabled);
  return l;
}

/** Native `<select>` (`.input-field.ds-select`). `setOptions(options)` replaces the list and keeps the value if it is still in it. */
export function select(opts) {
  var s = el("select", "input-field ds-select" + (opts.class ? " " + opts.class : ""), { id: opts.id, title: opts.title, "aria-label": opts.ariaLabel });
  s.setOptions = function (options) {
    var value = s.value;
    s.textContent = "";
    options.forEach(function (o) {
      var e = el("option", "", { value: o.value });
      e.textContent = o.label;
      s.appendChild(e);
      if (o.value === value) s.value = value;
    });
  };
  s.setOptions(opts.options);
  if (opts.value != null) s.value = opts.value;
  s.disabled = !!opts.disabled;
  s.addEventListener("change", function () {
    if (opts.onChange) opts.onChange(s.value);
  });
  return s;
}

/** Decimal places of a number as written (0.25 → 2, 1e-7 → 7). */
function places(n) {
  var s = String(n), exp = s.indexOf("e-");
  if (exp >= 0) return Number(s.slice(exp + 2)) + places(Number(s.slice(0, exp)));
  var dot = s.indexOf(".");
  return dot < 0 ? 0 : s.length - dot - 1;
}

/** NumericUpDown (`.sw-spin`), the twin of the Solid one: typing commits on Enter or blur (clamped, snapped to
 * the step), Escape puts the value back, arrows and Page Up / Down step, the buttons repeat while held.
 * `set(value)`, `setRange(min, max)` and `setDisabled(on)` update it; `input` is the text box, `value` the number. */
export function numericUpDown(opts) {
  var step = opts.step > 0 ? opts.step : 1, decimals = Math.max(0, opts.decimals || 0);
  var min = -Infinity, max = Infinity, value = opts.value, disabled = false;
  var box = el("div", "sw-spin" + (opts.class ? " " + opts.class : ""), { title: opts.title });
  var input = el("input", "input-field sw-spin-input", {
    id: opts.id, type: "text", inputmode: "decimal", autocomplete: "off", role: "spinbutton", "aria-label": opts.ariaLabel,
  });
  var format = function (v) {
    return v.toFixed(decimals);
  };
  var dirty = function () {
    return input.value !== format(value);
  };
  var parse = function () {
    var t = input.value.trim().replace(",", "."), n = t === "" ? NaN : Number(t);
    return isFinite(n) ? n : undefined;
  };
  var normalize = function (v) {
    var base = isFinite(min) ? min : 0;
    var n = Math.min(max, Math.max(min, opts.snap === false ? v : base + Math.round((v - base) / step) * step));
    return Number(n.toFixed(Math.min(15, Math.max(decimals, places(step), isFinite(min) ? places(min) : 0))));
  };
  var show = function () {
    input.value = format(value);
    input.setAttribute("aria-valuenow", String(value));
  };
  var emit = function (next) {
    var changed = next !== value;
    value = next;
    show();
    if (changed && opts.onChange) opts.onChange(next);
  };
  var commit = function () {
    if (!dirty()) return;
    var typed = parse();
    if (typed === undefined) show();
    else emit(normalize(typed));
  };
  var stepBy = function (times) {
    if (disabled) return false;
    var typed = dirty() ? parse() : undefined, from = typed === undefined ? value : typed, next = normalize(from + times * step);
    emit(next);
    return next !== from;
  };
  var delay, repeat;
  var stop = function () {
    clearTimeout(delay);
    clearInterval(repeat);
    ["pointerup", "pointercancel", "blur"].forEach(function (t) {
      window.removeEventListener(t, stop);
    });
  };
  var spinButton = function (dir) {
    var b = el("button", "sw-spin-btn " + (dir > 0 ? "sw-spin-up" : "sw-spin-down"), { type: "button", "aria-label": dir > 0 ? LABELS.increase : LABELS.decrease });
    b.tabIndex = -1;
    b.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 || disabled) return;
      ev.preventDefault();
      stop();
      if (!stepBy(dir)) return;
      ["pointerup", "pointercancel", "blur"].forEach(function (t) {
        window.addEventListener(t, stop);
      });
      delay = setTimeout(function () {
        repeat = setInterval(function () {
          if (!box.isConnected || !stepBy(dir)) stop();
        }, 60);
      }, 400);
    });
    b.addEventListener("pointerleave", stop);
    b.addEventListener("mousedown", function (ev) {
      ev.preventDefault();
    });
    b.addEventListener("click", function (ev) {
      if (ev.detail === 0) stepBy(dir); // no pointer: assistive tech
    });
    return b;
  };
  input.addEventListener("blur", commit);
  input.addEventListener("keydown", function (ev) {
    if (ev.isComposing) return;
    var times = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[ev.key];
    if (times) {
      ev.preventDefault();
      stepBy(times);
    } else if (ev.key === "Enter") {
      // Only an edit is taken here; with nothing to commit, Enter goes on to the form or dialog.
      if (dirty()) ev.preventDefault();
      commit();
    } else if (ev.key === "Escape" && dirty()) {
      ev.preventDefault();
      ev.stopPropagation();
      show();
    }
  });
  var btns = el("span", "sw-spin-btns"), up = spinButton(1), down = spinButton(-1);
  btns.appendChild(up);
  btns.appendChild(down);
  box.appendChild(input);
  box.appendChild(btns);
  box.input = input;
  box.set = function (v) {
    value = v;
    show();
  };
  box.setRange = function (lo, hi) {
    min = lo == null ? -Infinity : lo;
    max = hi == null ? Infinity : hi;
    [["aria-valuemin", lo], ["aria-valuemax", hi]].forEach(function (a) {
      if (a[1] == null) input.removeAttribute(a[0]);
      else input.setAttribute(a[0], String(a[1]));
    });
  };
  box.setDisabled = function (on) {
    disabled = input.disabled = up.disabled = down.disabled = !!on;
    if (on) stop();
    box.classList.toggle("is-disabled", disabled);
  };
  Object.defineProperty(box, "value", {
    get: function () {
      return value;
    },
  });
  box.setRange(opts.min, opts.max);
  box.setDisabled(opts.disabled);
  show();
  return box;
}

/** One line of a property sheet (`.sw-field`) around `control`; `setValue(text)` changes the text at the end. */
export function fieldRow(opts) {
  var row = el("div", "sw-field" + (opts.inline ? " sw-field--inline" : "") + (opts.class ? " " + opts.class : ""), { title: opts.title });
  var l = el("label", "sw-field-label", { for: opts.for });
  append(l, opts.label);
  row.appendChild(l);
  append(row, opts.control);
  var out = null;
  row.setValue = function (text) {
    if (!out) {
      out = el("output", "sw-field-value", { for: opts.for });
      row.insertBefore(out, hint);
    }
    out.textContent = text;
  };
  var hint = null;
  if (opts.hint != null) {
    hint = el("span", "sw-field-hint");
    append(hint, opts.hint);
    row.appendChild(hint);
  }
  if (opts.value != null) row.setValue(opts.value);
  return row;
}

/** A key combination as a key cap (`.sw-kbd`). */
export function kbd(opts) {
  var k = el("kbd", "sw-kbd" + (opts.conflict ? " sw-kbd--conflict" : "") + (opts.class ? " " + opts.class : ""), { title: opts.title });
  append(k, opts.keys);
  if (opts.onRemove) {
    var b = el("button", "sw-kbd-remove", { type: "button", "aria-label": LABELS.delete + " " + opts.keys });
    b.appendChild(icon("x-lg"));
    b.addEventListener("click", opts.onRemove);
    k.appendChild(b);
  }
  return k;
}

/** List box (`.sw-list`), the twin of ListBox: the list has the focus, arrows and clicks select, Enter or a double
 * click activates. A selection moves the highlight itself. `set(value)` moves it, `setItems(items)` replaces the rows. */
export function listBox(opts) {
  var id = uid(), items = [], rows = [], value = opts.value == null ? null : opts.value;
  var list = el("div", "sw-list" + (opts.plain ? " sw-list--plain" : "") + (opts.class ? " " + opts.class : ""), {
    id: opts.id, role: "listbox", "aria-label": opts.ariaLabel,
  });
  list.tabIndex = 0;
  var index = function () {
    for (var i = 0; i < items.length; i++) if (items[i].value === value) return i;
    return -1;
  };
  var reveal = function (row) {
    // Moves the list only: scrollIntoView() would also scroll the page around it.
    var top = row.offsetTop, bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  };
  var render = function () {
    var at = index();
    rows.forEach(function (row, i) {
      row.classList.toggle("is-selected", i === at);
      row.setAttribute("aria-selected", String(i === at));
    });
    if (at < 0) return list.removeAttribute("aria-activedescendant");
    list.setAttribute("aria-activedescendant", rows[at].id);
    reveal(rows[at]);
  };
  var pick = function (i) {
    if (i < 0 || items[i].value === value) return;
    value = items[i].value;
    render();
    if (opts.onSelect) opts.onSelect(value);
  };
  /** Row under an event, unless it is disabled. */
  var hit = function (ev) {
    var row = ev.target.closest ? ev.target.closest(".sw-list-item") : null, i = rows.indexOf(row);
    return i >= 0 && !items[i].disabled ? i : -1;
  };
  list.addEventListener("click", function (ev) {
    pick(hit(ev));
  });
  list.addEventListener("dblclick", function (ev) {
    var i = hit(ev);
    if (i >= 0 && opts.onActivate) opts.onActivate(items[i].value);
  });
  list.addEventListener("contextmenu", function (ev) {
    // The menu key has no row under it: it means the selected one.
    var i = ev.target === list ? index() : hit(ev);
    if (i >= 0 && opts.onContextMenu) opts.onContextMenu(items[i].value, ev);
  });
  list.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
    var at = index();
    if (ev.key === "Enter") {
      if (at < 0 || items[at].disabled || !opts.onActivate) return;
      ev.preventDefault();
      return opts.onActivate(value);
    }
    var page = rows.length ? Math.max(1, Math.floor(list.clientHeight / (rows[0].offsetHeight || 1)) - 1) : 1;
    var next = nextListRow(ev.key, items, at, page);
    if (next === undefined) return;
    ev.preventDefault();
    pick(next);
  });
  list.set = function (v) {
    if (v === value) return;
    value = v == null ? null : v;
    render();
  };
  list.setItems = function (next) {
    items = next.slice();
    list.textContent = "";
    rows = items.map(function (it, i) {
      var row = el("div", "sw-list-item" + (it.dim ? " is-dim" : ""), { id: id + "-" + i, role: "option", "aria-disabled": it.disabled ? "true" : null });
      [["sw-list-index", it.index], ["sw-list-label", it.label], ["sw-list-meta", it.meta]].forEach(function (part) {
        if (part[1] == null) return;
        var e = el("span", part[0]);
        e.textContent = part[1];
        row.appendChild(e);
      });
      list.appendChild(row);
      return row;
    });
    if (!rows.length && opts.empty != null) {
      var none = el("div", "sw-list-empty");
      append(none, opts.empty);
      list.appendChild(none);
    }
    render();
  };
  list.setItems(opts.items || []);
  return list;
}

/** Tab row (`.ds-subtabs`). `set(id)` moves the highlight; arrows, Home and End move between the tabs. */
export function subTabs(opts) {
  var root = el("div", "ds-subtabs" + (opts.class ? " " + opts.class : ""));
  var row = el("div", "ds-subtabs-left", { role: "tablist", "aria-label": opts.ariaLabel });
  var btns = opts.tabs.map(function (tab) {
    var b = button({ text: tab.label, icon: tab.icon, title: tab.title, class: "ds-subtab", onClick: function () {
      root.set(tab.id);
      opts.onSwitch(tab.id);
    } });
    if (tab.count != null) {
      var c = el("span", "ds-subtab-count");
      c.textContent = String(tab.count);
      b.appendChild(c);
    }
    b.setAttribute("role", "tab");
    row.appendChild(b);
    return b;
  });
  row.addEventListener("keydown", function (ev) {
    var at = btns.indexOf(document.activeElement);
    var next = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: btns.length - 1 }[ev.key];
    if (at < 0 || next === undefined) return;
    ev.preventDefault();
    var b = btns[(next + btns.length) % btns.length];
    b.focus();
    b.click();
  });
  row.addEventListener("wheel", function (ev) {
    if (row.scrollWidth <= row.clientWidth || Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
    ev.preventDefault();
    row.scrollLeft += ev.deltaY;
  }, { passive: false });
  root.appendChild(row);
  if (opts.right && opts.right.length) {
    var r = el("div", "ds-subtabs-right");
    opts.right.forEach(function (n) {
      r.appendChild(n);
    });
    root.appendChild(r);
  }
  root.set = function (id) {
    opts.tabs.forEach(function (tab, i) {
      var on = tab.id === id, b = btns[i];
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && b.isConnected) b.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  };
  root.set(opts.activeTab);
  return root;
}

/** The check mark is an inline SVG (Bootstrap's check2), so a menu also works in an app without the icon font. */
var CHECK = '<svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/></svg>';
/** The items of a menu; `cls` is the class prefix ("sw-menu" or "daw-menu"). */
function menuItems(host, items, cls, close) {
  items.forEach(function (it) {
    if (it === "separator" || it.separator) host.appendChild(el("div", cls + "-sep", { role: "separator" }));
    if (it === "separator") return;
    var b = el("button", cls + "-item" + (it.danger ? " sw-menu-item--danger" : ""), {
      type: "button", role: it.checked === undefined ? "menuitem" : it.radio ? "menuitemradio" : "menuitemcheckbox", "aria-checked": it.checked === undefined ? null : String(!!it.checked),
    });
    b.disabled = !!it.disabled;
    var check = el("span", cls + "-check"), text = el("span", cls + "-label"), keys = el("span", cls + "-shortcut");
    if (it.checked) check.innerHTML = CHECK;
    else if (it.icon) check.appendChild(icon(it.icon));
    text.textContent = it.label;
    keys.textContent = it.shortcut || "";
    b.append(check, text, keys);
    b.addEventListener("click", function () {
      close(true);
      it.action();
    });
    host.appendChild(b);
  });
}
/** Moves the focus in an open menu; true when the key was used. */
function menuKey(host, ev) {
  if (ev.ctrlKey || ev.altKey || ev.metaKey) return false;
  var btns = Array.prototype.slice.call(host.querySelectorAll("button:not(:disabled)"));
  var next = nextMenuIndex(ev.key, btns.map(function (b) {
    return b.children[1].textContent;
  }), btns.indexOf(document.activeElement));
  if (next < 0) return false;
  btns[next].focus();
  return true;
}

/** `.sw-fold`: same markup as Fold in soulwindow/solid. */
export function fold(opts) {
  var root = el("section", "sw-fold" + (opts.class ? " " + opts.class : "")), header = el("div", "sw-fold-header");
  var btn = el("button", "sw-fold-toggle", { type: "button" }), chevron = el("span", "sw-fold-chevron"), title = el("span", "sw-fold-title");
  var body = el("div", "sw-fold-body");
  chevron.appendChild(icon("chevron-down"));
  append(title, opts.title);
  btn.appendChild(chevron);
  btn.appendChild(title);
  header.appendChild(btn);
  if (opts.actions && opts.actions.length) {
    var actions = el("div", "sw-fold-actions");
    opts.actions.forEach(function (a) {
      actions.appendChild(a);
    });
    header.appendChild(actions);
  }
  root.appendChild(header);
  root.appendChild(body);
  var open = true;
  var set = function (on) {
    open = !!on;
    btn.setAttribute("aria-expanded", String(open));
    body.style.display = open ? "" : "none";
  };
  btn.addEventListener("click", function () {
    set(!open);
    if (opts.onToggle) opts.onToggle(open);
  });
  set(opts.open !== false);
  return {
    root: root,
    body: body,
    isOpen: function () {
      return open;
    },
    set: set,
  };
}

var openMenu = null;
/**
 * Shows a context menu (`.sw-menu`) at `x`, `y` or under `anchor`; only one is open at a time. Escape, Tab, a click
 * elsewhere and choosing an item close it, and the focus goes back to where it was. A bottom sheet in the mobile
 * layout. Returns the menu with `close()`.
 */
export function contextMenu(opts) {
  if (openMenu) openMenu.close();
  var opener = document.activeElement;
  // Inside an open dialog, so that the dialog's focus trap does not take the focus away from the menu.
  var host = (opener && opener.closest && opener.closest(".ds-modal-backdrop")) || document.body;
  var backdrop = el("div", "sw-menu-backdrop");
  var menu = el("div", "sw-menu" + (opts.class ? " " + opts.class : ""), { role: "menu", "aria-label": opts.ariaLabel });
  menu.tabIndex = -1;
  var close = function (refocus) {
    if (openMenu !== menu) return;
    openMenu = null;
    document.removeEventListener("pointerdown", onPointerDown, true);
    window.removeEventListener("blur", onBlur);
    var inside = menu.contains(document.activeElement) || document.activeElement === document.body;
    menu.remove();
    backdrop.remove();
    if (refocus && inside && opener && opener.isConnected) opener.focus({ preventScroll: true });
    if (opts.onClose) opts.onClose();
  };
  var onBlur = function () {
    close(false);
  };
  var onPointerDown = function (ev) {
    if (menu.contains(ev.target) || ev.target === backdrop) return;
    close(true);
    // A click on the button of an open menu only closes it.
    if (opts.anchor && opts.anchor.contains(ev.target)) {
      opts.anchor.addEventListener("click", function (e) {
        e.stopImmediatePropagation();
      }, { capture: true, once: true });
    }
  };
  menuItems(menu, opts.items, "sw-menu", close);
  backdrop.addEventListener("click", function () {
    close(true);
  });
  menu.addEventListener("contextmenu", function (ev) {
    ev.preventDefault();
  });
  menu.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" || ev.key === "Tab") close(true);
    else if (!menuKey(menu, ev)) return ev.stopPropagation();
    ev.preventDefault();
    ev.stopPropagation();
  });
  host.append(backdrop, menu);
  var r = opts.anchor ? opts.anchor.getBoundingClientRect() : { left: opts.x, bottom: opts.y, top: opts.y };
  var w = menu.offsetWidth, h = menu.offsetHeight;
  // Above the pointer or button when there is no room below it.
  var top = r.bottom + h + 5 > window.innerHeight && r.top - h >= 5 ? r.top - h : r.bottom;
  menu.style.left = Math.max(5, Math.min(window.innerWidth - w - 5, r.left)) + "px";
  menu.style.top = Math.max(5, Math.min(window.innerHeight - h - 5, top)) + "px";
  openMenu = menu;
  document.addEventListener("pointerdown", onPointerDown, true);
  window.addEventListener("blur", onBlur);
  var first = menu.querySelector("button:not(:disabled)");
  (first || menu).focus({ preventScroll: true });
  menu.close = function () {
    close(true);
  };
  return menu;
}

/**
 * Classic menu bar (`.daw-menubar`, pro layer). `items` of a menu may be a function, called each time it opens.
 * Click opens a menu, hovering another then switches to it; arrows, first letters and Escape work as in MenuBar.
 * Choosing an item gives the focus back to where it was before the bar was used. `close()` closes the open menu.
 */
export function menuBar(opts) {
  var root = el("div", "daw-menubar" + (opts.class ? " " + opts.class : ""), { role: "menubar", "aria-label": opts.ariaLabel });
  var open = -1, pop = null, backdrop = null, before = null;
  if (opts.brand != null) {
    var brand = el("span", "daw-brand");
    append(brand, opts.brand);
    root.appendChild(brand);
  }
  var show = function (i, focusFirst) {
    if (pop) {
      pop.remove();
      backdrop.remove();
      pop = backdrop = null;
    }
    open = i;
    btns.forEach(function (b, k) {
      b.classList.toggle("daw-menu-btn--open", k === i);
      b.setAttribute("aria-expanded", String(k === i));
    });
    if (i < 0) return;
    var def = opts.menus[i];
    pop = el("div", "daw-menu-pop", { role: "menu", "aria-label": def.label });
    backdrop = el("div", "sw-menu-backdrop");
    backdrop.addEventListener("click", function () {
      close(true);
    });
    menuItems(pop, typeof def.items === "function" ? def.items() : def.items, "daw-menu", close);
    btns[i].parentNode.append(backdrop, pop);
    btns[i].focus();
    var first = focusFirst && pop.querySelector("button:not(:disabled)");
    if (first) first.focus();
  };
  var close = function (refocus) {
    if (open < 0) return;
    var btn = btns[open];
    show(-1);
    if (refocus) (before && before.isConnected ? before : btn).focus({ preventScroll: true });
  };
  var btns = opts.menus.map(function (def, i) {
    var wrap = el("div", "daw-menu");
    var b = el("button", "daw-menu-btn", { type: "button", role: "menuitem", "aria-haspopup": "menu", "aria-expanded": "false" });
    b.textContent = def.label;
    b.addEventListener("click", function () {
      if (open === i) close(true);
      else show(i);
    });
    b.addEventListener("pointerenter", function (ev) {
      if (open >= 0 && open !== i && ev.pointerType !== "touch") show(i);
    });
    wrap.appendChild(b);
    root.appendChild(wrap);
    return b;
  });
  root.addEventListener("focusin", function (ev) {
    if (ev.relatedTarget && !root.contains(ev.relatedTarget)) before = ev.relatedTarget;
  });
  document.addEventListener("pointerdown", function (ev) {
    if (open >= 0 && !root.contains(ev.target)) show(-1);
  });
  root.addEventListener("keydown", function (ev) {
    var n = btns.length, at = btns.indexOf(document.activeElement);
    if (ev.key === "Escape" && (open >= 0 || at >= 0)) {
      if (open >= 0) close(true);
      else if (before && before.isConnected) before.focus({ preventScroll: true });
    } else if (ev.key === "Tab") {
      show(-1);
      return;
    } else if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
      var from = open >= 0 ? open : at;
      if (from < 0) return;
      var next = (from + (ev.key === "ArrowRight" ? 1 : -1) + n) % n;
      if (open >= 0) show(next, true);
      else btns[next].focus();
    } else if (open < 0) {
      if (at < 0 || (ev.key !== "ArrowDown" && ev.key !== "ArrowUp")) return;
      show(at, true);
    } else if (!menuKey(pop, ev)) return;
    ev.preventDefault();
    ev.stopPropagation();
  });
  if (opts.right && opts.right.length) {
    var r = el("div", "daw-menubar-right");
    opts.right.forEach(function (n) {
      r.appendChild(n);
    });
    root.appendChild(r);
  }
  root.close = function () {
    close(true);
  };
  return root;
}

/**
 * One drop-down menu (`.daw-menu`, pro layer) for a menu bar the page already has. `items` may be a function, called each
 * time the menu opens. `keepOpen` leaves it open after a choice and builds the items again, for check items.
 * Returns the `.daw-menu` element with its `button` (set its text, title, disabled), `isOpen()`, `refresh()` and `close()`.
 */
export function barMenu(opts) {
  var root = el("div", "daw-menu" + (opts.class ? " " + opts.class : ""));
  var btn = el("button", "daw-menu-btn", { type: "button", title: opts.title, "aria-haspopup": "menu", "aria-expanded": "false" });
  var pop = null, backdrop = null, before = null;
  btn.textContent = opts.label;
  btn.disabled = !!opts.disabled;
  root.appendChild(btn);
  var enabled = function () {
    return Array.prototype.slice.call(pop.querySelectorAll("button:not(:disabled)"));
  };
  var refresh = function () {
    if (!pop) return;
    var at = enabled().indexOf(document.activeElement);
    pop.replaceChildren();
    menuItems(pop, typeof opts.items === "function" ? opts.items() : opts.items, "daw-menu", opts.keepOpen ? function () {
      // The action runs after this, so the marks are read once it is done.
      queueMicrotask(refresh);
    } : close);
    var again = at >= 0 && enabled()[at];
    if (again) again.focus();
  };
  var close = function (refocus) {
    if (!pop) return;
    pop.remove();
    backdrop.remove();
    pop = backdrop = null;
    btn.classList.remove("daw-menu-btn--open");
    btn.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", onOutside, true);
    document.removeEventListener("keydown", onKey, true);
    if (refocus && before && before !== document.body && before.isConnected) before.focus({ preventScroll: true });
  };
  var open = function (focusFirst) {
    before = document.activeElement;
    pop = el("div", "daw-menu-pop", { role: "menu", "aria-label": btn.textContent });
    backdrop = el("div", "sw-menu-backdrop");
    backdrop.addEventListener("click", function () {
      close(true);
    });
    refresh();
    root.append(backdrop, pop);
    btn.classList.add("daw-menu-btn--open");
    btn.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", onOutside, true);
    document.addEventListener("keydown", onKey, true);
    if (focusFirst && enabled()[0]) enabled()[0].focus();
  };
  var onOutside = function (ev) {
    if (!root.contains(ev.target)) close();
  };
  // While the menu is open its keys do not reach the shortcuts of the page.
  var onKey = function (ev) {
    if (ev.key === "Escape") close(true);
    else if (ev.key === "Tab") return close();
    else if (ev.key === " " || ev.key === "Enter") {
      if (root.contains(ev.target)) ev.stopPropagation();
      return;
    } else if (!menuKey(pop, ev)) return;
    ev.preventDefault();
    ev.stopPropagation();
  };
  btn.addEventListener("click", function () {
    if (pop) close(true);
    else open();
  });
  btn.addEventListener("keydown", function (ev) {
    if (pop || ev.key !== "ArrowDown") return;
    open(true);
    ev.preventDefault();
    ev.stopPropagation();
  });
  root.button = btn;
  root.isOpen = function () {
    return !!pop;
  };
  root.refresh = refresh;
  root.close = function () {
    close(true);
  };
  return root;
}

var FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** Open dialogs, oldest first; only the last one takes keys and the focus. */
var modals = [];
/**
 * Opens a dialog (`.ds-modal-*`), the twin of Modal: Escape and a click beside it close it, Tab stays inside, the focus
 * goes back on close, and keys pressed in it do not reach the shortcuts of the page. Returns
 * `{ root, window, body, footer, close }`; `close()` closes without asking `canClose`.
 */
export function modal(opts) {
  var opener = document.activeElement, titleId = uid(), isOpen = true;
  var root = el("div", "ds-modal-backdrop" + (opts.floating ? " ds-modal--floating" : "") + (opts.sheet ? " ds-modal--sheet" : "") + (opts.class ? " " + opts.class : ""), { id: opts.id });
  var win = el("div", "ds-modal-window", { role: "dialog", "aria-modal": "true", "aria-labelledby": opts.title != null ? titleId : null, "aria-label": opts.ariaLabel });
  win.tabIndex = -1;
  if (opts.width) win.style.width = opts.width + "px";
  var ask = function () {
    if (!opts.canClose || opts.canClose()) close();
  };
  var isTop = function () {
    return modals[modals.length - 1] === root;
  };
  var focusables = function () {
    return Array.prototype.filter.call(win.querySelectorAll(FOCUSABLE), function (e) {
      return e.getClientRects().length > 0;
    });
  };
  var close = function () {
    if (!isOpen) return;
    isOpen = false;
    var top = isTop();
    modals.splice(modals.indexOf(root), 1);
    window.removeEventListener("keydown", onStrayKey, true);
    document.removeEventListener("focusin", onFocusIn);
    if (openMenu && root.contains(openMenu)) openMenu.close();
    root.remove();
    if (top && opener && opener.isConnected) opener.focus({ preventScroll: true });
    if (opts.onClose) opts.onClose();
  };
  var onKey = function (ev) {
    ev.stopPropagation();
    if (ev.key === "Escape" && !ev.defaultPrevented) {
      ev.preventDefault();
      ask();
    } else if (ev.key === "Tab") {
      var items = focusables(), first = items[0], last = items[items.length - 1], now = document.activeElement;
      if (!first) win.focus();
      else if (ev.shiftKey && (now === first || now === win)) last.focus();
      else if (!ev.shiftKey && now === last) first.focus();
      else return;
      ev.preventDefault();
    }
  };
  /** The focused element may disappear while the dialog is open; its keys would then go to the page. */
  var onStrayKey = function (ev) {
    if (!isTop() || root.contains(ev.target)) return;
    win.focus();
    onKey(ev);
  };
  var onFocusIn = function (ev) {
    if (isTop() && !root.contains(ev.target)) (focusables()[0] || win).focus();
  };
  if (opts.title != null) {
    var header = el("div", "ds-modal-header"), title = el("span", "ds-modal-title", { id: titleId });
    append(title, opts.title);
    header.append(title, button({ icon: "x-lg", title: LABELS.close + " (Esc)", class: "ds-modal-close", onClick: ask }));
    if (opts.sheet) pullToClose(header, win, root, ask);
    win.appendChild(header);
  }
  var fill = function (cls, content) {
    var part = el("div", cls);
    [].concat(content == null ? [] : content).forEach(function (c) {
      append(part, c);
    });
    return part;
  };
  var body = fill("ds-modal-body", opts.body), footer = fill("ds-modal-footer", opts.footer);
  win.appendChild(body);
  if (footer.childNodes.length) win.appendChild(footer);
  root.appendChild(win);
  root.addEventListener("keydown", onKey);
  // A drag that starts in the window and ends beside it (selecting text) is not a click beside it.
  var downOutside = false;
  root.addEventListener("pointerdown", function (ev) {
    downOutside = ev.target === root;
  });
  root.addEventListener("click", function (ev) {
    if (ev.target === root && downOutside) ask();
  });
  window.addEventListener("keydown", onStrayKey, true);
  document.addEventListener("focusin", onFocusIn);
  modals.push(root);
  document.body.appendChild(root);
  (win.querySelector("[autofocus]") || body.querySelector(FOCUSABLE) || footer.querySelector(".primary") || focusables()[0] || win).focus();
  return { root: root, window: win, body: body, footer: footer, close: close };
}
/** A bottom sheet closes when its header is pulled down 80px or flicked. */
function pullToClose(header, win, root, close) {
  header.addEventListener("pointerdown", function (ev) {
    if (!isTouch() || ev.button !== 0 || ev.target.closest("button")) return;
    var y = ev.clientY, t = ev.timeStamp, dy = 0;
    header.setPointerCapture(ev.pointerId);
    win.classList.add("sw-dragging");
    var move = function (e) {
      dy = Math.max(0, e.clientY - y);
      win.style.transform = dy ? "translateY(" + dy + "px)" : "";
      root.style.opacity = dy ? String(Math.max(0.25, 1 - dy / 320)) : "";
    };
    var end = function (e) {
      header.removeEventListener("pointermove", move);
      header.removeEventListener("pointerup", end);
      header.removeEventListener("pointercancel", end);
      win.classList.remove("sw-dragging");
      win.style.transform = root.style.opacity = "";
      if (e.type === "pointerup" && (dy > 80 || (dy > 24 && dy / Math.max(1, e.timeStamp - t) > 0.6))) close();
    };
    header.addEventListener("pointermove", move);
    header.addEventListener("pointerup", end);
    header.addEventListener("pointercancel", end);
  });
}

/** Most messages shown at once; the oldest goes first. */
var MAX_TOASTS = 4;
/**
 * Shows a message in the window's toast stack (`.sw-toast-stack`), above dialogs. It goes after `timeout` ms (default
 * 4000, 9000 for errors, 0 keeps it), with its button, or with `dismiss()` on the returned element.
 */
export function toast(opts) {
  var stack = document.querySelector("body > .sw-toast-stack");
  if (!stack) document.body.appendChild((stack = el("div", "sw-toast-stack")));
  var tone = opts.tone || "info";
  var t = el("div", "sw-toast sw-toast--inline" + (tone === "info" ? "" : " sw-toast--" + (tone === "error" ? "err" : tone)), { role: tone === "error" ? "alert" : "status" });
  t.appendChild(icon(opts.icon || { error: "exclamation-circle", ok: "check-circle", warn: "exclamation-triangle" }[tone] || "info-circle"));
  var msg = el("span", "sw-toast-msg"), actions = el("span", "sw-toast-actions");
  append(msg, opts.text);
  (opts.actions || []).forEach(function (n) {
    actions.appendChild(n);
  });
  t.dismiss = function () {
    if (!t.parentNode) return;
    clearTimeout(timer);
    t.remove();
    if (opts.onDismiss) opts.onDismiss();
  };
  actions.appendChild(button({ icon: "x-lg", size: "icon-sm", title: LABELS.dismiss, onClick: t.dismiss }));
  t.append(msg, actions);
  while (stack.children.length >= MAX_TOASTS) stack.children[0].dismiss();
  stack.appendChild(t);
  var ms = opts.timeout == null ? (tone === "error" ? 9000 : 4000) : opts.timeout;
  var timer = ms > 0 ? setTimeout(t.dismiss, ms) : undefined;
  return t;
}

/** Level meter (`.daw-meter`, pro layer). `set({ level, peak, clipped, readout })` updates what is given; it only sets
 * custom properties and classes, so it can run every frame. Levels are 0..1. */
export function levelMeter(opts) {
  opts = opts || {};
  var at = { warn: opts.warnAt == null ? 0.7 : opts.warnAt, hot: opts.hotAt == null ? 0.9 : opts.hotAt, clip: opts.clipAt == null ? 1 : opts.clipAt };
  var m = el("div", "daw-meter" + (opts.orientation === "horizontal" ? " daw-meter--horizontal" : "") + (opts.gradient ? " daw-meter--gradient" : "") + (opts.class ? " " + opts.class : ""),
    opts.decorative ? { "aria-hidden": "true" } : { role: "meter", "aria-label": opts.ariaLabel || opts.label, "aria-valuemin": "0", "aria-valuemax": "100" });
  for (var k in at) m.style.setProperty("--daw-meter-" + k + "-at", String(at[k]));
  var clip = el("span", "daw-meter-clip"), rail = el("span", "daw-meter-rail"), peak = null, readout = null;
  rail.appendChild(el("span", "daw-meter-fill"));
  m.append(clip, rail);
  if (opts.label) {
    var l = el("span", "daw-meter-label");
    l.textContent = opts.label;
    m.appendChild(l);
  }
  var unit = function (v) {
    return v > 0 ? Math.min(1, v) : 0; // NaN is 0
  };
  var last = {};
  m.set = function (next) {
    if (next.level !== undefined) {
      var level = Math.round(unit(next.level) * 1e4) / 1e4, zone = level >= at.clip ? "is-clip" : level >= at.hot ? "is-hot" : level >= at.warn ? "is-warn" : "";
      if (level !== last.level) {
        last.level = level;
        m.style.setProperty("--daw-meter-level", String(level));
        if (!opts.decorative) m.setAttribute("aria-valuenow", String(Math.round(level * 100)));
      }
      if (zone !== last.zone) {
        last.zone = zone;
        ["is-warn", "is-hot", "is-clip"].forEach(function (z) {
          m.classList.toggle(z, z === zone);
        });
      }
    }
    if (next.peak !== undefined) {
      if (!peak) rail.appendChild((peak = el("span", "daw-meter-peak")));
      m.style.setProperty("--daw-meter-peak", String(Math.round(unit(next.peak) * 1e4) / 1e4));
    }
    if (next.clipped !== undefined) clip.classList.toggle("is-clipped", !!next.clipped);
    if (next.readout !== undefined) {
      if (!readout) m.appendChild((readout = el("span", "daw-meter-readout")));
      readout.textContent = next.readout;
      if (!opts.decorative) m.setAttribute("aria-valuetext", next.readout);
    }
  };
  m.set({ level: opts.level || 0, peak: opts.peak, clipped: opts.clipped, readout: opts.readout });
  return m;
}

/** Mute / solo / record-arm / monitor button (`.daw-toggle`, pro layer). `set(pressed)` updates it; a click calls
 * `onChange` with the new state and shows it. */
export function trackToggle(opts) {
  var words = { mute: ["mute", "muteShort"], solo: ["solo", "soloShort"], arm: ["recordArm", "recordArmShort"], monitor: ["monitor", "monitorShort"] }[opts.kind];
  var name = opts.ariaLabel || LABELS[words[0]], pressed = false;
  var b = el("button", "win-button daw-toggle daw-toggle--" + opts.kind + (opts.class ? " " + opts.class : ""), { type: "button", id: opts.id, title: opts.title || name, "aria-label": name });
  b.textContent = opts.label || LABELS[words[1]];
  b.disabled = !!opts.disabled;
  b.set = function (on) {
    pressed = !!on;
    b.setAttribute("aria-pressed", String(pressed));
  };
  b.set(opts.pressed);
  b.addEventListener("click", function (ev) {
    b.set(!pressed);
    if (opts.onChange) opts.onChange(pressed, ev);
  });
  return b;
}

var NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
/** Piano keyboard (`.daw-piano`, pro layer), the twin of PianoKeys. Notes are MIDI numbers (60 is middle C).
 * `set({ pressed, root })` updates what is given. */
export function pianoKeys(opts) {
  var root = el("div", "daw-piano" + (opts.class ? " " + opts.class : ""), { id: opts.id, role: "group", "aria-label": opts.ariaLabel });
  var nameOf = opts.noteName || function (n) {
    return NOTE_NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 1);
  };
  var keys = pianoLayout(opts.low, opts.high).map(function (k) {
    var name = nameOf(k.note), text = opts.keyLabel && opts.keyLabel(k.note);
    var b = el("button", "daw-key" + (k.black ? " daw-key--black" : ""), { type: "button", title: name, "aria-label": name });
    b.style.setProperty("--daw-key-x", String(k.x));
    b.style.setProperty("--daw-key-w", String(k.width));
    b.disabled = !!opts.disabled;
    if (text) {
      var t = el("span");
      t.textContent = text;
      b.appendChild(t);
    }
    b.addEventListener("click", function (ev) {
      if (opts.onKey) opts.onKey(k.note, ev);
    });
    root.appendChild(b);
    return { note: k.note, btn: b };
  });
  root.set = function (next) {
    keys.forEach(function (k) {
      if (next.pressed) k.btn.setAttribute("aria-pressed", String(next.pressed.indexOf(k.note) >= 0));
      if (next.root !== undefined) k.btn.classList.toggle("daw-key--root", next.root === k.note);
    });
  };
  root.set({ pressed: opts.pressed || [], root: opts.root === undefined ? null : opts.root });
  return root;
}

/** Name and value pairs in two columns (`<dl class="sw-facts">`). `setItems()` replaces them. */
export function factList(opts) {
  opts = opts || {};
  var dl = el("dl", "sw-facts" + (opts.class ? " " + opts.class : ""), { id: opts.id, "aria-label": opts.ariaLabel });
  dl.setItems = function (items) {
    dl.replaceChildren();
    items.forEach(function (it) {
      var dt = el("dt"), dd = el("dd");
      append(dt, it[0]);
      append(dd, it[1]);
      dl.append(dt, dd);
    });
  };
  dl.setItems(opts.items || []);
  return dl;
}

/**
 * `.daw-splitter` (pro layer): same behaviour as Splitter in soulwindow/solid/pro. The app owns the size: `size()` is
 * read when a drag or key press starts, `onInput` sets it, `onCommit` gets the final one once.
 */
export function splitter(opts) {
  var s = el("div", "daw-splitter" + (opts.vertical ? " daw-splitter--v" : "") + (opts.class ? " " + opts.class : ""), {
    role: "separator", tabindex: "0", title: opts.title, "aria-label": opts.ariaLabel, "aria-orientation": opts.vertical ? "vertical" : "horizontal",
  });
  var active = false, start = 0, from = 0, last = 0, max = 0;
  var pos = function (ev) {
    return opts.vertical ? ev.clientX : ev.clientY;
  };
  var maxNow = function () {
    return typeof opts.max === "function" ? opts.max() : opts.max;
  };
  var show = function (size) {
    s.setAttribute("aria-valuemin", String(opts.min));
    s.setAttribute("aria-valuemax", String(Math.round(Math.max(opts.min, size, maxNow()))));
    s.setAttribute("aria-valuenow", String(Math.round(size)));
  };
  var jump = function (size) {
    if (size === Math.round(opts.size())) return;
    opts.onInput(size);
    show(size);
    if (opts.onCommit) opts.onCommit(size);
  };
  var finish = function () {
    if (!active) return;
    active = false;
    s.classList.remove("is-dragging");
    if (last === from) return;
    show(last);
    if (opts.onCommit) opts.onCommit(last);
  };
  s.addEventListener("focus", function () {
    show(opts.size());
  });
  s.addEventListener("pointerdown", function (ev) {
    if (ev.button !== 0) return;
    ev.preventDefault();
    s.setPointerCapture(ev.pointerId);
    start = pos(ev);
    from = last = opts.size();
    max = maxNow();
    active = true;
    s.classList.add("is-dragging");
  });
  s.addEventListener("pointermove", function (ev) {
    if (!active) return;
    var delta = pos(ev) - start, size = clampSize(from + (opts.before ? -delta : delta), opts.min, max);
    if (size === last) return;
    last = size;
    opts.onInput(size);
  });
  s.addEventListener("pointerup", finish);
  s.addEventListener("lostpointercapture", finish);
  s.addEventListener("dblclick", function () {
    if (opts.defaultSize !== undefined) jump(clampSize(opts.defaultSize, opts.min, maxNow()));
  });
  s.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
    var size = splitterKeySize(ev.key, ev.shiftKey, { vertical: opts.vertical, before: opts.before, size: opts.size(), min: opts.min, max: maxNow() });
    if (size === undefined) return;
    ev.preventDefault();
    ev.stopPropagation(); // the arrows are often shortcuts of the page too
    jump(size);
  });
  return s;
}
