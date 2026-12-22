/**
 * One line of a property sheet or form (`.sw-field`): label, control and, for sliders, the value as text.
 * Denser than SettingsRow, with every control starting at the same edge. In the mobile layout the label
 * goes above the control.
 */
import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

export interface FieldRowProps {
  label: JSX.Element;
  /** Id of the control, so a click on the label focuses it. */
  for?: string;
  /** Text at the end, e.g. what a slider's position means ("-6.0 dB"). */
  value?: JSX.Element;
  /** Muted line under the control. */
  hint?: JSX.Element;
  /** For toolbars: as wide as its content, the label beside the control in every layout. */
  inline?: boolean;
  title?: string;
  class?: string;
  children: JSX.Element;
}

export function FieldRow(props: FieldRowProps) {
  return (
    <div class={["sw-field", props.class, { "sw-field--inline": !!props.inline }]} title={props.title}>
      <label class="sw-field-label" for={props.for}>
        {props.label}
      </label>
      {props.children}
      <Show when={props.value !== undefined}>
        <output class="sw-field-value" for={props.for}>
          {props.value}
        </output>
      </Show>
      <Show when={props.hint !== undefined}>
        <span class="sw-field-hint">{props.hint}</span>
      </Show>
    </div>
  );
}
