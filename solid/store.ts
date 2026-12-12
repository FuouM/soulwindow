// Solid adapter for the framework-free controller: the same state, as signals.
import { createSignal, getOwner, onCleanup, type Accessor } from "solid-js";
import type { Density, Layout, LayoutPref, SoulWindow } from "soulwindow/runtime";

export interface SoulWindowSignals {
  theme: Accessor<string>;
  /** A theme id, or "system" while the theme follows the OS. */
  themePref: Accessor<string>;
  accent: Accessor<string>;
  density: Accessor<Density>;
  isDark: Accessor<boolean>;
  /** "desktop", "mobile" or "mobile-dense": what is on screen now. */
  layout: Accessor<Layout>;
  /** "auto", "desktop", "mobile" or "mobile-dense": the saved choice. */
  layoutPref: Accessor<LayoutPref>;
  /** True in either mobile layout. */
  isMobile: Accessor<boolean>;
}

/** Signals that follow `sw`. Call inside a component or root so the subscription is cleaned up. */
export function useSoulWindow(sw: SoulWindow): SoulWindowSignals {
  const [theme, setTheme] = createSignal(sw.theme());
  const [themePref, setThemePref] = createSignal(sw.themePref());
  const [accent, setAccent] = createSignal(sw.accent());
  const [density, setDensity] = createSignal<Density>(sw.density());
  const [layout, setLayout] = createSignal<Layout>(sw.layout());
  const [layoutPref, setLayoutPref] = createSignal<LayoutPref>(sw.layoutPref());
  const unsubscribe = sw.subscribe((s) => {
    setTheme(s.theme);
    setThemePref(s.themePref);
    setAccent(s.accent);
    setDensity(s.density);
    setLayout(s.layout);
    setLayoutPref(s.layoutPref);
  });
  if (getOwner()) onCleanup(unsubscribe);
  return {
    theme,
    themePref,
    accent,
    density,
    isDark: () => (theme(), sw.isDark()),
    layout,
    layoutPref,
    isMobile: () => layout() !== "desktop",
  };
}
