/** Name and value pairs in two columns (`.sw-facts`): the details of a file, a selection, a result. */
import { For } from "solid-js";
import type { JSX } from "@solidjs/web";

export interface FactListProps {
  items: readonly (readonly [name: string, value: JSX.Element])[];
  class?: string;
  "aria-label"?: string;
}

export function FactList(props: FactListProps) {
  return (
    <dl class={["sw-facts", props.class]} aria-label={props["aria-label"]}>
      <For each={props.items}>
        {([name, value]) => (
          <>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </>
        )}
      </For>
    </dl>
  );
}
