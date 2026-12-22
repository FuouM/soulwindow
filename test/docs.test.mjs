// Every public component has to be on the components site, so a new one cannot ship undocumented.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(root + p, "utf8");
const files = readdirSync(root + "site/src/pages").filter((f) => f.endsWith(".tsx"));
const pages = files.map((f) => read(`site/src/pages/${f}`)).join("\n");
/** Value exports of an index.ts, without `export type`. */
const exportsOf = (p) =>
  [...read(p).matchAll(/^export \{([^}]*)\}/gm)].flatMap((m) => m[1].split(",").map((s) => s.trim()).filter(Boolean));

for (const [entry, spec] of [["solid/index.ts", "soulwindow/solid"], ["solid/pro/index.ts", "soulwindow/solid/pro"]]) {
  test(`${spec}: every component is used on the components site`, () => {
    const components = exportsOf(entry).filter((n) => /^[A-Z]/.test(n));
    assert.ok(components.length > 5);
    const missing = components.filter((n) => !new RegExp(`<${n}[\\s/>]`).test(pages));
    assert.deepEqual(missing, [], `add a page or an example in site/src/pages (docs/new-component.md)`);
  });
}

test("soulwindow/vanilla: every factory is named on the components site", () => {
  const names = [...read("vanilla/index.d.ts").matchAll(/^export function (\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(names.filter((n) => !new RegExp(`\\b${n}\\b`).test(pages)), []);
});

test("every class the mobile layer styles exists in the desktop CSS", () => {
  const css = ["base", "components", "layout"].map((f) => read(`css/${f}.css`)).join("\n");
  const known = new Set([...css.matchAll(/\.((?:sw|ds)-[\w-]+)/g)].map((m) => m[1]));
  // Modifiers that only mean something on a phone: Modal `sheet` and `floating`, and a sheet being pulled.
  const phoneOnly = new Set(["ds-modal--sheet", "ds-modal--floating", "sw-dragging"]);
  const used = new Set([...read("css/mobile.css").matchAll(/\.((?:sw|ds)-[\w-]+)/g)].map((m) => m[1]));
  assert.deepEqual([...used].filter((c) => !known.has(c) && !phoneOnly.has(c)), []);
});
