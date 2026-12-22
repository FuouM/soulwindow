import type { ThemeFamily } from "./color-kit.js";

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

/**
 * What is on screen now (`data-layout` on <html>): the desktop UI, the phone UI (Apple HIG sizes),
 * or the desktop UI made tappable ("mobile-dense", touch density: the older mobile mode).
 */
export type Layout = "desktop" | "mobile" | "mobile-dense";
/** What the user picked: follow the screen ("auto"), or force one layout. */
export type LayoutPref = "auto" | Layout;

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
  /** Which mobile layout "auto" picks on a phone. Default "mobile". */
  autoMobile?: "mobile" | "mobile-dense";
  /** Storage key (after storagePrefix) for the saved layout choice. Default "layout". */
  layoutKey?: string;
  /**
   * Older key read when nothing is saved under `layoutKey`, where "mobile" meant the dense mode.
   * Default "ui-mode" (DynastyReader's `ds-ui-mode`): its "mobile" becomes "mobile-dense". null: none.
   */
  legacyLayoutKey?: string | null;
  /** id of the <meta name="theme-color"> to update. Default "sw-theme-color-meta". */
  metaId?: string;
  /**
   * Old theme ids that now mean another theme, e.g. `{ windows7: "aero" }`. A saved old id is read
   * as the new one (by the boot script too) and saved back under the new id.
   */
  themeAliases?: Record<string, string>;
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
  autoMobile: "mobile" | "mobile-dense";
  layoutKey: string;
  legacyLayoutKey: string | null;
  metaId: string;
  themeAliases: Record<string, string>;
  legacyClassPrefix: string | null;
}

export type CoreThemeId = "light" | "dark" | "high-contrast";
export const DEFAULT_THEMES: Readonly<Record<CoreThemeId, ThemeDef>>;
/** The Aero add-on theme (Windows 7 glass). Register it and import soulwindow/css/themes/aero.css. */
export const AERO_THEME: ThemeDef;
export const DENSITIES: readonly Density[];
export const LAYOUTS: readonly LayoutPref[];
export const MOBILE_QUERY: string;
export function resolveOptions(o?: SoulWindowOptions): ResolvedOptions;
