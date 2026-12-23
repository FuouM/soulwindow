/**
 * Resize handle between two panes (`.daw-splitter`, pro layer). The app owns the size: `onInput` follows the pointer
 * or the arrow keys, clamped to `min`..`max`, and `onCommit` gets the final size once, to save it. A double click
 * goes back to `defaultSize`.
 */
import { createSignal } from "solid-js";
import { clampSize, splitterKeySize } from "soulwindow/runtime";

export interface SplitterProps {
  /** A vertical bar between side-by-side panes (resizes a width); else a horizontal bar (resizes a height). */
  vertical?: boolean;
  /** The pane's size now, px. */
  size: number;
  min: number;
  /** Largest size, px. A function is read when a drag or key press starts, for a limit that depends on the window. */
  max: number | (() => number);
  /** The pane is after the bar (right of it, below it): it grows when the pointer moves left or up. */
  before?: boolean;
  /** Size a double click restores. */
  defaultSize?: number;
  onInput: (size: number) => void;
  onCommit?: (size: number) => void;
  title?: string;
  class?: string;
  "aria-label": string;
}

export function Splitter(props: SplitterProps) {
  // The signal only styles the bar; the handlers read `active` (a Solid 2 signal read lags its write until the flush,
  // so the first moves of a fast drag would see the old value).
  const [dragging, setDragging] = createSignal(false);
  let active = false;
  let start = 0;
  let from = 0;
  let max = 0;
  let last = 0;
  const maxNow = () => (typeof props.max === "function" ? props.max() : props.max);
  const pos = (ev: PointerEvent) => (props.vertical ? ev.clientX : ev.clientY);
  const finish = () => {
    if (!active) return;
    active = false;
    setDragging(false);
    if (last !== from) props.onCommit?.(last);
  };
  const jump = (size: number) => {
    if (size === props.size) return;
    props.onInput(size);
    props.onCommit?.(size);
  };

  return (
    <div
      class={["daw-splitter", props.class, { "daw-splitter--v": !!props.vertical, "is-dragging": dragging() }]}
      role="separator"
      tabindex={0}
      title={props.title}
      aria-label={props["aria-label"]}
      aria-orientation={props.vertical ? "vertical" : "horizontal"}
      aria-valuemin={props.min}
      aria-valuemax={Math.round(Math.max(props.min, props.size, maxNow()))}
      aria-valuenow={Math.round(props.size)}
      onPointerDown={(ev) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        ev.currentTarget.setPointerCapture(ev.pointerId);
        start = pos(ev);
        from = last = props.size;
        max = maxNow();
        active = true;
        setDragging(true);
      }}
      onPointerMove={(ev) => {
        if (!active) return;
        const delta = pos(ev) - start;
        const size = clampSize(from + (props.before ? -delta : delta), props.min, max);
        if (size === last) return;
        last = size;
        props.onInput(size);
      }}
      onPointerUp={finish}
      onLostPointerCapture={finish}
      onDblClick={() => props.defaultSize !== undefined && jump(clampSize(props.defaultSize, props.min, maxNow()))}
      onKeyDown={(ev) => {
        if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
        const o = { vertical: props.vertical, before: props.before, size: props.size, min: props.min, max: maxNow() };
        const size = splitterKeySize(ev.key, ev.shiftKey, o);
        if (size === undefined) return;
        ev.preventDefault();
        ev.stopPropagation(); // the arrows are often shortcuts of the page too
        jump(size);
      }}
    />
  );
}
