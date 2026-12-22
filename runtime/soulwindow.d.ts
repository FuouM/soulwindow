import type { ColorKit } from "./color-kit.js";
import type { Density, Layout, LayoutPref, SoulWindowOptions, ThemeDef } from "./config.js";

export interface SoulWindowState {
  theme: string;
  /** The saved choice: a theme id, or "system" while the theme follows the OS. */
  themePref: string;
  accent: string;
  density: Density;
  layout: Layout;
  layoutPref: LayoutPref;
}

export interface SoulWindow {
  readonly kit: ColorKit;
  readonly themes: Record<string, ThemeDef>;
  theme(): string;
  themeDef(): ThemeDef;
  isDark(): boolean;
  /** The saved choice: a theme id, or "system" while the theme follows the OS. */
  themePref(): string;
  /** Saves the choice; until then the theme follows the OS (when defaultTheme is "system"). "system" clears the saved choice and follows the OS again. */
  setTheme(id: string): void;
  cycleTheme(): void;
  /** "default", a preset id ("pink", …) or a hex colour. */
  accent(): string;
  setAccent(color: string): void;
  density(): Density;
  /** Not saved: the app decides density from the platform on each start. */
  setDensity(d: Density): void;
  /** The layout on screen: "desktop", "mobile" or "mobile-dense". Always "desktop" while the layout switch is off. */
  layout(): Layout;
  /** The saved choice: "auto" (follow the screen), "desktop", "mobile" or "mobile-dense". */
  layoutPref(): LayoutPref;
  /** True in either mobile layout ("mobile" or "mobile-dense"). */
  isMobile(): boolean;
  /** Saves the choice and sets `data-layout` on <html>. Turns the layout switch on if it was off. */
  setLayout(pref: LayoutPref): void;
  subscribe(fn: (state: SoulWindowState) => void): () => void;
}

/** Create the controller once, at startup, with the same options given to the Vite plugin. */
export function createSoulWindow(options?: SoulWindowOptions): SoulWindow;
