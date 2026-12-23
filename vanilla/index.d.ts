import type { LayoutPref, SoulWindow } from "../runtime/index.js";
export type ButtonSize = "compact" | "sm" | "xs" | "icon" | "icon-sm";

export type IconNode = readonly [tag: string, attrs: Readonly<Record<string, string | number>>][];
export function icon(name: string): HTMLElement;
export function svgIcon(
  node: IconNode,
  opts?: { size?: number | string; color?: string; strokeWidth?: number; struck?: boolean; title?: string; class?: string },
): HTMLSpanElement;
export function button(opts: {
  text?: string | Node;
  icon?: string | Node;
  title?: string;
  ariaLabel?: string;
  size?: ButtonSize;
  variant?: "default" | "primary" | "danger";
  active?: boolean;
  disabled?: boolean;
  class?: string;
  onClick?: (ev: MouseEvent) => void;
}): HTMLButtonElement;
export function iconText(iconName: string, text: string | Node): HTMLSpanElement;
export function groupBox(opts: { title: string | Node; icon?: string; actions?: HTMLElement[]; flush?: boolean; class?: string }): {
  root: HTMLDivElement;
  body: HTMLDivElement;
};
export function toggle(opts: {
  checked?: boolean;
  label?: string | Node;
  ariaLabel?: string;
  title?: string;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}): HTMLButtonElement & { set(checked: boolean): void };
export function segmented<T extends string>(opts: {
  value: T;
  options: { value: T; text?: string; icon?: string; title?: string }[];
  onChange?: (value: T) => void;
  fill?: boolean;
  ariaLabel?: string;
}): HTMLDivElement & { set(value: T): void };
export function banner(opts: { text: string | Node; tone?: "info" | "ok" | "warn" | "error"; icon?: string; actions?: HTMLElement[] }): HTMLDivElement;
export function loading(message?: string, inline?: boolean): HTMLDivElement;
export function progressBar(opts?: { value?: number; thin?: boolean; error?: boolean; ariaLabel?: string; class?: string }): HTMLDivElement & {
  set(value?: number): void;
};
export function dropZone(opts?: { text?: string | Node; icon?: string; active?: boolean; class?: string }): HTMLDivElement & {
  setActive(on: boolean): void;
};
export interface SeekBarMark {
  value: number;
  /** Tooltip of the mark. */
  title?: string;
}
/** `.daw-seek` (pro layer): same markup and behaviour as SeekBar in soulwindow/solid/pro. */
export function seekBar(opts: {
  /** Last position (e.g. frame count − 1); 0 makes the bar inert. */
  max: number;
  /** Current position, 0..max (default 0). */
  value?: number;
  marks?: SeekBarMark[];
  /** Hover tip text and screen-reader value, e.g. "Frame 40 · 0:01.33". No tip without it. */
  format?: (value: number) => string;
  /** Every change while dragging or stepping (the bar has already moved). */
  onInput: (value: number) => void;
  onScrubStart?: () => void;
  onScrubEnd?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  class?: string;
}): HTMLDivElement & {
  set(value: number): void;
  setMax(max: number): void;
  setMarks(marks: SeekBarMark[]): void;
  setDisabled(on: boolean): void;
};

/**
 * seekBar over a song or movie in seconds (steps of 0.1 s): the tip shows the time and the section, each section after the
 * first gets a mark, and after a drag the bar gives the focus back.
 */
export function timeSeek(opts: {
  /** Every change while dragging or stepping, in seconds (the bar has already moved). */
  onSeek: (seconds: number) => void;
  onScrubStart?: () => void;
  onScrubEnd?: () => void;
  id?: string;
  ariaLabel?: string;
  class?: string;
}): ReturnType<typeof seekBar> & {
  /** Length in seconds, and its sections in order. */
  setSong(duration: number, sections?: readonly { name: string; start: number }[]): void;
  /** Moves the fill; cheap to call every frame. */
  setTime(seconds: number): void;
};

/** Auto / Desktop / Mobile / Mobile dense toggle bound to a controller. `destroy()` stops following it. */
export function layoutSwitch(
  sw: SoulWindow,
  opts?: {
    fill?: boolean;
    iconsOnly?: boolean;
    /** Translations: layout (the group's name), auto, desktop, mobile, mobileDense. */
    labels?: { layout?: string; auto?: string; desktop?: string; mobile?: string; mobileDense?: string };
    onChange?: (pref: LayoutPref) => void;
  },
): HTMLDivElement & { set(value: LayoutPref): void; destroy(): void };
export function appBar(opts: {
  title?: string | Node;
  onBack?: (ev: MouseEvent) => void;
  backText?: string;
  leading?: HTMLElement[];
  actions?: HTMLElement[];
  class?: string;
}): HTMLElement & { setTitle(title: string | Node): void };
export function bottomNav<T extends string>(opts: {
  items: { value: T; icon: string | Node; text: string | Node; badge?: number | string; id?: string; disabled?: boolean }[];
  value?: T | null;
  onChange?: (value: T) => void;
  ariaLabel?: string;
  class?: string;
}): HTMLElement & { set(value: T | null): void; setBadge(value: T, count?: number | string): void };

/** The words the helpers say themselves. */
export interface VanillaLabels {
  close: string;
  dismiss: string;
  delete: string;
  increase: string;
  decrease: string;
  mute: string;
  muteShort: string;
  solo: string;
  soloShort: string;
  recordArm: string;
  recordArmShort: string;
  monitor: string;
  monitorShort: string;
}
/** Translations for elements made from now on. */
export function setLabels(next: Partial<VanillaLabels>): void;

export function checkbox(opts: {
  checked?: boolean;
  /** The dash state. */
  indeterminate?: boolean;
  text?: string | Node;
  id?: string;
  ariaLabel?: string;
  title?: string;
  disabled?: boolean;
  class?: string;
  onChange?: (checked: boolean) => void;
}): HTMLLabelElement & { input: HTMLInputElement; set(checked: boolean, indeterminate?: boolean): void; setDisabled(on: boolean): void };
/** Set `value` on the returned element to change the choice. */
export function select<T extends string = string>(opts: {
  options: readonly { value: T; label: string }[];
  value?: T;
  id?: string;
  ariaLabel?: string;
  title?: string;
  disabled?: boolean;
  class?: string;
  onChange?: (value: T) => void;
}): HTMLSelectElement & { setOptions(options: readonly { value: T; label: string }[]): void };
export function numericUpDown(opts: {
  value: number;
  min?: number;
  max?: number;
  /** Step of the arrows and buttons; typed values snap to it, counted from min. Default 1. */
  step?: number;
  /** false: only the arrows and buttons use the step; a typed value is kept, rounded to `decimals`. */
  snap?: boolean;
  /** Decimal places shown. Default 0. */
  decimals?: number;
  id?: string;
  ariaLabel?: string;
  title?: string;
  disabled?: boolean;
  class?: string;
  onChange?: (value: number) => void;
}): HTMLDivElement & {
  readonly value: number;
  input: HTMLInputElement;
  set(value: number): void;
  setRange(min?: number, max?: number): void;
  setDisabled(on: boolean): void;
};
export function fieldRow(opts: {
  label: string | Node;
  control: Node;
  /** Id of the control, so a click on the label focuses it. */
  for?: string;
  /** Text at the end, e.g. what a slider's position means. */
  value?: string;
  hint?: string | Node;
  /** For toolbars: as wide as its content, the label beside the control in every layout. */
  inline?: boolean;
  title?: string;
  class?: string;
}): HTMLDivElement & { setValue(text: string): void };
export function kbd(opts: { keys: string; conflict?: boolean; onRemove?: () => void; title?: string; class?: string }): HTMLElement;
export interface ListBoxItem<T extends string = string> {
  value: T;
  label: string;
  /** Short monospaced text before the label: a slot number, a key. */
  index?: string;
  /** Short monospaced text at the end. */
  meta?: string;
  /** Muted text. */
  dim?: boolean;
  disabled?: boolean;
}
export function listBox<T extends string = string>(opts: {
  items?: readonly ListBoxItem<T>[];
  value?: T | null;
  onSelect?: (value: T) => void;
  /** Enter or a double click. */
  onActivate?: (value: T) => void;
  onContextMenu?: (value: T, ev: MouseEvent) => void;
  /** Shown while there are no items. */
  empty?: string | Node;
  /** No frame and background: the list fills a panel. */
  plain?: boolean;
  id?: string;
  ariaLabel?: string;
  class?: string;
}): HTMLDivElement & { set(value: T | null): void; setItems(items: readonly ListBoxItem<T>[]): void };
export function subTabs<T extends string>(opts: {
  tabs: readonly { id: T; label: string; icon?: string; count?: number; title?: string }[];
  activeTab: T;
  onSwitch: (id: T) => void;
  right?: HTMLElement[];
  ariaLabel?: string;
  class?: string;
}): HTMLDivElement & { set(id: T): void };

/** Collapsible section (`.sw-fold`). */
export function fold(opts: {
  title: string | Node;
  /** Default true. */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  actions?: HTMLElement[];
  class?: string;
}): { root: HTMLElement; body: HTMLDivElement; isOpen(): boolean; set(open: boolean): void };

export interface MenuItem {
  label: string;
  action: () => void;
  shortcut?: string;
  disabled?: boolean;
  /** Makes the item a check item. */
  checked?: boolean;
  /** With `checked`: one of a set, of which only one is on (role menuitemradio). */
  radio?: boolean;
  /** Bootstrap Icons name; a set `checked` shows its mark there instead. */
  icon?: string;
  danger?: boolean;
  /** Line above the item. */
  separator?: boolean;
}
export function contextMenu(
  opts: {
    items: readonly (MenuItem | "separator")[];
    onClose?: () => void;
    ariaLabel?: string;
    class?: string;
  } & ({ x: number; y: number; anchor?: undefined } | { /** Opens under this element. */ anchor: HTMLElement; x?: undefined; y?: undefined }),
): HTMLDivElement & { close(): void };
/** `.daw-menubar` (pro layer). */
export function menuBar(opts: {
  /** `items` may be a function, called each time the menu opens. */
  menus: readonly { label: string; items: readonly (MenuItem | "separator")[] | (() => readonly (MenuItem | "separator")[]) }[];
  brand?: string | Node;
  right?: HTMLElement[];
  ariaLabel?: string;
  class?: string;
}): HTMLDivElement & { close(): void };
/**
 * One drop-down `.daw-menu` (pro layer) for a menu bar the page already has; append it to the `.daw-menubar` or a group
 * in it. Escape, a click outside and Tab close it; the arrows and first letters move in it.
 */
export function barMenu(opts: {
  label: string;
  /** A function is called each time the menu opens, so check marks are current. */
  items: readonly (MenuItem | "separator")[] | (() => readonly (MenuItem | "separator")[]);
  title?: string;
  disabled?: boolean;
  /** Stay open after a choice (check items). */
  keepOpen?: boolean;
  class?: string;
}): HTMLDivElement & {
  /** Its button in the bar: set `textContent`, `title`, `disabled` here. */
  readonly button: HTMLButtonElement;
  isOpen(): boolean;
  /** Builds the items again if the menu is open. */
  refresh(): void;
  close(): void;
};
export function modal(opts: {
  title?: string | Node;
  body?: string | Node | (string | Node)[];
  footer?: Node | Node[];
  /** Window width in px on desktop. */
  width?: number;
  /** Keep the centred window in touch density. */
  floating?: boolean;
  /** On phones a bottom sheet; pull the header down to close. */
  sheet?: boolean;
  /** Asked before Escape, the close button or a click beside the dialog closes it. */
  canClose?: () => boolean;
  onClose?: () => void;
  id?: string;
  ariaLabel?: string;
  class?: string;
}): { root: HTMLDivElement; window: HTMLDivElement; body: HTMLDivElement; footer: HTMLDivElement; close(): void };
export function toast(opts: {
  text: string | Node;
  tone?: "info" | "ok" | "warn" | "error";
  icon?: string;
  actions?: HTMLElement[];
  /** Milliseconds until it goes; 0 keeps it. Default 4000, 9000 for errors. */
  timeout?: number;
  onDismiss?: () => void;
}): HTMLDivElement & { dismiss(): void };
export interface LevelMeterState {
  /** 0..1 */
  level?: number;
  peak?: number;
  clipped?: boolean;
  readout?: string;
}
/** `.daw-meter` (pro layer). `set()` is cheap enough for every frame. */
export function levelMeter(
  opts?: LevelMeterState & {
    orientation?: "vertical" | "horizontal";
    warnAt?: number;
    hotAt?: number;
    clipAt?: number;
    gradient?: boolean;
    label?: string;
    /** Hide it from assistive technology. */
    decorative?: boolean;
    ariaLabel?: string;
    class?: string;
  },
): HTMLDivElement & { set(state: LevelMeterState): void };
/** `.daw-toggle` (pro layer). */
export function trackToggle(opts: {
  kind: "mute" | "solo" | "arm" | "monitor";
  pressed?: boolean;
  onChange?: (pressed: boolean, ev: MouseEvent) => void;
  /** Text on the face. Default M / S / R / I. */
  label?: string;
  ariaLabel?: string;
  title?: string;
  disabled?: boolean;
  id?: string;
  class?: string;
}): HTMLButtonElement & { set(pressed: boolean): void };
/** `.daw-piano` (pro layer). Notes are MIDI numbers; 60 is middle C. */
export function pianoKeys(opts: {
  low: number;
  high: number;
  pressed?: readonly number[];
  /** Note with a ring. */
  root?: number;
  onKey?: (note: number, ev: MouseEvent) => void;
  noteName?: (note: number) => string;
  keyLabel?: (note: number) => string | undefined;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
  class?: string;
}): HTMLDivElement & { set(state: { pressed?: readonly number[]; root?: number | null }): void };
/** Name and value pairs in two columns (`<dl class="sw-facts">`). */
export function factList(opts?: {
  items?: readonly (readonly [name: string, value: string | Node])[];
  id?: string;
  ariaLabel?: string;
  class?: string;
}): HTMLDListElement & { setItems(items: readonly (readonly [name: string, value: string | Node])[]): void };
/** `.daw-splitter` (pro layer): resize handle between two panes. The app owns the size. */
export function splitter(opts: {
  /** A vertical bar between side-by-side panes (resizes a width); else a horizontal bar (resizes a height). */
  vertical?: boolean;
  /** The pane's size now, px; read when a drag or key press starts. */
  size: () => number;
  min: number;
  max: number | (() => number);
  /** The pane is after the bar (right of it, below it): it grows when the pointer moves left or up. */
  before?: boolean;
  /** Size a double click restores. */
  defaultSize?: number;
  onInput: (size: number) => void;
  /** The final size, once, after a drag or a key press that changed it. */
  onCommit?: (size: number) => void;
  title?: string;
  ariaLabel: string;
  class?: string;
}): HTMLDivElement;
