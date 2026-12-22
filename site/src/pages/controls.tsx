import { createSignal, onSettled } from "solid-js";
import {
  Button,
  Checkbox,
  ConfirmDeleteButton,
  ContextMenu,
  FieldRow,
  Icon,
  IconText,
  InputField,
  Kbd,
  NumericUpDown,
  RadioGroup,
  SegmentedSwitch,
  Select,
  Switch,
} from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./controls.tsx?raw";

const code = regions(source);

// #region field-row
function FieldRowDemo() {
  const [volume, setVolume] = createSignal(48);
  const [channels, setChannels] = createSignal(16);
  const [format, setFormat] = createSignal("it");
  return (
    <div>
      <FieldRow label="Title" for="field-title">
        <input id="field-title" class="input-field" value="Untitled" />
      </FieldRow>
      <FieldRow label="Format" for="field-format" hint="Changing it can lose data.">
        <Select id="field-format" value={format()} onChange={setFormat} options={[{ value: "it", label: "Impulse Tracker" }, { value: "xm", label: "FastTracker 2" }]} />
      </FieldRow>
      <FieldRow label="Channels" for="field-channels">
        <NumericUpDown id="field-channels" value={channels()} min={1} max={64} onChange={setChannels} />
      </FieldRow>
      <FieldRow label="Volume" for="field-volume" value={`${volume()} / 64`}>
        <input id="field-volume" type="range" class="daw-range" min="0" max="64" value={volume()} onInput={(ev) => setVolume(Number(ev.currentTarget.value))} />
      </FieldRow>
    </div>
  );
}
// #endregion

// #region kbd
function KbdDemo() {
  const [keys, setKeys] = createSignal(["Ctrl+S", "F2"]);
  return (
    <div class="site-row">
      <span>
        Press <Kbd keys="Ctrl+Z" /> to undo.
      </span>
      {keys().map((k) => (
        <Kbd keys={k} onRemove={() => setKeys(keys().filter((x) => x !== k))} />
      ))}
      <Kbd keys="Space" conflict title="Also used by Play" />
    </div>
  );
}
// #endregion

// #region context-menu
function ContextMenuDemo() {
  const [menu, setMenu] = createSignal<{ x: number; y: number } | undefined>(undefined);
  const [loop, setLoop] = createSignal(true);
  const [last, setLast] = createSignal("Right-click or press the button");
  return (
    <div class="site-row">
      <Button
        text="Open context menu"
        onClick={(ev) => {
          const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
          setMenu({ x: r.left, y: r.bottom + 4 });
        }}
      />
      <span class="ds-muted">{last()}</span>
      {menu() && (
        <ContextMenu
          x={menu()!.x}
          y={menu()!.y}
          aria-label="Clip actions"
          onClose={() => setMenu(undefined)}
          items={[
            { label: "Split at playhead", icon: "scissors", shortcut: "S", action: () => setLast("Split") },
            { label: "Loop region", checked: loop(), action: () => setLoop(!loop()) },
            { label: "Delete", icon: "trash", danger: true, shortcut: "Del", separator: true, action: () => setLast("Deleted") },
          ]}
        />
      )}
    </div>
  );
}
// #endregion

// #region button-variants
function ButtonVariants() {
  return (
    <div class="site-row">
      <Button text="Default" />
      <Button variant="primary" icon={<Icon name="save" />} text="Save" />
      <Button variant="danger" icon={<Icon name="trash" />} text="Delete" />
      <Button active text="Active" />
      <Button disabled text="Disabled" />
      <Button variant="primary" disabled text="Disabled primary" />
    </div>
  );
}
// #endregion

// #region button-sizes
function ButtonSizes() {
  return (
    <div class="site-row">
      <Button text="Compact (default)" />
      <Button size="sm" text="Small" />
      <Button size="xs" text="Extra small" />
      <Button icon={<Icon name="gear" />} title="Icon button" />
      <Button size="icon-sm" icon={<Icon name="x-lg" />} title="Small icon button" />
      <Button icon={<Icon name="box-arrow-up-right" />} text="Icon after" reverse />
    </div>
  );
}
// #endregion

// #region button-loading
function ButtonLoading() {
  const [busy, setBusy] = createSignal(false);
  const download = () => {
    setBusy(true);
    setTimeout(() => setBusy(false), 1500);
  };
  return (
    <div class="site-row">
      <Button loading={busy()} icon={<Icon name="cloud-arrow-down" />} text={busy() ? "Downloading" : "Download"} onClick={download} />
      <Button icon={<Icon name="arrow-clockwise" spin />} text="Checking" />
    </div>
  );
}
// #endregion

// #region confirm-delete
function ConfirmDelete() {
  const [count, setCount] = createSignal(3);
  return (
    <div class="site-row">
      <ConfirmDeleteButton icon={<Icon name="trash" />} text="Delete" disabled={count() === 0} onConfirm={() => void setCount(count() - 1)} />
      <ConfirmDeleteButton icon={<Icon name="trash" />} title="Delete" disabled={count() === 0} onConfirm={() => void setCount(count() - 1)} />
      <span class="ds-muted">{count()} items left</span>
      <Button size="xs" text="Reset" onClick={() => setCount(3)} />
    </div>
  );
}
// #endregion

// #region icon-text
function IconTextDemo() {
  return (
    <div class="site-row">
      <IconText icon={<Icon name="folder2-open" />}>Library</IconText>
      <IconText icon={<Icon name="clock-history" />}>History</IconText>
    </div>
  );
}
// #endregion

// #region segmented-text
function SegmentedText() {
  const [dir, setDir] = createSignal<"ltr" | "rtl" | "ttb">("rtl");
  return (
    <div class="site-row">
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
      <span class="ds-muted">value: {dir()}</span>
    </div>
  );
}
// #endregion

// #region segmented-icons
function SegmentedIcons() {
  const [view, setView] = createSignal<"grid" | "list" | "table">("grid");
  return (
    <div class="site-row">
      <SegmentedSwitch
        aria-label="View"
        value={view()}
        onChange={setView}
        options={[
          { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
          { value: "list", icon: <Icon name="list" />, title: "List" },
          { value: "table", icon: <Icon name="table" />, title: "Table (not available)", disabled: true },
        ]}
      />
    </div>
  );
}
// #endregion

// #region segmented-fill
function SegmentedFill() {
  const [view, setView] = createSignal<"grid" | "list">("list");
  return (
    <SegmentedSwitch
      fill
      aria-label="View"
      value={view()}
      onChange={setView}
      options={[
        { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
        { value: "list", icon: <Icon name="list" />, text: "List" },
      ]}
    />
  );
}
// #endregion

// #region switch-basic
function SwitchBasic() {
  const [on, setOn] = createSignal(true);
  return (
    <div class="site-row">
      <Switch checked={on()} onChange={setOn} label="Open chapters in the reader" />
      <Switch checked={false} disabled label="Disabled" />
      <Switch checked={on()} onChange={setOn} aria-label="No visible label" title="No visible label" />
    </div>
  );
}
// #endregion

// #region checkbox-basic
function CheckboxBasic() {
  const [subs, setSubs] = createSignal(true);
  const [raw, setRaw] = createSignal(false);
  return (
    <div class="site-col">
      <Checkbox
        text="Export everything"
        checked={subs() && raw()}
        indeterminate={subs() !== raw()}
        onChange={(on) => {
          setSubs(on);
          setRaw(on);
        }}
      />
      <Checkbox text="Subtitles" checked={subs()} onChange={setSubs} />
      <Checkbox text="Raw audio" checked={raw()} onChange={setRaw} />
      <Checkbox text="Disabled" checked disabled />
    </div>
  );
}
// #endregion

// #region checkbox-html
function CheckboxHtml() {
  // The same markup from any framework (or none): the input is the box.
  return (
    <div class="site-row">
      <label class="sw-check">
        <input type="checkbox" class="sw-check-input" checked />
        <span class="sw-check-text">Plain HTML</span>
      </label>
      <label class="sw-check">
        <input type="checkbox" class="sw-check-input" disabled />
        <span class="sw-check-text">Disabled</span>
      </label>
      <input type="checkbox" class="sw-check-input" aria-label="A box without a label" />
    </div>
  );
}
// #endregion

// #region radio-basic
function RadioBasic() {
  const [quality, setQuality] = createSignal("high");
  return (
    <div class="site-col">
      <RadioGroup
        aria-label="Quality"
        value={quality()}
        onChange={setQuality}
        options={[
          { value: "low", text: "Low (smaller files)" },
          { value: "high", text: "High" },
          { value: "lossless", text: "Lossless" },
          { value: "raw", text: "Raw (not available)", disabled: true },
        ]}
      />
      <span class="ds-muted">value: {quality()}</span>
    </div>
  );
}
// #endregion

// #region radio-row
function RadioRow() {
  const [channel, setChannel] = createSignal<"left" | "right" | "both">("both");
  return (
    <RadioGroup
      row
      aria-label="Channel"
      value={channel()}
      onChange={setChannel}
      options={[
        { value: "left", text: "Left" },
        { value: "right", text: "Right" },
        { value: "both", text: "Both" },
      ]}
    />
  );
}
// #endregion

// #region numeric-basic
function NumericBasic() {
  const [copies, setCopies] = createSignal(4);
  const [gain, setGain] = createSignal(-1.5);
  return (
    <div class="site-col">
      <div class="site-row">
        <NumericUpDown aria-label="Copies" value={copies()} min={1} max={99} onChange={setCopies} />
        <span class="ds-muted">copies: {copies()}</span>
      </div>
      <div class="site-row">
        <NumericUpDown aria-label="Gain (dB)" value={gain()} min={-24} max={24} step={0.5} decimals={1} onChange={setGain} />
        <span class="ds-muted">gain: {gain()} dB</span>
      </div>
      <NumericUpDown aria-label="Disabled" value={3} disabled />
    </div>
  );
}
// #endregion

// #region select-basic
function SelectBasic() {
  const [lang, setLang] = createSignal("ja");
  return (
    <div class="site-row">
      <Select
        aria-label="Language"
        value={lang()}
        onChange={setLang}
        options={[
          { value: "en", label: "English" },
          { value: "ja", label: "日本語" },
          { value: "vi", label: "Tiếng Việt" },
        ]}
      />
      <Select aria-label="Disabled" value="a" disabled options={[{ value: "a", label: "Disabled" }]} />
      <span class="ds-muted">value: {lang()}</span>
    </div>
  );
}
// #endregion

// #region select-async
function SelectAsync() {
  // The value is set before its option exists; the select still shows it once the list arrives.
  const [folder, setFolder] = createSignal("archive");
  const [options, setOptions] = createSignal<{ value: string; label: string }[]>([]);
  const load = () => {
    setOptions([]);
    setTimeout(
      () =>
        setOptions([
          { value: "inbox", label: "Inbox" },
          { value: "archive", label: "Archive" },
          { value: "trash", label: "Trash" },
        ]),
      800,
    );
  };
  onSettled(load);
  return (
    <div class="site-row">
      <Select aria-label="Folder" value={folder()} onChange={setFolder} options={options()} />
      <Button size="sm" icon={<Icon name="arrow-clockwise" />} text="Reload list" onClick={load} />
    </div>
  );
}
// #endregion

// #region input-basic
function InputBasic() {
  const [query, setQuery] = createSignal("");
  const [last, setLast] = createSignal("nothing yet");
  return (
    <div class="site-col">
      <InputField
        placeholder="Search titles"
        value={query()}
        onInput={setQuery}
        onEnter={() => setLast(`Enter: "${query()}"`)}
        onEscape={() => setLast("Escape")}
        onClear={() => setLast("Cleared")}
        enterkeyhint="search"
      />
      <span class="ds-muted">Last key: {last()}</span>
    </div>
  );
}
// #endregion

// #region input-variants
function InputVariants() {
  return (
    <div class="site-col">
      <InputField placeholder="No clear button" noClear />
      <InputField type="number" placeholder="Offset (s)" value="0.120" inputmode="decimal" noClear wrapperStyle={{ width: "140px" }} />
      <InputField placeholder="Disabled" value="Read only here" disabled />
    </div>
  );
}
// #endregion

const imports = `import { Button, ConfirmDeleteButton, IconText, Icon } from "soulwindow/solid";`;

export const pages: PageDef[] = [
  {
    id: "button",
    title: "Button",
    group: "controls",
    icon: "hand-index",
    summary: "Flat, 1px-bordered WinForms buttons with default, primary, and danger variants, five sizes, loading state, and two-click delete confirmation.",
    imports,
    render: () => (
      <>
        <Example title="Variants" code={code("button-variants")}>
          <ButtonVariants />
        </Example>
        <Example title="Sizes" desc="Icon-only buttons are square. Button heights scale automatically with the active density and layout." code={code("button-sizes")}>
          <ButtonSizes />
        </Example>
        <Example title="Loading and busy" desc="Setting loading replaces the icon with a spinner, sets aria-busy, and disables the button." code={code("button-loading")}>
          <ButtonLoading />
        </Example>
        <Example title="ConfirmDeleteButton" desc="First click arms the button in red; a second click within 3 seconds runs onConfirm. Clicking elsewhere disarms it." code={code("confirm-delete")}>
          <ConfirmDelete />
        </Example>
        <Example title="IconText" desc="An icon and a label inline, for group-box titles and labels." code={code("icon-text")}>
          <IconTextDemo />
        </Example>
        <PropsTable
          title="ButtonProps"
          rows={[
            ["text", "JSX.Element", "", "The label. Children work too."],
            ["icon", "JSX.Element", "", <>Usually <code>{"<Icon name=… />"}</code>. Without text the button is square.</>],
            ["variant", '"default" | "primary" | "danger"', '"default"', "Primary takes the accent colour."],
            ["size", '"compact" | "sm" | "xs" | "icon" | "icon-sm"', '"compact" / "icon"', "Icon-only buttons default to icon."],
            ["active", "boolean", "false", "Pressed / selected look."],
            ["loading", "boolean", "false", "Spinner in place of the icon; disables the button."],
            ["disabled", "boolean", "false", ""],
            ["reverse", "boolean", "false", "Icon after the text."],
            ["title", "string", "", "Tooltip (not shown on touch screens) and the accessible name of icon-only buttons."],
            ["aria-label", "string", "", "Accessible name when text and title are not enough."],
            ["onClick", "(ev: MouseEvent) => void", "", ""],
            ["type", '"button" | "submit" | "reset"', '"button"', ""],
            ["class / classList / style", "", "", "Extra classes and styles. A ds-btn-* class in class replaces size."],
            ["textClass", "string", '"ds-btn-text"', "Class of the text span."],
            ["role, aria-checked, aria-pressed, aria-selected, aria-expanded, aria-haspopup", "", "", "Passed to the <button>."],
          ]}
        />
        <PropsTable
          title="ConfirmDeleteButtonProps"
          rows={[
            ["onConfirm", "() => void | Promise<void>", "", "Runs on the second click; the button shows a spinner while a promise is pending."],
            ["confirmText", "string", '"Delete?"', "Text while armed (text buttons only)."],
            ["…", "ButtonProps", "", "Everything else from Button except onClick and variant."],
          ]}
        />
        <ClassTable
          rows={[
            ["win-button", "The button itself; works on any <button> or <a>."],
            ["primary / ds-btn-danger / active", "Variant and pressed state."],
            ["ds-btn-compact, ds-btn-sm, ds-btn-xs, ds-btn-icon, ds-btn-icon-sm", "Sizes."],
            ["ds-btn-loading, ds-btn-spinner", "Loading state and its spinner."],
            ["ds-icon-text", "IconText."],
          ]}
        />
      </>
    ),
  },
  {
    id: "segmented-switch",
    title: "SegmentedSwitch",
    group: "controls",
    icon: "toggles",
    summary: "Joined radio-group buttons for picking one option from a small set. Supports text, icons, or both.",
    imports: `import { SegmentedSwitch, Icon } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Text options" code={code("segmented-text")}>
          <SegmentedText />
        </Example>
        <Example title="Icon options" desc="Give icon-only options a title: it is the tooltip and the accessible name. Options can be disabled." code={code("segmented-icons")}>
          <SegmentedIcons />
        </Example>
        <Example title="Fill the width" code={code("segmented-fill")}>
          <SegmentedFill />
        </Example>
        <PropsTable
          title="SegmentedSwitchProps<T>"
          rows={[
            ["value", "T", "", "The selected option's value."],
            ["options", "SegmentedOption<T>[]", "", "{ value, text?, icon?, title?, disabled?, id? }"],
            ["onChange", "(value: T) => void", "", ""],
            ["fill", "boolean", "false", "Stretch to the container with equal segments."],
            ["aria-label", "string", "", "Name of the group."],
            ["id", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-segmented-switch", 'The group (role="radiogroup").'],
            ["ds-segmented-switch--fill", "Equal segments across the width."],
            ["ds-segmented-btn (.active)", 'Each option (role="radio").'],
          ]}
        />
      </>
    ),
  },
  {
    id: "switch",
    title: "Switch",
    group: "controls",
    icon: "toggle-on",
    summary: "On/off toggle switch with a square WinForms track. For labelled rows, see SettingsToggleRow.",
    imports: `import { Switch } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Switch" code={code("switch-basic")}>
          <SwitchBasic />
        </Example>
        <PropsTable
          title="SwitchProps"
          rows={[
            ["checked", "boolean", "", ""],
            ["onChange", "(next: boolean) => void", "", "Called with the new value."],
            ["label", "JSX.Element", "", "Text after the track; a string label is also the accessible name."],
            ["aria-label", "string", "", "Accessible name without a visible label."],
            ["disabled", "boolean", "false", ""],
            ["title", "string", "", "Tooltip."],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-switch (.checked)", 'The button (role="switch").'],
            ["ds-switch-track, ds-switch-thumb, ds-switch-label", "Its parts."],
          ]}
        />
      </>
    ),
  },
  {
    id: "checkbox",
    title: "Checkbox",
    group: "controls",
    icon: "check2-square",
    summary: "Native checkbox styled with appearance: none, supporting checked and indeterminate states from any framework.",
    imports: `import { Checkbox } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Checkbox" desc="The first box is indeterminate while only one of the others is ticked." code={code("checkbox-basic")}>
          <CheckboxBasic />
        </Example>
        <Example title="Plain HTML" desc="The input itself is the box (appearance: none), so this markup needs no component." code={code("checkbox-html")}>
          <CheckboxHtml />
        </Example>
        <P>
          The box is 13px on desktop. In touch density and <code>mobile-dense</code>, the label expands to a touch-friendly row; in{" "}
          <code>mobile</code>, the box scales to 22px inside a 44px row.
        </P>
        <PropsTable
          title="CheckboxProps"
          rows={[
            ["checked", "boolean", "", "The box shows this until the parent passes a new value."],
            ["indeterminate", "boolean", "false", "The dash state; wins over checked. Set as the DOM property."],
            ["onChange", "(checked: boolean) => void", "", "Called with the new value."],
            ["text", "JSX.Element", "", "Text after the box."],
            ["aria-label", "string", "", "Accessible name without text."],
            ["disabled", "boolean", "false", "Dims the box and its text."],
            ["title", "string", "", "Tooltip on the label."],
            ["id", "string", "", "On the <input>."],
            ["class", "string", "", "On the <label>."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-check (.is-disabled)", "The <label>: box and text in a row. Dims when its input is disabled, or with is-disabled."],
            ["sw-check-input", 'The <input type="checkbox">, drawn as the box; usable alone.'],
            ["sw-check-text", "The text (optional)."],
          ]}
        />
      </>
    ),
  },
  {
    id: "radio-group",
    title: "RadioGroup",
    group: "controls",
    icon: "ui-radios",
    summary: "Stacked or wrapping radio buttons built on native inputs with full arrow-key navigation.",
    imports: `import { RadioGroup } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Stacked" code={code("radio-basic")}>
          <RadioBasic />
        </Example>
        <Example title="In a row" desc="Options wrap onto the next line when they do not fit." code={code("radio-row")}>
          <RadioRow />
        </Example>
        <P>
          For two to four short choices in a toolbar or settings row, a SegmentedSwitch takes less room. Plain HTML works too:{" "}
          <code>{'<label class="sw-radio"><input type="radio" class="sw-radio-input" name="q"><span class="sw-radio-text">High</span></label>'}</code>.
        </P>
        <PropsTable
          title="RadioGroupProps<T>"
          rows={[
            ["value", "T", "", "The selected option's value."],
            ["options", "RadioOption<T>[]", "", "{ value, text, disabled? }"],
            ["onChange", "(value: T) => void", "", ""],
            ["name", "string", "generated", "Shared input name."],
            ["row", "boolean", "false", "A wrapping row instead of a column."],
            ["disabled", "boolean", "false", "Disables every option."],
            ["aria-label", "string", "", "Name of the group."],
            ["id / class", "string", "", "On the group."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-radio-group (--row)", 'The group (role="radiogroup"): a column, or a wrapping row.'],
            ["sw-radio (.is-disabled)", "The <label> of one option."],
            ["sw-radio-input", 'The <input type="radio">, drawn as the round box.'],
            ["sw-radio-text", "The option's text."],
          ]}
        />
      </>
    ),
  },
  {
    id: "numeric-up-down",
    title: "NumericUpDown",
    group: "controls",
    icon: "123",
    summary: "Numeric input with up/down stepper buttons, clamping, step snapping, and press-and-hold repeat.",
    imports: `import { NumericUpDown } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example
          title="NumericUpDown"
          desc="Type and press Enter (or leave the box) to commit; Escape puts the value back. ArrowUp / ArrowDown step, PageUp / PageDown step ten times. Hold a button to repeat."
          code={code("numeric-basic")}
        >
          <NumericBasic />
        </Example>
        <P>
          In the mobile layout, the up and down buttons sit side by side at 40px each inside a 44px-tall input. Override the default width with a
          class or <code>--sw-spin-w</code>.
        </P>
        <PropsTable
          title="NumericUpDownProps"
          rows={[
            ["value", "number", "", "Shown with decimals places."],
            ["onChange", "(value: number) => void", "", "Called with the clamped, snapped value."],
            ["min / max", "number", "unbounded", ""],
            ["step", "number", "1", "Per arrow or button press; typed values snap to it, counted from min."],
            ["snap", "boolean", "true", "false: typed values are kept, rounded to decimals; only the arrows step."],
            ["decimals", "number", "0", "Decimal places shown."],
            ["disabled", "boolean", "false", ""],
            ["aria-label", "string", "", "Accessible name of the input (role spinbutton)."],
            ["title", "string", "", "Tooltip on the box."],
            ["id", "string", "", "On the <input>."],
            ["class", "string", "", "On the .sw-spin box."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-spin (.is-disabled)", "The bordered box; shows focus while the input has it."],
            ["input-field sw-spin-input", 'The <input inputmode="decimal">, borderless inside the box.'],
            ["sw-spin-btns", "The two buttons: stacked, or side by side in the mobile layout."],
            ["sw-spin-btn sw-spin-up / sw-spin-down", "Each button (tabindex -1); the triangle is drawn in CSS."],
          ]}
        />
      </>
    ),
  },
  {
    id: "select",
    title: "Select",
    group: "controls",
    icon: "menu-down",
    summary: "Styled native <select> that preserves its selected value even when options load asynchronously.",
    imports: `import { Select } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Select" code={code("select-basic")}>
          <SelectBasic />
        </Example>
        <Example
          title="Options that arrive later"
          desc="The value is set before its option exists. Each option carries selected, so the select still shows Archive once the list loads (a plain value would show the first option)."
          code={code("select-async")}
        >
          <SelectAsync />
        </Example>
        <PropsTable
          title="SelectProps<T>"
          rows={[
            ["value", "T", "", ""],
            ["options", "{ value: T; label: string }[]", "", "May change or arrive after value."],
            ["onChange", "(value: T) => void", "", ""],
            ["disabled", "boolean", "false", ""],
            ["aria-label / title", "string", "", ""],
            ["id / class / style", "", "", ""],
          ]}
        />
        <ClassTable rows={[["input-field ds-select", "The <select>; any native select with these classes matches."]]} />
      </>
    ),
  },
  {
    id: "input-field",
    title: "InputField",
    group: "controls",
    icon: "input-cursor-text",
    summary: "Text input with an inline clear button, Enter/Escape callbacks, and a slot for a typeahead dropdown.",
    imports: `import { InputField } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Search field" desc="Type, then press Enter or Escape, or click the clear button." code={code("input-basic")}>
          <InputBasic />
        </Example>
        <Example title="Variants" code={code("input-variants")}>
          <InputVariants />
        </Example>
        <P>In the mobile layout inputs use 16px text, so iOS does not zoom the page when one gets focus.</P>
        <PropsTable
          title="InputFieldProps"
          rows={[
            ["value", "string", '""', "Follows the parent; typing updates it locally in between."],
            ["onInput", "(value: string) => void", "", "Every keystroke, and \"\" on clear."],
            ["onEnter / onEscape", "() => void", "", "Enter (not while composing IME text) and Escape."],
            ["onClear", "() => void", "", "After the clear button empties the field."],
            ["placeholder", "string", "", "Also the accessible name unless aria-label is given."],
            ["noClear", "boolean", "false", "No clear button."],
            ["type", "string", '"text"', ""],
            ["disabled / autofocus", "boolean", "false", ""],
            ["inputmode / enterkeyhint / autocomplete", "string", "", "Passed to the <input>; pick the phone keyboard."],
            ["dropdown", "JSX.Element", "", "Rendered inside the wrapper, e.g. a typeahead list."],
            ["onKeyDown / onFocus / onBlur", "", "", ""],
            ["role, aria-autocomplete, aria-expanded, aria-controls, aria-activedescendant", "", "", "For combobox use."],
            ["class / style / wrapperClass / wrapperStyle", "", "", "The input and its .input-wrapper."],
            ["ref", "(el: HTMLInputElement) => void", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["input-wrapper (.has-value)", "The box around the input and its clear button."],
            ["input-field (.has-clear)", "The input; usable on any <input>, <select> or <textarea>."],
            ["input-clear-btn", "The clear button."],
          ]}
        />
      </>
    ),
  },
  {
    id: "context-menu",
    title: "ContextMenu",
    group: "controls",
    icon: "menu-button-wide",
    summary: "Floating menu with arrow-key and first-letter navigation, checkmarks, icons, and shortcuts. Becomes a bottom action sheet in the mobile layout.",
    imports: `import { ContextMenu } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Context menu" code={code("context-menu")}>
          <ContextMenuDemo />
        </Example>
        <PropsTable
          title="ContextMenuProps"
          rows={[
            ["x / y", "number", "", "Viewport coordinates; clamped inside the window."],
            ["items", "ContextMenuItem[]", "", "{ label, action, icon?, shortcut?, checked?, danger?, disabled?, separator? }. separator draws a line above the item."],
            ["onClose", "() => void", "", "Escape, outside click, or just before an item's action runs. Focus returns to the opener."],
          ]}
        />
        <ClassTable rows={[["sw-menu, sw-menu-item, sw-menu-check, sw-menu-label, sw-menu-shortcut, sw-menu-sep", "Floating menu markup."], ["sw-menu-item--danger", "A destructive item."], ["sw-menu-backdrop", "Dims the page behind the action sheet (mobile layout only)."]]} />
      </>
    ),
  },
  {
    id: "field-row",
    title: "FieldRow",
    group: "controls",
    icon: "input-cursor-text",
    summary: "Label, control and value on one line, with every control starting at the same edge: property sheets, inspectors and dialogs.",
    imports: `import { FieldRow } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Property sheet" desc="In the mobile layout the label goes above the control." code={code("field-row")}>
          <FieldRowDemo />
        </Example>
        <PropsTable
          title="FieldRowProps"
          rows={[
            ["label", "JSX.Element", "", ""],
            ["for", "string", "", "Id of the control, so a click on the label focuses it."],
            ["value", "JSX.Element", "", "Text at the end, e.g. what a slider's position means."],
            ["hint", "JSX.Element", "", "Muted line under the control."],
            ["inline", "boolean", "false", "For toolbars: as wide as its content, label beside the control in every layout."],
          ]}
        />
        <P>
          Set <code>--sw-field-label-w</code> on a container to change the label column of a whole sheet. For settings with a description and a switch, use SettingsRow.
        </P>
        <ClassTable rows={[["sw-field (--inline), sw-field-label, sw-field-value, sw-field-hint", "The row and its parts."]]} />
      </>
    ),
  },
  {
    id: "kbd",
    title: "Kbd",
    group: "controls",
    icon: "keyboard",
    summary: "A key combination as a key cap, for shortcut lists and shortcut editors.",
    imports: `import { Kbd } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Key caps" code={code("kbd")}>
          <KbdDemo />
        </Example>
        <PropsTable
          title="KbdProps"
          rows={[
            ["keys", "string", "", 'Text on the cap, e.g. "Ctrl+Shift+K".'],
            ["conflict", "boolean", "false", "Red: another command has the same keys."],
            ["onRemove", "() => void", "", "Shows a remove button."],
          ]}
        />
        <ClassTable rows={[["sw-kbd (--conflict), sw-kbd-remove", "Key cap and its remove button."]]} />
      </>
    ),
  },
];
