# SoulWindow: rules for agents

These rules apply in this repo **and** in every app that uses SoulWindow (DynastyReader, Lyric-Sync, probable-video-editor, Project-Curator). Copy the "In an app" section into each app's AGENTS.md / CLAUDE.md.

## In an app

- **Import, never copy.** `import "soulwindow/css"`, `soulwindow/solid`, `soulwindow/vanilla`, `soulwindow/runtime`. Do not copy SoulWindow CSS or components into the app. The drift this repo exists to end came from copies.
- **Colours come from tokens.** No hex/rgb in app CSS or components; use `var(--sys-*)`, `var(--sw-*)` and the other tokens. Canvas code uses `readTokens()`.
- **Sizes come from density.** Use `var(--sw-control-h)`, `var(--sw-icon-btn)`, `var(--sw-row-action)` etc. Do not write per-context `!important` size overrides (`#app[data-mobile] .x .win-button { width: 32px !important }`); change density or add a token upstream.
- **App CSS goes in `@layer app`.** No unlayered rules, no `!important` to win a specificity fight.
- **z-index only from `--z-*`.**
- **One layout switch.** Turn on the runtime's layout (`layout: "auto"`) and read `sw.isMobile()` / `useSoulWindow(sw).isMobile()` (true in both `mobile` and `mobile-dense`); style phones with `[data-layout^="mobile"]`, or one of the two with `[data-layout="mobile"]` / `[data-layout="mobile-dense"]`. Do not keep an app-own `data-mobile` flag, media query or saved "UI mode" beside it. Use `LayoutSwitch`, `AppBar`, `BottomNav` and `<Modal sheet>` before building your own.
- **Use the existing primitive** before making a new one: `.win-button` (not `.daw-btn`, not `.nle-modal-btn`), `.group-box` (not cards), `.ds-modal-*` (not a custom dialog), `.ds-segmented-switch` (not a custom radio row).
- **Missing something?** Add it here first (component + tokens + showcase entry + a page in `site/src/pages/`), tag a release, then bump the app. If that is not possible right now, put it in the app's `@layer app` with a `TODO(soulwindow):` comment so it can be moved up.

## In this repo

- Adding a component: follow `docs/new-component.md`. A test fails while a public component is missing from the components site.
- Every component works in all three themes, all three densities and all three layouts; check the showcase in each (`npm run screenshots`).
- Themes change colours only, plus the skin tokens in `tokens.css` (backgrounds including gradients, shadows, corners, weights; never sizes); density changes sizes only; the `mobile` layout sets its sizes in density.css and its arrangement in mobile.css, following Apple's HIG (44px tap targets: buttons drawn at 36px with a 44px touch area, rows and bars 44px) with the WinForms look unchanged; `mobile-dense` is touch density and stays the dense mode. A component never has `[data-theme=…]` selectors: if a theme needs a different value, add a component token (`--sw-groupbox-title-bg`) whose default is the current look and set it in the theme file. `themes/aero.css` is opt-in (not in `css/index.css`, not in `DEFAULT_THEMES`); its accent tints come from `aeroTints()` in `runtime/color-kit.js`, which every family returns so the keys stay the same. (The one exception is high-contrast focus/hover text that must be pure black or white.)
- `runtime/color-kit.js` must stay self-contained (it is serialised into the `<head>` boot script). Plain ES5-ish JS, no imports, no outside references.
- `runtime/*.js` and `vanilla/*.js` are plain JS with hand-written `.d.ts` beside them, so Node can load them (Vite config) without a build. Keep the `.d.ts` in step.
- Solid components are Solid 2 (`solid-js` / `@solidjs/web` 2.x; read `node_modules/solid-js/CHEATSHEET.md` before writing one). Boolean ARIA on native elements goes through `ariaBool()` (Solid 2 drops a `false` attribute); handler props are forwarded as `onClick={(ev) => props.onClick?.(ev)}` so a changed handler is used. Run the showcase with `npm run dev` and fix every `[CODE]` dev warning in the console.
- Solid components get no app dependencies: no i18n library (use `label()` / `setLabels()`), no platform stores (use `isTouch()`), no `@solid-primitives`.
- Class names: keep the shared vocabulary (`win-button`, `group-box`, `input-field`, `tag-pill`, `ds-*`, `daw-*` in pro). New generic utilities use `sw-`.
- An effect callback returns a cleanup function or nothing: write `() => { el.scrollTo(0, 0); }`, not `() => el.scrollTo(0, 0)` (it returns a Promise in new browsers and halts Solid 2).
- `npm run check` must pass, and so must `npm run build:site && npm run audit` after a visual change. The test suite rejects hex colours in CSS outside `tokens.css`, `themes/` and the VFD glass in `pro/daw.css`.
- Releases are git tags (`v0.2.0`); apps pin a tag. Note breaking class or token renames in the tag message.
