import { onSettled } from "solid-js";
import * as v from "../../../vanilla/index.js";
import { sw } from "../sw";
import { DocTable, Example, P, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./vanilla.tsx?raw";

const code = regions(source);

/** Runs a plain-DOM builder once and mounts what it returns. */
function Host(props: { build: (host: HTMLDivElement) => void | (() => void) }) {
  let host!: HTMLDivElement;
  onSettled(() => props.build(host));
  return <div ref={host} class="site-col" />;
}

// #region vanilla-controls
function buildControls(host: HTMLElement) {
  const status = document.createElement("span");
  status.className = "ds-muted";
  status.textContent = "view: grid";

  const row = document.createElement("div");
  row.className = "sw-row sw-wrap";
  row.append(
    v.button({ text: "Save", icon: "save", variant: "primary", onClick: () => (status.textContent = "saved") }),
    v.button({ icon: "gear", title: "Settings" }),
    v.toggle({ checked: true, label: "Enabled", onChange: (on) => (status.textContent = `enabled: ${on}`) }),
    v.segmented({
      value: "grid",
      ariaLabel: "View",
      options: [
        { value: "grid", icon: "grid", title: "Grid" },
        { value: "list", icon: "list", title: "List" },
      ],
      onChange: (view) => (status.textContent = `view: ${view}`),
    }),
  );
  host.append(row, status);
}
// #endregion

// #region vanilla-box
function buildBox(host: HTMLElement) {
  const bar = v.progressBar({ value: 0.2, ariaLabel: "Import progress" });
  const drop = v.dropZone({ text: "Drop files here", icon: "file-earmark-arrow-down" });
  const box = v.groupBox({
    title: "Import",
    icon: "box-arrow-in-down",
    actions: [v.button({ text: "Drag", size: "xs", onClick: () => drop.setActive(!drop.classList.contains("ds-drop-active")) })],
  });
  box.body.append(
    v.banner({ text: "Same markup as the Solid components.", tone: "ok", icon: "check-circle" }),
    bar,
    v.progressBar({ ariaLabel: "Busy" }),
    drop,
  );
  host.append(box.root);
  let value = 0.2;
  const timer = setInterval(() => bar.set((value = value >= 1 ? 0 : value + 0.05)), 300);
  return () => clearInterval(timer);
}
// #endregion

// #region vanilla-mobile
function buildMobile(host: HTMLElement) {
  const bar = v.appBar({ title: "Library", actions: [v.button({ icon: "search", title: "Search" })] });
  const nav = v.bottomNav({
    value: "library",
    ariaLabel: "Sections",
    items: [
      { value: "browse", icon: "compass", text: "Browse" },
      { value: "library", icon: "collection", text: "Library" },
      { value: "downloads", icon: "download", text: "Downloads", badge: 2 },
    ],
    onChange: (section) => {
      nav.set(section);
      bar.setTitle(section[0]!.toUpperCase() + section.slice(1));
    },
  });
  const layout = v.layoutSwitch(sw, { iconsOnly: true });
  host.append(bar, nav, layout);
  return () => layout.destroy();
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "vanilla",
    title: "Plain DOM helpers",
    group: "vanilla",
    icon: "code-slash",
    summary: "soulwindow/vanilla builds the same markup without a framework: buttons, toggles, group boxes, banners, progress, app bar, tab bar.",
    imports: `import "soulwindow/css";\nimport * as v from "soulwindow/vanilla";`,
    render: () => (
      <>
        <P>Every helper returns a real element (some with set… methods), so it works in any app, framework or not. CSS is the same file.</P>
        <Example title="Controls" code={code("vanilla-controls")}>
          <Host build={buildControls} />
        </Example>
        <Example title="Group box, banner, progress, drop zone" code={code("vanilla-box")}>
          <Host build={buildBox} />
        </Example>
        <Example title="App bar, bottom nav, layout switch" code={code("vanilla-mobile")}>
          <Host build={buildMobile} />
        </Example>
        <DocTable
          aria-label="Vanilla helpers"
          headers={["Helper", "Returns"]}
          rows={[
            [<code>button(opts)</code>, "<button class=\"win-button\">"],
            [<code>icon(name) / iconText(icon, text)</code>, "Bootstrap icon, icon with text"],
            [<code>groupBox(opts)</code>, "{ root, body }"],
            [<code>toggle(opts)</code>, "Switch with set(checked)"],
            [<code>segmented(opts)</code>, "Segmented switch with set(value)"],
            [<code>banner(opts) / loading(msg, inline)</code>, "Banner, loading row"],
            [<code>progressBar(opts)</code>, "Bar with set(value)"],
            [<code>dropZone(opts)</code>, "Drop zone with setActive(on)"],
            [<code>seekBar(opts)</code>, "Pro seek bar with set, setMax, setMarks, setDisabled"],
            [<code>layoutSwitch(sw, opts)</code>, "Layout switch with set(pref) and destroy()"],
            [<code>appBar(opts) / bottomNav(opts)</code>, "App bar with setTitle; tab bar with set and setBadge"],
          ]}
        />
      </>
    ),
  },
];
