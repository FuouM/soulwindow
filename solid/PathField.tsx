/** A chosen file or folder on one line (`.sw-path`): the path, shortened at the end, and a Browse button. */
import type { JSX } from "@solidjs/web";
import { Button } from "./Button";
import { label } from "./labels";

export interface PathFieldProps {
  /** Full path; also the tooltip. */
  path?: string | null;
  /** Shown in place of the path, e.g. only the file name. */
  text?: string;
  /** Shown while there is no path. */
  placeholder?: string;
  onBrowse: () => void;
  /** Button text; "Browse…" (label `browse`) by default. */
  browseText?: string;
  disabled?: boolean;
  /** More buttons after Browse. */
  actions?: JSX.Element;
  class?: string;
}

export function PathField(props: PathFieldProps) {
  return (
    <div class={["sw-path", props.class]}>
      <span class={["sw-path-text", { "ds-muted": !props.path }]} title={props.path || undefined}>
        {props.path ? (props.text ?? props.path) : props.placeholder}
      </span>
      <Button size="xs" text={props.browseText ?? label("browse")} disabled={props.disabled} onClick={() => props.onBrowse()} />
      {props.actions}
    </div>
  );
}
