/** "aero" is a light theme with darker primaries and the Aero glass tints (themes/aero.css). */
export type ThemeFamily = "light" | "dark" | "high-contrast" | "aero";

export interface AccentPreset {
  id: string;
  label: string;
  hex: string;
}

export interface ColorKit {
  readonly DEFAULT_HEX: string;
  readonly PRESETS: readonly AccentPreset[];
  /** Preset id, "#rgb" or "#rrggbb" (with or without #) to "#rrggbb"; anything else gives the default blue. */
  resolveHex(color: string | null | undefined): string;
  parseHex(color: string): [number, number, number];
  toHex(r: number, g: number, b: number): string;
  /** Mix towards white (percent > 0) or black (percent < 0). */
  adjust(hex: string, percent: number): string;
  rgbToHsl(r: number, g: number, b: number): [number, number, number];
  hslToRgb(h: number, s: number, l: number): [number, number, number];
  /** WCAG 2 relative luminance, 0..1. */
  luminance(hex: string): number;
  /** WCAG 2 contrast ratio, 1..21. */
  contrastRatio(a: string, b: string): number;
  /** `hex` moved away from `against` only as far as `min` contrast needs; unchanged when it already passes. */
  ensureContrast(hex: string, against: string, min: number): string;
  /** Text colour for a background you cannot change (a swatch, a tag): always 4.5:1 or more. */
  contrastText(hex: string): "#000000" | "#ffffff";
  /** An accent as a button fill and its text, 4.5:1 or more; the fill may be a little darker than the accent. */
  accentFill(color: string): { bg: string; text: "#000000" | "#ffffff" };
  deepText(hex: string, targetLightness?: number, maxSaturation?: number): string;
  linkColor(hex: string, onDark?: boolean): string;
  /** Every CSS custom property the accent drives, for one theme family (the same keys for every family). */
  accentPalette(color: string, family: ThemeFamily): Record<string, string>;
  /** The Aero glass and gradient tints (--sw-aero-*) for one accent; part of every accentPalette. */
  aeroTints(hex: string): Record<string, string>;
}

export function createColorKit(): ColorKit;
