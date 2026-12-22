// SoulWindow vanilla — DOM factories for apps without a framework (Curator dashboard,
// probable-video-editor). They build exactly the markup the Solid components render, so the CSS is
// shared and the two worlds look identical.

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
