# SoulWindow

The WinForms-style design system shared by **DynastyReader**, **Lyric-Sync**, **probable-video-editor** and **Project-Curator**: dense, flat, 1px borders, Segoe UI, group boxes rather than cards, no emoji.

One set of tokens and themes, one cascade-layer order, and one class vocabulary (`.win-button`, `.group-box`, `.input-field`, `.ds-modal-*` …). Solid components and plain-DOM helpers render the same markup on top of it, and a pro layer adds the DAW/NLE editor chrome.

The form controls are styled native inputs, so their markup works from any framework: check boxes (`<label class="sw-check"><input type="checkbox" class="sw-check-input"><span class="sw-check-text">…`, with an indeterminate dash), radio buttons (`.sw-radio` in a `.sw-radio-group`) and a WinForms NumericUpDown (`.sw-spin`: an `.input-field.sw-spin-input` with stacked `.sw-spin-btn` up / down buttons). In Solid they are `Checkbox`, `RadioGroup` and `NumericUpDown`.

![SoulWindow showcase in the dark theme: buttons, inputs, settings rows, list items, banners, stat cards and tag pills](docs/images/hero.png)

## What it looks like

### Three themes

Light, dark and high contrast. Themes only change colours; every component reads tokens, so nothing needs per-theme CSS.

![The same buttons, inputs and settings rows in the light, dark and high-contrast themes](docs/images/themes.png)

### Any accent colour

One colour (a preset or any hex) drives primary buttons, selection, toggles, focus rings and links, and is adjusted per theme so it stays readable.

![Buttons and inputs with pink, green, amber and purple accents, in light and dark](docs/images/accents.png)

### Editor layer (DAW / NLE)

`css/pro/daw.css` adds the editor chrome Lyric-Sync and probable-video-editor share: menu bar, transport with a VFD readout, docks and tabs, a timeline frame whose canvas colours come from `--tl-*` tokens, a seek bar, a status bar, and the smaller editor parts: tone buttons (`.daw-btn-ok/-warn/-err`, `.daw-btn-ghost`), beat dots (`.daw-beat-dot`), a flat range slider (`.daw-range`) and a CodeMirror 6 host with its autocomplete popup (`.daw-cm-host`). For mixers and track headers it has a rotary knob (`.daw-knob`), level meters with colour zones, peak hold and a clip LED (`.daw-meter`), and mute / solo / record-arm / monitor toggles on `.win-button` (`.daw-toggle`); the markup is the contract, so React apps write it by hand and Solid apps use `Knob`, `LevelMeter` and `TrackToggle`. It follows the theme and accent like everything else.

![Editor layout in the dark theme: menu bar, transport with seven-segment clock, project dock, program monitor, inspector, timeline and status bar](docs/images/editor-dark.png)

<details>
<summary>The same editor in the light theme</summary>

![Editor layout in the light theme](docs/images/editor-light.png)

</details>

### Phones

`data-density="touch"` keeps the compact WinForms look but makes row actions 32px touch targets, lets tab rows scroll sideways, stacks settings rows, and turns dialogs into full-screen sheets that respect the safe area.

![The showcase at phone width in light and dark, and a dialog shown as a full-screen sheet](docs/images/mobile.png)

### Mobile layouts, with a layout switch

Turn the switch on with `layout: "auto"` and the runtime sets `data-layout` on `<html>` to one of three layouts:

| Layout | What it is |
|---|---|
| `desktop` | the desktop UI |
| `mobile` | a phone UI: Apple HIG sizes in the WinForms look (below) |
| `mobile-dense` | the desktop UI made tappable (touch density sizes and the touch rules in `mobile.css`): the older, denser mobile mode, for people who want more on screen |

Auto follows the screen (narrow windows, phones held sideways, touch tablets up to 1024px) and picks `mobile` there, or `mobile-dense` with `autoMobile: "mobile-dense"`. The user can force any of the three with the `LayoutSwitch` (Auto / Desktop / Mobile / Mobile dense). The choice is saved (`<storagePrefix>layout`), applied before first paint by the boot script, and kept in step across windows. An older `<storagePrefix>ui-mode` setting (DynastyReader's) is read when nothing newer is saved, and its "mobile" becomes Mobile dense, since that is what it meant.

The `mobile` layout keeps the WinForms chrome (flat, 1px borders, Segoe UI, group boxes) and applies Apple's Human Interface Guidelines for size and placement:

- every tap target is at least 44 × 44px: buttons are drawn at 36px (28px for small ones) like iOS controls, and an invisible touch area stretches each one to 44px; list rows, settings rows, menu items and bars are 44px tall, and switches are 46 × 28
- iOS text sizes (14px body, 13px secondary, 16px titles) and 16px in inputs, so iOS does not zoom the page
- long list titles wrap to two lines instead of being cut off, and dialog footers use full-width 44px buttons
- 16px side gutters, and bars that pad for the notch, status bar and home indicator
- a top app bar (`AppBar`: title, back, actions) and a bottom tab bar (`BottomNav`) for the top-level views
- dialogs open full screen; `<Modal sheet>` opens a bottom sheet sized to its content that the user pulls down to close
- no tap flash or 300ms tap delay, and hover colours only for real pointers

```ts
export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" }); // and the same in soulwindow({ … }) in vite.config.ts
```

```tsx
import { AppBar, BottomNav, LayoutSwitch, useSoulWindow } from "soulwindow/solid";

const s = useSoulWindow(sw);         // s.layout() "desktop" | "mobile" | "mobile-dense", s.layoutPref() "auto" | …, s.isMobile() (either mobile layout)

<SettingsRow label="Layout"><LayoutSwitch sw={sw} /></SettingsRow>   // Auto / Desktop / Mobile / Mobile dense

<div class="sw-app">
  <AppBar title="Library" onBack={goBack} backText="Browse" actions={<Button icon={<Icon name="search" />} title="Search" />} />
  <main class="sw-app-main">…</main>
  <BottomNav class="sw-mobile-only" value={view()} onChange={navigate} items={[
    { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
    { value: "library", icon: <Icon name="collection" />, text: "Library", badge: 3 },
  ]} />
</div>
```

Without Solid: `layoutSwitch(sw)`, `appBar({ … })` and `bottomNav({ … })` in `soulwindow/vanilla` build the same markup. In CSS, target a layout with `[data-layout="mobile"] …` (or `[data-layout^="mobile"]` for both mobile layouts) in `@layer app`, and show a part on phones or desktop only with `.sw-mobile-only` / `.sw-desktop-only` (both mobile layouts count as phones). Apps that leave `layout` out never get `data-layout`, so they look exactly as before.

To try it yourself: `npm install && npm run dev` opens the showcase, with switches for theme, density, layout and accent at the top.

```
css/          tokens, themes, density, reset, base, components, mobile, utilities   (framework-free)
css/pro/      daw.css: menu bar, transport, VFD readout, seek bar, docks, tabs, splitter, timeline frame, status bar, chips, tone buttons, beat dots, range, CodeMirror host, knob, level meter, track toggles
runtime/      theme / accent / density / layout controller, pre-paint boot script, Vite plugin, readTokens(), seg7Html() / seg7Set(), isPointOver() (drag-drop hit test)
solid/        Solid components: Button, GroupBox, InputField, FormControls (Checkbox, RadioGroup, NumericUpDown), SubTabs, Modal, ListItem, SettingsRow, Feedback (Loading, Banner, ProgressBar, DropZone …), Mobile (LayoutSwitch, AppBar, BottomNav)
solid/pro/    MenuBar, LcdDigits, SeekBar, Knob, LevelMeter (+ dbToLevel), TrackToggle
vanilla/      DOM factories with the same markup, for apps without a framework (button, groupBox, toggle, segmented, banner, progressBar, dropZone, seekBar, layoutSwitch, appBar, bottomNav …)
showcase/     every component in every theme and density (npm run dev)
site/         components site: a page per component with live examples and their code (npm run site)
```

## Use it

```sh
npm install github:FuouM/soulwindow#v1.0.0     # or: bun add github:FuouM/soulwindow#v1.0.0
```

CSS, `runtime/` and `vanilla/` are plain files. The Solid components ship as TypeScript sources: types and the `solid` export condition point at `solid/*.ts(x)`, which the app's `@solidjs/vite-plugin` compiles, so no build step is needed (Bun does not run a git dependency's `prepare` with its devDependencies, and does not need to). npm still runs `prepare`, which builds `dist/esm` for bundlers without the `solid` condition.

The Solid components need **Solid 2** (`solid-js` and `@solidjs/web` ^2.0, `@solidjs/vite-plugin`, Vite 8+). Apps still on Solid 1.x pin `v0.5.2`, the last 1.x release; CSS, `runtime/` and `vanilla/` are the same in both. See [Moving an app to Solid 2](docs/migration.md#moving-an-app-to-solid-2-soulwindow-v100).

```ts
// vite.config.ts: paints the saved theme before first paint (no white flash in dark mode)
import { soulwindow } from "soulwindow/vite";
export default defineConfig({ plugins: [solid(), soulwindow({ storagePrefix: "myapp-" })] });
```

```ts
// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // editors only
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", density: "auto" }); // same options as the plugin
```

```tsx
import { Button, GroupBox, IconText, Icon, useSoulWindow } from "soulwindow/solid";

const s = useSoulWindow(sw);         // s.theme(), s.accent(), s.density(), s.isDark()
sw.setTheme("dark");                 // light | dark | high-contrast (+ aero, opt in)
sw.setAccent("pink");                // preset id or any hex
sw.setDensity("touch");              // compact | comfortable | touch

<GroupBox title={<IconText icon={<Icon name="gear" />}>General</IconText>}>
  <Button variant="primary" text="Save" />
</GroupBox>
```

Without Solid:

```ts
import { button, groupBox } from "soulwindow/vanilla";
const box = groupBox({ title: "General", icon: "gear" });
box.body.append(button({ text: "Save", variant: "primary", onClick: save }));
```

Canvas code (timelines, waveforms) reads colours from tokens, so it follows themes too:

```ts
import { readTokens } from "soulwindow/runtime";
let tl = readTokens("--tl-");          // { bg, laneAlt, clip, clipHead, playhead, … }
sw.subscribe(() => (tl = readTokens("--tl-"), repaint()));
```

## The three axes

| Axis | Set by | Changes | Values |
|---|---|---|---|
| Theme | `data-theme` on `<html>` | colours (and skin tokens) only | `light`, `dark`, `high-contrast`, opt-in `aero` |
| Accent | inline custom properties from the runtime | `--sys-accent`, `--sys-primary`, highlight, focus, link, primary buttons | 10 presets or any hex |
| Density | `data-density` on `<html>` or any container | sizes only | `compact` (DAW), none (desktop), `touch` (phones) |
| Layout | `data-layout` on `<html>`, from the runtime (opt in with `layout: "auto"`) | phone sizes and arrangement | `desktop`, `mobile`, `mobile-dense` (the user picks Auto or one of them) |

They are independent: any theme with any accent at any density. The mobile layouts bring their own sizes (`mobile-dense` uses touch density's), so they also stand in for touch density; a container inside one can still set `data-density="compact"`.

### Add-on themes

The core ships light, dark and high contrast. Aero, a Windows 7 look with gradient buttons and a glass title bar (moved here from DynastyReader), ships as an opt-in theme:

```ts
import "soulwindow/css";
import "soulwindow/css/themes/aero.css";
import { AERO_THEME, DEFAULT_THEMES, createSoulWindow } from "soulwindow/runtime";

const sw = createSoulWindow({
  themes: { ...DEFAULT_THEMES, aero: AERO_THEME },
  themeAliases: { windows7: "aero" }, // optional: users who saved an old theme id get Aero, and the new id is saved back
});
```

Give the same `themes` and `themeAliases` to the Vite plugin so the boot script agrees. Aero is a `family: "aero"` theme: it takes the light theme's accent rules with darker primaries, and the runtime sets `--sw-aero-*` tints (gradient stops, glass, wallpaper) from the accent for every theme, so an app can draw its own Aero chrome from them.

A theme of your own works the same way: an entry in `themes` plus a `:root[data-theme="…"] { … }` block in `@layer themes`. Besides colours, a theme may set the component "skin" tokens in `tokens.css` (`--sw-button-bg`, `--sw-modal-header-bg`, `--sw-appbar-bg` …: backgrounds including gradients, shadows, corners, weights), which is how `aero.css` restyles the components without any `[data-theme]` selector in them. `family` picks the accent rules it inherits; anything else the theme needs from the accent is derived from `sw.kit` (`adjust`, `deepText`, `linkColor`) in a `sw.subscribe()` callback. An editor can sit at `compact` inside a page at desktop density (the showcase does this).

## Tokens

| Prefix | What | Notes |
|---|---|---|
| `--sys-*` | system colours | The public colour API. Use these. |
| `--sw-*` | density sizes (`--sw-progress-h`, `--sw-checker-size` …), component tokens (`--sw-checker-a/b`, `--sw-cm-active-line`, `--sw-cm-selection` …), skin tokens a theme may restyle (`--sw-button-bg`, `--sw-modal-header-bg` …), generic status (`--sw-ok/warn/err` + `-bg`) | New in SoulWindow. |
| `--sw-aero-*` | Aero tints derived from the accent (`--sw-aero-light/mid/dark`, `-hover-1..3`, `-pressed-1..4`, `-glass-1..4`, `-wall-1..3` …) and, inside `aero.css`, the gradients built from them (`--sw-aero-button`, `--sw-aero-glass` …) | Set by the runtime for every theme; only Aero uses them. |
| `--sw-space-0..6`, `--sw-radius-1..3`, `--font-*`, `--z-*` | scales | `--z-*` is the only allowed source of global z-index. Spacing and radii are canonical under `--sw-` so a kit that defines its own `--space-N` / `--radius-N` (Radix Themes does) cannot change SoulWindow; `--space-N` and `--radius-N` stay as aliases of them. |
| `--ds-*` | status / danger colours | DynastyReader's names, kept for compatibility. Do not add more. |
| `--tag-*` | tag taxonomy for `.tag-pill` | |
| `--tl-*`, `--lcd-*` | pro: timeline canvas, VFD readout | |
| `--sw-knob-*`, `--sw-meter-*`, `--sw-toggle-*` | pro: knob, level meter and track toggle colours and sizes | Not to be confused with `--daw-knob-angle`, `--daw-meter-level`, `--daw-meter-peak`: per-element inputs the app sets inline. |

## Cascade layers

`layers.css` declares the order once:

```
tokens → themes → density → reset → base → layout → components → pro → app → utilities → mobile
```

Put app styles in `@layer app { … }`. Unlayered CSS beats every layer, so it overrides SoulWindow by accident; keep it for real emergencies.

## Develop

```sh
npm install
npm run dev              # showcase on localhost
npm run site             # components site on localhost
npm run build:site       # static components site into site/dist; .github/workflows/pages.yml publishes it to https://fuoum.github.io/soulwindow/ on every push to main
npm run build            # dist/esm: compiled Solid, for consumers without the `solid` export condition
npm run check            # typecheck + tests + build (tests include: no hex colours outside tokens/themes)
npm run build:showcase && npm run screenshots   # PNGs of every theme × density into screenshots/
npm run build:showcase && npm run readme-images # regenerate the images in docs/images/ for this README
```

The migration plan for each app is in [docs/migration.md](docs/migration.md). Rules for coding agents are in [AGENTS.md](AGENTS.md).
