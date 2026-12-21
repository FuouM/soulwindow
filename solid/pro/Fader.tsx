/** Linear channel fader for `.daw-fader` (pro layer). Vertical by default; pass
 * orientation="horizontal" for a horizontal slider. Supports pointer drag (Shift for fine),
 * wheel, keyboard stepping, double-click reset, and onChange / onCommit (matching Knob). */
import { createSignal, For, onSettled, Show } from "solid-js";
import { isTouch } from "../labels";

export interface FaderMark {
  value: number;
  label: string;
  unity?: boolean;
}

export interface FaderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  orientation?: "vertical" | "horizontal";
  marks?: FaderMark[];
  onChange?: (value: number) => void;
  onCommit?: (value: number) => void;
  format?: (value: number) => string;
  disabled?: boolean;
  id?: string;
  class?: string;
  title?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const WHEEL_COMMIT_MS = 300;
const WHEEL_PX_PER_STEP = 100;

function places(n: number): number {
  const s = String(n);
  const exp = s.indexOf("e-");
  if (exp >= 0) return Number(s.slice(exp + 2)) + places(Number(s.slice(0, exp)));
  const dot = s.indexOf(".");
  return dot < 0 ? 0 : s.length - dot - 1;
}

export function Fader(props: FaderProps) {
  let el!: HTMLDivElement;
  const [dragging, setDragging] = createSignal(false);
  const lo = () => props.min ?? 0;
  const hi = () => props.max ?? 1;
  const range = () => hi() - lo();
  const horiz = () => props.orientation === "horizontal";
  const inert = () => !!props.disabled || !(range() > 0);
  const keyStep = () => (props.step !== undefined && props.step > 0 ? props.step : range() / 100);
  const clampValue = (v: number) => Math.min(hi(), Math.max(lo(), v));
  const posOf = (v: number) => (range() > 0 ? (clampValue(v) - lo()) / range() : 0);
  const normalize = (v: number) => {
    const step = props.step;
    if (step === undefined || !(step > 0)) return Number(clampValue(v).toPrecision(12));
    const n = clampValue(lo() + Math.round((clampValue(v) - lo()) / step) * step);
    return Number(n.toFixed(Math.min(15, Math.max(places(step), places(lo())))));
  };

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

  let dragValue = 0;
  let lastCoord = 0;
  let wheelValue: number | undefined;
  let wheelTimer: ReturnType<typeof setTimeout> | undefined;
  const endWheel = () => {
    clearTimeout(wheelTimer);
    wheelTimer = undefined;
    wheelValue = undefined;
    commit();
  };
  const endDrag = () => {
    setDragging(false);
    commit();
  };

  onSettled(() => {
    const onWheel = (ev: WheelEvent) => {
      if (inert()) return;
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

  const slider = (
    <div
      ref={el}
      id={props.id}
      class={["daw-fader", { "daw-fader--horizontal": horiz(), "is-dragging": dragging() }, props.marks?.length ? undefined : props.class]}
      style={{ "--daw-fader-pos": posOf(props.value).toFixed(4) }}
      role="slider"
      tabindex={inert() ? -1 : 0}
      title={isTouch() ? undefined : props.title}
      aria-label={props["aria-label"]}
      aria-labelledby={props["aria-labelledby"]}
      aria-orientation={horiz() ? "horizontal" : "vertical"}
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
        lastCoord = horiz() ? ev.clientX : ev.clientY;
      }}
      onPointerMove={(ev) => {
        if (inert() || !el.hasPointerCapture(ev.pointerId)) return;
        const rect = el.getBoundingClientRect();
        const span = Math.max(1, horiz() ? rect.width : rect.height);
        const coord = horiz() ? ev.clientX : ev.clientY;
        const delta = horiz() ? coord - lastCoord : lastCoord - coord;
        lastCoord = coord;
        if (delta === 0) return;
        dragValue = clampValue(dragValue + (delta / span) * range() * (ev.shiftKey ? 0.1 : 1));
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
        let next: number | undefined;
        const mult = ev.shiftKey ? 10 : 1;
        if (ev.key === "ArrowUp" || ev.key === "ArrowRight") next = props.value + keyStep() * mult;
        else if (ev.key === "ArrowDown" || ev.key === "ArrowLeft") next = props.value - keyStep() * mult;
        else if (ev.key === "PageUp") next = props.value + keyStep() * 10;
        else if (ev.key === "PageDown") next = props.value - keyStep() * 10;
        else if (ev.key === "Home") next = lo();
        else if (ev.key === "End") next = hi();
        else return;
        begin();
        emit(next);
        ev.preventDefault();
        ev.stopPropagation();
      }}
      onKeyUp={(ev) => {
        if (["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "PageUp", "PageDown", "Home", "End"].includes(ev.key)) commit();
      }}
      onBlur={() => {
        if (!dragging()) commit();
      }}
    >
      <span class="daw-fader-track">
        <span class="daw-fader-fill" />
      </span>
      <span class="daw-fader-cap">
        <span class="daw-fader-notch" />
      </span>
    </div>
  );

  return (
    <Show when={props.marks?.length} fallback={slider}>
      <div class={["daw-fader-wrap", { "daw-fader-wrap--horizontal": horiz() }, props.class]}>
        {slider}
        <div class="daw-fader-marks" aria-hidden="true">
          <For each={props.marks}>
            {(m) => (
              <span class={["daw-fader-mark", { "daw-fader-mark--unity": !!m.unity }]} style={{ "--daw-fader-mark": posOf(m.value).toFixed(4) }}>
                {m.label}
              </span>
            )}
          </For>
        </div>
      </div>
    </Show>
  );
}
