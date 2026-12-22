/** Building blocks of a site page: examples with their code, prop tables, notes. */
import { createSignal, For, Show } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Button, GroupBox, Icon } from "../../solid";
import { sw } from "./sw";

export type GroupId = "start" | "foundations" | "controls" | "containers" | "feedback" | "mobile" | "pro" | "vanilla";

export const GROUPS: { id: GroupId; label: string }[] = [
  { id: "start", label: "Getting started" },
  { id: "foundations", label: "Foundations" },
  { id: "controls", label: "Controls" },
  { id: "containers", label: "Containers" },
  { id: "feedback", label: "Feedback" },
  { id: "mobile", label: "Mobile layout" },
  { id: "pro", label: "Editor layer (pro)" },
  { id: "vanilla", label: "Without a framework" },
];

export interface PageDef {
  /** Route: #/<id>. "" is the overview. */
  id: string;
  title: string;
  group: GroupId;
  /** Bootstrap Icons name. */
  icon: string;
  /** One line, shown under the title and in the index. */
  summary: string;
  /** The import line(s) for the page's components. */
  imports?: string;
  render: () => JSX.Element;
}

/** Code in a sunken box with a Copy button. */
export function CodeBlock(props: { code: string; class?: string }) {
  const [copied, setCopied] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const copy = () => {
    void navigator.clipboard?.writeText(props.code).then(() => {
      clearTimeout(timer);
      setCopied(true);
      timer = setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div class={`site-code${props.class ? ` ${props.class}` : ""}`}>
      <pre>
        <code>{props.code}</code>
      </pre>
      <Button
        class="site-code-copy"
        size="xs"
        icon={<Icon name={copied() ? "check-lg" : "clipboard"} />}
        text={copied() ? "Copied" : "Copy"}
        title="Copy the code"
        onClick={copy}
      />
    </div>
  );
}

/** A live example in a group box, with its own source under it (hidden with the Code button). */
export function Example(props: { title: string; desc?: JSX.Element; code: string; children: JSX.Element }) {
  // Code starts folded on a phone, where it doubles the length of every page.
  const [showCode, setShowCode] = createSignal(!sw.isMobile());
  return (
    <GroupBox
      class="site-example"
      title={props.title}
      actions={
        <Button
          size="xs"
          icon={<Icon name="code-slash" />}
          text="Code"
          active={showCode()}
          aria-pressed={showCode()}
          title={showCode() ? "Hide the code" : "Show the code"}
          onClick={() => setShowCode(!showCode())}
        />
      }
    >
      <Show when={props.desc}>
        <p class="site-p">{props.desc}</p>
      </Show>
      <div class="site-demo">{props.children}</div>
      <Show when={showCode()}>
        <CodeBlock code={props.code} />
      </Show>
    </GroupBox>
  );
}

/** A WinForms list view in details mode: column headers, grid lines. */
export function DocTable(props: { headers: string[]; rows: JSX.Element[][]; class?: string; "aria-label"?: string }) {
  return (
    <div class={`site-table-wrap${props.class ? ` ${props.class}` : ""}`}>
      <table class="site-table" aria-label={props["aria-label"]}>
        <thead>
          <tr>
            <For each={props.headers}>{(h) => <th scope="col">{h}</th>}</For>
          </tr>
        </thead>
        <tbody>
          <For each={props.rows}>
            {(row) => (
              <tr>
                <For each={row}>{(cell, i) => <td data-label={props.headers[i()]}>{cell}</td>}</For>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

/** [name, type, default, description]; default "" for none. */
export type PropRow = [name: string, type: string, def: string, desc: JSX.Element];

/** An empty cell: a dash in the table, left out where phones stack the rows. */
const none = () => <span class="ds-muted site-none">–</span>;

export function PropsTable(props: { title: string; rows: PropRow[] }) {
  return (
    <GroupBox class="site-props" title={<span class="site-props-title">{props.title}</span>}>
      <DocTable
        class="site-table--props"
        aria-label={props.title}
        headers={["Prop", "Type", "Default", "Description"]}
        rows={props.rows.map(([name, type, def, desc]) => [
          <code>{name}</code>,
          type ? <code class="site-type">{type}</code> : none(),
          def ? <code>{def}</code> : none(),
          desc || none(),
        ])}
      />
    </GroupBox>
  );
}

/** CSS classes a component renders or an app can use directly. */
export function ClassTable(props: { title?: string; rows: [cls: string, desc: JSX.Element][] }) {
  return (
    <GroupBox class="site-props" title={props.title ?? "CSS classes"}>
      <DocTable aria-label={props.title ?? "CSS classes"} headers={["Class", "What it is"]} rows={props.rows.map(([c, d]) => [<code>{c}</code>, d])} />
    </GroupBox>
  );
}

export function P(props: { children: JSX.Element }) {
  return <p class="site-p">{props.children}</p>;
}
