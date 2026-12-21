import type { JSX } from "@solidjs/web";

/** Structural equivalent of Lucide's `IconNode`, so `lucide` remains an optional peer dependency. */
export type IconNode = readonly [tag: string, attrs: Readonly<Record<string, string | number>>][];

interface BaseIconProps {
  size?: number | string;
  color?: string;
  /** Rotate continuously (`.ds-spin`), e.g. a refresh icon while checking. */
  spin?: boolean;
  /** Stroke width for `node` (Lucide SVG) icons. Default comes from CSS (1.9). */
  strokeWidth?: number;
  /** Draw a diagonal strike-through (e.g. negated stems like "No Drums"). */
  struck?: boolean;
  class?: string;
  style?: JSX.CSSProperties;
  title?: string;
  onClick?: (ev: MouseEvent) => void;
}

/** A Bootstrap Icons glyph (`name`) or a Lucide SVG icon tuple (`node`). */
export type IconProps =
  | ({
      /** Name without the `bi-` prefix: "search", "x-lg", "arrow-clockwise". */
      name: string;
      node?: never;
    } & BaseIconProps)
  | ({
      name?: never;
      /** Lucide `IconNode` tuple array for musical/DAW/stem icons. */
      node: IconNode;
    } & BaseIconProps);

function escapeAttr(value: string | number): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function svgMarkup(node: IconNode): string {
  return node
    .map(([tag, attrs]) => {
      const safeTag = tag.replace(/[^a-zA-Z0-9-]/g, "");
      const body = Object.entries(attrs)
        .map(([k, v]) => `${k.replace(/[^a-zA-Z0-9:-]/g, "")}="${escapeAttr(v)}"`)
        .join(" ");
      return `<${safeTag}${body ? ` ${body}` : ""}/>`;
    })
    .join("");
}

export function Icon(props: IconProps) {
  const sizeStyle = () =>
    props.size !== undefined ? { "font-size": typeof props.size === "number" ? `${props.size}px` : props.size } : {};

  if (props.node) {
    return (
      <span
        class={`sw-icon-svg${props.struck ? " sw-icon-svg--struck" : ""}${props.spin ? " ds-spin" : ""}${props.class ? ` ${props.class}` : ""}`}
        style={{
          ...sizeStyle(),
          ...(props.color ? { color: props.color } : {}),
          ...props.style,
        }}
        title={props.title}
        aria-hidden={props.title ? undefined : "true"}
        onClick={(ev) => props.onClick?.(ev)}
      >
        <svg
          viewBox="0 0 24 24"
          style={props.strokeWidth !== undefined ? { "stroke-width": String(props.strokeWidth) } : undefined}
          innerHTML={svgMarkup(props.node)}
        />
      </span>
    );
  }

  return (
    <i
      class={`bi bi-${props.name}${props.spin ? " ds-spin" : ""}${props.class ? ` ${props.class}` : ""}`}
      style={{
        ...sizeStyle(),
        ...(props.color ? { color: props.color } : {}),
        ...props.style,
      }}
      title={props.title}
      aria-hidden={props.title ? undefined : "true"}
      onClick={(ev) => props.onClick?.(ev)}
    />
  );
}
