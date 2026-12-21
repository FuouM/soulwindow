/** Collapsible inspector section (`.sw-fold`). */
import { createSignal, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Icon } from "./Icon";
import { ariaBool } from "./aria";

export interface FoldProps {
  title: JSX.Element;
  /** Controlled open state. When omitted, the fold manages its own state from `defaultOpen`. */
  open?: boolean;
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
  actions?: JSX.Element;
  class?: string;
  bodyClass?: string;
  children?: JSX.Element;
}

export function Fold(props: FoldProps) {
  const [internalOpen, setInternalOpen] = createSignal(props.defaultOpen ?? true);
  const isOpen = () => (props.open !== undefined ? props.open : internalOpen());
  const toggle = () => {
    const next = !isOpen();
    if (props.open === undefined) setInternalOpen(next);
    props.onToggle?.(next);
  };

  return (
    <section class={`sw-fold${props.class ? ` ${props.class}` : ""}`}>
      <div class="sw-fold-header">
        <button type="button" class="sw-fold-toggle" aria-expanded={ariaBool(isOpen())} onClick={toggle}>
          <span class="sw-fold-chevron">
            <Icon name="chevron-down" />
          </span>
          <span class="sw-fold-title">{props.title}</span>
        </button>
        <Show when={props.actions}>
          <div class="sw-fold-actions">{props.actions}</div>
        </Show>
      </div>
      <Show when={isOpen()}>
        <div class={`sw-fold-body${props.bodyClass ? ` ${props.bodyClass}` : ""}`}>{props.children}</div>
      </Show>
    </section>
  );
}
