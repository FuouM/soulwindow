/** Floating context menu (`.sw-menu`): viewport-clamped, Escape / outside dismissal, arrow navigation. */
import { createEffect, For, onSettled, Show } from "solid-js";
import { Icon } from "./Icon";
import { ariaBool } from "./aria";

export interface ContextMenuItem {
  label: string;
  action: () => void;
  shortcut?: string;
  disabled?: boolean;
  checked?: boolean;
  separator?: boolean;
}

export interface ContextMenuProps {
  /** Screen X coordinate in CSS pixels. */
  x: number;
  /** Screen Y coordinate in CSS pixels. */
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
  "aria-label"?: string;
  class?: string;
}

export function ContextMenu(props: ContextMenuProps) {
  let menuEl: HTMLDivElement | undefined;

  const clampPosition = () => {
    if (!menuEl) return;
    const w = menuEl.offsetWidth;
    const h = menuEl.offsetHeight;
    const maxX = Math.max(5, window.innerWidth - w - 5);
    const maxY = Math.max(5, window.innerHeight - h - 5);
    menuEl.style.left = `${Math.min(maxX, Math.max(5, props.x))}px`;
    menuEl.style.top = `${Math.min(maxY, Math.max(5, props.y))}px`;
  };

  createEffect(
    () => [props.x, props.y, props.items.length],
    () => clampPosition(),
  );

  onSettled(() => {
    clampPosition();
    menuEl?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    const onPointerDown = (ev: PointerEvent) => {
      if (menuEl && !menuEl.contains(ev.target as Node)) props.onClose();
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        props.onClose();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  });

  const handleKeyDown = (ev: KeyboardEvent) => {
    if (!menuEl) return;
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(ev.key)) return;
    ev.preventDefault();
    const buttons = [...menuEl.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    if (!buttons.length) return;
    const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    let next = 0;
    if (ev.key === "Home") next = 0;
    else if (ev.key === "End") next = buttons.length - 1;
    else if (ev.key === "ArrowDown") next = (idx + 1) % buttons.length;
    else next = (idx - 1 + buttons.length) % buttons.length;
    buttons[next]?.focus();
  };

  return (
    <div
      ref={menuEl}
      class={`sw-menu${props.class ? ` ${props.class}` : ""}`}
      role="menu"
      aria-label={props["aria-label"]}
      style={{ left: `${props.x}px`, top: `${props.y}px` }}
      onKeyDown={handleKeyDown}
    >
      <For each={props.items}>
        {(item) => (
          <>
            <Show when={item.separator}>
              <div class="sw-menu-sep" role="separator" />
            </Show>
            <button
              type="button"
              role="menuitem"
              class="sw-menu-item"
              disabled={item.disabled}
              aria-checked={item.checked !== undefined ? ariaBool(item.checked) : undefined}
              onClick={() => {
                props.onClose();
                item.action();
              }}
            >
              <span class="sw-menu-check">
                <Show when={item.checked}>
                  <Icon name="check2" />
                </Show>
              </span>
              <span class="sw-menu-label">{item.label}</span>
              <Show when={item.shortcut}>
                <span class="sw-menu-shortcut">{item.shortcut}</span>
              </Show>
            </button>
          </>
        )}
      </For>
    </div>
  );
}
