/**
 * The site shell. Desktop: a WinForms window with a toolbar (theme, density, layout, accent), a
 * page list on the left, the page, and a status bar. Mobile layout: an app bar, the page, and a tab
 * bar (Home / Components / Foundations / Appearance), with the page list as its own screen.
 */
import { createEffect, createMemo, createSignal, For, Match, Show, Switch as Pick } from "solid-js";
import type { JSX } from "@solidjs/web";
import {
  AppBar,
  BottomNav,
  Button,
  EmptyState,
  GroupBox,
  Icon,
  IconText,
  InputField,
  LayoutSwitch,
  ListItem,
  SegmentedSwitch,
  Select,
  SettingsRow,
  useSoulWindow,
} from "../../solid";
import { sw } from "./sw";
import { go, href, route } from "./router";
import { PAGES, pageById } from "./registry";
import { CodeBlock, GROUPS, type GroupId, type PageDef } from "./ui";

const REPO = "https://github.com/FuouM/soulwindow";
const COMPONENT_GROUPS: GroupId[] = ["controls", "containers", "feedback", "mobile", "pro", "vanilla"];
const FOUNDATION_GROUPS: GroupId[] = ["start", "foundations"];
const groupLabel = (id: GroupId) => GROUPS.find((g) => g.id === id)?.label ?? "";

/** Index screens and settings are routes of their own, beside the pages. */
const INDEXES: Record<string, { title: string; groups: GroupId[] }> = {
  components: { title: "Components", groups: COMPONENT_GROUPS },
  foundations: { title: "Foundations", groups: FOUNDATION_GROUPS },
};

function titleOf(id: string): string | undefined {
  if (id === "settings") return "Appearance";
  return INDEXES[id]?.title ?? pageById.get(id)?.title;
}

// ── Appearance controls (toolbar on desktop, Appearance screen on phones) ──

function ThemeSelect() {
  const s = useSoulWindow(sw);
  return (
    <Select
      aria-label="Theme"
      value={s.themePref()}
      options={[{ value: "system", label: "System" }, ...Object.entries(sw.themes).map(([id, t]) => ({ value: id, label: t.label }))]}
      onChange={(id) => sw.setTheme(id)}
    />
  );
}

function DensitySwitch(props: { fill?: boolean }) {
  const s = useSoulWindow(sw);
  return (
    <SegmentedSwitch
      aria-label="Density"
      fill={props.fill}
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

function AccentSwatches() {
  const s = useSoulWindow(sw);
  return (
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
      <input
        type="color"
        class="site-color"
        aria-label="Any colour"
        title="Any colour"
        value={sw.kit.resolveHex(s.accent())}
        onInput={(ev) => sw.setAccent(ev.currentTarget.value)}
      />
    </span>
  );
}

function SettingsScreen() {
  return (
    <div class="site-page">
      <GroupBox title={<IconText icon={<Icon name="palette" />}>Appearance</IconText>}>
        <SettingsRow label="Theme">
          <ThemeSelect />
        </SettingsRow>
        <SettingsRow label="Accent colour" divider stacked>
          <AccentSwatches />
        </SettingsRow>
        <SettingsRow label="Density" desc="Sizes only; not saved." divider stacked>
          <DensitySwitch fill />
        </SettingsRow>
        <SettingsRow label="Layout" desc="Auto follows the screen." divider stacked>
          <LayoutSwitch sw={sw} fill />
        </SettingsRow>
        <SettingsRow label="Reset" desc="System theme, default accent, comfortable density, automatic layout." divider>
          <Button
            onClick={() => {
              sw.setTheme("system");
              sw.setAccent("default");
              sw.setDensity("comfortable");
              sw.setLayout("auto");
            }}
          >
            Reset to defaults
          </Button>
        </SettingsRow>
      </GroupBox>
      <GroupBox title={<IconText icon={<Icon name="info-circle" />}>About</IconText>}>
        <p class="site-p">
          SoulWindow {__SW_VERSION__}. Source, issues and releases are on <a href={REPO}>GitHub</a>.
        </p>
      </GroupBox>
    </div>
  );
}

// ── Pages ──

function IndexScreen(props: { title: string; groups: GroupId[] }) {
  const [query, setQuery] = createSignal("");
  const showSearch = () => props.groups.length > 2;
  const matches = (p: PageDef) => {
    const q = query().trim().toLowerCase();
    return !q || `${p.title} ${p.summary}`.toLowerCase().includes(q);
  };
  return (
    <div class="site-page">
      <header class="site-head site-head--title-only">
        <h1 class="site-title">{props.title}</h1>
      </header>
      <Show when={showSearch()}>
        <div class="site-index-search">
          <InputField placeholder="Filter components" value={query()} onInput={setQuery} enterkeyhint="search" />
        </div>
      </Show>
      <div class="site-index">
        <For each={props.groups}>
          {(g) => {
            const list = () => PAGES.filter((p) => p.group === g && matches(p));
            return (
              <Show when={list().length > 0}>
                <GroupBox flush title={groupLabel(g)}>
                  <For each={list()}>
                    {(p) => (
                      <ListItem
                        class="site-index-row"
                        leading={
                          <span class="site-index-icon">
                            <Icon name={p.icon} />
                          </span>
                        }
                        title={<div class="ds-item-title">{p.id ? p.title : "Overview"}</div>}
                        body={<div class="ds-item-meta">{p.summary}</div>}
                        actions={<Icon name="chevron-right" class="site-index-chevron" />}
                        onClick={() => go(p.id)}
                      />
                    )}
                  </For>
                </GroupBox>
              </Show>
            );
          }}
        </For>
      </div>
      <Show when={!PAGES.some((p) => props.groups.includes(p.group) && matches(p))}>
        <EmptyState icon="search">Nothing matches “{query()}”.</EmptyState>
      </Show>
    </div>
  );
}

function PageView(props: { page: PageDef }) {
  const at = () => PAGES.indexOf(props.page);
  const prev = () => PAGES[at() - 1];
  const next = () => PAGES[at() + 1];
  return (
    <article class="site-page">
      <header class="site-head">
        <div class="site-crumb">{groupLabel(props.page.group)}</div>
        <h1 class="site-title">
          <Icon name={props.page.icon} /> {props.page.title}
        </h1>
        <p class="site-summary">{props.page.summary}</p>
        <Show when={props.page.imports}>{(code) => <CodeBlock class="site-imports" code={code()} />}</Show>
      </header>
      {props.page.render()}
      <nav class="site-pager" aria-label="Previous and next page">
        <Show when={prev()}>
          {(p) => (
            <a class="win-button ds-btn-compact" href={href(p().id)}>
              <Icon name="chevron-left" /> <span class="ds-btn-text">{p().id ? p().title : "Overview"}</span>
            </a>
          )}
        </Show>
        <span class="sw-grow" />
        <Show when={next()}>
          {(p) => (
            <a class="win-button ds-btn-compact" href={href(p().id)}>
              <span class="ds-btn-text">{p().title}</span> <Icon name="chevron-right" />
            </a>
          )}
        </Show>
      </nav>
    </article>
  );
}

function NotFound() {
  return (
    <div class="site-page">
      <EmptyState icon="question-square">
        No page called “{route()}”. <a href={href("")}>Go to the overview</a>.
      </EmptyState>
    </div>
  );
}

function RouteView() {
  const page = createMemo(() => pageById.get(route()));
  return (
    <Pick fallback={<NotFound />}>
      <Match when={route() === "settings"}>
        <SettingsScreen />
      </Match>
      <Match when={INDEXES[route()]} keyed>
        {(ix) => <IndexScreen title={ix.title} groups={ix.groups} />}
      </Match>
      <Match when={page()} keyed>
        {(p) => <PageView page={p} />}
      </Match>
    </Pick>
  );
}

// ── Desktop ──

function NavList() {
  const [query, setQuery] = createSignal("");
  const matches = (p: PageDef) => {
    const q = query().trim().toLowerCase();
    return !q || `${p.title} ${p.summary}`.toLowerCase().includes(q);
  };
  const link = (id: string, icon: string, text: string): JSX.Element => (
    <a class="site-nav-link" href={href(id)} aria-current={route() === id ? "page" : undefined}>
      <Icon name={icon} />
      <span class="sw-truncate">{text}</span>
    </a>
  );
  return (
    <nav class="site-nav" aria-label="Pages">
      <div class="site-nav-search">
        <InputField placeholder="Filter pages" value={query()} onInput={setQuery} enterkeyhint="search" />
      </div>
      <div class="site-nav-list">
        <Show when={!query()}>{link("components", "grid-3x3-gap", "All components")}</Show>
        <For each={GROUPS}>
          {(g) => (
            <Show when={PAGES.some((p) => p.group === g.id && matches(p))}>
              <div class="site-nav-group ds-label-sm">{g.label}</div>
              <For each={PAGES.filter((p) => p.group === g.id)}>
                {(p) => <Show when={matches(p)}>{link(p.id, p.icon, p.id ? p.title : "Overview")}</Show>}
              </For>
            </Show>
          )}
        </For>
      </div>
    </nav>
  );
}

/** The page picker that replaces the page list in a narrow desktop window. The overview is "overview" here. */
const PAGE_OPTIONS = [
  { value: "components", label: "All components" },
  ...PAGES.map((p) => ({ value: p.id || "overview", label: p.id ? p.title : "Overview" })),
  { value: "settings", label: "Appearance" },
];
const pageSelectValue = () => {
  const r = route();
  return r === "" || !PAGE_OPTIONS.some((o) => o.value === r) ? "overview" : r;
};

function DesktopShell(props: { scroller: (el: HTMLElement) => void }) {
  const s = useSoulWindow(sw);
  return (
    <div class="sw-app site-app">
      <header class="site-toolbar">
        <a class="site-brand" href={href("")}>
          <Icon name="window" /> SoulWindow <span class="ds-muted site-version">{__SW_VERSION__}</span>
        </a>
        <Select
          class="site-page-select"
          aria-label="Page"
          value={pageSelectValue()}
          options={PAGE_OPTIONS}
          onChange={(v) => go(v === "overview" ? "" : v)}
        />
        <span class="site-toolbar-sep" aria-hidden="true" />
        <ThemeSelect />
        <AccentSwatches />
        <span class="site-toolbar-sep" aria-hidden="true" />
        <DensitySwitch />
        <LayoutSwitch sw={sw} iconsOnly id="site-layout" />
        <span class="sw-grow" />
        <a class="win-button ds-btn-compact" href={REPO} title="SoulWindow on GitHub">
          <Icon name="github" /> <span class="ds-btn-text">Source</span>
        </a>
      </header>
      <div class="site-body">
        <NavList />
        <main class="site-main" ref={props.scroller}>
          <RouteView />
        </main>
      </div>
      <footer class="site-status">
        <span class="site-status-cell">{PAGES.length} pages</span>
        <span class="site-status-cell">Theme: {sw.themes[s.theme()]?.label ?? s.theme()}</span>
        <span class="site-status-cell">Density: {s.density()}</span>
        <span class="site-status-cell">
          Layout: {s.layout()}
          {s.layoutPref() === "auto" ? " (auto)" : ""}
        </span>
        <span class="site-status-cell sw-grow" />
        <span class="site-status-cell">v{__SW_VERSION__}</span>
      </footer>
    </div>
  );
}

// ── Mobile layout ──

type Tab = "home" | "components" | "foundations" | "settings";
const TAB_ROUTE: Record<Tab, string> = { home: "", components: "components", foundations: "foundations", settings: "settings" };

function MobileShell(props: { scroller: (el: HTMLElement) => void }) {
  /** Where the back button goes: the index the page is listed in. Index screens and tabs have none. */
  const back = createMemo(() => {
    const p = pageById.get(route());
    if (!p || p.id === "") return null;
    return FOUNDATION_GROUPS.includes(p.group) ? "foundations" : "components";
  });
  const tab = createMemo<Tab>(() => {
    const r = route();
    if (r === "") return "home";
    if (r === "settings") return "settings";
    if (r === "foundations" || back() === "foundations") return "foundations";
    return "components";
  });
  return (
    <div class="sw-app site-app">
      <AppBar
        title={route() === "" ? "SoulWindow" : (titleOf(route()) ?? "Not found")}
        onBack={back() ? () => go(back()!) : undefined}
        backText={back() ? INDEXES[back()!]!.title : undefined}
        actions={
          <Show when={route() !== "settings"}>
            <Button icon={<Icon name="sliders" />} title="Appearance" onClick={() => go("settings")} />
          </Show>
        }
      />
      <main class="sw-app-main site-mobile-main" ref={props.scroller}>
        <RouteView />
      </main>
      <BottomNav
        aria-label="Sections"
        value={tab()}
        onChange={(t) => {
          // Tapping the tab you are on scrolls back to the top, like a phone's own tab bars.
          if (route() === TAB_ROUTE[t]) document.querySelector(".site-mobile-main")?.scrollTo({ top: 0, behavior: "smooth" });
          else go(TAB_ROUTE[t]);
        }}
        items={[
          { value: "home", icon: <Icon name="house" />, text: "Home" },
          { value: "components", icon: <Icon name="grid-3x3-gap" />, text: "Components" },
          { value: "foundations", icon: <Icon name="palette" />, text: "Foundations" },
          { value: "settings", icon: <Icon name="sliders" />, text: "Appearance" },
        ]}
      />
    </div>
  );
}

export function App() {
  const s = useSoulWindow(sw);
  let scroller: HTMLElement | undefined;
  const setScroller = (el: HTMLElement) => (scroller = el);
  // A new page starts at the top; going back to an index screen returns to where you left it.
  // (Braces matter: scrollTo() returns a Promise in new browsers, and Solid 2 halts when an effect
  // returns anything but a cleanup function.)
  const indexScroll = new Map<string, number>();
  createEffect(
    () => route(),
    (id) => {
      scroller?.scrollTo(0, indexScroll.get(id) ?? 0);
      const el = scroller;
      const onScroll = () => {
        if (id in INDEXES && route() === id) indexScroll.set(id, scroller?.scrollTop ?? 0);
      };
      el?.addEventListener("scroll", onScroll, { passive: true });
      return () => el?.removeEventListener("scroll", onScroll);
    },
  );
  createEffect(
    () => titleOf(route()),
    (t) => {
      document.title = t && t !== "SoulWindow" ? `${t} · SoulWindow components` : "SoulWindow components";
    },
  );
  return (
    <Show when={s.isMobile()} fallback={<DesktopShell scroller={setScroller} />}>
      <MobileShell scroller={setScroller} />
    </Show>
  );
}
