/** 83.4 -> "1:23"; minutes go on past the hour ("62:03"). */
export function formatTime(seconds: number): string;
/** The section that holds time `t`: the last that starts at or before it. */
export function sectionAt<S extends { start: number }>(sections: readonly S[], t: number): S | undefined;
/** SVG text (`innerHTML`) for `.daw-tbtn` buttons, for apps that do not load an icon font. */
export const TRANSPORT_ICONS: Readonly<
  Record<"start" | "prev" | "next" | "frameBack" | "frameFwd" | "play" | "pause" | "loop" | "vol" | "mute" | "more" | "fsOn" | "fsOff", string>
>;
