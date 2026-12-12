/** Rotary knob for `.daw-knob` (pro layer): a value between min and max drawn as a pointer angle
 * (-135° at min, 135° at max) inside a value arc. Drag up / down to turn it (hold Shift for ten
 * times finer), turn the wheel over it, or use the keys: arrows step, Page Up / Page Down ten
 * steps, Home / End jump to the ends. A double-click puts it back to defaultValue.
 * onChange reports every change; onCommit reports the value a gesture ended on (pointer released,
 * step key released, wheel at rest, double-click), once, so an app can make one undo step of it. */
import { createSignal, onSettled } from "solid-js";
import { isTouch } from "../labels";

export interface KnobProps {
  /** Current value, min..max. */
  value: number;
  /** Default 0. */
  min?: number;
  /** Default 1. */
  max?: number;
  /** Values snap to this, counted from min. Without it a drag is continuous and the keys and the
   * wheel move a hundredth of the range. */
  step?: number;
  /** Where a double-click puts the knob. Default min. */
  defaultValue?: number;
  /** Where the arc starts. Default min; a pan knob passes its centre (0) and fills both ways. */
  origin?: number;
  /** Pixels of vertical drag for the whole range. Default 200. */
  dragRange?: number;
  /** Every change while dragging, stepping or turning the wheel. */
  onChange?: (value: number) => void;
  /** The value a gesture ended on, when it differs from where the gesture started. */
  onCommit?: (value: number) => void;
  /** Screen-reader value, e.g. (v) => `${v.toFixed(1)} dB`. */
  format?: (value: number) => string;
  disabled?: boolean;
  id?: string;
  class?: string;
  title?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** Keys that step, and how many steps. */
const KEY_STEPS = new Map<string, number>([
  ["ArrowUp", 1],
  ["ArrowRight", 1],
  ["ArrowDown", -1],
  ["ArrowLeft", -1],
  ["PageUp", 10],
  ["PageDown", -10],
]);
/** The wheel gesture ends (and commits) after this long without a wheel event. */
const WHEEL_COMMIT_MS = 300;
/** Wheel pixels for one step (a mouse notch is about 100px; trackpads send many small deltas). */
const WHEEL_PX_PER_STEP = 100;
/** Half the sweep: the pointer turns from -SWEEP to +SWEEP degrees. */
const SWEEP = 135;

/** Decimal places of a number as written (0.25 → 2, 1e-7 → 7). */
function places(n: number): number {
  const s = String(n);
  const exp = s.indexOf("e-");
  if (exp >= 0) return Number(s.slice(exp + 2)) + places(Number(s.slice(0, exp)));
  const dot = s.indexOf(".");
  return dot < 0 ? 0 : s.length - dot - 1;
}

export function Knob(props: KnobProps) {
  let el!: HTMLDivElement;
  const [dragging, setDragging] = createSignal(false);
  const lo = () => props.min ?? 0;
  const hi = () => props.max ?? 1;
  const range = () => hi() - lo();
  const inert = () => !!props.disabled || !(range() > 0);
  const keyStep = () => (props.step !== undefined && props.step > 0 ? props.step : range() / 100);
  const clampValue = (v: number) => Math.min(hi(), Math.max(lo(), v));
  /** Clamped, snapped to the step (counted from min) and rid of float noise. */
  const normalize = (v: number) => {
    const step = props.step;
    if (step === undefined || !(step > 0)) return Number(clampValue(v).toPrecision(12));
    const n = clampValue(lo() + Math.round((clampValue(v) - lo()) / step) * step);
    return Number(n.toFixed(Math.min(15, Math.max(places(step), places(lo())))));
  };
  const angleOf = (v: number) => (range() > 0 ? -SWEEP + (2 * SWEEP * (clampValue(v) - lo())) / range() : -SWEEP);

  // One gesture (a drag, a held key, a run of wheel events): where it started and the last value
  // reported, so onCommit fires once at the end, before the parent has passed the value back.
  let gestureFrom: number | undefined;
  let latest = 0;
  const begin = () => {
    if (gestureFrom !== undefined) return;
    gestureFrom = props.value;
    latest = props.value;
  };
  const commit = () => {
    if (gestureFrom === undefined) return;
    const from = gestureFrom;
    gestureFrom = undefined;
    if (latest !== from) props.onCommit?.(latest);
  };
  const emit = (v: number) => {
    const next = normalize(v);
    latest = next;
    if (next !== props.value) props.onChange?.(next);
  };

  // Drags and the wheel add up unsnapped, so slow or fine movement still reaches the next step.
  let dragValue = 0;
  let lastY = 0;
  let wheelValue: number | undefined;
  let wheelTimer: ReturnType<typeof setTimeout> | undefined;
  const endWheel = () => {
    clearTimeout(wheelTimer);
    wheelTimer = undefined;
    wheelValue = undefined;
    commit();
  };
  /** Pointer released or cancelled, or capture lost without a pointerup (the element moved in the
   * DOM). Safe to run twice: the second commit finds no gesture. */
  const endDrag = () => {
    setDragging(false);
    commit();
  };

  // A wheel listener has to be non-passive to keep the page from scrolling, which the JSX prop can't say.
  onSettled(() => {
    const onWheel = (ev: WheelEvent) => {
      if (inert()) return;
      // Shift + wheel scrolls sideways on some systems, so take whichever axis moved.
      const d = ev.deltaY !== 0 ? ev.deltaY : ev.deltaX;
      if (d === 0) return;
      ev.preventDefault();
      const px = ev.deltaMode === 1 ? d * 33 : ev.deltaMode === 2 ? d * 300 : d;
      begin();
      wheelValue = clampValue((wheelValue ?? props.value) - (px / WHEEL_PX_PER_STEP) * keyStep() * (ev.shiftKey ? 0.1 : 1));
      emit(wheelValue);
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(endWheel, WHEEL_COMMIT_MS);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(wheelTimer);
    };
  });

  return (
    <div
      ref={el}
      id={props.id}
      class={["daw-knob", props.class, { "is-dragging": dragging() }]}
      style={{
        "--daw-knob-angle": angleOf(props.value).toFixed(2),
        "--daw-knob-origin": angleOf(props.origin ?? lo()).toFixed(2),
      }}
      role="slider"
      tabindex={inert() ? -1 : 0}
      title={isTouch() ? undefined : props.title}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-valuemin={lo()}
      aria-valuemax={hi()}
      aria-valuenow={props.value}
      aria-valuetext={props.format?.(props.value)}
      aria-disabled={inert() ? "true" : undefined}
      onPointerDown={(ev) => {
        if (inert() || ev.button !== 0) return;
        el.setPointerCapture(ev.pointerId);
        el.focus();
        setDragging(true);
        begin();
        dragValue = clampValue(props.value);
        lastY = ev.clientY;
      }}
      onPointerMove={(ev) => {
        if (inert() || !el.hasPointerCapture(ev.pointerId)) return;
        const dy = lastY - ev.clientY;
        lastY = ev.clientY;
        if (dy === 0) return;
        dragValue = clampValue(dragValue + (dy / (props.dragRange ?? 200)) * range() * (ev.shiftKey ? 0.1 : 1));
        emit(dragValue);
      }}
      onPointerUp={(ev) => {
        if (el.hasPointerCapture(ev.pointerId)) el.releasePointerCapture(ev.pointerId);
        endDrag();
      }}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onDblClick={() => {
        if (inert()) return;
        begin();
        emit(props.defaultValue ?? lo());
        commit();
      }}
      onKeyDown={(ev) => {
        if (inert()) return;
        const steps = KEY_STEPS.get(ev.key);
        if (steps !== undefined) {
          begin();
          emit(props.value + steps * keyStep());
        } else if (ev.key === "Home" || ev.key === "End") {
          begin();
          emit(ev.key === "Home" ? lo() : hi());
        } else return;
        ev.preventDefault();
        ev.stopPropagation();
      }}
      onKeyUp={(ev) => {
        if (KEY_STEPS.has(ev.key) || ev.key === "Home" || ev.key === "End") commit();
      }}
      onBlur={() => {
        // A key released elsewhere, or focus taken mid-gesture: end it here.
        if (!dragging()) commit();
      }}
    >
      <span class="daw-knob-face">
        <span class="daw-knob-pointer" />
      </span>
    </div>
  );
}
