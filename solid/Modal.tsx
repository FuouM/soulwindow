/**
 * Dialog (`.ds-modal-*`), rendered into <body>. Escape and a backdrop click close it, Tab stays
 * inside, and focus goes back to the opener on close. In touch density and the mobile layout it
 * becomes a full-screen sheet (mobile.css); pass `sheet` for a bottom sheet that can be pulled down
 * to close, or `floating` for small prompts that should stay centred.
 */
import { createEffect, createUniqueId, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Portal } from "@solidjs/web";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { isTouch, label } from "./labels";

export interface ModalProps {
  open: boolean;
  title?: JSX.Element;
  children?: JSX.Element;
  footer?: JSX.Element;
  /** Window width in px on desktop. */
  width?: number;
  id?: string;
  class?: string;
  /** Keep the centred window in touch density. */
  floating?: boolean;
  /** On phones, slide up from the bottom as a sheet sized to its content; pull the header down to close. A centred dialog on desktop. */
  sheet?: boolean;
  /** Return false to keep the dialog open (unsaved changes…). */
  canClose?: () => boolean;
  onClose?: () => void;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getAttribute("aria-hidden") !== "true" && (el.offsetParent !== null || el.getClientRects().length > 0),
  );
}

/** Pulled further than this (px), or flicked down, a sheet closes. */
const SHEET_CLOSE_PX = 80;

/** Open dialogs, oldest first. Only the last one traps focus and takes Escape, so a dialog opened
 * from another does not fight it over focus (two traps bounced focus between them until the stack
 * overflowed). */
const openStack: object[] = [];
const isTop = (token: object) => openStack[openStack.length - 1] === token;

export function Modal(props: ModalProps) {
  let backdrop: HTMLDivElement | undefined;
  let win: HTMLDivElement | undefined;
  const titleId = createUniqueId();

  const close = () => {
    if (props.canClose && !props.canClose()) return;
    props.onClose?.();
  };

  // Pull-to-close for sheets: drag the header down; past SHEET_CLOSE_PX (or a quick flick) closes.
  const onHeaderPointerDown = (ev: PointerEvent) => {
    if (!props.sheet || !isTouch() || !win || ev.button !== 0) return;
    if ((ev.target as HTMLElement).closest("button")) return;
    const startY = ev.clientY;
    const startT = ev.timeStamp;
    const header = ev.currentTarget as HTMLElement;
    let dy = 0;
    header.setPointerCapture(ev.pointerId);
    win.classList.add("sw-dragging");
    const move = (e: PointerEvent) => {
      dy = Math.max(0, e.clientY - startY);
      if (win) win.style.transform = dy ? `translateY(${dy}px)` : "";
      if (backdrop) backdrop.style.opacity = dy ? String(Math.max(0.25, 1 - dy / 320)) : "";
    };
    const end = (e: PointerEvent) => {
      header.removeEventListener("pointermove", move);
      header.removeEventListener("pointerup", end);
      header.removeEventListener("pointercancel", end);
      const fast = dy > 24 && dy / Math.max(1, e.timeStamp - startT) > 0.6;
      if (win) {
        win.classList.remove("sw-dragging");
        win.style.transform = "";
      }
      if (backdrop) backdrop.style.opacity = "";
      if (e.type === "pointerup" && (dy > SHEET_CLOSE_PX || fast)) close();
    };
    header.addEventListener("pointermove", move);
    header.addEventListener("pointerup", end);
    header.addEventListener("pointercancel", end);
  };

  createEffect(
    () => !!props.open,
    (open) => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const token = {};
    openStack.push(token);

    const onKeyDown = (ev: KeyboardEvent) => {
      if (!isTop(token)) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        close();
        return;
      }
      if (ev.key !== "Tab" || !win) return;
      const items = focusables(win);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) {
        ev.preventDefault();
        win.focus();
      } else if (!win.contains(document.activeElement)) {
        ev.preventDefault();
        (ev.shiftKey ? last : first).focus();
      } else if (ev.shiftKey && (document.activeElement === first || document.activeElement === win)) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    };
    const onFocusIn = (ev: FocusEvent) => {
      if (isTop(token) && win && !win.contains(ev.target as Node)) (focusables(win)[0] ?? win).focus();
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);

    queueMicrotask(() => {
      if (!win || win.contains(document.activeElement)) return;
      const auto = win.querySelector<HTMLElement>("[autofocus]");
      (auto ?? focusables(win)[0] ?? win).focus();
    });

    return () => {
      const wasTop = isTop(token);
      openStack.splice(openStack.indexOf(token), 1);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      if (wasTop && opener?.isConnected) opener.focus();
    };
    },
  );

  return (
    <Show when={props.open}>
      <Portal mount={document.body}>
        <div
          ref={backdrop}
          class={`ds-modal-backdrop${props.floating ? " ds-modal--floating" : ""}${props.sheet ? " ds-modal--sheet" : ""}${props.class ? ` ${props.class}` : ""}`}
          id={props.id}
          onClick={(ev) => {
            if (ev.target === backdrop) close();
          }}
        >
          <div
            ref={win}
            class="ds-modal-window"
            role="dialog"
            aria-modal="true"
            aria-labelledby={props.title !== undefined ? titleId : undefined}
            tabindex={-1}
            style={props.width ? { width: `${props.width}px` } : undefined}
          >
            <Show when={props.title !== undefined}>
              <div class="ds-modal-header" onPointerDown={onHeaderPointerDown}>
                <span class="ds-modal-title" id={titleId}>
                  {props.title}
                </span>
                <Button class="ds-modal-close" title={`${label("close")} (Esc)`} icon={<Icon name="x-lg" />} onClick={close} />
              </div>
            </Show>
            <Show when={props.children !== undefined}>
              <div class="ds-modal-body">{props.children}</div>
            </Show>
            <Show when={props.footer !== undefined}>
              <div class="ds-modal-footer">{props.footer}</div>
            </Show>
          </div>
        </div>
      </Portal>
    </Show>
  );
}
