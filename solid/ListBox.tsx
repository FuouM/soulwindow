/**
 * WinForms ListBox (`.sw-list`): one selection, for lists too plain for TreeView and too dense for ListItem.
 * The list has the focus, not its rows: arrows, Page Up / Down, Home and End select, Enter or a double click
 * activates. Other keys pass through, so an app's shortcuts work while a list has the focus.
 */
import { createEffect, createUniqueId, For, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { nextListRow } from "soulwindow/runtime";
import { ariaBool } from "./aria";

export interface ListBoxItem<T extends string = string> {
  value: T;
  label: string;
  /** Short monospaced text before the label: a slot number, a key. */
  index?: string;
  /** Short monospaced text at the end: a size, a count. */
  meta?: string;
  /** Muted text: an empty slot, an unused entry. */
  dim?: boolean;
  disabled?: boolean;
}

export interface ListBoxProps<T extends string = string> {
  items: readonly ListBoxItem<T>[];
  value: T | null;
  onSelect: (value: T) => void;
  /** Enter or a double click. */
  onActivate?: (value: T) => void;
  onContextMenu?: (value: T, ev: MouseEvent) => void;
  /** Shown while there are no items. */
  empty?: JSX.Element;
  /** No frame and background: the list fills a panel. */
  plain?: boolean;
  id?: string;
  class?: string;
  style?: string | JSX.CSSProperties;
  "aria-label"?: string;
}

export function ListBox<T extends string = string>(props: ListBoxProps<T>) {
  let list: HTMLDivElement | undefined;
  const uid = createUniqueId();
  const index = () => props.items.findIndex((it) => it.value === props.value);
  const rowId = (i: number) => `${uid}-${i}`;

  createEffect(
    () => [index(), props.items.length] as const,
    ([i]) => {
      if (list && i >= 0) scrollToRow(list, list.querySelectorAll<HTMLElement>(".sw-list-item")[i]);
    },
  );

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.ctrlKey || ev.altKey || ev.metaKey || !list) return;
    const current = index();
    if (ev.key === "Enter") {
      const it = props.items[current];
      if (!it || it.disabled || !props.onActivate) return;
      ev.preventDefault();
      props.onActivate(it.value);
      return;
    }
    const row = list.querySelector<HTMLElement>(".sw-list-item");
    const page = Math.max(1, Math.floor(list.clientHeight / (row?.offsetHeight || 1)) - 1);
    const next = nextListRow(ev.key, props.items, current, page);
    if (next === undefined) return;
    ev.preventDefault();
    if (next >= 0 && next !== current) props.onSelect(props.items[next]!.value);
  };

  return (
    <div
      ref={(el) => (list = el)}
      id={props.id}
      class={["sw-list", props.class, { "sw-list--plain": !!props.plain }]}
      style={props.style}
      role="listbox"
      tabindex={0}
      aria-label={props["aria-label"]}
      aria-activedescendant={index() >= 0 ? rowId(index()) : undefined}
      onKeyDown={onKeyDown}
    >
      <Show when={props.items.length === 0 && props.empty !== undefined}>
        <div class="sw-list-empty">{props.empty}</div>
      </Show>
      <For each={props.items}>
        {(it, i) => (
          <div
            id={rowId(i())}
            class={["sw-list-item", { "is-selected": it.value === props.value, "is-dim": !!it.dim }]}
            role="option"
            aria-selected={ariaBool(it.value === props.value)}
            aria-disabled={it.disabled ? "true" : undefined}
            onClick={() => !it.disabled && it.value !== props.value && props.onSelect(it.value)}
            onDblClick={() => !it.disabled && props.onActivate?.(it.value)}
            onContextMenu={(ev) => !it.disabled && props.onContextMenu?.(it.value, ev)}
          >
            <Show when={it.index !== undefined}>
              <span class="sw-list-index">{it.index}</span>
            </Show>
            <span class="sw-list-label">{it.label}</span>
            <Show when={it.meta !== undefined}>
              <span class="sw-list-meta">{it.meta}</span>
            </Show>
          </div>
        )}
      </For>
    </div>
  );
}

/** Scrolls the list, and nothing around it, so that the row is in view. */
function scrollToRow(list: HTMLElement, row: HTMLElement | undefined) {
  if (!row) return;
  const top = row.offsetTop;
  const bottom = top + row.offsetHeight;
  if (top < list.scrollTop) list.scrollTop = top;
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
}
