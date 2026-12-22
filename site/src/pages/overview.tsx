import { createSignal, For } from "solid-js";
import type { JSX } from "@solidjs/web";
import {
  Banner,
  Button,
  GroupBox,
  Icon,
  IconText,
  InputField,
  LayoutSwitch,
  ListItem,
  ProgressBar,
  SegmentedSwitch,
  Select,
  SettingsToggleRow,
  useSoulWindow,
} from "../../../solid";
import { href } from "../router";
import { sw } from "../sw";
import { CodeBlock, P, PropsTable, type PageDef } from "../ui";

const install = `npm install github:FuouM/soulwindow#v${__SW_VERSION__}     # or: bun add github:FuouM/soulwindow#v${__SW_VERSION__}`;

const viteConfig = `// vite.config.ts — applies the saved theme before first paint (no white flash in dark mode)
import { soulwindow } from "soulwindow/vite";

export default defineConfig({
  plugins: [solid(), soulwindow({ storagePrefix: "myapp-", layout: "auto" })],
});`;

const mainTs = `// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // optional: DAW / NLE editor chrome
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });`;

const firstComponent = `import { Button, GroupBox, IconText, Icon } from "soulwindow/solid";

<GroupBox title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}>
  <Button variant="primary" text="Save" onClick={save} />
</GroupBox>`;

const CATEGORIES: { id: string; icon: string; title: string; desc: string }[] = [
  { id: "button", icon: "hand-index", title: "Controls", desc: "Buttons, switches, checkboxes, radios, numeric steppers, selects and inputs." },
  { id: "group-box", icon: "bounding-box", title: "Containers", desc: "Group boxes, sub-tabs, list items, settings rows and dialogs / bottom sheets." },
  { id: "banner", icon: "chat-square-text", title: "Feedback", desc: "Banners, loading spinners, empty/error states, progress bars, drop zones and stats." },
  { id: "layout-switch", icon: "phone", title: "Mobile layout", desc: "LayoutSwitch, AppBar, BottomNav and the responsive phone app shell." },
  { id: "editor", icon: "soundwave", title: "Editor layer (pro)", desc: "Menu bars, transport with VFD readout, seek bars, knobs, meters and track toggles." },
  { id: "themes", icon: "palette", title: "Foundations", desc: "Themes (light, dark, high-contrast, Aero), accent colours, densities and tokens." },
  { id: "vanilla", icon: "code-slash", title: "Plain DOM helpers", desc: "Framework-free DOM builders that output the exact same markup and CSS classes." },
];

const RULES: [string, string][] = [
  ["Import, never copy", "Use soulwindow/css, /solid, /vanilla and /runtime directly so apps stay in sync."],
  ["Use design tokens for colours", "Never hardcode hex or rgb values in app CSS. Use var(--sys-*) or var(--sw-*), and readTokens() in canvas code."],
  ["Use density tokens for sizes", "Reference var(--sw-control-h) and friends instead of writing per-context !important size overrides."],
  ["Scope app CSS to @layer app", "Keep app rules inside @layer app { … } and only read z-index from --z-* tokens."],
  ["Reuse existing primitives", "Start with .win-button, .group-box, .ds-modal-* and .ds-segmented-switch before building custom widgets."],
];

/** Live interactive playground on the overview page. */
function LivePlayground() {
  const s = useSoulWindow(sw);
  const [toggle, setToggle] = createSignal(true);
  const [view, setView] = createSignal<"grid" | "list">("grid");
  const [query, setQuery] = createSignal("");

  return (
    <GroupBox title={<IconText icon={<Icon name="stars" />}>Try it live</IconText>}>
      <div class="site-live-grid">
        <div class="site-col">
          <div class="site-row">
            <Select
              aria-label="Theme"
              value={s.themePref()}
              options={[{ value: "system", label: "System theme" }, ...Object.entries(sw.themes).map(([id, t]) => ({ value: id, label: t.label }))]}
              onChange={(id) => sw.setTheme(id)}
            />
            <LayoutSwitch sw={sw} iconsOnly />
          </div>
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
          </div>
          <SettingsToggleRow label="Live accent preview" desc="Every control updates immediately." checked={toggle()} onChange={setToggle} />
        </div>
        <div class="site-col">
          <div class="site-row">
            <Button variant="primary" icon={<Icon name="save" />} text="Save" />
            <Button text="Cancel" />
            <SegmentedSwitch
              aria-label="View"
              value={view()}
              onChange={setView}
              options={[
                { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
                { value: "list", icon: <Icon name="list" />, title: "List" },
              ]}
            />
          </div>
          <InputField placeholder="Filter items…" value={query()} onInput={setQuery} />
          <Banner tone="ok" icon="check-circle">
            Theme: {sw.themes[s.theme()]?.label ?? s.theme()} · Layout: {s.layout()}
          </Banner>
          <ProgressBar value={0.68} aria-label="Example progress" />
        </div>
      </div>
    </GroupBox>
  );
}

/** A group box that starts collapsed on mobile so the overview stays scannable. */
function Fold(props: { icon: string; title: string; defaultCollapsed?: boolean; children: JSX.Element }) {
  const [collapsed, setCollapsed] = createSignal(props.defaultCollapsed ?? sw.isMobile());
  return (
    <GroupBox
      title={<IconText icon={<Icon name={props.icon} />}>{props.title}</IconText>}
      collapsible
      collapsed={collapsed()}
      onToggle={() => setCollapsed(!collapsed())}
    >
      {props.children}
    </GroupBox>
  );
}

export const pages: PageDef[] = [
  {
    id: "",
    title: "SoulWindow",
    group: "start",
    icon: "house",
    summary:
      "A crisp, WinForms-inspired design system shared by DynastyReader, Lyric-Sync, probable-video-editor and Project-Curator.",
    render: () => (
      <>
        <P>
          SoulWindow brings dense, flat, 1px-bordered desktop controls together with a dedicated mobile layout, four built-in themes, and an optional
          pro editor layer. Everything shares one set of CSS tokens, one cascade-layer order, and matching Solid 2 and plain-DOM components.
        </P>

        <LivePlayground />

        <GroupBox flush={sw.isMobile()} title={<IconText icon={<Icon name="grid-3x3-gap" />}>Browse components</IconText>}>
          <div class="site-categories">
            <For each={CATEGORIES}>
              {(cat) => (
                <a class="ds-item site-cat-card" href={href(cat.id)} role="button">
                  <span class="site-index-icon">
                    <Icon name={cat.icon} />
                  </span>
                  <div class="ds-fill">
                    <div class="ds-item-title">{cat.title}</div>
                    <div class="ds-item-meta">{cat.desc}</div>
                  </div>
                  <Icon name="chevron-right" class="site-index-chevron" />
                </a>
              )}
            </For>
          </div>
        </GroupBox>

        <Fold icon="box-seam" title="Quick start" defaultCollapsed={false}>
          <CodeBlock code={install} />
          <P>
            Solid components target <b>Solid 2</b> (<code>solid-js</code> and <code>@solidjs/web</code> 2.x) and ship as TypeScript sources. The CSS,
            runtime, and vanilla DOM helpers have zero framework dependencies.
          </P>
          <CodeBlock code={viteConfig} />
          <CodeBlock code={mainTs} />
          <CodeBlock code={firstComponent} />
        </Fold>

        <Fold icon="sliders" title="Runtime & Vite plugin options" defaultCollapsed={true}>
          <PropsTable
            title="createSoulWindow / soulwindow() options"
            rows={[
              ["storagePrefix", "string", '"sw-"', "Prefix for localStorage keys (theme, accent, layout)."],
              ["themes", "Record<string, ThemeDef>", "DEFAULT_THEMES", "Registered themes. Add aero: AERO_THEME and import aero.css to enable Windows 7 Aero."],
              ["themeAliases", "Record<string, string>", "{}", 'Maps legacy saved theme IDs to current ones, e.g. { windows7: "aero" }.'],
              ["defaultTheme", "string", '"system"', 'Initial theme ID, or "system" to follow the OS light/dark preference.'],
              ["density", '"compact" | "comfortable" | "touch" | "auto"', '"comfortable"', 'Controls sizing scale. "auto" selects touch density on coarse pointers.'],
              ["layout", '"auto" | "desktop" | "mobile" | "mobile-dense"', "", 'Enables the layout switch and sets data-layout on <html>. Omit to keep desktop-only behavior.'],
              ["mobileQuery", "string", "MOBILE_QUERY", 'Media query used by "auto" layout to detect phone and tablet viewports.'],
              ["autoMobile", '"mobile" | "mobile-dense"', '"mobile"', 'Which mobile layout "auto" chooses when mobileQuery matches.'],
              ["layoutKey / legacyLayoutKey", "string", '"layout" / "ui-mode"', "localStorage keys for persisting the user's layout preference."],
            ]}
          />
        </Fold>

        <Fold icon="journal-check" title="Rules for apps">
          <ul class="site-list">
            {RULES.map(([rule, why]) => (
              <li>
                <b>{rule}.</b> {why}
              </li>
            ))}
          </ul>
        </Fold>
      </>
    ),
  },
];
