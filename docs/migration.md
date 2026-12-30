# Moving the four apps onto SoulWindow

Order: safest first. Each step is its own PR in that app's repo, pinned to a SoulWindow tag, with screenshots of the app before and after.

## What exists today

| App | Stack | Style source | State |
|---|---|---|---|
| DynastyReader | Solid | `src/styles/` (origin of SoulWindow) | Most complete: light, dark, high contrast, plus a Windows 7 Aero add-on (now SoulWindow's opt-in `aero` theme; DR keeps only its own chrome), accent, UI scale, mobile. Per-context `!important` size overrides throughout `mobile.css`, `browse.css`, `cache.css`. Accent maths duplicated in `index.html` and `stores/accent-color.ts`, already drifted (head script has no high-contrast / Windows 7 rules). |
| Lyric-Sync `web/` | Solid | copy of DR's styles + `daw.css` (2.6k lines) | `tokens.css` identical to DR's; ~5.4k lines of DR CSS copied but never imported (`reader`, `browse`, `library`, `cache`, `mobile`, `settings`). `daw.css` re-implements buttons (`.daw-btn`, `.daw-seg`, `.daw-icon-btn`). |
| probable-video-editor `app/` | plain TS | own `daw.css` (1.6k lines) | Own `--sys-*` values that **collide in meaning** (`--sys-border-light` is a dark grey there, the bevel highlight in DR). Dark only. Seven-segment code duplicated from Lyric-Sync as HTML strings. |
| Curator dashboard | plain TS | `styles/*.css` | 20 hard-coded `--sys-*` (light only). Own scales: `--space-xs…`, `--text-*` 9/11/13/15px, `--z-modal: 9999`. |
| Curator `plugins/dynasty-scans` | Solid | fork of DR's styles | Hundreds of lines diverged from DR. |

## 1. DynastyReader (first user; no visual change)

1. `npm i github:FuouM/soulwindow#v0.1.0`; add `soulwindow({ storagePrefix: "ds-", metaId: "ds-theme-color-meta", density: "comfortable", themes })` to `vite.config.ts`, with `themes` = `DEFAULT_THEMES` plus DR's `windows7` entry (see step 3). `storagePrefix: "ds-"` keeps users' saved theme and accent.
2. Delete both `<script>` blocks and the inline `<style>` from `index.html` (the plugin injects the boot script). Delete `lib/color.ts`; `stores/theme.ts` and `stores/accent-color.ts` become thin wrappers over `createSoulWindow({ storagePrefix: "ds-", legacyClassPrefix: "ds-" })` + `useSoulWindow`, keeping their exported names so call sites do not change. `ACCENT_COLOR_PRESETS` = `sw.kit.PRESETS`.
3. In `main.tsx` replace `tokens.css`, `themes/dark.css`, `themes/high-contrast.css`, `reset.css`, `curator-ui-base.css` with `import "soulwindow/css"`. Keep the view CSS.
   Windows 7 stays in DR as an add-on theme (SoulWindow core does not ship it): register it through the `themes` option (`family: "light"`), keep `themes/windows7.css` and `themes/windows7-aero.css` in `@layer app`, and move the Win7 accent rules and the `--ds-accent-*` Aero tints (aero, active/hover/subtab gradients, badge, box, wall, topbar, taskbar) out of `stores/accent-color.ts` into a DR `aero-accent.ts` that sets them from `sw.kit` on `sw.subscribe()`.
4. Rename the `reader` layer to `app` in DR's CSS (`@layer reader` → `@layer app`) and drop DR's own `@layer …` order statements (SoulWindow declares the order).
5. Move the reader-only tokens that SoulWindow dropped into an `app`-layer block in DR: `--ds-reader-*`, `--sys-reader-viewport-bg`, `--ds-followed-corner*` (per theme).
6. Set density from the platform: `sw.setDensity(isMobile() ? "touch" : "comfortable")`. Then delete the `#ds-root[data-mobile] … .win-button { width: 24px !important … }` blocks one by one, checking screenshots: most are already what the density tokens give.
7. Delete `components/Button|GroupBox|InputField|SubTabs|Modal|ListItem|SettingsRow|Feedback|Icon.tsx` and import from `soulwindow/solid` (prop renames: `className`→`class`, `cssText`→`style`, `DsSwitch`→`Switch`, `DsSelect`→`Select` (options as an `options` array), `ariaLabel`→`aria-label`, `Loading` takes no random message (pass `getRandomLoadingMessage()`), `EmptyState iconName`→`icon`, `ListItem fillCssText`→`fillStyle` plus `followedTitle`, `Modal backdropId`→`id` and `body`→children). Call `setLabels({ close: t("common.close"), … })` in an effect so it follows the language. DR-only buttons (`AddToCollectionButton`, `ExternalLinkButton`, `BlacklistModeSwitch` …) and the named icon shortcuts (`SearchIcon` …) stay in DR, built on SoulWindow's `Button` / `Icon`.
8. Compare screenshots of every view in every theme, desktop and Android, before and after (DR already has puppeteer).

Found while doing it (DR branch `feat/soulwindow`):

- Renaming only `reader` → `app` is not enough. DR's view CSS lived in `layout` and `components`, which sit *below* SoulWindow's `components` layer, so SoulWindow's copies of the same rules (modal body padding, settings-row description, segmented switch …) silently won. All app CSS has to sit in `app`; DR keeps its old tiers as sub-layers, declared once: `@layer app.layout, app.components, app.reader;`.
- DR's dark-theme view overrides were written `:is(:root[data-theme="dark"], body.ds-dark)`, and the old theme store put `ds-dark` on `<body>` for high contrast too. Dropping `legacyClassPrefix` therefore needs those overrides scoped to `:root:is([data-theme="dark"], [data-theme="high-contrast"])`.
- The old inline `<style>` in `index.html` coloured `<html>` per theme. SoulWindow's `reset.css` now paints `html` from `--sys-control-bg` / `--sys-control-text`, so nothing is lost when the runtime removes the boot script's inline paint.
- Under Windows 7, page text was the theme's `text` (`--sys-window-text`), not `--sys-control-text` (accent-tinted there); the add-on sets `body { color: var(--sys-window-text) }`.
- `.ds-subtab .ds-btn-text` has a 4px gap in SoulWindow, so DR's `ds-mr-4` on tab icons and the 5px count margin double up; drop them.
- DR's `Icon` ignored string `style`s (only objects were spread), so `style="font-size:28px"` on icons and `EmptyState iconCssText` never applied; delete them rather than converting, or the icons change size.
- SoulWindow grew what DR used: `Button textClass`, `ds-modal-close` as a self-sized class, `Icon spin` / `onClick` (+ `.ds-spin`), `InputField wrapperStyle`, `ListItem fillStyle`, `EmptyState style`, the collapse button's tooltip, and reactive `setLabels()`.
- Until the release is tagged, DR depends on `"soulwindow": "file:../soulwindow"`; switch to `github:FuouM/soulwindow#<tag>` before merging (CI has no sibling checkout).
- Since v0.3.0 SoulWindow ships DR's progress bar (`.ds-progress-col`, `.ds-progress-header`, `.ds-progress-pct`, `.ds-progress-track`, `.ds-progress-fill`; height from `--sw-progress-h`). Delete the copy in `styles/utilities.css`. The 3px track in `browse.css` becomes `.ds-progress-track--thin`, and the failed fill (`ds-progress-fill fail` in `SeriesDownloadCard.tsx`, which had no CSS) becomes `.ds-progress-track--error` on the track. `<ProgressBar value={pct / 100} thin error={isFail()} />` renders the same markup with `role="progressbar"`.

## 2. Lyric-Sync

1. Delete the unused copies: `styles/reader.css`, `browse.css`, `library.css`, `cache.css`, `mobile.css`, `settings.css`; then `tokens.css`, `themes/`, `reset.css`, `curator-ui-base.css`, `utilities.css`, and most of `index.css`.
2. `import "soulwindow/css"; import "soulwindow/css/pro/daw.css";`, Vite plugin with `density: "compact"`.
3. In `daw.css` delete what pro now covers (menu bar, transport, LCD, seg7, docks, tabs, splitter, track headers, status bar) and the button copies; `.daw-btn` → `.win-button`, `.daw-seg`/`.daw-seg-btn` → `.ds-segmented-switch`/`.ds-segmented-btn`, `.daw-icon-btn` → `.win-button.ds-btn-icon-sm`, `.status-strip`/`.status-cell`/`.status-dot` → `.daw-statusbar`/`.daw-status-cell`/`.daw-status-dot`, `.daw-lcd-clean` → `.daw-lcd-amber`, `.daw-tbtn-play` stays. What remains (program monitor, inspector, wizard) moves to `@layer app`.
4. `components/MenuBar.tsx`, `LcdDigits.tsx` → `soulwindow/solid/pro` (`MenuBar` takes the logo as `brand`). `Button`, `GroupBox`, `SubTabs`, `Modal`, `ListItem`, `SettingsRow`, `Feedback` → `soulwindow/solid`.
5. `TimelineCanvas`: replace `C_DARK` / `C_LIGHT` with `readTokens("--tl-")` (names map 1:1: `clipFree`→`clip`, `clipFreeAlt`→`clipAlt`, `clipFreeHead`→`clipHead`, `clipSel`→`clipSelected`, `mixWave`→`waveMix`, `vocalWave`→`waveVocal`; `wordHeadText` becomes `clipText`). The timeline then follows high contrast and Windows 7 too.
6. Since v0.5.0 the shared editor parts live in pro `daw.css`; delete the Lyric-Sync copies and rename: `.daw-btn-pinned` → `.daw-btn-ok`, `.daw-btn-warn` stays (now also on `.daw-tbtn`), `.daw-btn-danger-ghost` → `.daw-btn-err.daw-btn-ghost`, `.daw-gain` → `.daw-range` (keep the 40px width in `@layer app`). `.daw-beat-dot` (+ `--on`, `--down`) is upstream with token colours (off: `--sys-button-bg`, on: `--sys-highlight-bg`, downbeat: `--sw-warn`); the `--k-*` monitor look is dropped. The `.daw-cm-host` rules and the `.cm-tooltip-autocomplete` / `.cm-completion*` block are upstream too, with editor colours from tokens; the numbered options (`counter(...)` before each item) are opt-in: add `.daw-cm-numbered` to the host (or to the `tooltips({ parent })` element). The dark-theme `:root:is([data-theme=…]) .cm-tooltip…` override goes away. Syntax decorations (`.daw-cm-section-line` …) stay in the app.

## 3. probable-video-editor

1. Delete the `:root { --sys-* … }` block in `app/src/ui/daw.css`. Its names now mean SoulWindow's values; check the places that used `--sys-border-light` / `--sys-text-muted` / `--sys-raised*` (PVE-only) and switch them to `--sys-border-medium`, `--sys-button-bg`, `--sys-button-hover`.
2. `import "soulwindow/css"; import "soulwindow/css/pro/daw.css";` and the Vite plugin (`density: "compact"`, `defaultTheme: "dark"`). Light and high contrast now work.
3. `--tl-*` timeline names: `--tl-clip-free` → `--tl-clip`, `--tl-clip-free-head` → `--tl-clip-head`, `--tl-wave-*` and `--tl-playhead` are the same; `--tl-header-bg`/`--tl-ruler-bg` → `--tl-ruler`. Keep PVE-only ones (`--tl-clip-dirty-*`, `--tl-clip-reloaded-*`) in `@layer app`.
4. `transport.ts` seven-segment strings → `seg7Html()` from `soulwindow/runtime`. Since v0.5.2: update a readout that changes every frame with `seg7Set(container, text)`, not `container.innerHTML = seg7Html(text)`. The glow is now one `drop-shadow` on `.daw-seg7-row`, not one per lit segment.
5. `.nle-modal-*` → `.ds-modal-*`, `.nle-chip--*` → `.daw-chip--*`, `.nle-menubar`/`.nle-menu-item` → `.daw-menubar`/`.daw-menu-item`, `.nle-modal-btn` → `.win-button`. Use `soulwindow/vanilla` for new DOM.
6. Since v0.5.0 (studio and public player): `.daw-tbtn--render` / `.daw-tbtn--danger` → `.win-button.daw-btn-err`, `.daw-tbtn--encode` → `.win-button.daw-btn-ok`; `.nle-metro-dot` (+ `--downbeat`, `--beat`) → `.daw-beat-dot` (+ `--down`, `--on`); `.pl-vol` → `.daw-range` (width in `@layer app`); the notes editor `.nle-notes-body .cm-*` → a `.daw-cm-host` inside the notes panel (active line / selection from `--sw-cm-active-line`, `--sw-cm-selection`); `.pl-seek*` (fullscreen controls and site player) → `seekBar()` from `soulwindow/vanilla`, which renders `.daw-seek*` like the Solid `SeekBar` (`onInput` gets integer positions 0..max; the bar already moved, call `.set()` for playback updates, `.setMax()` when the clip length changes).
7. Also in use: `.daw-menubar` / `.daw-brand`, `.daw-chip--ok/--warn/--err/--accent` (perf and status chips), `.ds-modal-*`, `.ds-progress-track/-fill` (+ `--thin`), `select.input-field.ds-select`, `.group-box`. Canvas code (timeline, perf graph) reads `readTokens("--tl-")` at start and again after each theme / accent change.

## 4. Project-Curator

1. Dashboard: delete the `:root` block in `styles/base.css`, import `soulwindow/css`, add the Vite plugin. Dark, high contrast and accent come for free.
2. Scale renames (search-and-replace): `--space-xs/sm/md/lg/xl/2xl` → `--space-1/2/4/5/6` and `24px`; `--text-sm/md` → `--font-sm/--font-lg`; `--z-modal: 9999` / `--z-viewer` / `--z-tooltip` → `--z-modal` / `--z-sheet` / `--z-tooltip`; `--sys-text-subtle` → `--sys-text-muted`. `--text-xs` (9px) and `--text-lg` (15px) have no equivalent: check each use (likely `--font-xs`, and a heading size added to SoulWindow if needed).
3. `components/button.ts`, `group-box.ts`, `input-field.ts` → `soulwindow/vanilla`. They already emit the same class names.
4. Hard-coded light colours in `tags.css`, `gallery.css` (e.g. `.tag-pill-overflow { background: #f0f0f0 }`) → tokens.
5. `plugins/dynasty-scans`: delete its style fork and import `soulwindow/css` plus DynastyReader's view CSS; longer term, share DR's view components instead of a second copy.
6. Since v0.3.0 SoulWindow ships the toolbox drag-and-drop styling: `.toolbox-drop-zone` → `.ds-drop-zone`, `.toolbox-drop-icon` → `.ds-drop-icon`, `.toolbox-drop-active` → `.ds-drop-active` (on the source group, or on the zone itself). The `rgba(0, 120, 215, …)` tints are now `color-mix` with `--sys-border-focus`, so they follow the accent, and the `!important` on the border is gone: since v0.3.2 the dashed edge is an inset outline drawn over the group's border, so the box never changes size. Keep `margin-top` in `@layer app`. `ToolboxView`'s `isOverSourceGroup` is `isPointOver(sourceGroup, drop.position)` from `soulwindow/runtime`; the `onDragDropEvent` wiring stays in the app. Markup: `<DropZone>Drop an image here</DropZone>` (Solid) or `dropZone({ text })` (vanilla). The indeterminate bar (`.progress-indeterminate`, `@keyframes progress-slide`, 40% bar) is `.ds-progress-track--indeterminate` (or `<ProgressBar />` without a value).

## Fonts inherit (v0.5.1)

Before v0.5.1 `reset.css` set `font-family` and `font-size` on every element (`* { … }`). A component that set its own font did not pass it on: the `<strong>` in a `.daw-chip`, the spans in a `.group-box-title`, a wrapper in a `.daw-lcd-sub` and the words of a subtitle line fell back to 12px Segoe UI. Since v0.5.1 the font is set on `<html>` and inherited; form controls get `font: inherit`. In an app, delete the `font-size: inherit` / `font: inherit` workarounds written for the old reset, and check text that relied on being 12px inside a parent with another font.

## After all four

- Add the "In an app" section of SoulWindow's AGENTS.md to each app's AGENTS.md / CLAUDE.md.
- Add a lint step to each app: no hex in app CSS, no `!important` on sizes, no unlayered rules.
- Hotkey registry (DR's `src/hotkeys/`) is the next shared piece: Lyric-Sync's spec already wants it.

## Moving an app to Solid 2 (SoulWindow v1.0.0)

v1.0.0 changes no class or token: only `soulwindow/solid` and `soulwindow/solid/pro` move from Solid 1.9 to Solid 2.0. Apps that stay on Solid 1 keep `#v0.5.2`.

1. Port the app itself first: `solid-js` and `@solidjs/web` ^2.0, `vite-plugin-solid` → `@solidjs/vite-plugin` (needs Vite 8+), `"jsxImportSource": "@solidjs/web"`, the `@solid-primitives/*` majors that peer on Solid 2. Solid's own guide: `node_modules/solid-js/CHEATSHEET.md`.
2. Bump to `#v1.0.0`. Component props are unchanged, with three exceptions:
   - `Button`'s `ref` is a callback only (`ref={(el) => (btn = el)}`, or a plain `let btn` with `ref={btn}`, which the compiler rewrites).
   - Boolean ARIA props on components (`aria-expanded`, `aria-pressed` …) stay booleans; on a native element Solid 2 removes an attribute set to `false`, so spell out the state there: `aria-expanded={ariaBool(open())}` (`ariaBool` is exported from `soulwindow/solid`).
   - `Button` still takes `classList` (now merged into `class`), so call sites can move to `class={["x", { on: on() }]}` at their own pace.
3. Handler props are read when the event fires, so `onClick={cond() ? a : b}` on a SoulWindow component follows `cond()`; on a native element Solid 2 binds it once.
4. `Loading` from `soulwindow/solid` is the spinner screen, and Solid 2 now has its own `<Loading>` boundary: import one of them under another name (`import { Loading as Spinner } from "soulwindow/solid"`).

### Traps found porting DynastyReader

Things the type checker does not catch. All of them show up at runtime in a dev build, most as a `[CODE]` console diagnostic.

- **Reads lag writes, stores included.** A write is queued until the next flush, so `set(1); get()` still returns the old value, and so does a store read right after a store write. Event handlers and `async` code written against 1.x that write and then read back need `flush()` (it does nothing inside an effect, where a flush is already running) or a restructure. Imperative state objects can flush after each write outside a component; DynastyReader's `src/reader/reader-state.ts` does this.
- **No writes during component setup.** Writing a signal in a component body throws `REACTIVE_WRITE_IN_OWNED_SCOPE`, even for a signal the same component created. Look for subscriptions that call back at once with the current value (`onCleanup(subscribe(cb))` in the body): start them in `onSettled(() => subscribe(cb))`, which takes the unsubscribe as its return value. State that is seeded imperatively can opt out with `createSignal(v, { ownedWrite: true })`.
- **An effect's compute runs when the effect is created**, not after the first render. An effect that calls a `const` helper declared further down the component now fails with "Cannot access … before initialization".
- **No `onCleanup` in `onSettled` or an effect's apply phase** (`CLEANUP_IN_FORBIDDEN_SCOPE`). That includes primitives that register one: `makeEventListener`, `createResizeObserver` and similar. Call them in the component body, or use the plain DOM API and return the cleanup.
- **A keyed store write of `undefined` keeps the key.** `Object.keys(store)` still counts it; `delete draft[key]` removes it.
- **`createMemo(fn, initial)` is gone**: `prev` is `undefined` on the first run.
- **Vite 8's `build.rollupOptions.output.manualChunks` must be a function**, not an object.

## Mobile layout (SoulWindow v1.1.0)

v1.1.0 adds a fourth axis, the layout (`desktop`, `mobile`, `mobile-dense`), so every app shares one switch instead of keeping its own. `mobile` is the new HIG-sized phone UI; `mobile-dense` is the old mobile mode (the desktop UI in touch density), kept as a choice. Nothing changes until an app passes `layout`.

1. Bump to `#v1.1.0` and add `layout: "auto"` to the options given to both `soulwindow()` in `vite.config.ts` and `createSoulWindow()`. Pass `mobileQuery` if the app's idea of "phone" differs from `MOBILE_QUERY`, and `autoMobile: "mobile-dense"` if Auto should keep picking the dense mode on phones.
2. Put a `LayoutSwitch` (or `layoutSwitch(sw)`) in the app's display settings.
3. Read the layout from the controller: `useSoulWindow(sw).isMobile()` in Solid, `sw.isMobile()` plus `sw.subscribe()` elsewhere. Style phone-only rules as `[data-layout="mobile"] …` in `@layer app`.
4. Replace app-own shell pieces with `AppBar`, `BottomNav`, `.sw-app` / `.sw-app-main`, `<Modal sheet>` and `.sw-mobile-only` / `.sw-desktop-only`, then delete the size overrides the mobile tokens now cover (44px tap targets, 16px inputs, larger switches).

For DynastyReader:

- `stores/platform.ts`: `uiMode` / `setUiMode` / `isMobile` become `s.layoutPref` / `sw.setLayout` / `s.isMobile` from the existing `sw`. The saved choice carries over: with nothing under `ds-layout` yet, SoulWindow reads `ds-ui-mode`, and a saved "mobile" there becomes Mobile dense, the mode it meant. Views written for the old mobile mode should key off `[data-layout^="mobile"]` until they get a `mobile` design, so both layouts keep working. DR's native-device check (Android bridge, iPad UA) can go into `mobileQuery` only as far as a media query can say it; keep `sw.setLayout("mobile")` at startup on Android if that check still matters.
- `App.tsx` stops writing `data-mobile` on `<html>` and `<body>`; `styles/mobile.css` moves from `#ds-root[data-mobile]` / `[data-mobile]` to `[data-layout="mobile"]`.
- The Display settings' Auto / Desktop / Mobile segmented switch becomes `<LayoutSwitch sw={sw} />`, which adds Mobile dense (labels through `setLabels({ layout, layoutAuto, layoutDesktop, layoutMobile, layoutMobileDense })`).
- `components/BottomNav.tsx` becomes `BottomNav` from `soulwindow/solid`, and the reader's controls sheet (`.ds-reader-sheet-*`) becomes `<Modal sheet>`.

## From v1.1.0 to v1.2.0

v1.2.0 only adds: no class, token or export is gone or renamed, so an app moves by changing its pin. Some things look a little different after that:

- **Accents.** Button text and fill are picked together at 4.5:1 or more. Pink buttons go from black to white text; pink, red and purple fills are slightly darker. The switch thumb is black on pale accents. The default accent fill is `#0078d4`, not `#0078d7`.
- **Text colours.** Links, warn, ok and error text are a little darker in the light theme, and a plain `<a>` follows the theme and accent. The count on the active tab is inverted.
- **Lines.** Settings-row dividers show in the light theme (they were white on white).
- **Menus.** A drop-down row stays one line high, and the menu gets as wide as its longest label. Delete an app's own `white-space: nowrap` for it.
- **`hidden`.** The attribute now hides an element even when its class sets a `display`.
- **`mobile` layout.** Controls are 40px (they were 36px), bars and list rows 52px, body text 15px. A group box has a header strip instead of a title on its border, menus open as bottom sheets, and hover colours no longer stick after a tap. Component sizes in `mobile-dense` and on desktop are the same.
- **Types.** `IconProps` is now a union, because `Icon` also takes a Lucide `IconNode`: an `interface … extends IconProps` has to become a `type`.

## Parts moved up from the apps (v1.2.0)

Copies that two or more apps carried. Delete the copy and use the shared part:

| In the app | In SoulWindow |
|---|---|
| Sabitori `Splitter.tsx`, Lyric-Sync `startSplitDrag`, probable-video-editor `LibraryPane.drag` | `Splitter` (`soulwindow/solid/pro`), `splitter()` (`soulwindow/vanilla`): also keyboard and double-click reset |
| Sabitori / RustRVC `.st-inspector` / `.rv-inspector` with `Row.tsx` | `<Inspector>` with `<SettingsRow title="…">` in it (`tip` is `title`) |
| `.st-path-row` / `.rv-path-row` | `<PathField path onBrowse>` |
| `.st-item-progress` / `.rv-item-progress` | `<ProgressLine value>` |
| `.st-track-name`, `.st-wrap` / `.rv-track-name`; `.st-clip` / `.rv-clip` | `.sw-clamp-2`; `.sw-truncate` |
| `.nle-lib-fields`, `.swf-info`, `.kb-choice-info dl`, `.rz-facts` | `<FactList>`, `factList()` or `.sw-facts` on a `<dl>` |
| probable-video-editor / swfkit `theme-menu.ts`, swfkit `mods-menu.ts` | `barMenu({ label, items: () => themeMenuItems(sw) })` (`soulwindow/vanilla`, `soulwindow/runtime`), `keepOpen` for check items |
| The Theme items built in Sabitori / RustRVC `App.tsx` | `themeMenuItems(sw, { system: false, state })` |
| `ICON`, `fmtTime`, `sectionAt`, `timeSeek` in `fs-controls.ts` (both players) | `TRANSPORT_ICONS`, `formatTime`, `sectionAt` (`soulwindow/runtime`), `timeSeek()` (`soulwindow/vanilla`; returns the bar itself, not `{ el }`) |
| `.pl-frame`, `.pl-view`, `.pl-controls`, `.pl-seek`, `.pl-bar`, `.pl-time`, `.pl-field`, `.pl-vol`, `.pl-stat`, `.pl-muted` (both players) | `.daw-player`, `.daw-player-view`, `.daw-player-controls`, nothing, nothing, `.daw-player-time`, `.daw-player-field`, `.daw-player-vol`, `.daw-player-stat`, `.sw-muted` |
| `.daw-menu-label { white-space: nowrap }` | Not needed: menu rows no longer wrap |

## The media player on a phone (v1.3.0)

v1.3.0 only adds. `attachPlayer(frame, { fullButton, onToggle })` (`soulwindow/runtime`) wires a `.daw-player` for mouse and touch, in Solid or plain DOM. Call its `setPlaying()` when the player starts or stops. In the app:

| In the app | With v1.3.0 |
|---|---|
| The click, double click, `fullscreenchange` and `requestFullscreen` code of the player; swfkit's `showControls`, `.is-full` and Escape code | Delete it: `attachPlayer()`. `toggleFull()` is there for a key or a menu item |
| The `keydown` code of the player: play, seek, volume, speed, sections, fullscreen | `playerKey(ev, { toggle, time, duration, seek, ... })` in the app's listener, after the keys that go first there. A held key acts once for play, mute, fullscreen and loop |
| The transport group with play | Add `.daw-player-main`: on a phone held upright it is a wide row of its own |
| The labelled selects of the transport | Put them in one `.daw-player-more`, and an empty `<button class="daw-tbtn daw-player-more-btn">` beside the fullscreen button. On desktop nothing changes; in the mobile layout they are a bottom sheet |
| `aspect-ratio` and `max-height` on `.daw-player-view` in the mobile layout | Not needed: set `--sw-player-aspect` if the picture is not 16 / 9 |
| Hiding the volume, the labels or the chips on a phone | Not needed |

The player needs the layout switch (`layout: "auto"`) and `viewport-fit=cover` in the page's viewport tag. Also fixed in the `mobile` layout: parts put straight in a `.group-box`, without a `.group-box-body`, stand under each other again instead of side by side.
