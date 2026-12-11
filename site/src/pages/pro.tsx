import { createSignal, For, onSettled } from "solid-js";
import { Button, Icon, useSoulWindow } from "../../../solid";
import { LcdDigits, MenuBar, SeekBar } from "../../../solid/pro";
import { Daw } from "../../../showcase/src/App";
import "../../../showcase/src/showcase.css";
import showcaseSource from "../../../showcase/src/App.tsx?raw";
import { sw } from "../sw";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./pro.tsx?raw";

const code = regions(source);
const showcaseCode = regions(showcaseSource);

// #region menu-bar
function MenuBarDemo() {
  const [loop, setLoop] = createSignal(true);
  const [last, setLast] = createSignal("–");
  return (
    <div class="daw-app site-daw-frame" data-density="compact">
      <MenuBar
        brand={
          <>
            <Icon name="soundwave" /> editor
          </>
        }
        menus={[
          {
            label: "File",
            items: [
              { label: "Open folder…", shortcut: "Ctrl+O", action: () => setLast("Open folder") },
              { label: "Save", shortcut: "Ctrl+S", action: () => setLast("Save") },
              "separator",
              { label: "Export…", action: () => {}, disabled: true },
            ],
          },
          {
            label: "Edit",
            items: [
              { label: "Undo", shortcut: "Ctrl+Z", action: () => setLast("Undo") },
              { label: "Redo", shortcut: "Ctrl+Y", action: () => setLast("Redo") },
            ],
          },
          { label: "View", items: [{ label: "Loop playback", checked: loop(), action: () => setLoop(!loop()) }] },
        ]}
      >
        <span class="daw-doc-title">
          <span class="daw-dirty-dot" /> song.json <span class="daw-doc-path">last: {last()}</span>
        </span>
      </MenuBar>
    </div>
  );
}
// #endregion

// #region transport
function Transport() {
  const [playing, setPlaying] = createSignal(false);
  const [loop, setLoop] = createSignal(true);
  const [seconds, setSeconds] = createSignal(83.45);
  onSettled(() => {
    const timer = setInterval(() => {
      if (playing()) setSeconds((s) => Math.round((s + 0.05) * 100) / 100);
    }, 50);
    return () => clearInterval(timer);
  });
  const clock = () => {
    const s = seconds();
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(2).padStart(5, "0")}`;
  };
  return (
    <div class="daw-app site-daw-frame" data-density="compact">
      <div class="daw-transport">
        <div class="daw-transport-group">
          <button class="daw-tbtn" title="To start" onClick={() => setSeconds(0)}>
            <Icon name="skip-start-fill" />
          </button>
          <button class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]} title="Play" onClick={() => setPlaying(!playing())}>
            <Icon name={playing() ? "pause-fill" : "play-fill"} />
          </button>
          <button class={["daw-tbtn", { "daw-on": loop() }]} title="Loop" onClick={() => setLoop(!loop())}>
            <Icon name="repeat" />
          </button>
        </div>
        <div class="daw-lcd">
          <div class="daw-lcd-glass">
            <span class={["daw-lcd-ann", { "daw-lcd-ann--on": playing() }]}>{playing() ? "PLAY" : "STOP"}</span>
            <span class="daw-lcd-main">
              <LcdDigits text={clock()} />
            </span>
            <span class="daw-lcd-sub">
              <span class="daw-lcd-label">BPM</span>
              <span class="daw-lcd-amber">
                <LcdDigits text="128.0" />
              </span>
            </span>
          </div>
        </div>
        <div class="daw-transport-spacer" />
        <div class="daw-transport-group">
          <span class="daw-chip daw-chip--ok">GPU</span>
          <span class="daw-chip daw-chip--warn">UNSAVED</span>
        </div>
      </div>
    </div>
  );
}
// #endregion

// #region seek-bar
function SeekBarDemo() {
  const [frame, setFrame] = createSignal(40);
  return (
    <div class="site-col" data-density="compact">
      <SeekBar
        aria-label="Seek"
        value={frame()}
        max={239}
        marks={[
          { value: 96, title: "Key frame 96" },
          { value: 180, title: "Key frame 180" },
        ]}
        format={(f) => `Frame ${f} · 0:${String(Math.floor(f / 24)).padStart(2, "0")}`}
        onInput={setFrame}
      />
      <span class="ds-muted">Frame {frame()}: drag, click, or use the arrow keys.</span>
    </div>
  );
}
// #endregion

// #region tone-parts
function ToneParts() {
  const [beat, setBeat] = createSignal(0);
  onSettled(() => {
    const timer = setInterval(() => setBeat((b) => (b + 1) % 4), 500);
    return () => clearInterval(timer);
  });
  return (
    <div class="site-col" data-density="compact">
      <div class="site-row">
        <button class="win-button ds-btn-compact daw-btn-err">
          <Icon name="record-circle" /> Render
        </button>
        <button class="win-button ds-btn-compact daw-btn-ok">
          <Icon name="film" /> Encode
        </button>
        <button class="win-button ds-btn-compact daw-btn-warn">Re-solve</button>
        <button class="win-button ds-btn-compact daw-btn-err daw-btn-ghost">
          <Icon name="trash" /> Remove
        </button>
        <Button class="ds-btn-compact daw-btn-ghost" text="Ghost" />
      </div>
      <div class="site-row">
        <span class="site-row" role="img" aria-label="Beat indicator">
          <For each={[0, 1, 2, 3]}>{(i) => <span class={["daw-beat-dot", { "daw-beat-dot--on": beat() === i, "daw-beat-dot--down": i === 0 }]} />}</For>
        </span>
        <input class="daw-range site-range" type="range" min="0" max="100" value="70" aria-label="Volume" />
      </div>
    </div>
  );
}
// #endregion

function EditorExample() {
  const s = useSoulWindow(sw);
  // Repaints the timeline canvas when the colours change.
  const tick = () => `${s.theme()}|${s.accent()}|${s.density()}`.length + Math.random();
  return <Daw tick={tick()} />;
}

export const pages: PageDef[] = [
  {
    id: "editor",
    title: "Editor layout",
    group: "pro",
    icon: "soundwave",
    summary: "The DAW / NLE chrome Lyric-Sync and probable-video-editor share: menu bar, transport, docks, timeline, status bar.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { MenuBar, LcdDigits, SeekBar } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <P>
          The editor layer is opt-in: import <code>soulwindow/css/pro/daw.css</code>. Editors use compact density. Timeline canvases read their colours
          from the <code>--tl-*</code> tokens with <code>readTokens("--tl-")</code>, so they follow the theme and accent.
        </P>
        <Example title="A whole editor" desc="The same layout as the showcase page (showcase/src/App.tsx)." code={showcaseCode("daw")}>
          <EditorExample />
        </Example>
        <ClassTable
          rows={[
            ["daw-app", "The editor's root: full-height column, compact text."],
            ["daw-menubar …", "Menu bar (use MenuBar)."],
            ["daw-transport, daw-transport-group, daw-tbtn (.daw-on, .daw-tbtn-play)", "Transport bar and its buttons."],
            ["daw-upper, daw-dock, daw-center, daw-panel-title, daw-panel-body", "Docks and panels."],
            ["daw-tabs, daw-tab (--active), daw-tab-count", "Dock tabs."],
            ["daw-splitter (--v)", "Resize handle."],
            ["daw-timeline-panel, daw-timeline, daw-track-header(s)", "Timeline frame around a canvas."],
            ["daw-statusbar, daw-status-cell (--grow), daw-status-dot", "Status bar."],
            ["daw-cm-host", "Host for CodeMirror 6, with its autocomplete popup."],
          ]}
        />
      </>
    ),
  },
  {
    id: "menu-bar",
    title: "MenuBar",
    group: "pro",
    icon: "menu-app",
    summary: "The classic File / Edit / View menu bar with shortcut hints, check marks and keyboard navigation.",
    imports: `import { MenuBar } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Menu bar" desc="Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus." code={code("menu-bar")}>
          <MenuBarDemo />
        </Example>
        <PropsTable
          title="MenuBarProps"
          rows={[
            ["menus", "MenuDef[]", "", "{ label, items }; an item is { label, action, shortcut?, disabled?, checked? } or \"separator\"."],
            ["brand", "JSX.Element", "", "App icon and name on the left."],
            ["children", "JSX.Element", "", "Right side: document title, status."],
          ]}
        />
      </>
    ),
  },
  {
    id: "transport",
    title: "Transport and VFD readout",
    group: "pro",
    icon: "play-btn",
    summary: "Transport buttons, the seven-segment VFD clock (LcdDigits) and status chips. Press play.",
    imports: `import { LcdDigits } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Transport" code={code("transport")}>
          <Transport />
        </Example>
        <PropsTable
          title="LcdDigits"
          rows={[
            ["text", "string", "", "Digits, colon, dot, minus and space. Updates in place, one glow per row."],
            ["class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-lcd, daw-lcd-glass", "The always-dark glass."],
            ["daw-lcd-main, daw-lcd-sub, daw-lcd-label, daw-lcd-amber", "Big clock, second row, labels, amber digits."],
            ["daw-lcd-ann (--on)", "Annunciator (PLAY / STOP)."],
            ["daw-chip (--ok, --warn, --err)", "Status chips."],
          ]}
        />
        <P>
          Without Solid, <code>seg7Html()</code> and <code>seg7Set()</code> in soulwindow/runtime render and update the same digits.
        </P>
      </>
    ),
  },
  {
    id: "seek-bar",
    title: "SeekBar",
    group: "pro",
    icon: "skip-forward",
    summary: "A frame seek bar for players: drag, click, arrow keys, marks and a hover tip.",
    imports: `import { SeekBar } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Seek bar" code={code("seek-bar")}>
          <SeekBarDemo />
        </Example>
        <PropsTable
          title="SeekBarProps"
          rows={[
            ["value", "number", "", "0..max."],
            ["max", "number", "", "Last position (frame count − 1); 0 makes the bar inert."],
            ["onInput", "(value: number) => void", "", "Every change while dragging or stepping."],
            ["onScrubStart / onScrubEnd", "() => void", "", "Pause playback while scrubbing, resume after."],
            ["marks", "{ value: number; title?: string }[]", "", "Ticks on the track."],
            ["format", "(value: number) => string", "", "Hover tip and screen-reader value."],
            ["disabled", "boolean", "false", ""],
            ["aria-label / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["daw-seek …", "Same markup as seekBar() in soulwindow/vanilla."]]} />
      </>
    ),
  },
  {
    id: "editor-parts",
    title: "Tone buttons, beat dots, range",
    group: "pro",
    icon: "sliders2-vertical",
    summary: "The small editor parts: tone modifiers for buttons, a square beat indicator and a flat range slider.",
    imports: `import "soulwindow/css/pro/daw.css";`,
    render: () => (
      <>
        <Example title="Parts" code={code("tone-parts")}>
          <ToneParts />
        </Example>
        <ClassTable
          rows={[
            ["daw-btn-ok, daw-btn-warn, daw-btn-err", "Tone modifiers on .win-button and .daw-tbtn."],
            ["daw-btn-ghost", "No fill until hover."],
            ["daw-beat-dot (--on, --down)", "Beat indicator; --down marks the downbeat."],
            ["daw-range", "Flat input[type=range]."],
          ]}
        />
      </>
    ),
  },
];
