/** WinForms fieldset: a bordered box with its title sitting on the top edge (`.group-box`). */
import { createSignal, onCleanup, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { label } from "./labels";
import { ariaBool } from "./aria";

export interface GroupBoxProps {
  id?: string;
  /** Usually <IconText icon={…}>Title</IconText>. */
  title: JSX.Element;
  /** Small buttons on the right of the top edge. */
  actions?: JSX.Element;
  class?: string;
  bodyClass?: string;
  /** Rows run edge to edge with hairlines between them: a grouped list of ListItem or SettingsRow. */
  flush?: boolean;
  collapsible?: boolean;
  collapsed?: boolean;
  onToggle?: () => void;
  children?: JSX.Element;
}

export function GroupBox(props: GroupBoxProps) {
  const [actionsWidth, setActionsWidth] = createSignal(0);
  // The title shrinks so it never runs under the actions. One observer for the component; the ref
  // (re)points it at the actions box each time <Show> mounts one.
  const ro = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver((entries) => {
    const el = entries[entries.length - 1]?.target as HTMLElement | undefined;
    if (el) setActionsWidth(el.offsetWidth);
  });
  onCleanup(() => ro?.disconnect());
  const observeActions = (el: HTMLDivElement) => {
    ro?.disconnect();
    ro?.observe(el);
  };

  return (
    <div
      id={props.id}
      class={`group-box${props.collapsible && props.collapsed ? " collapsed" : ""}${props.actions ? " group-box--has-actions" : ""}${props.flush ? " group-box--flush" : ""}${props.class ? ` ${props.class}` : ""}`}
      style={actionsWidth() > 0 ? { "--ds-group-actions-w": `${actionsWidth() + 12}px` } : undefined}
    >
      <div
        class={["group-box-title", { "group-box-title--collapsible": !!props.collapsible }]}
        onClick={() => {
          if (props.collapsible) props.onToggle?.();
        }}
      >
        {props.title}
        <Show when={props.collapsible}>
          <button
            type="button"
            class="group-box-collapse-btn"
            aria-label={props.collapsed ? label("expandSection") : label("collapseSection")}
            aria-expanded={ariaBool(!props.collapsed)}
            title={props.collapsed ? label("expandSection") : label("collapseSection")}
            onClick={(ev) => {
              ev.stopPropagation();
              props.onToggle?.();
            }}
          >
            <i class="bi bi-chevron-down" />
          </button>
        </Show>
      </div>
      <Show when={props.actions}>
        <div ref={observeActions} class="group-box-actions">
          {props.actions}
        </div>
      </Show>
      <div class={`group-box-body${props.bodyClass ? ` ${props.bodyClass}` : ""}`}>{props.children}</div>
    </div>
  );
}
