import type { LayoutPref } from "./config.js";
import type { SoulWindow } from "./soulwindow.js";

export interface RadioMenuItem {
  label: string;
  radio: true;
  checked: boolean;
  action: () => void;
}

/**
 * Items of a Theme menu for `barMenu` / `menuBar` / `contextMenu` (soulwindow/vanilla) and `MenuBar`
 * (soulwindow/solid/pro): "System", one per theme and, when given, the layout choices, the current ones checked.
 */
export function themeMenuItems(
  sw: SoulWindow,
  opts?: {
    /** False leaves out "System" (follow the OS). Default true. */
    system?: boolean;
    systemLabel?: string;
    /** Layout choices under a line, e.g. `[{ pref: "auto", label: "Layout: Auto" }]`. */
    layouts?: readonly { pref: LayoutPref; label: string }[];
    /** Where the current choice is read; give `useSoulWindow(sw)` in Solid so the marks follow it. Default `sw`. */
    state?: { theme(): string; themePref(): string; layoutPref(): LayoutPref };
  },
): (RadioMenuItem | "separator")[];
