import { createSignal, For } from "solid-js";
import { Button, FactList, Fold, GroupBox, Icon, IconText, InputField, Inspector, ListBox, ListItem, Modal, NumericUpDown, PathField, SegmentedSwitch, Select, SettingsRow, SettingsToggleRow, SubTabs, TreeView, type ListBoxItem, type TreeNode } from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./containers.tsx?raw";

const code = regions(source);

// #region list-box
const SAMPLES: ListBoxItem[] = [
  { value: "1", index: "01", label: "Kick", meta: "0:00.4" },
  { value: "2", index: "02", label: "Snare", meta: "0:00.6" },
  { value: "3", index: "03", label: "(empty)", dim: true },
  { value: "4", index: "04", label: "Hi-hat, closed", meta: "0:00.1" },
  { value: "5", index: "05", label: "Bass, fingered, sustained", meta: "0:02.8" },
  { value: "6", index: "06", label: "Missing file", disabled: true },
  { value: "7", index: "07", label: "Strings", meta: "0:05.0" },
  { value: "8", index: "08", label: "Pad", meta: "0:07.3" },
];

function ListBoxDemo() {
  const [sample, setSample] = createSignal<string | null>("2");
  const [played, setPlayed] = createSignal("–");
  return (
    <div class="site-col">
      <ListBox items={SAMPLES} value={sample()} onSelect={setSample} onActivate={setPlayed} aria-label="Samples" style={{ height: "124px" }} />
      <span class="ds-muted">
        Selected: {sample()}, played: {played()}
      </span>
    </div>
  );
}
// #endregion

// #region inspector
function InspectorDemo() {
  const [format, setFormat] = createSignal("wav");
  const [target, setTarget] = createSignal<"next" | "custom">("custom");
  const [folder, setFolder] = createSignal("/music/stems/2026");
  const [gain, setGain] = createSignal(0);
  return (
    <div class="site-frame">
      <Inspector>
        <GroupBox title={<IconText icon={<Icon name="file-earmark-music" />}>Output</IconText>}>
          <SettingsRow label="Folder" title="Next to each input, or one folder of your choice.">
            <SegmentedSwitch
              fill
              value={target()}
              options={[
                { value: "next", text: "Next to input" },
                { value: "custom", text: "Custom" },
              ]}
              onChange={setTarget}
              aria-label="Output folder"
            />
          </SettingsRow>
          <PathField
            path={target() === "custom" ? folder() : null}
            placeholder="Next to each input"
            disabled={target() !== "custom"}
            onBrowse={() => setFolder(folder() === "/music/stems/2026" ? "/music/a much longer folder name/stems/2026" : "/music/stems/2026")}
          />
          <SettingsRow label="Format">
            <Select
              value={format()}
              options={[
                { value: "wav", label: "WAV, 24-bit" },
                { value: "flac", label: "FLAC" },
              ]}
              onChange={setFormat}
              aria-label="Format"
            />
          </SettingsRow>
        </GroupBox>
        <GroupBox title={<IconText icon={<Icon name="sliders" />}>Level</IconText>}>
          <SettingsRow label="Gain" title="In decibels, before the limiter.">
            <NumericUpDown value={gain()} min={-24} max={24} onChange={setGain} aria-label="Gain" />
          </SettingsRow>
          <SettingsToggleRow label="Normalize" checked onChange={() => {}} />
        </GroupBox>
      </Inspector>
    </div>
  );
}
// #endregion

// #region facts
function Facts() {
  return (
    <FactList
      aria-label="Clip"
      items={[
        ["Source", "vocals_take_3.wav"],
        ["Length", "3:41, 48 kHz"],
        ["Folder", <code>/music/stems/2026</code>],
      ]}
    />
  );
}
// #endregion

// #region table
function TableDemo() {
  return (
    <div class="sw-table-wrap">
      <table class="sw-table sw-table--fill" aria-label="Channels">
        <thead>
          <tr>
            <th scope="col">Channel</th>
            <th scope="col">Name</th>
            <th scope="col">Colour</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>Drums</td>
            <td>
              <input type="color" class="sw-color" value="#0078d4" aria-label="Colour of channel 1" />
            </td>
          </tr>
          <tr>
            <th scope="row">2</th>
            <td>Bass</td>
            <td>
              <input type="color" class="sw-color" value="#107c10" aria-label="Colour of channel 2" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
// #endregion

// #region fold-demo
function FoldDemo() {
  return (
    <div class="site-col">
      <Fold title="Clip" defaultOpen actions={<Button size="xs" text="Reset" />}>
        <SettingsToggleRow label="Reverse playback" checked={false} onChange={() => {}} />
      </Fold>
      <Fold title="Pitch & Formant" defaultOpen={false}>
        <span class="ds-muted">Collapsed by default.</span>
      </Fold>
    </div>
  );
}
// #endregion

// #region tree-demo
const TREE_NODES: TreeNode[] = [
  {
    id: "vocals",
    label: "Vocals",
    icon: "folder2",
    meta: "2",
    children: [
      { id: "lead", label: "Lead take 1", icon: "file-earmark-music", meta: "04.2s" },
      { id: "harm", label: "Harmony", icon: "file-earmark-music", meta: "03.8s" },
    ],
  },
  { id: "kick", label: "Kick.wav", icon: "file-earmark-music", meta: "00.4s" },
];

function TreeDemo() {
  const [selected, setSelected] = createSignal("lead");
  const [expanded, setExpanded] = createSignal(new Set(["vocals"]));
  const toggle = (id: string) => {
    const next = new Set(expanded());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };
  return <TreeView nodes={TREE_NODES} selectedId={selected()} expandedIds={expanded()} onSelect={(n) => setSelected(n.id)} onToggle={toggle} aria-label="Library" />;
}
// #endregion

// #region groupbox-basic
function GroupBoxBasic() {
  return (
    <GroupBox title={<IconText icon={<Icon name="folder2" />}>Library</IconText>}>
      <p class="site-p">A bordered box with its title on the top edge, the WinForms way. SoulWindow uses these instead of cards.</p>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-actions
function GroupBoxActions() {
  const [count, setCount] = createSignal(0);
  return (
    <GroupBox
      title={<IconText icon={<Icon name="download" />}>Downloads with a very long title that gets cut before the buttons</IconText>}
      actions={
        <>
          <Button size="xs" text="Clear" onClick={() => setCount(0)} />
          <Button size="xs" variant="primary" text="Add" onClick={() => setCount(count() + 1)} />
        </>
      }
    >
      <span class="ds-muted">{count()} downloads</span>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-flush
function GroupBoxFlush() {
  const [opened, setOpened] = createSignal("nothing yet");
  return (
    <GroupBox flush title={<IconText icon={<Icon name="collection" />}>Library ({opened()})</IconText>}>
      <For each={["Reading", "Finished", "On hold"]}>
        {(shelf) => (
          <ListItem
            title={<div class="ds-item-title">{shelf}</div>}
            body={<div class="ds-item-meta">Updated today</div>}
            actions={<Icon name="chevron-right" />}
            onClick={() => setOpened(shelf)}
          />
        )}
      </For>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-collapsible
function GroupBoxCollapsible() {
  const [collapsed, setCollapsed] = createSignal(false);
  return (
    <GroupBox title="Advanced" collapsible collapsed={collapsed()} onToggle={() => setCollapsed(!collapsed())}>
      <SettingsToggleRow label="Prefetch next chapter" checked={true} onChange={() => {}} />
    </GroupBox>
  );
}
// #endregion

// #region subtabs-basic
function SubTabsBasic() {
  const [tab, setTab] = createSignal<"all" | "reading" | "done" | "dropped">("all");
  const [view, setView] = createSignal<"grid" | "list">("grid");
  return (
    <SubTabs
      aria-label="Shelves"
      tabs={[
        { id: "all", label: "All", icon: "bi-collection", count: 128 },
        { id: "reading", label: "Reading", icon: "bi-book", count: 7 },
        { id: "done", label: "Finished", icon: "bi-check2-all", count: 42 },
        { id: "dropped", label: "Dropped", icon: "bi-x-circle" },
      ]}
      activeTab={tab()}
      onSwitch={setTab}
      right={
        <SegmentedSwitch
          aria-label="View"
          value={view()}
          onChange={setView}
          options={[
            { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
            { value: "list", icon: <Icon name="list" />, title: "List" },
          ]}
        />
      }
    />
  );
}
// #endregion

// #region subtabs-compact
function SubTabsCompact() {
  const [tab, setTab] = createSignal("history");
  return (
    <SubTabs
      compact
      tabs={[
        { id: "history", label: "Reading history", shortLabel: "History", count: 31 },
        { id: "bookmarks", label: "Bookmarked chapters", shortLabel: "Bookmarks", count: 4 },
        { id: "notes", label: "Notes and highlights", shortLabel: "Notes" },
      ]}
      activeTab={tab()}
      onSwitch={setTab}
    />
  );
}
// #endregion

// #region listitem-basic
function ListItemBasic() {
  const [selected, setSelected] = createSignal(1);
  const rows = ["Chapter 12: The rain", "Chapter 11: Paper cranes", "Chapter 10: Lanterns"];
  return (
    <div class="site-col">
      <For each={rows}>
        {(title, i) => (
          <ListItem
            selected={selected() === i()}
            leading={<div class="site-cover" />}
            title={<div class="ds-item-title">{title}</div>}
            body={<div class="ds-item-meta">24 pages · added {i() + 2} days ago</div>}
            actions={
              <>
                <Button icon={<Icon name="bookmark" />} title="Bookmark" />
                <Button icon={<Icon name="download" />} text="Get" />
              </>
            }
            onClick={() => setSelected(i())}
          />
        )}
      </For>
    </div>
  );
}
// #endregion

// #region listitem-states
function ListItemStates() {
  return (
    <div class="site-col">
      <ListItem
        followed
        followedTitle="Followed"
        title={<div class="ds-item-title">Followed series</div>}
        body={
          <div class="site-row">
            <span class="tag-pill tag-character">character</span>
            <span class="tag-pill tag-artist">artist</span>
            <span class="tag-pill tag-status">ongoing</span>
          </div>
        }
      />
      <ListItem read title={<div class="ds-item-title">Read chapter</div>} body={<div class="ds-item-meta">Read 2 days ago</div>} />
      <ListItem blacklisted title={<div class="ds-item-title">Hidden by a blacklisted tag</div>} />
    </div>
  );
}
// #endregion

// #region settings-rows
function SettingsRows() {
  const [reader, setReader] = createSignal(true);
  const [dir, setDir] = createSignal("rtl");
  return (
    <>
      <SettingsToggleRow label="Open chapters in the reader" desc="Otherwise they open in the browser." checked={reader()} onChange={setReader} />
      <SettingsRow label="Reading direction" desc="Right to left for manga." divider>
        <SegmentedSwitch
          aria-label="Reading direction"
          value={dir()}
          onChange={setDir}
          options={[
            { value: "ltr", text: "LTR" },
            { value: "rtl", text: "RTL" },
            { value: "ttb", text: "Vertical" },
          ]}
        />
      </SettingsRow>
      <SettingsRow label="Download folder" desc="Where finished chapters are saved." divider stacked>
        <InputField value="~/Manga" noClear />
      </SettingsRow>
    </>
  );
}
// #endregion

// #region modal-basic
function ModalBasic() {
  const [open, setOpen] = createSignal(false);
  const [name, setName] = createSignal("Untitled");
  return (
    <>
      <Button variant="primary" text="Rename…" onClick={() => setOpen(true)} />
      <span class="ds-muted">Name: {name()}</span>
      <Modal
        open={open()}
        title={<IconText icon={<Icon name="pencil" />}>Rename</IconText>}
        width={380}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setOpen(false)} />
            <Button variant="primary" text="OK" onClick={() => setOpen(false)} />
          </>
        }
      >
        <SettingsRow label="Name" stacked>
          <InputField value={name()} onInput={setName} autofocus />
        </SettingsRow>
      </Modal>
    </>
  );
}
// #endregion

// #region modal-canclose
function ModalCanClose() {
  const [open, setOpen] = createSignal(false);
  const [dirty, setDirty] = createSignal(true);
  return (
    <>
      <Button text="Open editor" onClick={() => setOpen(true)} />
      <Modal
        open={open()}
        title="Unsaved changes"
        width={380}
        canClose={() => !dirty()}
        onClose={() => setOpen(false)}
        footer={<Button variant="primary" text="Save" onClick={() => setDirty(false)} />}
      >
        <SettingsToggleRow label="Has unsaved changes" desc="While on, Escape, the backdrop and × do nothing." checked={dirty()} onChange={setDirty} />
      </Modal>
    </>
  );
}
// #endregion

// #region modal-kinds
function ModalKinds() {
  const [kind, setKind] = createSignal<"floating" | "sheet" | null>(null);
  return (
    <>
      <Button text="Floating prompt" onClick={() => setKind("floating")} />
      <Button text="Bottom sheet" onClick={() => setKind("sheet")} />
      <Modal
        floating
        open={kind() === "floating"}
        title="Delete 3 chapters?"
        width={320}
        onClose={() => setKind(null)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setKind(null)} />
            <Button variant="danger" text="Delete" onClick={() => setKind(null)} />
          </>
        }
      >
        <p class="site-p">Stays a small centred window on phones too.</p>
      </Modal>
      <Modal sheet open={kind() === "sheet"} title="Chapter 12" width={360} onClose={() => setKind(null)}>
        <p class="site-p">On a phone this slides up from the bottom, sized to its content. Pull the header down to close it.</p>
      </Modal>
    </>
  );
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "group-box",
    title: "GroupBox",
    group: "containers",
    icon: "bounding-box",
    summary: "WinForms fieldset container with a top-edge title, optional header actions, and collapsible body. Turns into a clean grouped section on mobile.",
    imports: `import { GroupBox, IconText, Icon } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Group box" code={code("groupbox-basic")}>
          <GroupBoxBasic />
        </Example>
        <Example title="With actions" desc="Small buttons sit on the right of the top edge. The title shrinks so it never runs under them." code={code("groupbox-actions")}>
          <GroupBoxActions />
        </Example>
        <Example title="Grouped list" desc="flush runs ListItem and SettingsRow children edge to edge, split by hairlines: the usual phone settings or library list." code={code("groupbox-flush")}>
          <GroupBoxFlush />
        </Example>
        <Example title="Collapsible" desc="Click the title or the chevron." code={code("groupbox-collapsible")}>
          <GroupBoxCollapsible />
        </Example>
        <PropsTable
          title="GroupBoxProps"
          rows={[
            ["title", "JSX.Element", "", <>Usually <code>{"<IconText icon={…}>Title</IconText>"}</code>.</>],
            ["actions", "JSX.Element", "", "Buttons on the top edge; use size xs."],
            ["flush", "boolean", "false", "Rows run edge to edge with hairlines between them: a grouped list."],
            ["collapsible", "boolean", "false", "Adds the chevron and makes the title clickable."],
            ["collapsed", "boolean", "false", "Controlled by the app."],
            ["onToggle", "() => void", "", "Title or chevron clicked."],
            ["class / bodyClass / id", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["group-box (.collapsed, .group-box--has-actions, .group-box--flush)", "The box."],
            ["group-box-title, group-box-actions, group-box-body", "Its parts."],
            ["ds-drop-active", "On the box while files are dragged over it."],
          ]}
        />
      </>
    ),
  },
  {
    id: "sub-tabs",
    title: "SubTabs",
    group: "containers",
    icon: "segmented-nav",
    summary: "Tab strip with optional item counts and a right-aligned toolbar slot. Scrolls horizontally when tabs overflow.",
    imports: `import { SubTabs } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Tabs with counts and a right slot" code={code("subtabs-basic")}>
          <SubTabsBasic />
        </Example>
        <Example title="Compact labels" desc="compact swaps in each tab's shortLabel. When the row overflows, the mouse wheel scrolls it and the mouse can drag it." code={code("subtabs-compact")}>
          <SubTabsCompact />
        </Example>
        <PropsTable
          title="SubTabsProps<T>"
          rows={[
            ["tabs", "SubTab<T>[]", "", "{ id, label, shortLabel?, icon? (a bi-* class), count? }"],
            ["activeTab", "T", "", ""],
            ["onSwitch", "(id: T) => void", "", ""],
            ["compact", "boolean", "false", "Use shortLabel."],
            ["right", "JSX.Element", "", "Search, view switch…"],
            ["aria-label", "string", "", "Name of the tab list."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-subtabs, ds-subtabs-left, ds-subtabs-right", "The row and its two sides."],
            ["ds-subtab (.active), ds-subtab-count", 'Each tab (role="tab") and its count.'],
          ]}
        />
      </>
    ),
  },
  {
    id: "list-item",
    title: "ListItem",
    group: "containers",
    icon: "list-ul",
    summary: "Structured list row with leading media, title/meta body, trailing actions, and selected, read, followed, or blacklisted states.",
    imports: `import { ListItem } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Rows" desc="Rows with onClick are buttons for the keyboard (Enter or Space). Clicks on the actions do not reach the row." code={code("listitem-basic")}>
          <ListItemBasic />
        </Example>
        <Example title="States" code={code("listitem-states")}>
          <ListItemStates />
        </Example>
        <PropsTable
          title="ListItemProps"
          rows={[
            ["title / body", "JSX.Element", "", <>In the fill column; use <code>ds-item-title</code> and <code>ds-item-meta</code>.</>],
            ["leading", "JSX.Element", "", "Cover, icon or avatar on the left."],
            ["actions", "JSX.Element", "", "Buttons at the end. In touch layouts they become square targets."],
            ["onClick", "() => void", "", "Makes the row a button."],
            ["selected", "boolean", "false", ""],
            ["read", "boolean", "false", "Dimmed, accent bar on the left."],
            ["followed / followedTitle", "boolean / string", "", "Accent corner mark and its tooltip."],
            ["blacklisted", "boolean", "false", ""],
            ["class / style / fillStyle", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-item (.selected, .ds-item-read, .ds-item-followed, .ds-item-blacklisted)", "The row."],
            ["ds-fill, ds-item-actions, ds-item-corner-mark", "Its parts."],
            ["ds-item-title, ds-item-meta", "Title and secondary line."],
          ]}
        />
      </>
    ),
  },
  {
    id: "settings-row",
    title: "SettingsRow",
    group: "containers",
    icon: "sliders",
    summary: "Two-column settings row with label and description on the left and a control on the right. Stacks automatically on mobile.",
    imports: `import { SettingsRow, SettingsToggleRow } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Settings rows" desc="Rows stack (control under the label) in touch density and on phones." code={code("settings-rows")}>
          <SettingsRows />
        </Example>
        <PropsTable
          title="SettingsRowProps"
          rows={[
            ["label", "JSX.Element", "", ""],
            ["desc", "JSX.Element", "", "Muted line under the label."],
            ["title", "string", "", "Tooltip of the label."],
            ["divider", "boolean", "false", "Line above the row; leave it off the first row of a group."],
            ["stacked", "boolean", "false", "Control on its own line under the label."],
            ["children", "JSX.Element", "", "The control."],
          ]}
        />
        <PropsTable
          title="SettingsToggleRowProps"
          rows={[
            ["label / desc / divider", "", "", "As SettingsRow."],
            ["checked", "boolean", "", ""],
            ["onChange", "(next: boolean) => void", "", ""],
            ["disabled / title / id", "", "", "Passed to the Switch."],
          ]}
        />
        <ClassTable rows={[["ds-settings-row (.has-divider, .is-stacked)", "The row; parts are ds-settings-row-label and ds-settings-row-control."]]} />
      </>
    ),
  },
  {
    id: "inspector",
    title: "Inspector and PathField",
    group: "containers",
    icon: "layout-sidebar-inset-reverse",
    summary: "A dense property panel: group boxes in as many columns as fit, settings rows on one line, and a file or folder path with its Browse button.",
    imports: `import { Inspector, PathField } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Inspector" desc="It fills its flex parent and scrolls. On phones the rows stack as usual." code={code("inspector")}>
          <InspectorDemo />
        </Example>
        <PropsTable title="InspectorProps" rows={[["children", "JSX.Element", "", "Group boxes with SettingsRow, SettingsToggleRow and PathField in them."], ["class / style", "", "", ""]]} />
        <PropsTable
          title="PathFieldProps"
          rows={[
            ["path", "string | null", "", "Full path; also the tooltip."],
            ["text", "string", "path", "Shown in place of the path, e.g. only the file name."],
            ["placeholder", "string", "", "Muted text while there is no path."],
            ["onBrowse", "() => void", "", "Opens the app's file or folder dialog."],
            ["browseText", "string", '"Browse…"', "Label browse in setLabels()."],
            ["disabled", "boolean", "false", ""],
            ["actions", "JSX.Element", "", "More buttons."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-inspector", "The panel; works on any element around .group-box and .ds-settings-row."],
            ["sw-path, sw-path-text", "The path line."],
          ]}
        />
      </>
    ),
  },
  {
    id: "fact-list",
    title: "FactList",
    group: "containers",
    icon: "card-list",
    summary: "Names and values in two columns: the details of a file, a selection or a result.",
    imports: `import { FactList } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Fact list" code={code("facts")}>
          <Facts />
        </Example>
        <PropsTable title="FactListProps" rows={[["items", "[name: string, value: JSX.Element][]", "", ""], ["class / aria-label", "string", "", ""]]} />
        <ClassTable rows={[["sw-facts", "On a <dl>: names in the first column, values in the second. factList() in soulwindow/vanilla makes one."]]} />
      </>
    ),
  },
  {
    id: "modal",
    title: "Modal",
    group: "containers",
    icon: "window-stack",
    summary: "Accessible dialog portal with focus trapping, Escape/backdrop dismissal, and automatic full-screen or bottom-sheet presentation on mobile.",
    imports: `import { Modal } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Dialog" code={code("modal-basic")}>
          <div class="site-row">
            <ModalBasic />
          </div>
        </Example>
        <Example title="Guarding unsaved changes" desc="canClose returning false keeps the dialog open." code={code("modal-canclose")}>
          <div class="site-row">
            <ModalCanClose />
          </div>
        </Example>
        <Example
          title="Floating prompt and bottom sheet"
          desc="On phones (touch density or a mobile layout) a dialog fills the screen. floating keeps small prompts centred; sheet slides up from the bottom instead. Switch the layout to Mobile to see the difference."
          code={code("modal-kinds")}
        >
          <div class="site-row">
            <ModalKinds />
          </div>
        </Example>
        <PropsTable
          title="ModalProps"
          rows={[
            ["open", "boolean", "", ""],
            ["onClose", "() => void", "", "Escape, the backdrop or ×."],
            ["title", "JSX.Element", "", "Header; leave out for no header."],
            ["footer", "JSX.Element", "", "Buttons, right-aligned (full width on phones)."],
            ["width", "number", "", "Window width in px on desktop."],
            ["canClose", "() => boolean", "", "Return false to keep it open."],
            ["floating", "boolean", "false", "Stay a centred window on phones."],
            ["sheet", "boolean", "false", "Bottom sheet on phones, pull down to close; centred on desktop."],
            ["id / class", "string", "", "On the backdrop."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-modal-backdrop (.ds-modal--floating, .ds-modal--sheet)", "The backdrop."],
            ["ds-modal-window, ds-modal-header, ds-modal-title, ds-modal-body, ds-modal-footer", "The window and its parts."],
          ]}
        />
        <P>Use Modal for every dialog rather than a custom one, so focus, Escape and the phone sheet behave the same everywhere.</P>
      </>
    ),
  },
  {
    id: "fold",
    title: "Fold",
    group: "containers",
    icon: "chevron-bar-contract",
    summary: "Compact collapsible inspector section with rotating chevron and optional header actions.",
    imports: `import { Fold } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Inspector folds" code={code("fold-demo")}>
          <FoldDemo />
        </Example>
        <PropsTable
          title="FoldProps"
          rows={[
            ["title", "JSX.Element", "", "Header label."],
            ["open / defaultOpen", "boolean", "true", "Controlled or uncontrolled open state."],
            ["onToggle", "(open: boolean) => void", "", ""],
            ["actions", "JSX.Element", "", "Right-aligned compact controls."],
          ]}
        />
        <ClassTable rows={[["sw-fold, sw-fold-header, sw-fold-toggle, sw-fold-chevron, sw-fold-title, sw-fold-actions, sw-fold-body", "Collapsible section markup."]]} />
      </>
    ),
  },
  {
    id: "tree-view",
    title: "TreeView",
    group: "containers",
    icon: "diagram-3",
    summary: "Recursive folder and item tree with expand/collapse, selection, and arrow-key navigation.",
    imports: `import { TreeView } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Library tree" code={code("tree-demo")}>
          <TreeDemo />
        </Example>
        <PropsTable
          title="TreeViewProps"
          rows={[
            ["nodes", "TreeNode[]", "", "Tree items with optional children, icon, meta."],
            ["selectedId", "string", "", "Currently selected node id."],
            ["expandedIds", "Set<string>", "", "Ids of expanded parent nodes."],
            ["onSelect / onToggle", "callback", "", "Selection and expand/collapse handlers."],
          ]}
        />
        <ClassTable rows={[["sw-tree, sw-tree-row (.is-selected, .is-drop-target), sw-tree-toggle, sw-tree-chevron, sw-tree-icon, sw-tree-label, sw-tree-meta", "Tree markup."]]} />
      </>
    ),
  },
  {
    id: "list-box",
    title: "ListBox",
    group: "containers",
    icon: "list-columns-reverse",
    summary: "Dense single-selection list with a slot number and a detail per row, for lists too plain for TreeView and too long for ListItem.",
    imports: `import { ListBox } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Sample list" desc="Arrows, Page Up / Down, Home and End select. Enter or a double click activates." code={code("list-box")}>
          <ListBoxDemo />
        </Example>
        <PropsTable
          title="ListBoxProps"
          rows={[
            ["items", "ListBoxItem[]", "", "{ value, label, index?, meta?, dim?, disabled? }."],
            ["value", "string | null", "", "The selected item."],
            ["onSelect", "(value: string) => void", "", ""],
            ["onActivate", "(value: string) => void", "", "Enter or a double click."],
            ["onContextMenu", "(value: string, ev: MouseEvent) => void", "", ""],
            ["empty", "JSX.Element", "", "Shown while there are no items."],
            ["plain", "boolean", "false", "No frame and background, for a list that fills a panel."],
          ]}
        />
        <P>The list has the focus, not its rows, and leaves keys it does not use alone, so an app's shortcuts keep working. Set its height with a class or style.</P>
        <ClassTable
          rows={[
            ["sw-list (--plain), sw-list-item (.is-selected, .is-dim)", "The list and its rows; rows are --sw-list-row-h tall."],
            ["sw-list-index, sw-list-label, sw-list-meta", "Parts of a row."],
            ["sw-list-empty", "Text of an empty list."],
          ]}
        />
      </>
    ),
  },
  {
    id: "table",
    title: "Table and colour well",
    group: "containers",
    icon: "table",
    summary: "A list view in details mode for plain tables, with controls in its cells, and the native colour input as a WinForms swatch.",
    imports: `import "soulwindow/css";`,
    render: () => (
      <>
        <Example title="Table" desc="CSS only: write the table yourself. The header row sticks when the wrapper has a height." code={code("table")}>
          <TableDemo />
        </Example>
        <ClassTable
          rows={[
            ["sw-table-wrap", "The sunken frame; scrolls sideways instead of widening the page."],
            ["sw-table (--fill)", "The table; --fill takes the whole width."],
            ["sw-color", "On input[type=color]: a swatch of control height."],
          ]}
        />
      </>
    ),
  },
];
