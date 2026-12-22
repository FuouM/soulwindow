/**
 * WinForms form controls on native inputs: Checkbox (`.sw-check`), RadioGroup (`.sw-radio-group`
 * of `.sw-radio`) and NumericUpDown (`.sw-spin`). The markup is the CSS contract, so apps on other
 * frameworks can write it by hand and get the same controls.
 */
import { createEffect, createSignal, createUniqueId, For, onCleanup } from "solid-js";
import type { JSX } from "@solidjs/web";
import { label } from "./labels";

export interface CheckboxProps {
  id?: string;
  /** Extra classes on the `<label class="sw-check">`. */
  class?: string;
  checked: boolean;
  /** The dash state ("some of them"); wins over checked while true. */
  indeterminate?: boolean;
  disabled?: boolean;
  /** Text after the box. Without it give an aria-label. */
  text?: JSX.Element;
  title?: string;
  "aria-label"?: string;
  /** Called with the new value; the box shows `checked` until the parent passes it back. */
  onChange?: (checked: boolean) => void;
}

/** Check box: `<label class="sw-check"><input type="checkbox" class="sw-check-input"><span class="sw-check-text">`. */
export function Checkbox(props: CheckboxProps) {
  let input: HTMLInputElement | undefined;
  // indeterminate is a DOM property, not an attribute.
  createEffect(
    () => !!props.indeterminate,
    (indeterminate) => {
      if (input) input.indeterminate = indeterminate;
    },
  );

  return (
    <label class={["sw-check", props.class, { "is-disabled": !!props.disabled }]} title={props.title}>
      <input
        ref={(el) => (input = el)}
        type="checkbox"
        class="sw-check-input"
        id={props.id}
        checked={props.checked}
        disabled={props.disabled}
        aria-label={props["aria-label"]}
        onChange={(ev) => {
          const el = ev.currentTarget;
          const next = el.checked;
          // Controlled: put the box back as the props say; it follows once the parent passes the
          // new value (a parent that ignores the change keeps it as it was).
          el.checked = props.checked;
          el.indeterminate = !!props.indeterminate;
          props.onChange?.(next);
        }}
      />
      {props.text !== undefined && <span class="sw-check-text">{props.text}</span>}
    </label>
  );
}

export interface RadioOption<T extends string = string> {
  value: T;
  text: string;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string = string> {
  id?: string;
  class?: string;
  value: T;
  options: readonly RadioOption<T>[];
  /** Shared input name; one is generated when left out. Arrow keys move within a name. */
  name?: string;
  /** Lay the options out in a wrapping row instead of a column. */
  row?: boolean;
  /** Disables every option. */
  disabled?: boolean;
  "aria-label"?: string;
  onChange?: (value: T) => void;
}

/** Radio buttons: `<div class="sw-radio-group" role="radiogroup">` of `<label class="sw-radio">`. */
export function RadioGroup<T extends string = string>(props: RadioGroupProps<T>) {
  let group: HTMLDivElement | undefined;
  const autoName = `sw-radio-${createUniqueId()}`;
  const pick = (value: T) => {
    // Controlled, as in Checkbox: show props.value until the parent passes the new one.
    group?.querySelectorAll<HTMLInputElement>(".sw-radio-input").forEach((el) => (el.checked = el.value === props.value));
    props.onChange?.(value);
  };

  return (
    <div
      ref={(el) => (group = el)}
      id={props.id}
      class={["sw-radio-group", props.class, { "sw-radio-group--row": !!props.row }]}
      role="radiogroup"
      aria-label={props["aria-label"]}
    >
      <For each={props.options}>
        {(opt) => (
          <label class={["sw-radio", { "is-disabled": !!(props.disabled || opt.disabled) }]}>
            <input
              type="radio"
              class="sw-radio-input"
              name={props.name ?? autoName}
              value={opt.value}
              checked={props.value === opt.value}
              disabled={props.disabled || opt.disabled}
              onChange={() => pick(opt.value)}
            />
            <span class="sw-radio-text">{opt.text}</span>
          </label>
        )}
      </For>
    </div>
  );
}

export interface NumericUpDownProps {
  id?: string;
  /** Extra classes on the `.sw-spin` box (set its width here). */
  class?: string;
  value: number;
  min?: number;
  max?: number;
  /** Step of the arrows and buttons; typed values snap to it, counted from min. Default 1. */
  step?: number;
  /** false: only the arrows and buttons use the step; a typed value is kept, rounded to `decimals`. */
  snap?: boolean;
  /** Decimal places shown. Default 0. */
  decimals?: number;
  disabled?: boolean;
  title?: string;
  "aria-label"?: string;
  onChange?: (value: number) => void;
}

/** Holding a button: first repeat after this many ms, then one step every REPEAT_MS. */
const REPEAT_DELAY_MS = 400;
const REPEAT_MS = 60;
/** Keys that step, and how many steps. */
const KEY_STEPS = new Map<string, number>([
  ["ArrowUp", 1],
  ["ArrowDown", -1],
  ["PageUp", 10],
  ["PageDown", -10],
]);

/** Decimal places of a number as written (0.25 → 2, 1e-7 → 7). */
function places(n: number): number {
  const s = String(n);
  const exp = s.indexOf("e-");
  if (exp >= 0) return Number(s.slice(exp + 2)) + places(Number(s.slice(0, exp)));
  const dot = s.indexOf(".");
  return dot < 0 ? 0 : s.length - dot - 1;
}

/**
 * WinForms NumericUpDown: a text box with stacked up / down buttons (`.sw-spin`). Typing commits on
 * Enter or blur (clamped and snapped to the step), Escape puts the value back. ArrowUp / ArrowDown
 * step, PageUp / PageDown step ten times; the buttons repeat while held.
 */
export function NumericUpDown(props: NumericUpDownProps) {
  const step = () => (props.step !== undefined && props.step > 0 ? props.step : 1);
  const format = (v: number) => v.toFixed(Math.max(0, props.decimals ?? 0));
  // What the box shows: follows `value`, and the typed text in between.
  const [text, setText] = createSignal(() => format(props.value));
  const dirty = () => text() !== format(props.value);

  const parse = (s: string) => {
    const t = s.trim().replace(",", ".");
    const n = t === "" ? NaN : Number(t);
    return Number.isFinite(n) ? n : undefined;
  };
  /** Snapped to the step (counted from min) unless `snap` is false, clamped, and rid of float noise. */
  const normalize = (v: number) => {
    const min = props.min ?? -Infinity;
    const max = props.max ?? Infinity;
    const base = Number.isFinite(min) ? min : 0;
    let n = props.snap === false ? v : base + Math.round((v - base) / step()) * step();
    n = Math.min(max, Math.max(min, n));
    const digits = Math.min(15, Math.max(props.decimals ?? 0, places(step()), Number.isFinite(min) ? places(min) : 0));
    return Number(n.toFixed(digits));
  };
  /** Reports a new value; the text then follows `value` once the parent passes it back. */
  const emit = (next: number) => {
    if (next !== props.value) props.onChange?.(next);
    else setText(format(next)); // "5.0" typed over 5: tidy the text
  };

  const commit = () => {
    if (!dirty()) return;
    const typed = parse(text());
    if (typed === undefined) setText(format(props.value));
    else emit(normalize(typed));
  };
  /** Steps `times` steps from the typed value (if any) or the current one; false when nothing moved. */
  const stepBy = (times: number) => {
    if (props.disabled) return false;
    const from = (dirty() ? parse(text()) : undefined) ?? props.value;
    const next = normalize(from + times * step());
    emit(next);
    return next !== from;
  };

  // Auto-repeat while a button is held.
  let delay: ReturnType<typeof setTimeout> | undefined;
  let repeat: ReturnType<typeof setInterval> | undefined;
  const stopRepeat = () => {
    clearTimeout(delay);
    clearInterval(repeat);
    delay = repeat = undefined;
    window.removeEventListener("pointerup", stopRepeat);
    window.removeEventListener("pointercancel", stopRepeat);
    window.removeEventListener("blur", stopRepeat);
  };
  onCleanup(stopRepeat);
  const startRepeat = (ev: PointerEvent, dir: 1 | -1) => {
    if (ev.button !== 0 || props.disabled) return;
    ev.preventDefault(); // keep focus where it is (no keyboard popping up on phones)
    stopRepeat();
    if (!stepBy(dir)) return;
    // A safety net: the pointer may be released outside the button.
    window.addEventListener("pointerup", stopRepeat);
    window.addEventListener("pointercancel", stopRepeat);
    window.addEventListener("blur", stopRepeat);
    delay = setTimeout(() => {
      repeat = setInterval(() => {
        if (!stepBy(dir)) stopRepeat();
      }, REPEAT_MS);
    }, REPEAT_DELAY_MS);
  };

  const spinButton = (dir: 1 | -1) => (
    <button
      type="button"
      class={`sw-spin-btn ${dir > 0 ? "sw-spin-up" : "sw-spin-down"}`}
      tabindex={-1}
      aria-label={label(dir > 0 ? "increase" : "decrease")}
      disabled={props.disabled}
      onPointerDown={(ev) => startRepeat(ev, dir)}
      onPointerUp={stopRepeat}
      onPointerLeave={stopRepeat}
      onPointerCancel={stopRepeat}
      onMouseDown={(ev) => ev.preventDefault()}
      onClick={(ev) => {
        // Pointer clicks already stepped on pointerdown; a click with no pointer (assistive tech) steps here.
        if (ev.detail === 0) stepBy(dir);
      }}
    />
  );

  return (
    <div class={["sw-spin", props.class, { "is-disabled": !!props.disabled }]} title={props.title}>
      <input
        id={props.id}
        type="text"
        class="input-field sw-spin-input"
        inputmode="decimal"
        autocomplete="off"
        role="spinbutton"
        aria-label={props["aria-label"]}
        aria-valuenow={props.value}
        aria-valuemin={props.min}
        aria-valuemax={props.max}
        disabled={props.disabled}
        value={text()}
        onInput={(ev) => setText(ev.currentTarget.value)}
        onBlur={commit}
        onKeyDown={(ev) => {
          if (ev.isComposing) return;
          const times = KEY_STEPS.get(ev.key);
          if (times !== undefined) {
            ev.preventDefault();
            stepBy(times);
          } else if (ev.key === "Enter") {
            ev.preventDefault();
            commit();
          } else if (ev.key === "Escape" && dirty()) {
            // Only an edit is undone here; a second Escape reaches the dialog around it.
            ev.preventDefault();
            ev.stopPropagation();
            setText(format(props.value));
          }
        }}
      />
      <span class="sw-spin-btns">
        {spinButton(1)}
        {spinButton(-1)}
      </span>
    </div>
  );
}
