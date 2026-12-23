import { createSignal, For, onSettled, Show } from "solid-js";
import { Banner, BusyOverlay, Button, DropZone, EmptyState, ErrorRetryRow, GroupBox, Icon, ListItem, Loading, ProgressBar, ProgressLine, StatCard, Toast, ToastStack, useDelayedSpinner } from "../../../solid";
import { ClassTable, Example, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./feedback.tsx?raw";

const code = regions(source);

// #region toast-busy
function ToastStackDemo() {
  const [messages, setMessages] = createSignal<number[]>([]);
  let n = 0;
  return (
    <>
      <Button text="Add a toast" onClick={() => setMessages([...messages(), ++n].slice(-3))} />
      <ToastStack>
        <For each={messages()}>
          {(m) => (
            <Toast inline onDismiss={() => setMessages(messages().filter((x) => x !== m))}>
              Message {m}
            </Toast>
          )}
        </For>
      </ToastStack>
    </>
  );
}

function ToastAndBusyDemo() {
  return (
    <div class="site-col">
      <Toast inline tone="ok">Saved locally.</Toast>
      <Toast inline tone="error" actions={<Button size="xs" text="Keep both" />} onDismiss={() => {}}>
        Autosave failed.
      </Toast>
      <BusyOverlay inline title="Rendering mix…" progress={0.62} onCancel={() => {}} />
    </div>
  );
}
// #endregion

// #region banner-tones
function BannerTones() {
  return (
    <div class="site-col">
      <Banner icon="info-circle">A new version is available.</Banner>
      <Banner tone="ok" icon="check-circle">
        Saved.
      </Banner>
      <Banner tone="warn" icon="exclamation-triangle" actions={<Button size="xs" text="Details" />}>
        WebGPU is not available; prepare runs on the CPU.
      </Banner>
      <Banner tone="error" icon="x-octagon">
        Access to the library was lost. Reopen it.
      </Banner>
    </div>
  );
}
// #endregion

// #region loading-states
function LoadingStates() {
  return (
    <div class="site-col">
      <Loading inline message="Extracting pitch contour" />
      <div class="site-frame">
        <Loading message="Downloading model" />
      </div>
    </div>
  );
}
// #endregion

// #region empty-error
function EmptyAndError() {
  const [tries, setTries] = createSignal(0);
  return (
    <div class="site-col">
      <EmptyState icon="inbox">Nothing here yet.</EmptyState>
      <ErrorRetryRow message={`The server did not answer (${tries()} retries).`} onRetry={() => setTries(tries() + 1)} />
    </div>
  );
}
// #endregion

// #region delayed-spinner
function DelayedSpinner() {
  const [loading, setLoading] = createSignal(false);
  const spinner = useDelayedSpinner(loading); // true only after 140 ms of loading
  const load = (ms: number) => {
    setLoading(true);
    setTimeout(() => setLoading(false), ms);
  };
  return (
    <div class="site-row">
      <Button text="Fast load (80 ms)" onClick={() => load(80)} />
      <Button text="Slow load (1.5 s)" onClick={() => load(1500)} />
      <Show when={spinner()} fallback={<span class="ds-muted">{loading() ? "loading, no spinner yet" : "idle"}</span>}>
        <Loading inline />
      </Show>
    </div>
  );
}
// #endregion

// #region progress-line
function ProgressLines() {
  return (
    <div class="site-frame">
      <ListItem
        leading={<Icon name="arrow-repeat" spin />}
        title={<div class="sw-clamp-2">A very long file name that does not fit on one line and so takes two before it ends in an ellipsis.flac</div>}
        body={
          <ProgressLine thin value={0.25}>
            Separating 3/12
          </ProgressLine>
        }
      />
    </div>
  );
}
// #endregion

// #region progress-bars
function ProgressBars() {
  const [value, setValue] = createSignal(0.42);
  onSettled(() => {
    const timer = setInterval(() => setValue((v) => (v >= 1 ? 0 : Math.round((v + 0.02) * 100) / 100)), 200);
    return () => clearInterval(timer);
  });
  return (
    <div class="site-col">
      <div class="ds-progress-col">
        <div class="ds-progress-header">
          <span>Exporting matte</span>
          <span class="ds-progress-pct">{Math.round(value() * 100)}%</span>
        </div>
        <ProgressBar value={value()} aria-label="Export progress" />
      </div>
      <ProgressBar aria-label="Loading model" />
      <ProgressBar thin value={0.7} aria-label="Download progress" />
      <ProgressBar thin error value={0.35} aria-label="Failed download" />
    </div>
  );
}
// #endregion

// #region drop-zone
function DropZoneDemo() {
  const [over, setOver] = createSignal(false);
  return (
    <GroupBox
      class={over() ? "ds-drop-active" : undefined}
      title="Import"
      actions={<Button size="xs" active={over()} text="Simulate drag" onClick={() => setOver(!over())} />}
    >
      <DropZone icon="file-earmark-arrow-down" active={over()}>
        Drop an image here
      </DropZone>
    </GroupBox>
  );
}
// #endregion

// #region stat-cards
function StatCards() {
  return (
    <div class="site-row">
      <StatCard value="1,284" label="Chapters" />
      <StatCard value="12" label="Series" variant="primary" />
      <StatCard value="96%" label="Cached" variant="success" />
      <StatCard value="5" label="Stale" variant="warning" />
      <StatCard value="3" label="Failed" variant="danger" />
      <StatCard value="–" label="Unknown" variant="neutral" />
    </div>
  );
}
// #endregion

// #region tag-pills
function TagPills() {
  return (
    <div class="site-row">
      <For each={["character", "copyright", "meta", "artist", "pairing", "status", "rank-3"]}>
        {(kind) => <span class={`tag-pill tag-${kind}`}>{kind}</span>}
      </For>
    </div>
  );
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "banner",
    title: "Banner",
    group: "feedback",
    icon: "exclamation-square",
    summary: "Full-width inline notice banner in four semantic tones (info, ok, warn, error) with optional trailing actions.",
    imports: `import { Banner } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Tones" desc='Error banners are announced right away (role="alert"); the others politely (role="status").' code={code("banner-tones")}>
          <BannerTones />
        </Example>
        <PropsTable
          title="BannerProps"
          rows={[
            ["children", "JSX.Element", "", "The message, one line."],
            ["tone", '"info" | "ok" | "warn" | "error"', '"info"', ""],
            ["icon", "string", "", "Bootstrap Icons name without bi-."],
            ["actions", "JSX.Element", "", "Small buttons at the end."],
          ]}
        />
        <ClassTable rows={[["ds-banner (--ok, --warn, --error), ds-banner-actions", "The banner and its actions."]]} />
      </>
    ),
  },
  {
    id: "loading",
    title: "Loading, empty and error",
    group: "feedback",
    icon: "hourglass-split",
    summary: "Spinning yin-yang indicator, empty state placeholder, retryable error row, and a delayed spinner hook that prevents flicker on fast loads.",
    imports: `import { Loading, EmptyState, ErrorRetryRow, useDelayedSpinner } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Loading" desc="Say what is happening as a gerund; the ellipsis is added." code={code("loading-states")}>
          <LoadingStates />
        </Example>
        <Example title="Empty and error" code={code("empty-error")}>
          <EmptyAndError />
        </Example>
        <Example title="useDelayedSpinner" desc="Fast loads never flash a spinner. Try both buttons." code={code("delayed-spinner")}>
          <DelayedSpinner />
        </Example>
        <PropsTable
          title="Loading"
          rows={[
            ["message", "JSX.Element", '"Loading"', "What is happening."],
            ["inline", "boolean", "false", "Small and left-aligned, for panels and rows."],
          ]}
        />
        <PropsTable
          title="EmptyState, ErrorRetryRow, useDelayedSpinner"
          rows={[
            ["EmptyState icon / children", "string / JSX.Element", "", "Icon name and the message."],
            ["ErrorRetryRow message", "JSX.Element", "", 'role="alert"'],
            ["ErrorRetryRow onRetry", "() => void", "", ""],
            ["ErrorRetryRow retryText", "string", '"Retry"', ""],
            ["useDelayedSpinner(loading, delayMs)", "(Accessor<boolean>, number) => Accessor<boolean>", "140", "True once loading has stayed true for delayMs."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-loading-screen (--inline), ds-yinyang-spinner, ds-loading-text", "Loading."],
            ["ds-empty-state", "Empty state."],
            ["ds-error-row", "Error with retry."],
          ]}
        />
      </>
    ),
  },
  {
    id: "progress",
    title: "ProgressBar, ProgressLine and DropZone",
    group: "feedback",
    icon: "bar-chart-steps",
    summary: "Determinate and indeterminate progress bars, thin row-level progress lines, and a dashed drag-and-drop file target.",
    imports: `import { ProgressBar, ProgressLine, DropZone } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Progress bars" desc="Leave value out for a busy bar. thin is a 3px line for under a row; error turns it red." code={code("progress-bars")}>
          <ProgressBars />
        </Example>
        <Example title="Progress line" desc="A short bar with its text beside it, for the body of a list row. sw-clamp-2 keeps a long name to two lines." code={code("progress-line")}>
          <ProgressLines />
        </Example>
        <Example
          title="Drop zone"
          desc="To light up a whole panel while files are over it, put ds-drop-active on the panel. isPointOver() in soulwindow/runtime does the hit test."
          code={code("drop-zone")}
        >
          <DropZoneDemo />
        </Example>
        <PropsTable
          title="ProgressBarProps"
          rows={[
            ["value", "number", "", "0..1, clamped. Undefined: busy."],
            ["thin", "boolean", "false", ""],
            ["error", "boolean", "false", ""],
            ["aria-label", "string", "", "Give every bar a name."],
            ["class / style", "", "", ""],
          ]}
        />
        <PropsTable title="ProgressLineProps" rows={[["children", "JSX.Element", "", "What runs now."], ["value / thin / error / aria-label", "", "", "As ProgressBar."]]} />
        <PropsTable
          title="DropZoneProps"
          rows={[
            ["children", "JSX.Element", "", "The line of text."],
            ["icon", "string", '"image"', ""],
            ["active", "boolean", "false", "Files are being dragged over it."],
            ["class / style", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-progress-track (--indeterminate, --thin, --error), ds-progress-fill", "Progress bar."],
            ["ds-progress-col, ds-progress-header, ds-progress-pct", "A label and percentage over a bar."],
            ["sw-progress-line, sw-progress-line-text", "Bar and text on one line."],
            ["ds-drop-zone, ds-drop-icon, ds-drop-active", "Drop target."],
            ["sw-checker", "Transparency checkerboard behind images."],
          ]}
        />
      </>
    ),
  },
  {
    id: "stat-card",
    title: "StatCard and tag pills",
    group: "feedback",
    icon: "123",
    summary: "Compact metric card in five semantic tones, plus colour-coded tag pills.",
    imports: `import { StatCard } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Stat cards" code={code("stat-cards")}>
          <StatCards />
        </Example>
        <Example title="Tag pills" desc="Plain CSS: .tag-pill plus a kind class." code={code("tag-pills")}>
          <TagPills />
        </Example>
        <PropsTable
          title="StatCardProps"
          rows={[
            ["value", "JSX.Element", "", ""],
            ["label", "JSX.Element", "", ""],
            ["variant", '"primary" | "success" | "warning" | "danger" | "neutral"', "", "Colour of the value."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-stat-card (--primary …), ds-stat-val, ds-stat-lbl", "Stat card."],
            ["tag-pill + tag-character, tag-copyright, tag-meta, tag-artist, tag-pairing, tag-status, tag-rank-3", "Tag pills."],
          ]}
        />
      </>
    ),
  },
  {
    id: "toast-busy",
    title: "Toast and BusyOverlay",
    group: "feedback",
    icon: "chat-square-text",
    summary: "Transient status toasts and blocking progress overlays for long-running operations.",
    imports: `import { Toast, ToastStack, BusyOverlay } from "soulwindow/solid";`,
    render: () => (
      <>
        <Example title="Toasts and busy overlay" desc="Shown inline here; omit inline to float over the viewport." code={code("toast-busy")}>
          <ToastAndBusyDemo />
        </Example>
        <Example title="Several toasts" desc="ToastStack keeps them from covering each other." code={code("toast-busy")}>
          <ToastStackDemo />
        </Example>
        <ClassTable
          rows={[
            ["sw-toast (--inline, --ok, --warn, --err), sw-toast-msg, sw-toast-actions", "Toast notification."],
            ["sw-toast-stack", "ToastStack: holds several inline toasts at the bottom of the window, the newest last."],
            ["sw-busy (--inline), sw-busy-card, sw-busy-title, sw-busy-actions", "Blocking progress overlay."],
          ]}
        />
      </>
    ),
  },
];
