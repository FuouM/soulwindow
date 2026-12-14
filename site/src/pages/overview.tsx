import { createSignal } from "solid-js";
import type { JSX } from "@solidjs/web";
import { GroupBox, Icon, IconText } from "../../../solid";
import { sw } from "../sw";
import { CodeBlock, P, PropsTable, type PageDef } from "../ui";

const install = `npm install github:FuouM/soulwindow#v${__SW_VERSION__}     # or: bun add github:FuouM/soulwindow#v${__SW_VERSION__}`;

const viteConfig = `// vite.config.ts: paints the saved theme before first paint (no white flash in dark mode)
import { soulwindow } from "soulwindow/vite";
export default defineConfig({
  plugins: [solid(), soulwindow({ storagePrefix: "myapp-", layout: "auto" })],
});`;

const mainTs = `// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // editors only
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" }); // same options as the plugin`;

const firstComponent = `import { Button, GroupBox, IconText, Icon } from "soulwindow/solid";

<GroupBox title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}>
  <Button variant="primary" text="Save" onClick={save} />
</GroupBox>`;

const RULES: [string, string][] = [
  ["Import, never copy", "Use soulwindow/css, /solid, /vanilla and /runtime. Copies are what drifted apart."],
  ["Colours come from tokens", "No hex or rgb in app CSS: var(--sys-*), var(--sw-*). Canvas code uses readTokens()."],
  ["Sizes come from density", "var(--sw-control-h) and friends, never per-context !important overrides."],
  ["App CSS goes in @layer app", "No unlayered rules, no !important to win a specificity fight. z-index only from --z-*."],
  ["Use the existing primitive", ".win-button, .group-box, .ds-modal-*, .ds-segmented-switch before making a new one."],
];

/** A group box that starts collapsed on a phone, so the home page is not a wall of code. */
function Fold(props: { icon: string; title: string; children: JSX.Element }) {
  const [collapsed, setCollapsed] = createSignal(sw.isMobile());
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
      "The WinForms-style design system shared by DynastyReader, Lyric-Sync, probable-video-editor and Project-Curator: dense, flat, 1px borders, Segoe UI, group boxes rather than cards.",
    render: () => (
      <>
        <P>
          One set of tokens and themes, one cascade-layer order and one class vocabulary. Solid components and plain-DOM helpers render the same markup on
          top of it, a pro layer adds editor chrome, and a layout switch gives phones an Apple HIG-sized UI that keeps the WinForms look. Every page here
          is live: change the theme, accent, density or layout from the toolbar and everything follows.
        </P>
        <GroupBox title={<IconText icon={<Icon name="box-seam" />}>Install</IconText>}>
          <CodeBlock code={install} />
          <P>
            The Solid components need Solid 2 (solid-js and @solidjs/web 2.x) and ship as TypeScript sources the app's Solid plugin compiles. CSS,
            runtime and vanilla are plain files and need no framework.
          </P>
        </GroupBox>
        <Fold icon="gear-wide-connected" title="Set up">
          <CodeBlock code={viteConfig} />
          <CodeBlock code={mainTs} />
          <CodeBlock code={firstComponent} />
        </Fold>
        <PropsTable
          title="createSoulWindow options (and the Vite plugin's)"
          rows={[
            ["storagePrefix", "string", '"sw-"', "localStorage key prefix."],
            ["themes", "Record<string, ThemeDef>", "DEFAULT_THEMES", "Theme registry; each id needs a :root[data-theme] block. Add aero: AERO_THEME (and import aero.css) for Aero."],
            ["themeAliases", "Record<string, string>", "{}", 'Old saved theme ids mapped to new ones, e.g. { windows7: "aero" }.'],
            ["defaultTheme", "string", '"system"', 'A theme id, or "system" to follow the OS.'],
            ["density", '"compact" | "comfortable" | "touch" | "auto"', '"comfortable"', "auto picks touch on coarse pointers."],
            ["layout", '"auto" | "desktop" | "mobile" | "mobile-dense"', "", "Turns the layout switch on and sets the default. Left out: no data-layout, the app is unchanged."],
            ["mobileQuery", "string", "MOBILE_QUERY", "Media query that makes auto pick a mobile layout."],
            ["autoMobile", '"mobile" | "mobile-dense"', '"mobile"', "Which mobile layout auto picks on a phone."],
            ["layoutKey / legacyLayoutKey", "string", '"layout" / "ui-mode"', "Storage keys for the layout choice."],
          ]}
        />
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
