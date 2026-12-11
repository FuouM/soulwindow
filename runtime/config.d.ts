import type { ThemeFamily } from "./color-kit";

export interface ThemeDef {
  /** Which accent rules and colour-scheme the theme uses. */
  family: ThemeFamily;
  label: string;
  /** Browser / Android status-bar colour. */
  meta: string;
  /** Painted on <html> before the stylesheet loads. */
  bg: string;
  text: string;
}

export type Density = "compact" | "comfortable" | "touch";

/** What the user picked: follow the screen, or force one layout. */
export type LayoutPref = "auto" | "desktop" | "mobile";
/** What is on screen now (`data-layout` on <html>). */
export type Layout = "desktop" | "mobile";

export interface SoulWindowOptions {
  /** localStorage key prefix. Default "sw-". DynastyReader passes "ds-" to keep its saved settings. */
  storagePrefix?: string;
  /** Theme registry. Default DEFAULT_THEMES. Every id needs a matching :root[data-theme="id"] block. */
  themes?: Record<string, ThemeDef>;
  /** Theme when nothing is saved: an id, or "system" (light/dark from the OS). Default "system". */
  defaultTheme?: string;
  /** "auto" picks touch on coarse pointers, comfortable otherwise. Default "comfortable". */
  density?: Density | "auto";
  /**
   * Turns on the desktop / mobile layout switch and sets the default choice when nothing is saved.
   * "auto" (the usual value) follows `mobileQuery`. Left out, the controller never writes
   * `data-layout`, so apps that have not adopted the mobile layout are unchanged.
   */
  layout?: LayoutPref;
  /** Media query that makes the "auto" layout mobile. Default MOBILE_QUERY. */
  mobileQuery?: string;
  /** Storage key (after storagePrefix) for the saved layout choice. Default "ui-mode" (DynastyReader's `ds-ui-mode`). */
  layoutKey?: string;
  /** id of the <meta name="theme-color"> to update. Default "sw-theme-color-meta". */
  metaId?: string;
  /** Also toggle `<prefix><theme>` and `<prefix>dark` classes on <body> (for old selectors). Off by default. */
  legacyClassPrefix?: string;
}

export interface ResolvedOptions {
  storagePrefix: string;
  themes: Record<string, ThemeDef>;
  defaultTheme: string;
  density: Density | "auto";
  layout: LayoutPref | null;
  mobileQuery: string;
  layoutKey: string;
  metaId: string;
  legacyClassPrefix: string | null;
}

export type CoreThemeId = "light" | "dark" | "high-contrast";
export const DEFAULT_THEMES: Readonly<Record<CoreThemeId, ThemeDef>>;
export const DENSITIES: readonly Density[];
export const LAYOUTS: readonly LayoutPref[];
export const MOBILE_QUERY: string;
export function resolveOptions(o?: SoulWindowOptions): ResolvedOptions;
