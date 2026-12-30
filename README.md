# SoulWindow

A crisp, WinForms-inspired design system shared by **DynastyReader**, **Lyric-Sync**, **probable-video-editor**, and **Project-Curator** — dense, flat, 1px borders, Segoe UI, group boxes instead of cards, and zero emoji.

Explore the live components and props in the **[Component Showcase](https://fuoum.github.io/soulwindow/)**.

![SoulWindow showcase in the dark theme: buttons, inputs, settings rows, list items, banners, stat cards and tag pills](docs/images/hero.png)

---

## Quick Start

### 1. Install

```sh
npm install github:FuouM/soulwindow#v1.3.0     # or: bun add github:FuouM/soulwindow#v1.3.0
```

> **Note:** Solid components target **Solid 2** (`solid-js` and `@solidjs/web` ^2.0, Vite 8+). Apps still on Solid 1.x can pin `v0.5.2`. CSS, `runtime/`, and `vanilla/` are framework-free. See [docs/migration.md](docs/migration.md) for upgrade notes.

### 2. Add the Vite plugin (prevents dark-mode flash)

```ts
// vite.config.ts
import { soulwindow } from "soulwindow/vite";

export default defineConfig({
  plugins: [solid(), soulwindow({ storagePrefix: "myapp-", layout: "auto" })],
});
```

### 3. Initialize in your app

```ts
// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // optional: DAW / NLE editor chrome
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });
```

### 4. Use Solid components or plain DOM helpers

```tsx
// Solid 2
import { Button, GroupBox, IconText, Icon } from "soulwindow/solid";

<GroupBox title={<IconText icon={<Icon name="gear" />}>General</IconText>}>
  <Button variant="primary" text="Save" onClick={save} />
</GroupBox>
```

```ts
// Framework-free (soulwindow/vanilla)
import { button, groupBox } from "soulwindow/vanilla";

const box = groupBox({ title: "General", icon: "gear" });
box.body.append(button({ text: "Save", variant: "primary", onClick: save }));
```

---

## What It Includes

### Themes & Accents

SoulWindow ships **Light**, **Dark**, and **High Contrast** out of the box, plus an opt-in **Aero** (Windows 7 glass & gradients) theme. Themes only change tokens, so components need zero per-theme CSS.

Pick any of the 10 built-in accent presets or pass any hex colour—SoulWindow adjusts shades per theme and picks black or white button text, so labels keep at least 4.5:1 contrast at rest, on hover and pressed.

![The same buttons, inputs and settings rows in the light, dark and high-contrast themes](docs/images/themes.png)

![Buttons and inputs with pink, green, amber and purple accents, in light and dark](docs/images/accents.png)

### Desktop & Mobile Layouts

Enable `layout: "auto"` in `createSoulWindow()` and the Vite plugin to give users a `LayoutSwitch` (persisted across windows) with three modes:

| Layout | What it is |
|---|---|
| `desktop` | Compact WinForms UI sized for mouse and keyboard. |
| `mobile` | Touch-first mobile UI in the WinForms look: 40px–44px controls with 44px+ tap targets, 16px inputs (prevents iOS zoom), grouped section headers, 16px gutters, `AppBar`, `BottomNav`, pull-to-close `<Modal sheet>`, and `ContextMenu` as a bottom action sheet. |
| `mobile-dense` | The desktop UI made tappable with touch density sizing, for users who want more on screen. |

```tsx
import { AppBar, BottomNav, LayoutSwitch, useSoulWindow } from "soulwindow/solid";

const s = useSoulWindow(sw); // s.layout(), s.isMobile()

<div class="sw-app">
  <AppBar title="Library" onBack={goBack} backText="Browse" actions={<Button icon={<Icon name="search" />} title="Search" />} />
  <main class="sw-app-main">…</main>
  <BottomNav
    class="sw-mobile-only"
    value={view()}
    onChange={navigate}
    items={[
      { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
      { value: "library", icon: <Icon name="collection" />, text: "Library", badge: 3 },
    ]}
  />
</div>
```

![The showcase at phone width in light and dark, and a dialog shown as a full-screen sheet](docs/images/mobile.png)

### Editor Layer (DAW / NLE)

Import `soulwindow/css/pro/daw.css` and `soulwindow/solid/pro` for audio/video editor chrome:
- **Chrome:** `MenuBar`, transport bar with seven-segment `LcdDigits` VFD readout, docks/tabs, `Splitter`, `SeekBar`, and status bar.
- **Mixer & controls:** `Knob`, `LevelMeter` (with `dbToLevel`), `TrackToggle` (mute/solo/arm/monitor), `PianoKeys`, tone buttons, beat dots, flat range sliders, and a CodeMirror 6 host.
- **Canvas integration:** Read `--tl-*` tokens via `readTokens("--tl-")` and `--trk-*` (tracker patterns) via `readTokens("--trk-")` so timeline, waveform and pattern canvases follow the active theme.

![Editor layout in the dark theme: menu bar, transport with seven-segment clock, project dock, program monitor, inspector, timeline and status bar](docs/images/editor-dark.png)

<details>
<summary>Editor layout in the light theme</summary>

![Editor layout in the light theme](docs/images/editor-light.png)

</details>

---

## Architecture at a Glance

### The Four Axes

| Axis | Controlled by | Scope | Values |
|---|---|---|---|
| **Theme** | `data-theme` on `<html>` | Colours & skin tokens | `light`, `dark`, `high-contrast`, opt-in `aero` |
| **Accent** | Runtime CSS vars | Primary, selection, focus, links | 10 presets or any hex |
| **Density** | `data-density` on `<html>` or container | Component sizes only | `compact`, default (`comfortable`), `touch` |
| **Layout** | `data-layout` on `<html>` (`layout: "auto"`) | Phone ergonomics & arrangement | `desktop`, `mobile`, `mobile-dense` |

### Cascade Layers & Tokens

Put all app CSS inside `@layer app { … }` so it never accidentally overrides SoulWindow's utility or mobile layers:

```
tokens → themes → density → reset → base → layout → components → pro → app → utilities → mobile
```

| Token Prefix | Purpose |
|---|---|
| `--sys-*` | Public system colours (surfaces, text, borders, accent, links). |
| `--sw-*` | Component sizes, spacing (`--sw-space-0..6`), radii (`--sw-radius-1..3`), status (`--sw-ok/warn/err`), and skin tokens. |
| `--z-*` | Canonical z-index scale (only allowed source of global `z-index`). |
| `--tl-*`, `--trk-*`, `--lcd-*` | Pro timeline and wave canvas, tracker pattern and VFD readout colours. |
| `--sw-knob-*`, `--sw-meter-*`, `--sw-toggle-*` | Pro mixer control colours and sizes. |

<details>
<summary>Enabling the opt-in Aero theme (or adding your own)</summary>

```ts
import "soulwindow/css";
import "soulwindow/css/themes/aero.css";
import { AERO_THEME, DEFAULT_THEMES, createSoulWindow } from "soulwindow/runtime";

const sw = createSoulWindow({
  themes: { ...DEFAULT_THEMES, aero: AERO_THEME },
  themeAliases: { windows7: "aero" }, // optional: migrate legacy saved theme IDs
});
```

Pass the same `themes` and `themeAliases` to the `soulwindow()` Vite plugin so the pre-paint boot script stays in sync.

</details>

### Repository Structure

```
css/          Framework-free styles (tokens, themes, density, base, layout, components, mobile)
css/pro/      DAW / NLE editor styles (daw.css)
runtime/      Theme / accent / density / layout controller, pre-paint boot script, Vite plugin, readTokens(), themeMenuItems(), attachPlayer(), playerKey()
solid/        Solid 2 components (Button, GroupBox, InputField, FormControls, SubTabs, Modal, ListItem, SettingsRow, Mobile…)
solid/pro/    MenuBar, LcdDigits, SeekBar, Splitter, Knob, LevelMeter, TrackToggle
vanilla/      Plain-DOM factories outputting identical markup
showcase/     Full component kitchen sink (npm run dev)
site/         Interactive component documentation site (npm run site)
```

---

## Development

```sh
npm install
npm run dev              # run showcase on localhost
npm run site             # run component docs site on localhost
npm run check            # typecheck + unit tests + library build
npm run build:site       # build static docs site into site/dist
npm run audit            # after build:site: every page in every theme, for errors, overflow, contrast and tap targets (needs Playwright)
npm run build:showcase && npm run screenshots   # generate screenshots across themes, densities & layouts
```

See [docs/new-component.md](docs/new-component.md) for adding a component, [docs/migration.md](docs/migration.md) for app migration plans, and [AGENTS.md](AGENTS.md) for coding conventions.
