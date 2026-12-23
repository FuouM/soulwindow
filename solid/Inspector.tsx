/**
 * A property panel (`.sw-inspector`): group boxes side by side in as many columns as fit, and inside them settings
 * rows with label and control on one line. It fills its flex parent and scrolls.
 */
import type { JSX } from "@solidjs/web";

export interface InspectorProps {
  class?: string;
  style?: string | JSX.CSSProperties;
  children: JSX.Element;
}

export function Inspector(props: InspectorProps) {
  return (
    <div class={["sw-inspector", props.class]} style={props.style}>
      {props.children}
    </div>
  );
}
