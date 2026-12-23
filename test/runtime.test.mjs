// Runtime tests: node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import { createColorKit } from "../runtime/color-kit.js";
import { bootScript } from "../runtime/boot.js";
import { createSoulWindow } from "../runtime/soulwindow.js";
import { AERO_THEME, DEFAULT_THEMES, MOBILE_QUERY } from "../runtime/config.js";
import { seg7Html, seg7Set } from "../runtime/seg7.js";
import { isPointOver } from "../runtime/drop.js";
import { nextListRow, nextMenuIndex } from "../runtime/menu.js";
import { pianoLayout } from "../runtime/piano.js";
import { clampSize, splitterKeySize } from "../runtime/splitter.js";
import { readTokens } from "../runtime/tokens.js";
import { formatTime, sectionAt, TRANSPORT_ICONS } from "../runtime/player.js";
import { themeMenuItems } from "../runtime/theme-menu.js";
import { factList, fold, numericUpDown, seekBar, splitter, timeSeek } from "../vanilla/index.js";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const kit = createColorKit();

test("resolveHex accepts presets, short and long hex, and falls back to the default", () => {
  assert.equal(kit.resolveHex("pink"), "#ec4899");
  assert.equal(kit.resolveHex("#abc"), "#aabbcc");
  assert.equal(kit.resolveHex("ABCDEF"), "#abcdef");
  assert.equal(kit.resolveHex("nonsense"), "#0078d4");
  assert.equal(kit.resolveHex(null), "#0078d4");
});

test("accentPalette covers the same keys for every theme family", () => {
  const keys = Object.keys(kit.accentPalette("teal", "light")).sort();
  for (const f of ["dark", "high-contrast", "aero"]) {
    assert.deepEqual(Object.keys(kit.accentPalette("teal", f)).sort(), keys);
  }
  assert.equal(kit.accentPalette("#ffffff", "light")["--sys-highlight-text"], "#000000");
});

test("accent fills keep 4.5:1 text in every state, theme and accent", () => {
  const accents = kit.PRESETS.map((p) => p.hex);
  for (let r = 0; r < 256; r += 51) for (let g = 0; g < 256; g += 51) for (let b = 0; b < 256; b += 51) accents.push(kit.toHex(r, g, b));
  const surface = { light: "#ececec", dark: "#2f3a44", "high-contrast": "#000000", aero: "#ffffff" };
  for (const hex of accents) {
    for (const f of Object.keys(surface)) {
      const p = kit.accentPalette(hex, f);
      for (const bg of ["--sys-highlight-bg", "--sys-button-primary-bg", "--sys-button-primary-hover", "--sys-button-primary-active"]) {
        const ratio = kit.contrastRatio(p[bg], p["--sys-highlight-text"]);
        assert.ok(ratio >= 4.5, `${hex} ${f} ${bg}: ${ratio.toFixed(2)}`);
      }
      const link = kit.contrastRatio(p["--sys-link"], surface[f]);
      assert.ok(link >= 4.5, `${hex} ${f} link: ${link.toFixed(2)}`);
    }
    assert.ok(kit.contrastRatio(hex, kit.contrastText(hex)) >= 4.5, `${hex} contrastText`);
  }
});

test("accentFill leaves accents that already work alone and only nudges the rest", () => {
  assert.deepEqual(kit.accentFill("default"), { bg: "#0078d4", text: "#ffffff" });
  assert.deepEqual(kit.accentFill("green-yuri"), { bg: "#b1fe00", text: "#000000" });
  for (const id of ["purple", "pink", "red"]) {
    const { bg, text } = kit.accentFill(id);
    assert.equal(text, "#ffffff", id);
    assert.ok(kit.contrastRatio(bg, text) < 4.7, `${id} is darkened no more than needed`);
  }
});

test("the aero family keeps the light colours but darker primaries, and every family carries the Aero tints", () => {
  const light = kit.accentPalette("teal", "light");
  const aero = kit.accentPalette("teal", "aero");
  const hex = kit.resolveHex("teal");
  assert.equal(aero["--sys-accent"], hex);
  assert.equal(aero["--sys-primary"], kit.adjust(hex, -5));
  assert.equal(aero["--sys-border-focus"], kit.adjust(hex, 10));
  assert.equal(aero["--sys-button-hover"], light["--sys-button-hover"]);
  assert.equal(light["--sw-aero-mid"], hex);
  assert.equal(aero["--sw-aero-pressed-1"], kit.adjust(hex, 90));
  // A pale accent gets dark glass text; a deep one white.
  assert.equal(kit.aeroTints("#ffffff")["--sw-aero-glass-text"].length, 7);
  assert.notEqual(kit.aeroTints("#ffffff")["--sw-aero-glass-text"], "#ffffff");
  assert.equal(kit.aeroTints("#003366")["--sw-aero-glass-text"], "#ffffff");
});

test("the boot script is self-contained and applies saved theme and accent", () => {
  const set = {};
  const attrs = {};
  const root = { setAttribute: (k, v) => (attrs[k] = v), style: { setProperty: (k, v) => (set[k] = v) } };
  const store = { "x-theme": JSON.stringify("dark"), "x-accent-color": JSON.stringify("pink") };
  const window = { localStorage: { getItem: (k) => store[k] ?? null }, matchMedia: () => ({ matches: false }) };
  const document = { documentElement: root, getElementById: () => null };
  new Function("window", "document", bootScript({ storagePrefix: "x-", density: "compact" }))(window, document);
  assert.equal(attrs["data-theme"], "dark");
  assert.equal(attrs["data-density"], "compact");
  assert.equal(root.style.colorScheme, "dark");
  assert.equal(set["--sys-accent"], "#ec4899");
});

test("seg7Html draws digits and escapes text", () => {
  const html = seg7Html("1:<");
  assert.match(html, /daw-seg7-narrow/);
  assert.match(html, /&lt;/);
  assert.equal((html.match(/<polygon/g) ?? []).length, 7);
});

/** A fake readout container: innerHTML parses the seg7Html cells into fake elements (all seg7Set reads and writes). */
function fakeReadout() {
  return {
    writes: 0,
    firstElementChild: null,
    set innerHTML(html) {
      this.writes++;
      const attr = (k) => (new RegExp(`${k}="([^"]*)"`).exec(html) ?? [])[1];
      const cells = [...html.matchAll(/<svg class="daw-seg7"[^>]*>(.*?)<\/svg>|<svg class="daw-seg7 daw-seg7-narrow".*?<\/svg>|<span class="daw-seg7-text">(.*?)<\/span>/g)].map((m) => {
        if (m[2] !== undefined) return { textContent: m[2] };
        const polys = [...(m[1] ?? "").matchAll(/<polygon[^>]*?(class="daw-seg7-on")?\/>/g)].map((p) => {
          const on = new Set(p[1] ? ["daw-seg7-on"] : []);
          return { classList: { toggle: (c, f) => (f ? on.add(c) : on.delete(c)), contains: (c) => on.has(c) } };
        });
        return { children: polys };
      });
      const a = { "data-seg7": attr("data-seg7"), "aria-label": attr("aria-label") };
      this.firstElementChild = { className: attr("class"), children: cells, getAttribute: (k) => a[k], setAttribute: (k, v) => (a[k] = v) };
    },
  };
}
const litOf = (cell) => cell.children.map((p) => (p.classList.contains("daw-seg7-on") ? 1 : 0)).join("");

test("seg7Set switches segments in place and rebuilds only when the cells change", () => {
  const el = fakeReadout();
  seg7Set(el, "01:2");
  assert.equal(el.writes, 1);
  const row = el.firstElementChild;
  seg7Set(el, "18:8");
  assert.equal(el.writes, 1, "same cells: no new markup");
  assert.equal(el.firstElementChild, row);
  assert.equal(row.getAttribute("aria-label"), "18:8");
  assert.equal(litOf(row.children[0]), "0110000"); // 1: b c
  assert.equal(litOf(row.children[1]), "1111111"); // 8: all
  seg7Set(el, "18.8");
  assert.equal(el.writes, 2, "a colon became a dot: new markup");
  seg7Set(el, "18.8", "daw-lcd-amber");
  assert.equal(el.writes, 3, "another class: new markup");
});

test("isPointOver hit-tests physical or CSS pixels against an element and its children", () => {
  const child = {};
  const el = { contains: (n) => n === child };
  const calls = [];
  globalThis.window = { devicePixelRatio: 2 };
  globalThis.document = { elementFromPoint: (x, y) => (calls.push([x, y]), x < 50 ? child : {}) };
  try {
    assert.equal(isPointOver(el, { x: 80, y: 40 }), true);
    assert.deepEqual(calls[0], [40, 20]);
    assert.equal(isPointOver(el, { x: 80, y: 40 }, false), false);
    assert.equal(isPointOver(el, undefined), false);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});

// Just enough DOM for seekBar(): elements, attributes, classes, listeners, pointer capture.
class FakeEl {
  constructor(tag) {
    Object.assign(this, { tagName: tag, className: "", tabIndex: 0, textContent: "", parentNode: null, children: [], attrs: {}, style: {}, on: {}, captured: new Set() });
    this.classList = {
      toggle: (c, force) => {
        const s = new Set(this.className.split(" ").filter(Boolean));
        if (force) s.add(c);
        else s.delete(c);
        this.className = [...s].join(" ");
      },
      add: (c) => this.classList.toggle(c, true),
      remove: (c) => this.classList.toggle(c, false),
      contains: (c) => this.className.split(" ").includes(c),
    };
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  removeAttribute(k) { delete this.attrs[k]; }
  appendChild(c) { return this.insertBefore(c, null); }
  append(...cs) { for (const c of cs) this.appendChild(c); }
  replaceChildren(...cs) { this.children = []; this.append(...cs); }
  insertBefore(c, ref) {
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) this.children.push(c);
    else this.children.splice(i, 0, c);
    c.parentNode = this;
    return c;
  }
  removeChild(c) { this.children.splice(this.children.indexOf(c), 1); c.parentNode = null; return c; }
  addEventListener(t, f) { (this.on[t] ??= []).push(f); }
  fire(t, ev = {}) {
    const e = { prevented: false, preventDefault() { this.prevented = true; }, stopPropagation() {}, ...ev };
    for (const f of this.on[t] ?? []) f(e);
    return e;
  }
  focus() {}
  getBoundingClientRect() { return { left: 0, width: 100 }; }
  setPointerCapture(id) { this.captured.add(id); }
  releasePointerCapture(id) { this.captured.delete(id); }
  hasPointerCapture(id) { return this.captured.has(id); }
}

function withDom(fn) {
  globalThis.document = { createElement: (t) => new FakeEl(t), createTextNode: (t) => ({ t }) };
  try { fn(); } finally { delete globalThis.document; }
}

test("player parts: time text, the section at a time, an icon for every button", () => {
  assert.deepEqual([0, 9.99, 83.4, 3723, -1, NaN].map(formatTime), ["0:00", "0:09", "1:23", "1:02:03", "0:00", "0:00"]);
  const s = [{ start: 5, name: "a" }, { start: 10, name: "b" }];
  assert.deepEqual([4, 5, 9.9, 10, 99].map((t) => sectionAt(s, t)?.name), [undefined, "a", "a", "b", "b"]);
  for (const [k, v] of Object.entries(TRANSPORT_ICONS)) assert.match(v, /^<svg [^>]*>(<path [^>]*\/>)+<\/svg>$/, k);
});

test("themeMenuItems checks the saved choice, or the theme on screen without System", () => {
  const calls = [];
  const sw = {
    themes: { light: { label: "Light" }, dark: { label: "Dark" } },
    theme: () => "dark", themePref: () => "system", layoutPref: () => "auto",
    setTheme: (t) => calls.push(t), setLayout: (l) => calls.push(l),
  };
  const all = themeMenuItems(sw, { layouts: [{ pref: "auto", label: "Auto" }, { pref: "mobile", label: "Mobile" }] });
  assert.deepEqual(all.map((i) => (i === "separator" ? "-" : (i.checked ? "*" : "") + i.label)), ["*System", "Light", "Dark", "-", "*Auto", "Mobile"]);
  all[1].action(); all[5].action(); all[0].action();
  assert.deepEqual(calls, ["light", "mobile", "system"]);
  assert.deepEqual(themeMenuItems(sw, { system: false }).map((i) => i.checked), [false, true]);
});

test("timeSeek works in seconds and does not move a bar the user has just moved", () => withDom(() => {
  const got = [];
  const bar = timeSeek({ onSeek: (t) => got.push(t) });
  bar.setSong(12.34, [{ name: "A", start: 0 }, { name: "B", start: 6 }]);
  assert.equal(bar.attrs["aria-valuemax"], "123");
  assert.equal(bar.children.filter((c) => c.className === "daw-seek-mark").length, 1);
  bar.setTime(6.2);
  assert.equal(bar.attrs["aria-valuetext"], "0:06  B");
  bar.fire("keydown", { key: "ArrowRight" });
  assert.deepEqual(got, [6.3]);
  bar.setTime(6.3);
  assert.equal(bar.attrs["aria-valuenow"], "63");
}));

test("seekBar keys step, jump and clamp to 0..max, and the bar follows without set()", () => withDom(() => {
  const got = [];
  const bar = seekBar({ max: 10, value: 9, ariaLabel: "Seek", onInput: (v) => got.push(v) });
  const fill = bar.children[0];
  assert.equal(bar.fire("keydown", { key: "ArrowRight" }).prevented, true);
  assert.equal(bar.fire("keydown", { key: "ArrowUp" }).prevented, true); // already at max: no event
  bar.fire("keydown", { key: "PageDown" });
  bar.fire("keydown", { key: "PageDown" });
  bar.fire("keydown", { key: "End" });
  bar.fire("keydown", { key: "Home" });
  assert.equal(bar.fire("keydown", { key: "a" }).prevented, false);
  assert.deepEqual(got, [10, 0, 10, 0]);
  assert.equal(fill.style.width, "0%");
  assert.equal(bar.attrs["aria-valuenow"], "0");
  bar.set(25);
  assert.equal(bar.attrs["aria-valuenow"], "10");
}));

test("seekBar is inert when disabled or max is 0", () => withDom(() => {
  const got = [];
  const bar = seekBar({ max: 0, onInput: (v) => got.push(v) });
  assert.equal(bar.tabIndex, -1);
  assert.equal(bar.attrs["aria-disabled"], "true");
  bar.fire("keydown", { key: "End" });
  bar.setMax(5);
  assert.equal(bar.tabIndex, 0);
  assert.equal(bar.attrs["aria-disabled"], undefined);
  bar.setDisabled(true);
  bar.fire("pointerdown", { button: 0, pointerId: 1, clientX: 50 });
  assert.deepEqual(got, []);
}));

test("seekBar drags with pointer capture, places marks and shows the tip", () => withDom(() => {
  const log = [];
  const bar = seekBar({
    max: 10,
    marks: [{ value: 5, title: "Key" }],
    format: (v) => `F${v}`,
    onInput: (v) => log.push(v),
    onScrubStart: () => log.push("start"),
    onScrubEnd: () => log.push("end"),
  });
  const mark = bar.children.find((c) => c.className === "daw-seek-mark");
  assert.equal(mark.style.left, "50%");
  assert.equal(mark.attrs.title, "Key");
  bar.fire("pointerdown", { button: 0, pointerId: 1, clientX: 30 });
  assert.equal(bar.classList.contains("is-dragging"), true);
  bar.fire("pointermove", { pointerId: 1, clientX: 140 });
  const tip = bar.children.find((c) => c.className === "daw-seek-tip");
  assert.equal(tip.textContent, "F10");
  assert.equal(tip.style.left, "94%");
  bar.fire("pointerup", { pointerId: 1 });
  assert.deepEqual(log, ["start", 3, 10, "end"]);
  assert.equal(bar.classList.contains("is-dragging"), false);
  bar.setMax(20);
  assert.equal(mark.style.left, "25%");
  bar.fire("pointerleave");
  assert.equal(tip.parentNode, null);
}));

test("numericUpDown snaps typed values to the step unless snap is false", () => withDom(() => {
  const type = (opts, text) => {
    const got = [];
    const box = numericUpDown({ min: 0, max: 300, decimals: 2, ...opts, onChange: (v) => got.push(v) });
    box.input.value = text;
    box.input.fire("keydown", { key: "Enter" });
    box.input.fire("keydown", { key: "ArrowUp" });
    return got;
  };
  assert.deepEqual(type({ value: 125 }, "120.456"), [120, 121]);
  assert.deepEqual(type({ value: 125, snap: false }, "120.456"), [120.46, 121.46]);
  assert.deepEqual(type({ value: 125, snap: false }, "999"), [300]);
  assert.deepEqual(type({ value: 125, snap: false }, "abc"), [126]);
}));

test("fold toggles its body and reports it", () => withDom(() => {
  const got = [];
  const f = fold({ title: "Samples", open: false, onToggle: (on) => got.push(on) });
  const btn = f.root.children[0].children[0];
  assert.equal(btn.attrs["aria-expanded"], "false");
  assert.equal(f.body.style.display, "none");
  btn.fire("click");
  assert.equal(f.isOpen(), true);
  assert.equal(f.body.style.display, "");
  f.set(false);
  assert.deepEqual(got, [true]);
}));

test("splitter sizes: whole px, min wins over max, keys follow the side of the pane", () => {
  assert.equal(clampSize(120.6, 80, 300), 121);
  assert.equal(clampSize(500, 80, 40), 80);
  const o = { vertical: true, size: 100, min: 80, max: 300 };
  assert.equal(splitterKeySize("ArrowRight", false, o), 108);
  assert.equal(splitterKeySize("ArrowLeft", true, o), 80);
  assert.equal(splitterKeySize("ArrowRight", false, { ...o, before: true }), 92);
  assert.equal(splitterKeySize("ArrowUp", false, o), undefined);
  assert.equal(splitterKeySize("ArrowUp", false, { ...o, vertical: false, before: true }), 108);
  assert.equal(splitterKeySize("End", false, o), 300);
});

test("splitter drags from the current size and commits the final one once", () => withDom(() => {
  let size = 100;
  const saved = [];
  const bar = splitter({ vertical: true, size: () => size, min: 80, max: () => 200, defaultSize: 120, onInput: (v) => (size = v), onCommit: (v) => saved.push(v), ariaLabel: "Width" });
  bar.fire("pointerdown", { button: 2, pointerId: 1, clientX: 10 });
  bar.fire("pointermove", { pointerId: 1, clientX: 60 });
  assert.equal(size, 100);
  bar.fire("pointerdown", { button: 0, pointerId: 1, clientX: 10 });
  assert.equal(bar.classList.contains("is-dragging"), true);
  bar.fire("pointermove", { pointerId: 1, clientX: 60 });
  assert.equal(size, 150);
  bar.fire("pointermove", { pointerId: 1, clientX: 900 });
  bar.fire("pointerup", { pointerId: 1 });
  bar.fire("lostpointercapture", { pointerId: 1 });
  assert.equal(size, 200);
  assert.deepEqual(saved, [200]);
  bar.fire("dblclick");
  assert.equal(bar.fire("keydown", { key: "ArrowLeft" }).prevented, true);
  assert.deepEqual(saved, [200, 120, 112]);
  assert.equal(bar.attrs["aria-valuenow"], "112");
}));

test("factList pairs names with values and replaces them", () => withDom(() => {
  const dl = factList({ items: [["Size", "3 MB"], ["Rate", "48 kHz"]] });
  assert.equal(dl.children.length, 4);
  dl.setItems([["Size", "4 MB"]]);
  assert.deepEqual(dl.children.map((c) => c.tagName), ["dt", "dd"]);
}));

test("nextMenuIndex wraps, jumps and finds items by their first letter", () => {
  const labels = ["Open…", "Save", "Save As…", "Exit"];
  assert.equal(nextMenuIndex("ArrowDown", labels, 3), 0);
  assert.equal(nextMenuIndex("ArrowDown", labels, -1), 0);
  assert.equal(nextMenuIndex("ArrowUp", labels, -1), 3);
  assert.equal(nextMenuIndex("End", labels, 0), 3);
  assert.equal(nextMenuIndex("s", labels, -1), 1);
  assert.equal(nextMenuIndex("S", labels, 1), 2);
  assert.equal(nextMenuIndex("s", labels, 2), 1);
  for (const key of ["x", " ", "Enter", "ArrowLeft"]) assert.equal(nextMenuIndex(key, labels, 0), -1);
  assert.equal(nextMenuIndex("ArrowDown", [], -1), -1);
});

test("nextListRow skips disabled rows and stops at the ends", () => {
  const items = [{ disabled: true }, {}, { disabled: true }, {}, {}, { disabled: true }];
  assert.equal(nextListRow("ArrowDown", items, 1, 3), 3);
  assert.equal(nextListRow("ArrowUp", items, 3, 3), 1);
  assert.equal(nextListRow("ArrowUp", items, 1, 3), -1);
  assert.equal(nextListRow("ArrowDown", items, 4, 3), -1);
  assert.equal(nextListRow("ArrowDown", items, -1, 3), 1);
  assert.equal(nextListRow("Home", items, 4, 3), 1);
  assert.equal(nextListRow("End", items, 1, 3), 4);
  assert.equal(nextListRow("PageDown", items, 1, 3), 4);
  assert.equal(nextListRow("PageUp", items, 4, 3), 1);
  assert.equal(nextListRow("a", items, 1, 3), undefined);
  assert.equal(nextListRow("ArrowDown", [], -1, 1), -1);
});

test("pianoLayout puts black keys last and widens a range that ends on one", () => {
  const octave = pianoLayout(60, 71);
  assert.deepEqual(octave.map((k) => k.note), [60, 62, 64, 65, 67, 69, 71, 61, 63, 66, 68, 70]);
  assert.ok(octave.every((k) => k.x >= 0 && k.x + k.width <= 1 + 1e-9));
  const cs = octave.find((k) => k.note === 61);
  assert.ok(Math.abs(cs.x + cs.width / 2 - 1 / 7) < 1e-9, "C# is centred on the edge between C and D");
  assert.deepEqual(pianoLayout(61, 70).filter((k) => !k.black).map((k) => k.note), [60, 62, 64, 65, 67, 69, 71]);
});

test("every theme sets every canvas token of the pattern grid", () => {
  const tokens = (f) => new Set([...readFileSync(new URL(`../css/${f}`, import.meta.url), "utf8").matchAll(/(--trk-[\w-]+):/g)].map((m) => m[1]));
  const light = tokens("tokens.css");
  assert.ok(light.size > 15);
  for (const theme of ["dark", "high-contrast"]) assert.deepEqual([...tokens(`themes/${theme}.css`)].sort(), [...light].sort());
});

test("CSS has no hex colours outside the token and theme files", () => {
  const offenders = [];
  const allowed = /^(tokens\.css|themes\/.*|pro\/daw\.css)$/; // daw.css: the always-dark VFD glass only
  const walk = (dir, rel = "") => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const r = rel + e.name;
      if (e.isDirectory()) walk(`${dir}/${e.name}`, r + "/");
      else if (r.endsWith(".css") && !allowed.test(r)) {
        readFileSync(`${dir}/${e.name}`, "utf8").split("\n").forEach((line, i) => {
          if (/#[0-9a-f]{3,8}\b/i.test(line) && !/^\s*(\/\*|\*)/.test(line)) offenders.push(`${r}:${i + 1}: ${line.trim()}`);
        });
      }
    }
  };
  walk(fileURLToPath(new URL("../css", import.meta.url)));
  assert.deepEqual(offenders, []);
});

/** Runs the boot script against a fake page; `mobile` says whether MOBILE_QUERY matches. */
function bootLayout(options, store, mobile) {
  const attrs = {};
  const root = { setAttribute: (k, v) => (attrs[k] = v), style: { setProperty() {} } };
  const window = { localStorage: { getItem: (k) => store[k] ?? null }, matchMedia: (q) => ({ matches: mobile && q === MOBILE_QUERY }) };
  const document = { documentElement: root, getElementById: () => null };
  new Function("window", "document", bootScript(options))(window, document);
  return attrs["data-layout"];
}

test("the boot script sets data-layout only when the app turns the layout switch on", () => {
  const on = { storagePrefix: "x-", layout: "auto" };
  assert.equal(bootLayout({ storagePrefix: "x-" }, {}, true), undefined);
  assert.equal(bootLayout(on, {}, true), "mobile");
  assert.equal(bootLayout(on, {}, false), "desktop");
  assert.equal(bootLayout({ ...on, autoMobile: "mobile-dense" }, {}, true), "mobile-dense");
  assert.equal(bootLayout(on, { "x-layout": JSON.stringify("desktop") }, true), "desktop");
  assert.equal(bootLayout(on, { "x-layout": JSON.stringify("mobile-dense") }, false), "mobile-dense");
  assert.equal(bootLayout(on, { "x-layout": JSON.stringify("tablet") }, true), "mobile", "unknown value falls back to the default");
});

test("the older UI-mode setting carries over, its mobile as mobile dense", () => {
  const on = { storagePrefix: "x-", layout: "auto" };
  assert.equal(bootLayout(on, { "x-ui-mode": JSON.stringify("mobile") }, false), "mobile-dense");
  assert.equal(bootLayout(on, { "x-ui-mode": "mobile" }, false), "mobile-dense", "raw (unquoted) values still read");
  assert.equal(bootLayout(on, { "x-ui-mode": JSON.stringify("desktop") }, true), "desktop");
  assert.equal(bootLayout(on, { "x-ui-mode": JSON.stringify("mobile"), "x-layout": JSON.stringify("mobile") }, false), "mobile", "the new key wins");
  assert.equal(bootLayout({ ...on, legacyLayoutKey: null }, { "x-ui-mode": JSON.stringify("mobile") }, false), "desktop");
});

/** Installs a fake window / document for createSoulWindow and returns its handles. */
function fakePage(store = {}) {
  const attrs = {};
  const media = {};
  const root = {
    style: { setProperty() {}, removeProperty() {} },
    classList: { add() {}, remove() {} },
    offsetHeight: 0,
    setAttribute: (k, v) => (attrs[k] = v),
    removeAttribute: (k) => delete attrs[k],
  };
  const mql = (q) => (media[q] ??= { matches: false, fns: [], addEventListener: (_e, fn) => media[q].fns.push(fn) });
  globalThis.document = { documentElement: root, getElementById: () => null, body: null };
  globalThis.window = {
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) },
    matchMedia: mql,
    addEventListener() {},
  };
  globalThis.requestAnimationFrame = () => 0;
  return {
    attrs,
    store,
    setMobile(on) {
      const m = mql(MOBILE_QUERY);
      m.matches = on;
      m.fns.forEach((fn) => fn());
    },
    cleanup() {
      delete globalThis.document;
      delete globalThis.window;
      delete globalThis.requestAnimationFrame;
    },
  };
}

test("the controller leaves data-layout alone unless the app opts in", () => {
  const page = fakePage();
  try {
    const sw = createSoulWindow({ storagePrefix: "x-" });
    assert.equal(page.attrs["data-layout"], undefined);
    assert.equal(sw.layout(), "desktop");
    assert.equal(sw.layoutPref(), "auto");
  } finally {
    page.cleanup();
  }
});

test("auto layout follows the screen; a manual choice is saved and wins", () => {
  const page = fakePage();
  try {
    const sw = createSoulWindow({ storagePrefix: "x-", layout: "auto" });
    const seen = [];
    sw.subscribe((s) => seen.push(`${s.layoutPref}:${s.layout}`));
    assert.equal(page.attrs["data-layout"], "desktop");
    page.setMobile(true);
    assert.equal(page.attrs["data-layout"], "mobile");
    assert.equal(sw.isMobile(), true);
    sw.setLayout("desktop");
    assert.equal(page.attrs["data-layout"], "desktop");
    assert.equal(JSON.parse(page.store["x-layout"]), "desktop");
    page.setMobile(false);
    page.setMobile(true); // manual choice: the screen no longer matters
    assert.equal(sw.layout(), "desktop");
    sw.setLayout("auto");
    assert.equal(sw.layout(), "mobile");
    sw.setLayout("mobile-dense");
    assert.equal(page.attrs["data-layout"], "mobile-dense");
    assert.equal(sw.isMobile(), true);
    assert.equal(JSON.parse(page.store["x-layout"]), "mobile-dense");
    sw.setLayout("tablet");
    assert.deepEqual(seen, ["auto:mobile", "desktop:desktop", "auto:mobile", "mobile-dense:mobile-dense"]);
  } finally {
    page.cleanup();
  }
});

test("a theme alias reads an old saved id as the new theme, in the boot script and the controller", () => {
  const themes = { ...DEFAULT_THEMES, aero: AERO_THEME };
  const opts = { storagePrefix: "x-", themes, themeAliases: { windows7: "aero" } };
  const set = {};
  const attrs = {};
  const root = { setAttribute: (k, v) => (attrs[k] = v), style: { setProperty: (k, v) => (set[k] = v) } };
  const store = { "x-theme": JSON.stringify("windows7"), "x-accent-color": JSON.stringify("teal") };
  const win = { localStorage: { getItem: (k) => store[k] ?? null }, matchMedia: () => ({ matches: false }) };
  new Function("window", "document", bootScript(opts))(win, { documentElement: root, getElementById: () => null });
  assert.equal(attrs["data-theme"], "aero");
  assert.equal(set["--sys-primary"], kit.adjust(kit.resolveHex("teal"), -5), "aero accent rules");

  const page = fakePage({ "x-theme": JSON.stringify("windows7") });
  try {
    const sw = createSoulWindow(opts);
    assert.equal(sw.theme(), "aero");
    assert.equal(page.attrs["data-theme"], "aero");
    assert.equal(JSON.parse(page.store["x-theme"]), "aero", "saved back under the new id");
    assert.equal(sw.isDark(), false);
  } finally {
    page.cleanup();
  }
});

test("the theme can follow the OS again after a saved choice", () => {
  const page = fakePage({ "x-theme": JSON.stringify("dark") });
  window.localStorage.removeItem = (k) => delete page.store[k];
  try {
    const sw = createSoulWindow({ storagePrefix: "x-" });
    assert.equal(sw.themePref(), "dark");
    const seen = [];
    sw.subscribe((s) => seen.push(`${s.themePref}:${s.theme}`));
    sw.setTheme("system");
    assert.equal(sw.themePref(), "system");
    assert.equal(sw.theme(), "light");
    assert.equal(page.store["x-theme"], undefined);
    sw.setTheme("high-contrast");
    assert.equal(JSON.parse(page.store["x-theme"]), "high-contrast");
    assert.deepEqual(seen, ["system:light", "high-contrast:high-contrast"]);
  } finally {
    page.cleanup();
  }
});

test("a saved layout choice is read back on the next start", () => {
  const page = fakePage({ "x-layout": JSON.stringify("mobile") });
  try {
    const sw = createSoulWindow({ storagePrefix: "x-", layout: "auto" });
    assert.equal(sw.layoutPref(), "mobile");
    assert.equal(page.attrs["data-layout"], "mobile");
  } finally {
    page.cleanup();
  }
});

test("the controller reads the older UI-mode setting, its mobile as mobile dense", () => {
  const page = fakePage({ "x-ui-mode": JSON.stringify("mobile") });
  try {
    const sw = createSoulWindow({ storagePrefix: "x-", layout: "auto" });
    assert.equal(sw.layoutPref(), "mobile-dense");
    assert.equal(page.attrs["data-layout"], "mobile-dense");
  } finally {
    page.cleanup();
  }
});

test("readTokens finds tokens in nested rules and in sheets loaded with @import", () => {
  const saved = [globalThis.document, globalThis.getComputedStyle];
  const values = { "--tl-bg": " #fff ", "--tl-clip-head": "#123" };
  const blocked = { get cssRules() { throw new Error("another origin"); } };
  globalThis.document = {
    documentElement: {},
    styleSheets: [blocked, { cssRules: [{ styleSheet: blocked }, { styleSheet: { cssRules: [{ cssRules: [{ style: ["--tl-bg", "--sys-text"] }] }] } }, { style: ["--tl-clip-head"] }] }],
  };
  globalThis.getComputedStyle = () => ({ getPropertyValue: (name) => values[name] ?? "" });
  try {
    assert.deepEqual(readTokens("--tl-"), { bg: "#fff", clipHead: "#123" });
  } finally {
    [globalThis.document, globalThis.getComputedStyle] = saved;
  }
});
