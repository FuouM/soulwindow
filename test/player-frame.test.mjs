// attachPlayer() on a DOM of just the parts it uses. Layout and real touches are checked on the components site.
import { test } from "node:test";
import assert from "node:assert/strict";
import { attachPlayer } from "../runtime/player-frame.js";

class El extends EventTarget {
  constructor(tag, cls = "") {
    super();
    Object.assign(this, { tagName: tag.toUpperCase(), parentNode: null, kids: [], attrs: {}, innerHTML: "", textContent: "", classes: new Set(cls.split(" ").filter(Boolean)) });
    this.classList = {
      add: (c) => this.classes.add(c),
      remove: (c) => this.classes.delete(c),
      contains: (c) => this.classes.has(c),
      toggle: (c, on = !this.classes.has(c)) => (on ? this.classes.add(c) : this.classes.delete(c)),
    };
  }
  set className(v) { this.classes = new Set(v.split(" ")); }
  get firstChild() { return this.kids[0] ?? null; }
  append(...k) { for (const c of k) { c.parentNode = this; this.kids.push(c); } return this; }
  prepend(c) { c.parentNode = this; this.kids.unshift(c); }
  remove() { this.parentNode.kids.splice(this.parentNode.kids.indexOf(this), 1); }
  contains(e) { for (; e; e = e.parentNode) if (e === this) return true; return false; }
  querySelector(sel) { for (const k of this.kids) { const r = k.classes.has(sel.slice(1)) ? k : k.querySelector(sel); if (r) return r; } return null; }
  setAttribute(k, v) { this.attrs[k] = v; }
  getAttribute(k) { return this.attrs[k] ?? null; }
  blur() {}
}

/** An event as a user makes it: `target` is `el`, listeners run on the document (capture) and then on `el` and up. */
function user(doc, el, type, props = {}) {
  const ev = Object.assign(new Event(type, { cancelable: true }), props);
  Object.defineProperty(ev, "target", { value: el });
  let stopped = false;
  ev.stopPropagation = () => { stopped = true; };
  for (const at of [doc, el, el.parentNode, el.parentNode?.parentNode]) if (at && !stopped) for (const f of at.heard?.[type] ?? []) f(ev);
  return ev;
}
const record = (t) => {
  t.heard = {};
  t.addEventListener = (type, f) => (t.heard[type] ??= []).push(f);
  t.removeEventListener = (type, f) => t.heard[type].splice(t.heard[type].indexOf(f), 1);
  return t;
};

/** A player as on an iPhone: no element fullscreen, touch, a screen lock. */
function setup(t, opts = {}) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const make = (tag, cls) => record(new El(tag, cls));
  const canvas = make("canvas"), dialog = make("div"), full = make("button"), moreBtn = make("button", "daw-player-more-btn"), more = make("div", "daw-player-more");
  const view = make("div", "daw-player-view").append(canvas, dialog), controls = make("div", "daw-player-controls").append(full, moreBtn, more);
  const frame = make("div", "daw-player").append(view, controls);
  const doc = record(new EventTarget());
  Object.assign(doc, { createElement: (tag) => make(tag), activeElement: null, hidden: false, fullscreenElement: null });
  const sideways = record({ matches: false }), locks = [];
  const nav = { wakeLock: { request: async () => { const l = { on: true, addEventListener() {}, release: async () => { l.on = false; } }; locks.push(l); return l; } } };
  for (const [k, v] of Object.entries({ document: doc, matchMedia: (q) => (q.includes("orientation") ? sideways : { matches: true }), screen: {}, navigator: nav })) {
    const old = Object.getOwnPropertyDescriptor(globalThis, k);
    Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
    t.after(() => (old ? Object.defineProperty(globalThis, k, old) : delete globalThis[k]));
  }
  let toggles = 0;
  const player = attachPlayer(frame, { fullButton: full, onToggle: () => toggles++, ...opts });
  const press = (el, pointerType) => { user(doc, el, "pointerdown", { pointerType }); user(doc, el, "click"); };
  return {
    player, frame, view, canvas, dialog, controls, full, moreBtn, more, doc, locks,
    tap: (el) => press(el, "touch"), click: (el) => press(el, "mouse"), toggles: () => toggles, shown: () => controls.classes.has("is-shown"),
    turn: (on) => { sideways.matches = on; for (const f of sideways.heard.change) f(); },
    key: (key) => user(doc, frame, "keydown", { key }),
  };
}

test("a tap plays at once, a click waits for a second one, other parts of the view keep theirs", (t) => {
  const p = setup(t);
  p.tap(p.canvas);
  assert.equal(p.toggles(), 1);
  p.click(p.view);
  assert.equal(p.toggles(), 1);
  t.mock.timers.tick(250);
  assert.equal(p.toggles(), 2);
  p.click(p.canvas);
  user(p.doc, p.canvas, "dblclick");
  t.mock.timers.tick(250);
  assert.equal(p.toggles(), 2);
  assert.equal(p.player.isFull(), true);
  p.tap(p.dialog);
  assert.equal(p.toggles(), 2);
});

test("without element fullscreen the frame covers the window; a tap shows the controls, which hide while it plays", (t) => {
  const p = setup(t);
  p.player.setPlaying(true);
  p.tap(p.full);
  assert.ok(p.frame.classes.has("is-full"));
  assert.equal(p.full.attrs["aria-label"], "Exit fullscreen");
  assert.equal(p.shown(), true);
  t.mock.timers.tick(3000);
  assert.equal(p.shown(), false);
  p.tap(p.canvas);
  assert.deepEqual([p.shown(), p.toggles()], [true, 0]);
  p.tap(p.canvas);
  assert.equal(p.toggles(), 1);
  p.player.setPlaying(false);
  t.mock.timers.tick(10000);
  assert.equal(p.shown(), true, "stay while it is paused");
  assert.equal(p.key("Escape").defaultPrevented, true);
  assert.equal(p.player.isFull(), false);
  assert.equal(p.shown(), false);
});

test("held sideways, the playing picture fills the window; turning the phone back undoes only that", (t) => {
  const p = setup(t);
  p.turn(true);
  assert.equal(p.player.isFull(), false);
  p.turn(false);
  p.player.setPlaying(true);
  p.turn(true);
  assert.equal(p.player.isFull(), true);
  p.turn(false);
  assert.equal(p.player.isFull(), false);
  p.player.setPlaying(false);
  p.turn(true);
  p.player.setPlaying(true);
  assert.equal(p.player.isFull(), true, "also when it starts sideways");
  p.tap(p.full);
  p.player.setPlaying(false);
  p.player.setPlaying(true);
  assert.equal(p.player.isFull(), false, "the user has left it: not again until the next turn");
  p.turn(false);
  p.tap(p.full);
  p.turn(true);
  p.turn(false);
  assert.equal(p.player.isFull(), true, "the user's own fullscreen stays");
});

test("a picture that is not wide does not turn", (t) => {
  const p = setup(t, { wide: () => false });
  p.player.setPlaying(true);
  p.turn(true);
  assert.equal(p.player.isFull(), false);
});

test("the settings sheet: the button opens it, a tap outside only closes it, Escape closes it before fullscreen", (t) => {
  const p = setup(t);
  const open = () => p.more.classes.has("is-open") && p.moreBtn.attrs["aria-expanded"] === "true";
  p.tap(p.moreBtn);
  assert.equal(open(), true);
  p.tap(p.more);
  assert.equal(open(), true);
  p.tap(p.canvas);
  assert.deepEqual([open(), p.toggles()], [false, 0]);
  p.tap(p.canvas);
  assert.equal(p.toggles(), 1);
  p.tap(p.full);
  p.tap(p.moreBtn);
  p.key("Escape");
  assert.deepEqual([open(), p.player.isFull()], [false, true]);
});

test("the screen stays on only while it plays, and destroy() lets go of everything", async (t) => {
  const p = setup(t);
  const settle = () => new Promise(setImmediate);
  p.player.setPlaying(true);
  p.player.setPlaying(true);
  await settle();
  assert.deepEqual(p.locks.map((l) => l.on), [true]);
  p.player.setPlaying(false);
  assert.deepEqual(p.locks.map((l) => l.on), [false]);
  p.player.setPlaying(true);
  p.player.setPlaying(false); // before the browser has answered
  await settle();
  assert.deepEqual(p.locks.map((l) => l.on), [false, false]);
  p.player.destroy();
  p.tap(p.canvas);
  assert.equal(p.toggles(), 0);
  assert.equal(p.more.kids.length, 0);
});
