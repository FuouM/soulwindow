// playerKey(): which key does what, and which keys stay with the page.
import { test } from "node:test";
import assert from "node:assert/strict";
import { playerKey } from "../runtime/player-keys.js";

/** Presses `key` and says what the player did, or null when the page keeps the key. */
function press(key, { player = {}, ...ev } = {}) {
  const did = [], log = (name) => (...a) => { did.push([name, ...a].join(" ")); };
  const all = { time: () => 60, duration: () => 200, ...Object.fromEntries(["toggle", "seek", "skip", "frame", "volume", "speed", "mute", "full", "loop"].map((n) => [n, log(n)])), press: { c: log("subs") }, ...player };
  let kept = false;
  const mine = playerKey({ key, target: { tagName: "BODY" }, preventDefault: () => { kept = true; }, ...ev }, all);
  assert.equal(mine, kept, `${key}: the page loses the key only when the player takes it`);
  return mine ? did.join(", ") : null;
}

test("each key has one action", () => {
  const want = {
    " ": "toggle", k: "toggle", K: "toggle", m: "mute", f: "full", l: "loop", c: "subs",
    ArrowLeft: "seek 55", ArrowRight: "seek 65", j: "seek 50", Home: "seek 0", End: "seek 199.5", 0: "seek 0", 7: "seek 140",
    PageUp: "skip -1", PageDown: "skip 1", ",": "frame -1", ".": "frame 1", ArrowUp: "volume 0.1", ArrowDown: "volume -0.1", "<": "speed -1", ">": "speed 1",
  };
  for (const [key, did] of Object.entries(want)) assert.equal(press(key), did, key);
  for (const key of ["x", "Tab", "Enter", "Escape", "toString", "F5"]) assert.equal(press(key), null, key);
});

test("a held key goes on for seek and volume, and acts once for what switches", () => {
  for (const key of ["ArrowLeft", "ArrowUp", "PageDown", ".", "<"]) assert.notEqual(press(key, { repeat: true }), "", key);
  for (const key of [" ", "k", "m", "f", "l", "c"]) assert.equal(press(key, { repeat: true }), "", key);
});

test("the browser, a field and a player without the action keep their keys", () => {
  for (const mod of ["ctrlKey", "altKey", "metaKey"]) assert.equal(press("c", { [mod]: true }), null, mod);
  for (const tagName of ["INPUT", "SELECT", "TEXTAREA"]) assert.equal(press(" ", { target: { tagName } }), null, tagName);
  assert.equal(press(" ", { target: { tagName: "DIV", isContentEditable: true } }), null);
  assert.equal(press(".", { player: { frame: undefined } }), null);
  assert.equal(press("m", { player: { mute: undefined, press: undefined } }), null);
  assert.equal(press(" ", { target: { tagName: "BUTTON" } }), "toggle");
});
