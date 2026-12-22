/** A key combination as a key cap (`.sw-kbd`), for shortcut lists and editors. */
import { Show } from "solid-js";
import { Icon } from "./Icon";
import { label } from "./labels";

export interface KbdProps {
  /** Text on the cap, e.g. "Ctrl+Shift+K". */
  keys: string;
  /** Red: another command has the same keys. */
  conflict?: boolean;
  /** Shows a remove button, for a list the user can edit. */
  onRemove?: () => void;
  title?: string;
  class?: string;
}

export function Kbd(props: KbdProps) {
  return (
    <kbd class={["sw-kbd", props.class, { "sw-kbd--conflict": !!props.conflict }]} title={props.title}>
      {props.keys}
      <Show when={props.onRemove}>
        <button type="button" class="sw-kbd-remove" aria-label={`${label("delete")} ${props.keys}`} onClick={() => props.onRemove?.()}>
          <Icon name="x-lg" />
        </button>
      </Show>
    </kbd>
  );
}
