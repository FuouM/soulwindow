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
  ["Auto", "Follows the viewport: phones and narrow touch screens get Mobile, larger screens get Desktop. Recommended default."],
  ["Desktop", "Compact WinForms UI sized for mouse and keyboard."],
  ["Mobile", "Touch-first mobile layout with 40px–44px controls, 44px+ tap targets, 16px gutters, grouped section headers, and bottom sheets."],
  ["Mobile dense", "Desktop UI made tappable with touch density sizing, for users who prefer maximum information on screen."],
];

export const pages: PageDef[] = [
  {
    id: "layout-switch",
    title: "LayoutSwitch",
    group: "mobile",
    icon: "phone",
    summary: "Lets users switch between Auto, Desktop, Mobile, and Mobile dense layouts, persisting their choice to localStorage.",
    imports: `import { LayoutSwitch } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Layout switch" desc="Connected to the same controller as the site toolbar—try switching to Mobile to preview the full phone layout." code={code("layout-switch")}>
          <LayoutSwitchDemo />
        </Example>
        <DocTable aria-label="Layouts" headers={["Choice", "Behavior"]} rows={LAYOUTS.map(([a, b]) => [<b>{a}</b>, b])} />
        <PropsTable
          title="LayoutSwitchProps"
          rows={[
            ["sw", "SoulWindow", "", "The app's SoulWindow controller from createSoulWindow()."],
            ["fill", "boolean", "false", "Stretch segments to fill the available width equally."],
            ["iconsOnly", "boolean", "false", "Hide text labels and show only icons (labels remain as tooltips)."],
            ["onChange", "(pref: LayoutPref) => void", "", "Callback fired after the layout preference updates."],
            ["id", "string", "", "Base ID; each option receives id-<value>."],
          ]}
        />
        <P>
          To enable layout switching, pass <code>layout: "auto"</code> (or a fixed layout) to both <code>createSoulWindow()</code> and the Vite plugin.
          Without it, SoulWindow never sets <code>data-layout</code> and existing desktop apps remain unchanged.
        </P>
      </>
    ),
  },
  {
    id: "app-bar",
    title: "AppBar",
    group: "mobile",
    icon: "window-dock",
    summary: "Top navigation bar with a screen title, optional back button, leading slot, and trailing actions. Automatically pads for device notches.",
    imports: `import { AppBar } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="App bar" code={code("app-bar")}>
          <AppBarDemo />
        </Example>
        <PropsTable
          title="AppBarProps"
          rows={[
            ["title", "JSX.Element", "", "Screen title; truncates with an ellipsis if it runs out of space."],
            ["onBack", "(ev: MouseEvent) => void", "", "Renders a back button in place of the leading slot."],
            ["backText", "JSX.Element", '"Back"', "Label shown next to the back chevron (typically the previous screen's name)."],
            ["leading", "JSX.Element", "", "Controls placed before the title when onBack is not provided."],
            ["actions", "JSX.Element", "", "Trailing action buttons. Keep to 2–3 icon buttons on phones."],
            ["id / class", "string", "", "Optional ID and CSS class for the <header> element."],
          ]}
        />
        <ClassTable rows={[["sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back", "The app bar container and its internal slots."]]} />
      </>
    ),
  },
  {
    id: "bottom-nav",
    title: "BottomNav",
    group: "mobile",
    icon: "menu-button-wide",
    summary: "Bottom tab bar for an app's 3–5 top-level sections, with optional notification badges and safe-area padding.",
    imports: `import { BottomNav } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Bottom nav" code={code("bottom-nav")}>
          <BottomNavDemo />
        </Example>
        <PropsTable
          title="BottomNavProps<T>"
          rows={[
            ["items", "BottomNavItem<T>[]", "", "Array of tabs: { value, icon, text, badge?, disabled?, id? }."],
            ["value", "T | null", "", "Currently active tab value, or null if none is selected."],
            ["onChange", "(value: T) => void", "", "Called when the user taps a tab."],
            ["aria-label", "string", "", "Accessible label for the <nav> landmark."],
            ["id / class", "string", "", "Optional ID and CSS class for the <nav> element."],
          ]}
        />
        <ClassTable rows={[["sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge", "The tab bar and its items."]]} />
      </>
    ),
  },
  {
    id: "app-shell",
    title: "Phone app shell",
    group: "mobile",
    icon: "phone-flip",
    summary: "Full-height app shell combining AppBar, a single scrolling main region, BottomNav, and a pull-to-close bottom sheet.",
    imports: `import { AppBar, BottomNav, Modal } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example
          title="Phone app shell"
          desc="Tap any chapter row to open its bottom sheet. In production, .sw-app fills the viewport; here it is framed at 390px. Switch the site layout to Mobile to see full mobile sizing."
          code={code("phone-app")}
        >
          <PhoneApp />
        </Example>
        <ClassTable
          rows={[
            ["sw-app", "Full-height flex column containing the app bar, main content, and bottom nav."],
            ["sw-app-main (--flush)", "Scrollable content area with --sw-gutter and safe-area padding."],
            ["sw-mobile-only / sw-desktop-only", "Responsive visibility helpers for mobile vs. desktop layouts."],
          ]}
        />
        <P>
          Share one shell across desktop and mobile: <code>AppBar</code> stays compact on desktop, and <code>BottomNav</code> can be hidden on
          desktop with <code>sw-mobile-only</code>.
        </P>
      </>
    ),
  },
];
