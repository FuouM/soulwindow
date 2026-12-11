import { createSignal, For } from "solid-js";
import { AppBar, BottomNav, Button, Icon, LayoutSwitch, ListItem, Modal, SegmentedSwitch, SettingsToggleRow, useSoulWindow } from "../../../solid";
import { sw } from "../sw";
import { ClassTable, DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./mobile.tsx?raw";

const code = regions(source);

// #region layout-switch
function LayoutSwitchDemo() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-col">
      <LayoutSwitch sw={sw} />
      <LayoutSwitch sw={sw} iconsOnly />
      <span class="ds-muted">
        Choice: {s.layoutPref()} · on screen: {s.layout()}
      </span>
    </div>
  );
}
// #endregion

// #region app-bar
function AppBarDemo() {
  const [screen, setScreen] = createSignal<"list" | "detail">("detail");
  return (
    <div class="site-col">
      <AppBar
        title={screen() === "detail" ? "Chapter 12" : "Library"}
        onBack={screen() === "detail" ? () => setScreen("list") : undefined}
        backText="Library"
        leading={<Button icon={<Icon name="list" />} title="Menu" />}
        actions={
          <>
            <Button icon={<Icon name="search" />} title="Search" />
            <Button icon={<Icon name="three-dots" />} title="More" onClick={() => setScreen("detail")} />
          </>
        }
      />
      <span class="ds-muted">Back goes to the list; the ⋯ button opens the chapter again.</span>
    </div>
  );
}
// #endregion

// #region bottom-nav
function BottomNavDemo() {
  const [tab, setTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  return (
    <BottomNav
      aria-label="Sections"
      value={tab()}
      onChange={setTab}
      items={[
        { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
        { value: "library", icon: <Icon name="collection" />, text: "Library" },
        { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
        { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
      ]}
    />
  );
}
// #endregion

// #region phone-app
function PhoneApp() {
  const [tab, setTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  const [view, setView] = createSignal<"grid" | "list">("list");
  const [sheet, setSheet] = createSignal<string | null>(null);
  const [read, setRead] = createSignal(false);
  return (
    <div class="sw-app site-phone">
      <AppBar
        title="Library"
        actions={
          <>
            <Button icon={<Icon name="search" />} title="Search" />
            <Button icon={<Icon name="three-dots" />} title="More" />
          </>
        }
      />
      <main class="sw-app-main site-phone-main">
        <SegmentedSwitch
          fill
          aria-label="View"
          value={view()}
          onChange={setView}
          options={[
            { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
            { value: "list", icon: <Icon name="list" />, text: "List" },
          ]}
        />
        <For each={["Chapter 12", "Chapter 11", "Chapter 10", "Chapter 9", "Chapter 8"]}>
          {(c) => (
            <ListItem
              title={<div class="ds-item-title">{c}</div>}
              body={<div class="ds-item-meta">Read 2 days ago</div>}
              actions={<Button icon={<Icon name="download" />} title="Download" />}
              onClick={() => setSheet(c)}
            />
          )}
        </For>
      </main>
      <BottomNav
        aria-label="Sections"
        value={tab()}
        onChange={setTab}
        items={[
          { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
          { value: "library", icon: <Icon name="collection" />, text: "Library" },
          { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
          { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
        ]}
      />
      <Modal
        sheet
        open={sheet() !== null}
        title={sheet() ?? ""}
        width={360}
        onClose={() => setSheet(null)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setSheet(null)} />
            <Button variant="primary" text="Read" onClick={() => setSheet(null)} />
          </>
        }
      >
        <SettingsToggleRow label="Mark as read" checked={read()} onChange={setRead} />
      </Modal>
    </div>
  );
}
// #endregion

const LAYOUTS: [string, string][] = [
  ["Auto", "Follows the screen: phones get Mobile, everything else Desktop. The default."],
  ["Desktop", "The dense WinForms UI at the current density."],
  ["Mobile", "The WinForms look at Apple HIG sizes: 44px tap targets, 16px gutters, iOS text sizes, a tab bar and bottom sheets."],
  ["Mobile dense", "The desktop UI made tappable (touch density), for people who want more on screen. The older mobile mode."],
];

export const pages: PageDef[] = [
  {
    id: "layout-switch",
    title: "LayoutSwitch",
    group: "mobile",
    icon: "phone",
    summary: "The Auto / Desktop / Mobile / Mobile dense toggle. It saves the choice and sets data-layout on <html>.",
    imports: `import { LayoutSwitch } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Layout switch" desc="This is the same switch as in the site's toolbar: try Mobile here and the whole site changes." code={code("layout-switch")}>
          <LayoutSwitchDemo />
        </Example>
        <DocTable aria-label="Layouts" headers={["Choice", "What you get"]} rows={LAYOUTS.map(([a, b]) => [<b>{a}</b>, b])} />
        <PropsTable
          title="LayoutSwitchProps"
          rows={[
            ["sw", "SoulWindow", "", "The app's controller from createSoulWindow()."],
            ["fill", "boolean", "false", "Equal segments across the width."],
            ["iconsOnly", "boolean", "false", "Titles stay as tooltips."],
            ["onChange", "(pref: LayoutPref) => void", "", "After the controller has switched."],
            ["id", "string", "", "Each option gets id-<value>."],
          ]}
        />
        <P>
          The switch only exists when the app opts in with <code>layout: "auto"</code> (or a fixed choice) in createSoulWindow and the Vite plugin.
          Without it nothing sets data-layout and the app looks as before.
        </P>
      </>
    ),
  },
  {
    id: "app-bar",
    title: "AppBar",
    group: "mobile",
    icon: "window-dock",
    summary: "The top bar of a screen: back button with the previous screen's name, title, two or three actions. Pads for the notch.",
    imports: `import { AppBar } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="App bar" code={code("app-bar")}>
          <AppBarDemo />
        </Example>
        <PropsTable
          title="AppBarProps"
          rows={[
            ["title", "JSX.Element", "", "Cut with an ellipsis when long."],
            ["onBack", "(ev: MouseEvent) => void", "", "Shows the back button in place of leading."],
            ["backText", "JSX.Element", '"Back"', "Name of the screen it returns to."],
            ["leading", "JSX.Element", "", "Buttons before the title when there is no back button."],
            ["actions", "JSX.Element", "", "Two or three icon buttons on a phone."],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back", "The bar and its parts."]]} />
      </>
    ),
  },
  {
    id: "bottom-nav",
    title: "BottomNav",
    group: "mobile",
    icon: "menu-button-wide",
    summary: "The tab bar for an app's three to five top-level views, with badges. Pads for the home indicator.",
    imports: `import { BottomNav } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Bottom nav" code={code("bottom-nav")}>
          <BottomNavDemo />
        </Example>
        <PropsTable
          title="BottomNavProps<T>"
          rows={[
            ["items", "BottomNavItem<T>[]", "", "{ value, icon, text, badge?, disabled?, id? }"],
            ["value", "T | null", "", "The current view; null when none is."],
            ["onChange", "(value: T) => void", "", ""],
            ["aria-label", "string", "", ""],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge", "The bar and its items."]]} />
      </>
    ),
  },
  {
    id: "app-shell",
    title: "Phone app shell",
    group: "mobile",
    icon: "phone-flip",
    summary: "Putting it together: .sw-app with an app bar, one scrolling main area, a tab bar and a bottom sheet.",
    imports: `import { AppBar, BottomNav, Modal } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example
          title="A phone screen"
          desc="Tap a chapter for its bottom sheet. In a real app .sw-app is the whole page; here it sits in a 390px frame. Sizes follow the layout, so switch to Mobile to see the HIG sizes."
          code={code("phone-app")}
        >
          <PhoneApp />
        </Example>
        <ClassTable
          rows={[
            ["sw-app", "Full-height column: app bar, scrolling main, bottom nav."],
            ["sw-app-main (--flush)", "The one scrolling region, padded by --sw-gutter and the safe area."],
            ["sw-mobile-only / sw-desktop-only", "Show a part in the mobile layouts only, or on desktop only."],
          ]}
        />
        <P>Use one shell for both: on desktop the same app bar is compact, and the bottom nav can be hidden with sw-mobile-only.</P>
      </>
    ),
  },
];
