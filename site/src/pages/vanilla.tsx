import { onSettled } from "solid-js";
import * as v from "../../../vanilla/index.js";
import { themeMenuItems } from "../../../runtime/index.js";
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

// #region vanilla-forms
function buildForms(host: HTMLElement) {
  const volume = document.createElement("input");
  Object.assign(volume, { type: "range", id: "van-volume", className: "daw-range", min: "0", max: "64", value: "48" });
  const row = v.fieldRow({ label: "Volume", for: "van-volume", control: volume, value: "48" });
  volume.addEventListener("input", () => row.setValue(volume.value));
  const list = v.listBox({
    ariaLabel: "Samples",
    value: "1",
    items: [
      { value: "1", index: "01", label: "Kick" },
      { value: "2", index: "02", label: "Snare" },
      { value: "3", index: "03", label: "(empty)", dim: true },
    ],
    onActivate: (value) => v.toast({ text: `Played sample ${value}.` }),
  });
  const tabs = v.subTabs({
    ariaLabel: "Pages",
    activeTab: "patterns",
    tabs: [{ id: "patterns", label: "Patterns" }, { id: "samples", label: "Samples", count: 3 }],
    onSwitch: () => {},
  });
  host.append(
    tabs,
    v.fieldRow({ label: "Format", for: "van-format", control: v.select({ id: "van-format", options: [{ value: "it", label: "Impulse Tracker" }, { value: "xm", label: "FastTracker 2" }] }) }),
    v.fieldRow({ label: "Channels", for: "van-channels", control: v.numericUpDown({ id: "van-channels", value: 16, min: 1, max: 64 }) }),
    row,
    v.checkbox({ text: "Surround", checked: true }),
    list,
    v.factList({ ariaLabel: "Sample", items: [["Length", "0:00.4"], ["Rate", "44.1 kHz"]] }),
  );
}
// #endregion

// #region vanilla-windows
function buildWindows(host: HTMLElement) {
  const row = document.createElement("div");
  row.className = "sw-row sw-wrap";
  const ask = () => {
    const dialog = v.modal({
      title: "Close song",
      width: 360,
      sheet: true,
      body: "Save the changes to “Untitled” first?",
      footer: [
        v.button({ text: "Discard", variant: "danger", onClick: () => dialog.close() }),
        v.button({ text: "Save", variant: "primary", onClick: () => { dialog.close(); v.toast({ text: "Saved.", tone: "ok" }); } }),
      ],
    });
  };
  const menu = v.button({ text: "Menu", icon: "list", onClick: () => v.contextMenu({
    anchor: menu,
    items: [{ label: "Rename…", shortcut: "F2", action: () => {} }, { label: "Delete", danger: true, separator: true, action: () => {} }],
  }) });
  row.append(v.button({ text: "Dialog", onClick: ask }), menu, v.button({ text: "Toast", onClick: () => v.toast({ text: "Exported." }) }), v.kbd({ keys: "Ctrl+S" }));
  host.append(row);
}
// #endregion

// #region vanilla-pro
function buildPro(host: HTMLElement) {
  const app = document.createElement("div");
  app.className = "daw-app site-daw-frame";
  app.dataset.density = "compact";
  let loop = true;
  const bar = v.menuBar({
    ariaLabel: "Main menu",
    menus: [
      { label: "File", items: [{ label: "Open…", shortcut: "Ctrl+O", action: () => {} }, "separator", { label: "Export…", action: () => {}, disabled: true }] },
      // A function is called each time the menu opens, so check marks are current.
      { label: "Play", items: () => [{ label: "Loop", checked: loop, action: () => (loop = !loop) }] },
    ],
  });
  // One drop-down for a menu bar that is already in the page; here it goes to the right end.
  const right = document.createElement("div");
  right.className = "daw-menubar-right";
  right.append(v.barMenu({ label: "Theme", items: () => themeMenuItems(sw) }));
  bar.append(right);
  app.append(bar);
  const meter = v.levelMeter({ orientation: "horizontal", gradient: true, ariaLabel: "Level", peak: 0.8 });
  const chord = new Set([60, 64, 67]);
  const piano = v.pianoKeys({ low: 60, high: 83, pressed: [...chord], root: 60, ariaLabel: "Chord", onKey: (note) => {
    if (!chord.delete(note)) chord.add(note);
    piano.set({ pressed: [...chord], root: Math.min(...chord) });
  } });
  // Two panes and the bar between them.
  const left = document.createElement("div"), panes = document.createElement("div"), center = document.createElement("div");
  panes.className = "daw-upper";
  // .daw-upper fills a full-height app; this frame has no height of its own, so give the panes theirs.
  panes.style.flex = "none";
  panes.style.height = "60px";
  left.className = "daw-dock";
  left.style.width = "120px";
  center.className = "daw-center";
  panes.append(
    left,
    v.splitter({ vertical: true, size: () => left.offsetWidth, min: 60, max: () => panes.offsetWidth / 2, onInput: (w) => (left.style.width = `${w}px`), ariaLabel: "Library width" }),
    center,
  );
  const seek = v.timeSeek({ ariaLabel: "Seek", onSeek: () => {} });
  seek.setSong(95, [{ name: "Intro", start: 0 }, { name: "Verse", start: 14 }, { name: "Chorus", start: 41 }]);
  seek.setTime(22);
  app.append(panes, seek);
  host.append(app, meter, v.trackToggle({ kind: "mute" }), piano);
  let t = 0;
  const timer = setInterval(() => meter.set({ level: 0.6 + 0.25 * Math.sin((t += 0.3)) }), 60);
  return () => clearInterval(timer);
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "vanilla",
    title: "Plain DOM helpers",
    group: "vanilla",
    icon: "code-slash",
    summary: "Framework-free DOM builders in soulwindow/vanilla that produce the exact same markup and styles as the Solid components.",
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
        <Example title="Fields, list box, tabs" code={code("vanilla-forms")}>
          <Host build={buildForms} />
        </Example>
        <Example title="Dialog, menu, toast" desc="They open by themselves: no markup to place. A dialog traps the focus and keeps its keys from the page's shortcuts." code={code("vanilla-windows")}>
          <Host build={buildWindows} />
        </Example>
        <Example title="Editor layer: menu bar, meter, toggle, piano" code={code("vanilla-pro")}>
          <Host build={buildPro} />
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
            [<code>checkbox(opts)</code>, "Check box with set and setDisabled"],
            [<code>select(opts)</code>, "<select> with setOptions"],
            [<code>numericUpDown(opts)</code>, "Number box with value, set, setRange, setDisabled"],
            [<code>fieldRow(opts)</code>, "Label, control and value on a line; setValue(text)"],
            [<code>fold(opts)</code>, "{ root, body, isOpen, set }: collapsible section"],
            [<code>kbd(opts)</code>, "Key cap"],
            [<code>listBox(opts)</code>, "List box with set(value) and setItems(items)"],
            [<code>subTabs(opts)</code>, "Tab row with set(id)"],
            [<code>contextMenu(opts)</code>, "Opens a menu at a point or under an element; close()"],
            [<code>modal(opts)</code>, "Opens a dialog; { root, window, body, footer, close }"],
            [<code>toast(opts)</code>, "Shows a message in the toast stack; dismiss()"],
            [<code>menuBar(opts)</code>, "Pro menu bar; menus can be built when they open"],
            [<code>barMenu(opts)</code>, "One pro drop-down for a menu bar the page already has; keepOpen for check items"],
            [<code>timeSeek(opts)</code>, "Pro seek bar over a song in seconds with setSong(duration, sections) and setTime(t)"],
            [<code>levelMeter(opts) / trackToggle(opts)</code>, "Pro meter with set({ level, … }); mute / solo / arm / monitor button with set(pressed)"],
            [<code>pianoKeys(opts)</code>, "Pro piano keyboard with set({ pressed, root })"],
            [<code>factList(opts)</code>, "<dl> of names and values with setItems(items)"],
            [<code>splitter(opts)</code>, "Pro resize handle; the app keeps the size"],
            [<code>setLabels(labels)</code>, "Translates the few words the helpers say"],
            [<code>appBar(opts) / bottomNav(opts)</code>, "App bar with setTitle; tab bar with set and setBadge"],
          ]}
        />
      </>
    ),
  },
];
