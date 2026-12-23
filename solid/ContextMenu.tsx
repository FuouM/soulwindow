/**
 * Floating context menu (`.sw-menu`): viewport-clamped, Escape / outside dismissal, arrow keys and first letters.
 * Focus goes back to the opener on close. In the "mobile" layout it is a bottom action sheet.
 */
import { createEffect, For, onSettled, Show } from "solid-js";
import { nextMenuIndex } from "soulwindow/runtime";
import { Icon } from "./Icon";
import { ariaBool } from "./aria";

export interface ContextMenuItem {
  label: string;
  action: () => void;
  shortcut?: string;
  disabled?: boolean;
  /** Makes the item a check item (role menuitemcheckbox). */
  checked?: boolean;
  /** With `checked`: one of a set, of which only one is on (role menuitemradio). */
  radio?: boolean;
  /** Bootstrap Icons name without `bi-`, in the check column; a set `checked` shows its mark there instead. */
  icon?: string;
  /** Red text: deletes something. */
  danger?: boolean;
  /** Line above the item. */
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
  let backdrop: HTMLDivElement | undefined;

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
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    clampPosition();
    menuEl?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    const onPointerDown = (ev: PointerEvent) => {
      // The sheet's backdrop closes on click: closing on pointerdown would hand the tap to the page under it.
      if (menuEl && ev.target !== backdrop && !menuEl.contains(ev.target as Node)) props.onClose();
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
      // Unless the action (a dialog, a click elsewhere) already took the focus.
      const now = document.activeElement;
      if (opener?.isConnected && (!now || now === document.body || menuEl?.contains(now))) opener.focus();
    };
  });

  const handleKeyDown = (ev: KeyboardEvent) => {
    if (!menuEl) return;
    if (ev.ctrlKey || ev.altKey || ev.metaKey) return;
    const buttons = [...menuEl.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    const labels = buttons.map((b) => b.querySelector(".sw-menu-label")?.textContent ?? "");
    const next = nextMenuIndex(ev.key, labels, buttons.indexOf(document.activeElement as HTMLButtonElement));
    if (next < 0) return;
    ev.preventDefault();
    buttons[next]?.focus();
  };

  return (
    <>
      <div ref={backdrop} class="sw-menu-backdrop" onClick={() => props.onClose()} />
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
                role={item.checked === undefined ? "menuitem" : item.radio ? "menuitemradio" : "menuitemcheckbox"}
                class={`sw-menu-item${item.danger ? " sw-menu-item--danger" : ""}`}
                disabled={item.disabled}
                aria-checked={item.checked !== undefined ? ariaBool(item.checked) : undefined}
                onClick={() => {
                  props.onClose();
                  item.action();
                }}
              >
                <span class="sw-menu-check">
                  <Show when={item.checked} fallback={<Show when={item.icon}>{(name) => <Icon name={name()} />}</Show>}>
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
    </>
  );
}
