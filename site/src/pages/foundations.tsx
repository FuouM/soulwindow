import { For, createSignal } from "solid-js";
import { Button, GroupBox, Icon, IconText, InputField, LayoutSwitch, Modal, ProgressBar, SegmentedSwitch, Switch, useSoulWindow } from "../../../solid";
import { sw } from "../sw";
import { DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./foundations.tsx?raw";

const code = regions(source);

/** A few controls to watch while switching themes, accents and densities. */
function Sample() {
  return (
    <div class="site-row">
      <Button text="Default" />
      <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
      <Switch checked={true} label="On" />
      <InputField placeholder="Input" noClear wrapperStyle={{ width: "120px" }} />
      <a href="#/themes">A link</a>
    </div>
  );
}

// #region theme
function ThemePicker() {
  const s = useSoulWindow(sw);
  return (
    <SegmentedSwitch
      aria-label="Theme"
      value={s.theme()}
      onChange={(id) => sw.setTheme(id)}
      options={Object.entries(sw.themes).map(([id, t]) => ({ value: id, text: t.label }))}
    />
  );
}
// #endregion

// #region accent
function AccentPicker() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-row">
      <span class="site-swatches" role="group" aria-label="Accent colour">
        <For each={sw.kit.PRESETS}>
          {(p) => (
            <button
              class="site-swatch"
              style={{ background: p.hex }}
              title={p.label}
              aria-label={p.label}
              aria-pressed={s.accent() === p.id ? "true" : "false"}
              onClick={() => sw.setAccent(p.id)}
            />
          )}
        </For>
      </span>
      <input
        type="color"
        class="site-color"
        aria-label="Any colour"
        title="Any colour"
        value={sw.kit.resolveHex(s.accent())}
        onInput={(ev) => sw.setAccent(ev.currentTarget.value)}
      />
      <span class="ds-muted">accent: {s.accent()}</span>
    </div>
  );
}
// #endregion

// #region density
function DensityPicker() {
  const s = useSoulWindow(sw);
  return (
    <SegmentedSwitch
      aria-label="Density"
      value={s.density()}
      onChange={(d) => sw.setDensity(d)}
      options={[
        { value: "compact", text: "Compact" },
        { value: "comfortable", text: "Comfortable" },
        { value: "touch", text: "Touch" },
      ]}
    />
  );
}
// #endregion

// #region aero
// main.tsx (and the same options in vite.config.ts, so the boot script agrees)
// import "soulwindow/css";
// import "soulwindow/css/themes/aero.css";
// import { AERO_THEME, DEFAULT_THEMES, createSoulWindow } from "soulwindow/runtime";
// const sw = createSoulWindow({
//   themes: { ...DEFAULT_THEMES, aero: AERO_THEME },
//   themeAliases: { windows7: "aero" }, // optional: an old saved id becomes Aero
// });
function AeroSample() {
  const [open, setOpen] = createSignal(false);
  const [view, setView] = createSignal("grid");
  const [on, setOn] = createSignal(true);
  return (
    <GroupBox title={<IconText icon={<Icon name="window" />}>Aero</IconText>}>
      <div class="site-col">
        <div class="site-row">
          <Button text="Default" />
          <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
          <Button active text="Selected" />
          <Button variant="danger" text="Delete" />
          <Button text="Open dialog" onClick={() => setOpen(true)} />
        </div>
        <div class="site-row">
          <SegmentedSwitch
            aria-label="View"
            value={view()}
            onChange={setView}
            options={[
              { value: "grid", text: "Grid" },
              { value: "list", text: "List" },
            ]}
          />
          <Switch checked={on()} onChange={setOn} label="Glass" />
          <InputField placeholder="Search" wrapperStyle={{ width: "160px" }} />
        </div>
        <ProgressBar value={0.6} aria-label="Download" />
      </div>
      <Modal
        open={open()}
        title={<IconText icon={<Icon name="window" />}>Aero dialog</IconText>}
        width={360}
        onClose={() => setOpen(false)}
        footer={<Button variant="primary" text="OK" onClick={() => setOpen(false)} />}
      >
        Glass header, ruby close button, pale body.
      </Modal>
    </GroupBox>
  );
}
// #endregion

function AeroTry() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-row">
      <Button variant={s.theme() === "aero" ? "default" : "primary"} text={s.theme() === "aero" ? "Back to light" : "Try Aero"} onClick={() => sw.setTheme(s.theme() === "aero" ? "light" : "aero")} />
      <span class="ds-muted">Theme now: {sw.themes[s.theme()]?.label ?? s.theme()}</span>
    </div>
  );
}

const AERO_TINTS = ["--sw-aero-light", "--sw-aero-mid", "--sw-aero-dark", "--sw-aero-hover-1", "--sw-aero-pressed-1", "--sw-aero-glass-1", "--sw-aero-wall-1", "--sw-aero-taskbar-1"];

function AeroTints() {
  const value = useTokenValue();
  return (
    <div class="site-tokens">
      <For each={AERO_TINTS}>
        {(name) => (
          <div class="site-token" title={`${name}: ${value(name)}`}>
            <span class="site-chip" style={{ background: `var(${name})` }} />
            <code>{name}</code>
            <span class="ds-muted site-token-value">{value(name)}</span>
          </div>
        )}
      </For>
    </div>
  );
}

const COLOR_TOKENS: [string, string[]][] = [
  ["Surfaces", ["--sys-control-bg", "--sys-window-bg", "--sys-card-bg", "--sys-menu-bg", "--sys-status-bg", "--sys-hover-bg", "--sys-bg-active"]],
  ["Text", ["--sys-control-text", "--sys-text-secondary", "--sys-text-muted", "--sys-link", "--sys-highlight-text"]],
  ["Lines", ["--sys-border-light", "--sys-border-medium", "--sys-border-dark", "--sys-border-focus", "--sys-button-border"]],
  ["Accent", ["--sys-accent", "--sys-primary", "--sys-highlight-bg", "--sys-button-hover", "--sys-button-active"]],
  ["Status", ["--sw-ok", "--sw-warn", "--sw-err", "--ds-danger-bg", "--ds-status-fresh-bg", "--ds-status-stale-bg"]],
];

const SIZE_TOKENS: [string, string][] = [
  ["--sw-control-h", "Buttons, inputs, selects, segmented switches, sub-tabs"],
  ["--sw-control-h-sm", "Buttons in group-box headers"],
  ["--sw-icon-btn", "Square icon-only buttons"],
  ["--sw-row-action", "Action buttons at the end of a list row"],
  ["--sw-font-base", "Body text"],
  ["--sw-header-h", "Dialog and sheet header"],
  ["--sw-appbar-h", "App bar, without the safe area"],
  ["--sw-bottom-nav-h", "Bottom nav items, without the safe area"],
  ["--sw-gutter", "Side margin of .sw-app-main"],
  ["--sw-row-pad", "List row padding"],
];

const SPACE_TOKENS = ["--sw-space-1", "--sw-space-2", "--sw-space-3", "--sw-space-4", "--sw-space-5", "--sw-space-6"];

/** The computed value of a custom property; re-read whenever the theme, accent, density or layout changes. */
function useTokenValue() {
  const s = useSoulWindow(sw);
  return (name: string) => (s.theme(), s.accent(), s.density(), s.layout(), getComputedStyle(document.documentElement).getPropertyValue(name).trim());
}

function ColorTokens() {
  const value = useTokenValue();
  return (
    <For each={COLOR_TOKENS}>
      {([group, names]) => (
        <>
          <div class="ds-label-sm">{group}</div>
          <div class="site-tokens">
            <For each={names}>
              {(name) => (
                <div class="site-token" title={`${name}: ${value(name)}`}>
                  <span class="site-chip" style={{ background: `var(${name})` }} />
                  <code>{name}</code>
                  <span class="ds-muted site-token-value">{value(name)}</span>
                </div>
              )}
            </For>
          </div>
        </>
      )}
    </For>
  );
}

function SizeTokens() {
  const value = useTokenValue();
  return (
    <DocTable
      aria-label="Size tokens"
      headers={["Token", "Now", "Used for"]}
      rows={SIZE_TOKENS.map(([name, use]) => [<code>{name}</code>, <code>{value(name)}</code>, use])}
    />
  );
}

function SpaceTokens() {
  const value = useTokenValue();
  return (
    <div class="site-col">
      <For each={SPACE_TOKENS}>
        {(name) => (
          <div class="site-row">
            <code class="site-space-name">{name}</code>
            <span class="site-space-bar" style={{ width: `var(${name})` }} />
            <span class="ds-muted">{value(name)}</span>
          </div>
        )}
      </For>
    </div>
  );
}

export const pages: PageDef[] = [
  {
    id: "themes",
    title: "Themes and accents",
    group: "foundations",
    icon: "palette",
    summary: "Light, dark and high contrast, the opt-in Aero theme, and any accent colour. Themes change colours and skin tokens only, so components need no per-theme CSS.",
    imports: `import { createSoulWindow } from "soulwindow/runtime";`,
    render: () => (
      <>
        <Example title="Theme" desc="The choice is saved; until then the theme follows the system (light or dark)." code={code("theme")}>
          <ThemePicker />
          <Sample />
        </Example>
        <Example
          title="Accent"
          desc="One colour, a preset or any hex, drives primary buttons, selection, toggles, focus rings and links. It is adjusted per theme so it stays readable."
          code={code("accent")}
        >
          <AccentPicker />
          <Sample />
        </Example>
        <PropsTable
          title="Controller (createSoulWindow)"
          rows={[
            ["theme() / setTheme(id)", "string", "", "Current theme id; setTheme saves it."],
            ["cycleTheme()", "", "", "Next theme in the registry."],
            ["isDark()", "boolean", "", "For canvas code and images."],
            ["accent() / setAccent(color)", "string", '"default"', '"default", a preset id ("pink") or a hex colour.'],
            ["themes / kit.PRESETS", "", "", "The theme registry and the accent presets."],
            ["subscribe(fn)", "() => void", "", "Called on every change; returns an unsubscribe function. In Solid use useSoulWindow(sw)."],
          ]}
        />
        <P>
          Add a theme by passing <code>themes</code> to createSoulWindow and the Vite plugin, with a matching <code>:root[data-theme="id"]</code> block
          of tokens in <code>@layer themes</code>. A component never has theme selectors; if a theme needs a different value, it gets a component token.
          Besides colours, a theme may set the skin tokens (<code>--sw-button-bg</code>, <code>--sw-modal-header-bg</code>, <code>--sw-appbar-bg</code> …:
          backgrounds and gradients, shadows, corners, weights), never sizes. That is how <a href="#/aero">Aero</a> works.
        </P>
      </>
    ),
  },
  {
    id: "aero",
    title: "Aero",
    group: "foundations",
    icon: "window",
    summary: "A Windows 7 look: gradient buttons, glass dialog headers and app bar, a taskbar bottom nav. Opt in with one CSS import and one theme entry.",
    imports: `import "soulwindow/css/themes/aero.css";\nimport { AERO_THEME, DEFAULT_THEMES } from "soulwindow/runtime";`,
    render: () => (
      <>
        <Example title="Set up" desc="Aero is not in DEFAULT_THEMES or soulwindow/css: an app adds both. It works with every accent and density." code={code("aero")}>
          <AeroTry />
          <AeroSample />
        </Example>
        <Example
          title="Accent tints"
          desc="The runtime derives these from the accent for every theme; aero.css builds its gradients from them, and an app can use them for its own Aero chrome."
          code={`.my-titlebar {\n  background: var(--sw-aero-glass);\n  color: var(--sw-aero-glass-text);\n}`}
        >
          <AeroTints />
        </Example>
        <DocTable
          aria-label="Aero pieces"
          headers={["Piece", "What it is"]}
          rows={[
            [<code>css/themes/aero.css</code>, "Colours and skin tokens for :root[data-theme=\"aero\"], in @layer themes."],
            [<code>AERO_THEME</code>, 'The registry entry: family "aero", label, browser bar colour, boot background and text.'],
            [<code>family: "aero"</code>, "Light accent rules with darker primaries, so white text stays readable on the gradients."],
            [<code>--sw-aero-*</code>, "Tints from the accent (light, mid, dark, hover, pressed, glass, wallpaper, taskbar) and, in aero.css, the gradients made from them."],
            [<code>themeAliases</code>, 'Maps an old saved theme id to a new one, e.g. { windows7: "aero" }; the new id is saved back.'],
          ]}
        />
      </>
    ),
  },
  {
    id: "density-layout",
    title: "Density and layout",
    group: "foundations",
    icon: "aspect-ratio",
    summary: "Density changes sizes only (compact, comfortable, touch). The layout switch picks the desktop or phone UI.",
    imports: `import { createSoulWindow } from "soulwindow/runtime";\nimport { LayoutSwitch } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Density" desc='Not saved: an app decides density from the platform on each start (density: "auto" picks touch on touch screens).' code={code("density")}>
          <DensityPicker />
          <Sample />
        </Example>
        <DocTable
          aria-label="Densities"
          headers={["Density", "What changes"]}
          rows={[
            [<b>Compact</b>, "Editors (the pro layer): the tightest rows."],
            [<b>Comfortable</b>, "The desktop default: 24px controls."],
            [<b>Touch</b>, "The WinForms look kept, with 32px row actions, scrolling tab rows, stacked settings and full-screen dialogs."],
          ]}
        />
        <GroupBoxLayout />
      </>
    ),
  },
  {
    id: "tokens",
    title: "Tokens",
    group: "foundations",
    icon: "droplet-half",
    summary: "Colours, sizes and spacing as CSS custom properties, with their values right now. Apps use tokens, never raw colours.",
    render: () => (
      <>
        <Example title="Colour tokens" desc="Values follow the theme and accent: switch them in the toolbar and watch." code={`.my-panel {\n  background: var(--sys-window-bg);\n  border: 1px solid var(--sys-border-dark);\n  color: var(--sys-control-text);\n}`}>
          <ColorTokens />
        </Example>
        <Example title="Size tokens" desc="Values follow the density and the layout." code={`.my-toolbar .win-button {\n  height: var(--sw-control-h);\n}`}>
          <SizeTokens />
        </Example>
        <Example title="Spacing" code={`.my-row {\n  display: flex;\n  gap: var(--sw-space-3);\n}`}>
          <SpaceTokens />
        </Example>
        <P>
          Spacing (<code>--sw-space-0</code> to <code>--sw-space-6</code>) and radii (<code>--sw-radius-1</code> to <code>--sw-radius-3</code>: 2, 3
          and 6px) carry the <code>--sw-</code> prefix, and SoulWindow's own CSS reads only those, so a kit that defines its own{" "}
          <code>--space-N</code> or <code>--radius-N</code> (Radix Themes does) cannot change SoulWindow components inside it. The old{" "}
          <code>--space-N</code> and <code>--radius-N</code> names stay as aliases of the <code>--sw-</code> ones.
        </P>
        <P>
          Canvas code reads tokens with <code>readTokens("--tl-")</code> from soulwindow/runtime. z-index values come only from the <code>--z-*</code>{" "}
          tokens, and app CSS goes in <code>@layer app</code>.
        </P>
      </>
    ),
  },
];

function GroupBoxLayout() {
  const s = useSoulWindow(sw);
  return (
    <Example
      title="Layout"
      desc={
        <>
          Auto follows the screen. Mobile is the phone UI at Apple HIG sizes in the WinForms look; Mobile dense is the desktop UI made tappable. On
          screen now: <b>{s.layout()}</b>.
        </>
      }
      code={`// main.tsx and vite.config.ts: opt in with the same options\nconst sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });\n\n// anywhere in the UI\n<LayoutSwitch sw={sw} />`}
    >
      <LayoutSwitch sw={sw} />
    </Example>
  );
}
