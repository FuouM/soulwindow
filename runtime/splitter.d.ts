/** `size` in whole px between `min` and `max`; `min` wins when the window is too small for both. */
export function clampSize(size: number, min: number, max: number): number;
/**
 * The size a key gives a splitter's pane, or undefined for a key that splitters do not use: the arrows across the bar
 * move it by 8 px (32 with `big`, i.e. Shift), Home and End go to `min` and `max`.
 */
export function splitterKeySize(
  key: string,
  big: boolean,
  o: { vertical?: boolean; before?: boolean; size: number; min: number; max: number },
): number | undefined;
