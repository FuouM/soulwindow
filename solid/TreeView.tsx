/** Recursive tree view (`.sw-tree`) with expand/collapse, selection and keyboard navigation. */
import { For, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Icon } from "./Icon";
import { ariaBool } from "./aria";

export interface TreeNode {
  id: string;
  label: string;
  icon?: string;
  meta?: JSX.Element;
  children?: TreeNode[];
  disabled?: boolean;
}

export interface TreeViewProps {
  nodes: TreeNode[];
  selectedId?: string;
  expandedIds: Set<string>;
  onSelect?: (node: TreeNode) => void;
  onToggle?: (id: string) => void;
  "aria-label"?: string;
  class?: string;
}

function TreeBranch(props: {
  node: TreeNode;
  depth: number;
  selectedId?: string;
  expandedIds: Set<string>;
  onSelect?: (node: TreeNode) => void;
  onToggle?: (id: string) => void;
}) {
  const hasChildren = () => !!(props.node.children && props.node.children.length > 0);
  const expanded = () => props.expandedIds.has(props.node.id);
  const selected = () => props.selectedId === props.node.id;

  return (
    <li role="none">
      <div
        role="treeitem"
        class={["sw-tree-row", { "is-selected": selected() }]}
        style={{ "--sw-tree-depth": String(props.depth) }}
        tabindex={selected() ? 0 : -1}
        aria-selected={ariaBool(selected())}
        aria-expanded={hasChildren() ? ariaBool(expanded()) : undefined}
        aria-disabled={props.node.disabled ? "true" : undefined}
        onClick={() => {
          if (props.node.disabled) return;
          props.onSelect?.(props.node);
        }}
        onKeyDown={(ev) => {
          if (props.node.disabled) return;
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            props.onSelect?.(props.node);
          } else if (ev.key === "ArrowRight" && hasChildren() && !expanded()) {
            ev.preventDefault();
            props.onToggle?.(props.node.id);
          } else if (ev.key === "ArrowLeft" && hasChildren() && expanded()) {
            ev.preventDefault();
            props.onToggle?.(props.node.id);
          }
        }}
      >
        <Show
          when={hasChildren()}
          fallback={
            <span class="sw-tree-toggle sw-tree-toggle--spacer" aria-hidden="true">
              <Icon name="chevron-down" />
            </span>
          }
        >
          <button
            type="button"
            class="sw-tree-toggle"
            tabindex={-1}
            aria-expanded={ariaBool(expanded())}
            aria-label={expanded() ? `Collapse ${props.node.label}` : `Expand ${props.node.label}`}
            onClick={(ev) => {
              ev.stopPropagation();
              props.onToggle?.(props.node.id);
            }}
          >
            <span class="sw-tree-chevron">
              <Icon name="chevron-down" />
            </span>
          </button>
        </Show>
        <Show when={props.node.icon}>
          <span class="sw-tree-icon">
            <Icon name={props.node.icon!} />
          </span>
        </Show>
        <span class="sw-tree-label">{props.node.label}</span>
        <Show when={props.node.meta !== undefined}>
          <span class="sw-tree-meta">{props.node.meta}</span>
        </Show>
      </div>
      <Show when={hasChildren() && expanded()}>
        <ul class="sw-tree-children" role="group">
          <For each={props.node.children}>
            {(child) => (
              <TreeBranch
                node={child}
                depth={props.depth + 1}
                selectedId={props.selectedId}
                expandedIds={props.expandedIds}
                onSelect={props.onSelect}
                onToggle={props.onToggle}
              />
            )}
          </For>
        </ul>
      </Show>
    </li>
  );
}

export function TreeView(props: TreeViewProps) {
  return (
    <ul class={`sw-tree${props.class ? ` ${props.class}` : ""}`} role="tree" aria-label={props["aria-label"]}>
      <For each={props.nodes}>
        {(node) => (
          <TreeBranch
            node={node}
            depth={0}
            selectedId={props.selectedId}
            expandedIds={props.expandedIds}
            onSelect={(n) => props.onSelect?.(n)}
            onToggle={(id) => props.onToggle?.(id)}
          />
        )}
      </For>
    </ul>
  );
}
