// Opens every page of the built components site in every theme, on desktop and in the mobile layout,
// and fails on: console errors, content wider than the window, text under WCAG AA contrast and (mobile)
// controls shorter than 44px. Usage: npm run build:site && npm run audit [-- button modal]
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

// Playwright is not a dependency: use the one installed on the machine (require works from anywhere).
const { chromium } = createRequire(import.meta.url)("playwright");
const root = resolve("site/dist");
const only = process.argv.slice(2);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".woff": "font/woff", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    const path = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/\/$/, "/index.html"));
    const body = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}/`;

const DESKTOP = { width: 1280, height: 900 };
const PHONE = { width: 390, height: 844 };
const cases = [];
for (const theme of ["light", "dark", "high-contrast", "aero"]) {
  cases.push({ theme, layout: "desktop", accent: "default" }, { theme, layout: "mobile", accent: "default" });
}
// Accents that take white text, black text, and one close to the dark surfaces.
for (const accent of ["pink", "purple", "green-yuri", "#1a2f5a"]) for (const theme of ["light", "dark"]) cases.push({ theme, layout: "mobile", accent });

/** Runs in the page. */
function inspect(mobile) {
  const out = [];
  const name = (e) => {
    const cls = typeof e.className === "string" ? e.className.trim().split(/\s+/).slice(0, 3).join(".") : "";
    return `${e.tagName.toLowerCase()}${cls ? `.${cls}` : ""}`;
  };
  const main = document.querySelector(".sw-app-main, .site-main");
  if (!main) return ["no main region"];

  // ── Wider than the window ──
  const clipped = (e) => {
    for (let p = e.parentElement; p && p !== main; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") return true;
    return false;
  };
  const right = main.getBoundingClientRect().right;
  for (const e of main.querySelectorAll("*")) {
    const r = e.getBoundingClientRect();
    if (r.width > 1 && r.right > right + 1 && !clipped(e)) out.push(`overflow: ${name(e)} ends ${Math.round(r.right - right)}px outside`);
  }

  // ── Tap targets (the ::after touch area counts; compact editor panels opt out) ──
  if (mobile) {
    const sel = "button, a.win-button, [role=button], select, input:not([type=checkbox], [type=radio], [type=range]), label.sw-check, label.sw-radio, .sw-tree-row";
    for (const e of document.querySelectorAll(sel)) {
      const r = e.getBoundingClientRect();
      if (!r.height || e.closest("[data-density=compact], .daw-app")) continue;
      const after = getComputedStyle(e, "::after");
      const area = after.content !== "none" && after.position === "absolute" ? parseFloat(after.height) || 0 : 0;
      const around = e.closest(".sw-spin, .group-box-title--collapsible")?.getBoundingClientRect().height ?? 0;
      const h = Math.max(r.height, area, around);
      if (h < 43.5) out.push(`tap target: ${name(e)} is ${Math.round(h)}px tall`);
    }
  }

  // ── Contrast ──
  const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  const rgba = (c) => {
    if (!cache.has(c)) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      cache.set(c, [d[0], d[1], d[2], d[3] / 255]);
    }
    return cache.get(c);
  };
  const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = (c) => {
    const [r, g, b] = c.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const e = n.parentElement;
    if (!n.data.trim() || !e || seen.has(e)) continue;
    seen.add(e);
    // Disabled controls are exempt; the VFD glass is a picture of a display.
    if (!e.getClientRects().length || e.closest(":disabled, [aria-disabled=true], .disabled, .daw-lcd, script, style, option")) continue;
    const layers = [];
    let known = true;
    for (let p = e; p && known; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.backgroundImage !== "none" || Number(s.opacity) < 1) known = false; // gradients and dimmed parts: judged by eye
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
    }
    if (!known) continue;
    const bg = layers.reduceRight((under, c) => over(c, under), [255, 255, 255, 1]);
    const s = getComputedStyle(e);
    const fg = over(rgba(s.color), bg);
    const [x, y] = [lum(fg.slice(0, 3)), lum(bg.slice(0, 3))];
    const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    const px = parseFloat(s.fontSize);
    const min = px >= 24 || (px >= 18.66 && Number(s.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < min - 0.02) out.push(`contrast: ${name(e)} ${ratio.toFixed(2)}:1`);
  }
  return [...new Set(out)];
}

const browser = await chromium.launch();
/** problem → where it was seen. */
const found = new Map();
let visits = 0;
async function run({ theme, layout, accent }) {
  const mobile = layout === "mobile";
  const page = await browser.newPage({ viewport: mobile ? PHONE : DESKTOP, deviceScaleFactor: 1, reducedMotion: "reduce" });
  let id = "";
  const report = (problem) => {
    const where = `${id || "home"} (${theme}, ${layout}${accent === "default" ? "" : `, ${accent}`})`;
    found.set(problem, [...(found.get(problem) ?? []), where]);
  };
  page.on("pageerror", (e) => report(`error: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && report(`error: ${m.text().split("\n")[0]}`));
  await page.goto(`${base}?${new URLSearchParams({ theme, layout, accent })}`);
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; }" });
  // The ids come from the page itself: its hash routes change in place, which also tests navigation.
  const ids = only.length ? only : (await page.evaluate(() => window.__SITE_PAGES__)).concat("components", "foundations", "settings");
  for (id of ids) {
    await page.evaluate((h) => {
      location.hash = `#/${h}`;
      return new Promise((done) => setTimeout(done, 60));
    }, id);
    (await page.evaluate(inspect, mobile)).forEach(report);
    visits++;
  }
  await page.close();
}
const queue = [...cases];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
await browser.close();
server.close();

for (const [problem, where] of [...found].sort(([a], [b]) => a.localeCompare(b))) {
  console.error(`${problem}\n    ${where.slice(0, 3).join(", ")}${where.length > 3 ? ` and ${where.length - 3} more` : ""}`);
}
console.log(`${visits} page views, ${found.size} problems`);
process.exitCode = found.size ? 1 : 0;
