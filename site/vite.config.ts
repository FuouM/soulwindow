// The components site: a static page (hash routes, relative asset paths), so GitHub Pages or any
// file server can host site/dist as is. Dev: npm run site. Build: npm run build:site.
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import { soulwindow } from "../runtime/vite.js";
import { SITE_OPTIONS } from "./src/options.js";

const { version } = JSON.parse(readFileSync(`${import.meta.dirname}/../package.json`, "utf8")) as { version: string };

export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  plugins: [solid(), soulwindow(SITE_OPTIONS)],
  // solid/ imports its own package ("soulwindow/runtime"); serve that from the working tree.
  resolve: { alias: { "soulwindow/runtime": `${import.meta.dirname}/../runtime/index.js` } },
  define: { __SW_VERSION__: JSON.stringify(version) },
  build: { outDir: "dist", emptyOutDir: true },
});
