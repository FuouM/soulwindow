import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import { soulwindow } from "../runtime/vite.js";
import { AERO_THEME, DEFAULT_THEMES } from "../runtime/config.js";

export default defineConfig({
  root: __dirname,
  base: "./",
  plugins: [solid(), soulwindow({ storagePrefix: "sw-showcase-", layout: "auto", themes: { ...DEFAULT_THEMES, aero: AERO_THEME } })],
  // solid/ imports its own package ("soulwindow/runtime"); serve that from the working tree.
  resolve: { alias: { "soulwindow/runtime": `${__dirname}/../runtime/index.js` } },
  build: { outDir: "dist", emptyOutDir: true },
});
