import { createSignal, For, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Button, GroupBox, Icon, label, useSoulWindow, type IconNode } from "../../../solid";
import { dbToLevel, Fader, Knob, LcdDigits, LevelMeter, MenuBar, PianoKeys, SeekBar, Splitter, TrackToggle, type TrackToggleKind } from "../../../solid/pro";
import { Daw } from "../../../showcase/src/App";
import "../../../showcase/src/showcase.css";
import showcaseSource from "../../../showcase/src/App.tsx?raw";
import { attachPlayer, formatTime, readTokens, sectionAt, themeMenuItems, TRANSPORT_ICONS, type PlayerFrame } from "../../../runtime/index.js";
import { sw } from "../sw";
import { ClassTable, CodeBlock, DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./pro.tsx?raw";

const code = regions(source);
const showcaseCode = regions(showcaseSource);

// #region menu-bar
function MenuBarDemo() {
  const s = useSoulWindow(sw);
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
          // One item per theme and the layout choices; reading them from the signals keeps the marks current.
          { label: "Theme", items: themeMenuItems(sw, { state: s, layouts: [{ pref: "auto", label: "Layout: Auto" }, { pref: "mobile", label: "Layout: Mobile" }] }) },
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

// #region splitter
function SplitterDemo() {
  const [width, setWidth] = createSignal(160);
  const [height, setHeight] = createSignal(60);
  return (
    <div class="daw-app site-daw-frame" data-density="compact" style={{ height: "180px" }}>
      <div class="daw-upper">
        <div class="daw-dock" style={{ width: `${width()}px` }}>
          <div class="daw-panel-title">Library</div>
        </div>
        <Splitter vertical size={width()} min={80} max={300} defaultSize={160} onInput={setWidth} aria-label="Library width" title="Drag to resize; double-click to reset" />
        <div class="daw-center">
          <div class="daw-panel-title">Monitor</div>
        </div>
      </div>
      <Splitter before size={height()} min={30} max={100} defaultSize={60} onInput={setHeight} aria-label="Timeline height" />
      <div class="daw-timeline-panel" style={{ height: `${height()}px` }} />
    </div>
  );
}
// #endregion

// #region piano-keys
function PianoDemo() {
  const [chord, setChord] = createSignal([60, 64, 67]);
  const toggle = (note: number) => setChord(chord().includes(note) ? chord().filter((n) => n !== note) : [...chord(), note].sort((a, b) => a - b));
  return <PianoKeys low={60} high={83} pressed={chord()} root={chord()[0]} onKey={toggle} keyLabel={(n) => (n % 12 ? undefined : `C${n / 12 - 1}`)} aria-label="Chord" />;
}
// #endregion

// #region pattern-grid
const ROWS = ["C-5 01 v64 A06", "··· ·· ··· ···", "D#5 01 p32 ···", "··· ·· ··· E08", "G-5 02 ··· T7D", "=== ·· ··· ···", "··· ·· v20 ···", "C-6 02 ··· S91"];
const PARTS = [["note", 0, 3], ["instr", 4, 6], ["volume", 7, 10], ["pitch", 11, 14]] as const;

function PatternGrid() {
  let canvas!: HTMLCanvasElement;
  const paint = () => {
    const c = readTokens("--trk-");
    const g = canvas.getContext("2d")!;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = 240 * ratio;
    canvas.height = ROWS.length * 18 * ratio;
    g.scale(ratio, ratio);
    g.font = "13px monospace";
    g.textBaseline = "middle";
    const w = g.measureText("0").width;
    ROWS.forEach((text, row) => {
      g.fillStyle = (row === 2 ? c.cursorRow : row === 5 ? c.playRow : row % 4 ? c.bg : c.measure)!;
      g.fillRect(0, row * 18, 240, 18);
      g.fillStyle = c.gutter!;
      g.fillRect(0, row * 18, 30, 18);
      g.fillStyle = (row % 4 ? c.dim : c.text)!;
      g.fillText(String(row).padStart(2), 6, row * 18 + 9);
      for (const [kind, from, to] of PARTS) {
        const part = text.slice(from, to);
        g.fillStyle = (part.startsWith("·") ? c.dim : c[part === "===" ? "special" : kind])!;
        g.fillText(part, 40 + from * w, row * 18 + 9);
      }
    });
  };
  onSettled(() => {
    paint();
    return sw.subscribe(paint);
  });
  return <canvas ref={canvas} style={{ width: "240px", height: `${ROWS.length * 18}px` }} role="img" aria-label="Part of a tracker pattern" />;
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

// #region player
const SONG = [{ name: "Intro", start: 0 }, { name: "Verse", start: 14 }, { name: "Chorus", start: 41 }, { name: "Outro", start: 78 }];
function PlayerDemo() {
  let frame!: HTMLDivElement;
  let fullButton!: HTMLButtonElement;
  let player: PlayerFrame | undefined;
  const s = useSoulWindow(sw);
  const [playing, setPlaying] = createSignal(false);
  const [time, setTime] = createSignal(22);
  const toggle = () => {
    const next = !playing();
    setPlaying(next);
    player?.setPlaying(next);
  };
  onSettled(() => {
    const attached = (player = attachPlayer(frame, { fullButton, onToggle: toggle }));
    const timer = setInterval(() => playing() && setTime((t) => (t + 0.1) % 95), 100);
    return () => {
      clearInterval(timer);
      attached.destroy();
    };
  });
  return (
    <div class="daw-app site-daw-frame" data-density={s.isMobile() ? undefined : "compact"} style={{ height: s.isMobile() ? "auto" : "260px" }}>
      <div class="daw-player" ref={frame}>
        <div class="daw-player-view" />
        <div class="daw-player-controls">
          <SeekBar
            aria-label="Seek"
            value={Math.round(time() * 10)}
            max={950}
            marks={SONG.slice(1).map((x) => ({ value: x.start * 10, title: x.name }))}
            format={(v) => `${formatTime(v / 10)}  ${sectionAt(SONG, v / 10)?.name ?? ""}`}
            onInput={(v) => setTime(v / 10)}
          />
          <div class="daw-transport">
            <div class="daw-transport-group daw-player-main">
              <button class="daw-tbtn" title="To start" aria-label="To start" innerHTML={TRANSPORT_ICONS.start} onClick={() => setTime(0)} />
              <button
                class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]}
                title="Play"
                aria-label={playing() ? "Pause" : "Play"}
                innerHTML={playing() ? TRANSPORT_ICONS.pause : TRANSPORT_ICONS.play}
                onClick={toggle}
              />
            </div>
            <span class="daw-player-time">
              {formatTime(time())} <span class="sw-muted">/ {formatTime(95)}</span>
            </span>
            <span class="daw-player-stat">1920×1080 · 60 FPS</span>
            <div class="daw-transport-spacer" />
            <input class="daw-range daw-player-vol" type="range" min="0" max="1" step="0.05" value="0.8" aria-label="Volume" />
            {/* In the mobile layout a sheet that the next button opens. */}
            <div class="daw-player-more">
              <label class="daw-player-field">
                <span class="sw-muted">SPEED:</span>
                <select class="input-field ds-select" aria-label="Playback speed">
                  <option>1×</option>
                  <option>2×</option>
                </select>
              </label>
            </div>
            <div class="daw-transport-group">
              <button class="daw-tbtn daw-player-more-btn" title="Settings" />
              <button class="daw-tbtn" ref={fullButton} title="Fullscreen" />
            </div>
          </div>
        </div>
      </div>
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

// #region knob
function KnobDemo() {
  const [gain, setGain] = createSignal(-6);
  const [pan, setPan] = createSignal(0);
  const [undo, setUndo] = createSignal<string[]>([]);
  // onCommit fires once per gesture: one undo step for a whole drag.
  const pushUndo = (step: string) => setUndo([...undo(), step].slice(-3));
  return (
    <div class="site-row">
      <Knob
        aria-label="Gain"
        value={gain()}
        min={-60}
        max={12}
        step={0.5}
        defaultValue={0}
        format={(v) => `${v.toFixed(1)} dB`}
        onChange={setGain}
        onCommit={(v) => pushUndo(`gain ${v.toFixed(1)} dB`)}
      />
      <span class="ds-mono">{gain().toFixed(1)} dB</span>
      <Knob
        aria-label="Pan"
        value={pan()}
        min={-1}
        max={1}
        step={0.01}
        origin={0}
        defaultValue={0}
        format={(v) => (v === 0 ? "Centre" : `${Math.round(Math.abs(v) * 100)}% ${v < 0 ? "left" : "right"}`)}
        onChange={setPan}
        onCommit={(v) => pushUndo(`pan ${v.toFixed(2)}`)}
      />
      <span class="ds-mono">{pan().toFixed(2)}</span>
      <Knob aria-label="Drive" value={0.4} disabled />
      <span class="ds-muted">Undo steps: {undo().join(", ") || "none yet"}</span>
    </div>
  );
}
// #endregion

// #region level-meter
function LevelMeterDemo() {
  const [db, setDb] = createSignal([-Infinity, -Infinity]);
  const [peak, setPeak] = createSignal([0, 0]);
  const [clipped, setClipped] = createSignal(false);
  onSettled(() => {
    let t = 0;
    const timer = setInterval(() => {
      t += 0.05;
      // A made-up signal in dBFS, with the odd spike over 0 dB.
      const next = [0, 1].map((ch) => -18 + 8 * Math.sin(t * 1.6 + ch) + Math.random() * 4 + (Math.random() < 0.01 ? 16 : 0));
      setDb(next);
      // Peak hold without a timer: the line falls slowly towards the level.
      setPeak(peak().map((p, ch) => Math.max(dbToLevel(next[ch]!), p - 0.005)));
      if (next.some((v) => v >= 0)) setClipped(true);
    }, 50);
    return () => clearInterval(timer);
  });
  const text = (v: number) => (v > -100 ? v.toFixed(1) : "-inf");
  return (
    <div class="site-row">
      <div class="daw-meter-pair" role="group" aria-label="Master level">
        <LevelMeter level={dbToLevel(db()[0]!)} peak={peak()[0]} clipped={clipped()} label="L" readout={text(db()[0]!)} aria-label="Left" />
        <LevelMeter level={dbToLevel(db()[1]!)} peak={peak()[1]} clipped={clipped()} label="R" readout={text(db()[1]!)} aria-label="Right" />
      </div>
      <LevelMeter gradient level={dbToLevel(db()[0]!)} peak={peak()[0]} label="Zones" aria-label="Left, zone gradient" />
      <div class="site-col site-meter-col">
        <LevelMeter orientation="horizontal" level={dbToLevel(db()[0]!)} peak={peak()[0]} clipped={clipped()} readout={text(db()[0]!)} aria-label="Left" />
        <LevelMeter orientation="horizontal" gradient level={dbToLevel(db()[1]!)} peak={peak()[1]} clipped={clipped()} readout={text(db()[1]!)} aria-label="Right" />
        <div class="site-row">
          <Button size="xs" text="Reset clip" onClick={() => setClipped(false)} />
        </div>
      </div>
    </div>
  );
}
// #endregion

// #region fader
function FaderDemo() {
  const [gain, setGain] = createSignal(0);
  const [mute, setMute] = createSignal(false);
  const [solo, setSolo] = createSignal(false);
  const level = () => (mute() ? 0 : Math.max(0, Math.min(1, (gain() + 60) / 72)));
  return (
    <div class="site-row">
      <div class="daw-channel" role="group" aria-label="Lead Vocal channel">
        <button type="button" class="daw-channel-header" aria-pressed="true">
          <span class="daw-channel-index">01</span>
          <span class="daw-channel-name">Lead</span>
        </button>
        <div class="daw-channel-toggles">
          <TrackToggle kind="mute" pressed={mute()} onChange={setMute} aria-label="Mute Lead" />
          <TrackToggle kind="solo" pressed={solo()} onChange={setSolo} aria-label="Solo Lead" />
        </div>
        <div class="daw-channel-slot">
          <Fader
            aria-label="Lead gain"
            value={gain()}
            min={-60}
            max={12}
            step={0.5}
            defaultValue={0}
            marks={[
              { value: 12, label: "+12" },
              { value: 0, label: "0", unity: true },
              { value: -12, label: "-12" },
              { value: -24, label: "-24" },
              { value: -48, label: "-48" },
            ]}
            format={(v) => `${v.toFixed(1)} dB`}
            onChange={setGain}
          />
          <LevelMeter level={level()} gradient aria-label="Lead peak" />
        </div>
        <div class="daw-channel-readout">
          <span>{gain().toFixed(1)} dB</span>
        </div>
      </div>
      <div class="site-col site-meter-col">
        <Fader
          orientation="horizontal"
          aria-label="Send level"
          value={gain()}
          min={-60}
          max={12}
          step={0.5}
          defaultValue={0}
          onChange={setGain}
        />
        <span class="ds-muted">Drag, use wheel or arrow keys, double-click to reset to 0 dB.</span>
      </div>
    </div>
  );
}
// #endregion

// #region musical-icons
const ICON_VOCALS: IconNode = [
  ["path", { d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" }],
  ["circle", { cx: "16", cy: "7", r: "5" }],
];
const ICON_DRUMS: IconNode = [
  ["path", { d: "m2 2 8 8" }],
  ["path", { d: "m22 2-8 8" }],
  ["ellipse", { cx: "12", cy: "9", rx: "10", ry: "5" }],
  ["path", { d: "M7 13.4v7.9" }],
  ["path", { d: "M12 14v8" }],
  ["path", { d: "M17 13.4v7.9" }],
  ["path", { d: "M2 9v8a10 5 0 0 0 20 0V9" }],
];
const ICON_WAVE: IconNode = [
  ["path", { d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" }],
];

function MusicalIconsDemo() {
  return (
    <div class="site-row">
      <span class="daw-chip"><Icon node={ICON_VOCALS} size={13} /> Vocals</span>
      <span class="daw-chip"><Icon node={ICON_DRUMS} size={13} /> Drums</span>
      <span class="daw-chip"><Icon node={ICON_DRUMS} size={13} struck /> No Drums</span>
      <span class="daw-chip"><Icon node={ICON_WAVE} size={13} /> Waveform</span>
    </div>
  );
}
// #endregion

// #region track-toggles
const KINDS: TrackToggleKind[] = ["mute", "solo", "arm", "monitor"];

function TrackTogglesDemo() {
  const [state, setState] = createSignal<Record<TrackToggleKind, boolean>>({ mute: false, solo: true, arm: true, monitor: false });
  return (
    <div class="site-row">
      <span class="ds-label-sm">Vocals</span>
      <span class="site-row site-toggle-row">
        <For each={KINDS}>
          {(kind) => (
            <TrackToggle
              kind={kind}
              pressed={state()[kind]}
              aria-label={`${label(kind === "arm" ? "recordArm" : kind)} Vocals`}
              onChange={(on) => setState({ ...state(), [kind]: on })}
            />
          )}
        </For>
        <TrackToggle kind="mute" pressed={false} disabled />
      </span>
    </div>
  );
}
// #endregion

/** Tokens a component reads, with what each sets. */
function TokenTable(props: { title?: string; rows: [token: string, desc: JSX.Element][] }) {
  return (
    <GroupBox class="site-props" title={props.title ?? "Tokens"}>
      <DocTable aria-label={props.title ?? "Tokens"} headers={["Token", "What it sets"]} rows={props.rows.map(([t, d]) => [<code>{t}</code>, d])} />
    </GroupBox>
  );
}

const KNOB_MARKUP = `<div class="daw-knob" role="slider" tabindex="0" aria-label="Gain"
     aria-valuemin="-60" aria-valuemax="12" aria-valuenow="-6"
     style="--daw-knob-angle: 67.5; --daw-knob-origin: -135">
  <span class="daw-knob-face"><span class="daw-knob-pointer"></span></span>
</div>`;

const METER_MARKUP = `<div class="daw-meter is-warn" role="meter" aria-label="Left"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="74" aria-valuetext="-15.6"
     style="--daw-meter-level: 0.74; --daw-meter-peak: 0.81">
  <span class="daw-meter-clip"></span>
  <span class="daw-meter-rail">
    <span class="daw-meter-fill"></span>
    <span class="daw-meter-peak"></span>
  </span>
  <span class="daw-meter-label">L</span>
  <span class="daw-meter-readout">-15.6</span>
</div>`;

const TOGGLE_MARKUP = `<button type="button" class="win-button daw-toggle daw-toggle--solo"
        aria-pressed="true" aria-label="Solo" title="Solo">S</button>`;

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
    summary: "DAW and NLE editor chrome shared by Lyric-Sync and probable-video-editor: menu bar, transport, docks, timeline, and status bar.",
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
            ["daw-splitter (--v)", "Resize handle (use Splitter)."],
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
    summary: "Desktop-style File / Edit / View menu bar with shortcut hints, checkmarks, and full arrow-key navigation.",
    imports: `import { MenuBar } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Menu bar" desc="Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus." code={code("menu-bar")}>
          <MenuBarDemo />
        </Example>
        <PropsTable
          title="MenuBarProps"
          rows={[
            ["menus", "MenuDef[]", "", "{ label, items }; an item is { label, action, shortcut?, disabled?, checked?, radio? } or \"separator\"."],
            ["brand", "JSX.Element", "", "App icon and name on the left."],
            ["children", "JSX.Element", "", "Right side: document title, status."],
          ]}
        />
        <P>
          <code>themeMenuItems(sw, opts)</code> in soulwindow/runtime builds the items of a Theme menu. For one drop-down in a bar the page already has, see <code>barMenu()</code> in soulwindow/vanilla.
        </P>
      </>
    ),
  },
  {
    id: "splitter",
    title: "Splitter",
    group: "pro",
    icon: "layout-split",
    summary: "Resize handle between two panes, for the pointer and the keyboard. The app keeps the size.",
    imports: `import { Splitter } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example
          title="Splitters"
          desc="Drag, or focus a bar and use the arrow keys (Shift for bigger steps), Home and End. A double click restores the default size."
          code={code("splitter")}
        >
          <SplitterDemo />
        </Example>
        <PropsTable
          title="SplitterProps"
          rows={[
            ["size", "number", "", "The pane's size now, px."],
            ["min", "number", "", ""],
            ["max", "number | (() => number)", "", "A function is read when a drag starts, for a limit that depends on the window."],
            ["vertical", "boolean", "false", "A vertical bar, which resizes a width."],
            ["before", "boolean", "false", "The pane is after the bar (right of it, below it)."],
            ["defaultSize", "number", "", "Restored by a double click."],
            ["onInput", "(size: number) => void", "", "Follows the pointer, clamped."],
            ["onCommit", "(size: number) => void", "", "The final size, once: save it here."],
            ["title / class / aria-label", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["daw-splitter (--v, .is-dragging)", "Same markup as splitter() in soulwindow/vanilla."]]} />
      </>
    ),
  },
  {
    id: "transport",
    title: "Transport and VFD readout",
    group: "pro",
    icon: "play-btn",
    summary: "Transport buttons, seven-segment VFD clock (LcdDigits), and status chips.",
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
    summary: "Scrubbable frame seek bar with drag, click, arrow-key stepping, keyframe marks, and hover tooltip.",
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
    id: "player",
    title: "Media player",
    group: "pro",
    icon: "collection-play",
    summary: "Frame of a film or movie player: picture, seek bar and transport, with controls that float over the picture in fullscreen.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { SeekBar } from "soulwindow/solid/pro";\nimport { attachPlayer, formatTime, sectionAt, TRANSPORT_ICONS } from "soulwindow/runtime";`,
    render: () => (
      <>
        <Example title="Player" desc="The app draws the picture and keeps the time; attachPlayer does the clicks, taps and fullscreen. In fullscreen the controls hide until the pointer reaches the foot of the screen, or a tap shows them. In the mobile layout the settings are a bottom sheet." code={code("player")}>
          <PlayerDemo />
        </Example>
        <ClassTable
          rows={[
            ["daw-player", "The frame. .is-full covers the window where the browser has no element fullscreen (iPhone). --sw-player-aspect is the shape of the picture in the mobile layout (16 / 9)."],
            ["daw-player--overlay", "Only the floating controls: for a frame that has its own layout, and its own transport outside fullscreen."],
            ["daw-player-view", "The picture: a canvas or video in it is fitted whole, on --sw-picture-bg."],
            ["daw-player-controls (.is-active, .is-shown)", "Seek bar and .daw-transport. In fullscreen shown while hovered or focused, or with one of these classes."],
            ["daw-player-main", "The .daw-transport-group with the buttons that move and play: a wide row of its own on a phone held upright."],
            ["daw-player-more, daw-player-more-btn", "The settings: part of the bar on desktop, a bottom sheet that the button opens in the mobile layout."],
            ["daw-player-time, daw-player-field, daw-player-vol", "Time text, a labelled select, the width of a .daw-range volume."],
            ["daw-player-stat", "Live numbers, shown only in fullscreen."],
          ]}
        />
        <DocTable
          aria-label="soulwindow/runtime"
          headers={["In soulwindow/runtime", "What it does"]}
          rows={[
            [<code>attachPlayer(frame, opts)</code>, "Clicks and taps on the picture, fullscreen, the phone turned sideways, the settings sheet, and a screen that stays on while it plays. Call setPlaying() when the player starts or stops."],
            [<code>playerKey(ev, player)</code>, "The keys of a player, in the app's keydown listener: space and K play, arrows seek and set the volume, J goes back 10 s, Home, End and 0 to 9 jump, PageUp and PageDown skip, comma and full stop step a frame, < and > change the speed, M, F and L switch. The app gives the actions."],
            [<code>formatTime(seconds)</code>, "1:23; minutes go on past the hour"],
            [<code>sectionAt(sections, t)</code>, "The last section that starts at or before t"],
            [<code>TRANSPORT_ICONS</code>, "SVG text for .daw-tbtn: start, prev, next, frameBack, frameFwd, play, pause, loop, vol, mute, more, fsOn, fsOff"],
          ]}
        />
        <P>
          Without Solid, <code>timeSeek()</code> in soulwindow/vanilla is the seek bar over a song in seconds, with a mark for each section.
        </P>
      </>
    ),
  },
  {
    id: "editor-parts",
    title: "Tone buttons, beat dots, range",
    group: "pro",
    icon: "sliders2-vertical",
    summary: "Compact editor utilities: semantic tone button modifiers, beat indicator dots, and a flat range slider.",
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
  {
    id: "knob",
    title: "Knob",
    group: "pro",
    icon: "record-circle",
    summary: "Rotary knob supporting vertical drag, mouse wheel, keyboard stepping, double-click reset, and centre-origin pan arcs.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { Knob } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example
          title="Knobs"
          desc="Drag up or down (hold Shift for fine steps), turn the wheel over a knob, or focus it and use the arrows, Page Up / Page Down, Home and End. Double-click puts it back to its default. The pan knob's arc starts at the centre."
          code={code("knob")}
        >
          <KnobDemo />
        </Example>
        <PropsTable
          title="KnobProps"
          rows={[
            ["value", "number", "", "min..max."],
            ["min / max", "number", "0 / 1", ""],
            ["step", "number", "", "Values snap to it, counted from min. Without it a drag is continuous and keys and the wheel move 1/100 of the range."],
            ["defaultValue", "number", "min", "Where a double-click puts it."],
            ["origin", "number", "min", "Where the arc starts; 0 for a pan knob, so it fills both ways."],
            ["dragRange", "number", "200", "Pixels of vertical drag for the whole range. Shift makes it ten times finer."],
            ["onChange", "(value: number) => void", "", "Every change while dragging, stepping or turning the wheel."],
            ["onCommit", "(value: number) => void", "", "Once per gesture, with the value it ended on: pointer released, key released, wheel at rest (300 ms), double-click. For undo."],
            ["format", "(value: number) => string", "", "aria-valuetext, e.g. \"-6.0 dB\"."],
            ["disabled", "boolean", "false", ""],
            ["aria-label / aria-labelledby / title / id / class", "string", "", "Name it; it is a role=\"slider\"."],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-knob", "The control (role=\"slider\"). Set --daw-knob-angle inline: unitless degrees, -135 at min to 135 at max, 0 straight up. --daw-knob-origin (same units, default -135) is where the arc starts."],
            ["daw-knob-face", "The raised round face inside the arc."],
            ["daw-knob-pointer", "The indicator line. It turns about the knob's centre with one transform; do not set transform on it."],
            ["is-dragging", "On .daw-knob while dragged (the pressed look; :active works too)."],
            ["[aria-disabled=\"true\"]", "Dimmed, no drag cursor."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-knob-size", "Diameter, arc included (density: 26px compact, 32px desktop, 36px touch, 40px mobile with a 44px touch area)."],
            ["--sw-knob-ring", "Width of the value arc (3px, 4px in the mobile layout)."],
            ["--sw-knob-arc / --sw-knob-track", "The value part of the arc (the accent) and the rest of it."],
            ["--sw-knob-pointer", "The pointer line."],
            ["--sw-knob-bevel-hi / --sw-knob-bevel-lo", "The light and dark edges of the raised face (flat in high contrast)."],
          ]}
        />
        <P>Without Solid, write the markup and set the angle from your value: angle = -135 + 270 × (value − min) / (max − min).</P>
        <CodeBlock code={KNOB_MARKUP} />
      </>
    ),
  },
  {
    id: "level-meter",
    title: "LevelMeter",
    group: "pro",
    icon: "bar-chart-steps",
    summary: "Vertical or horizontal audio level meter with colour zones, peak-hold line, clip LED, and numeric readout.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { LevelMeter, dbToLevel } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example
          title="Meters"
          desc="A stereo pair, a meter with the zone gradient and two horizontal meters, fed by a made-up signal. The clip LEDs stay lit until reset."
          code={code("level-meter")}
        >
          <LevelMeterDemo />
        </Example>
        <P>
          The meter only draws. The app measures the audio, keeps the peak and latches the clip, and passes positions from 0 to 1 on its own scale.{" "}
          <code>dbToLevel(db, floorDb = -60)</code> maps dBFS linearly from the floor (0) to 0 dBFS (1); on that scale the default zones start at -18 dB
          (warn, 0.7), -6 dB (hot, 0.9) and 0 dB (clip, 1). By default the fill has the colour of the zone the level is in; <code>gradient</code> paints
          every zone up to the level instead.
        </P>
        <P>
          Accessibility: a meter is <code>role="meter"</code> with <code>aria-valuenow</code> in percent and the readout as its value text. Screen
          readers read it when the user reaches it and do not announce every change. Give it a name. When the same value can be read elsewhere, or for a
          meter inside a named group that says enough, pass <code>decorative</code> to hide it (<code>aria-hidden</code>).
        </P>
        <PropsTable
          title="LevelMeterProps"
          rows={[
            ["level", "number", "", "0..1, clamped."],
            ["peak", "number", "", "Peak-hold line, 0..1; none when left out."],
            ["clipped", "boolean", "false", "Lights the clip LED."],
            ["orientation", "\"vertical\" | \"horizontal\"", "\"vertical\"", ""],
            ["warnAt / hotAt / clipAt", "number", "0.7 / 0.9 / 1", "Zone edges, 0..1."],
            ["gradient", "boolean", "false", "Show every zone up to the level."],
            ["label", "string", "", "Short visible label (L, R); also the name when there is no aria-label."],
            ["readout", "string", "", "Visible value text, also aria-valuetext."],
            ["decorative", "boolean", "false", "aria-hidden instead of role=\"meter\"."],
            ["aria-label / id / class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-meter", "Vertical meter, 120px tall (set the height in your layout). Set --daw-meter-level (0..1) inline, and --daw-meter-peak for the peak line."],
            ["daw-meter--horizontal", "Horizontal; fills the width."],
            ["is-warn, is-hot, is-clip", "On .daw-meter: the zone the level is in, which colours the fill. None means ok."],
            ["daw-meter--gradient", "Paints every zone up to the level; zone edges from --daw-meter-warn-at / --daw-meter-hot-at / --daw-meter-clip-at (0.7, 0.9, 1)."],
            ["daw-meter-rail, daw-meter-fill, daw-meter-peak", "The sunken well, the fill (a clip, so it never lays out the page) and the peak-hold line."],
            ["daw-meter-clip (.is-clipped)", "The clip LED."],
            ["daw-meter-label, daw-meter-readout", "Label and value text (tabular figures)."],
            ["daw-meter-pair (--horizontal)", "Two meters side by side (stacked for horizontal ones)."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-meter-w", "Rail thickness (density: 6px compact, 8px desktop, 10px touch and mobile)."],
            ["--sw-meter-well", "Inside of the rail."],
            ["--sw-meter-ok / -warn / -hot / -clip", "Zone colours, set per theme."],
            ["--sw-meter-peak", "Peak-hold line."],
            ["--sw-meter-led-off / --sw-meter-clip-glow", "The unlit LED and the glow of a lit one (none in high contrast)."],
          ]}
        />
        <P>Without Solid, write the markup, set the custom properties and swap the zone class as the level moves:</P>
        <CodeBlock code={METER_MARKUP} />
      </>
    ),
  },
  {
    id: "fader",
    title: "Fader and channel strip",
    group: "pro",
    icon: "sliders",
    summary: "Linear mixer fader with dB scale marks, shift-fine drag, wheel/keyboard stepping, and channel strip chrome.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { Fader, LevelMeter, TrackToggle } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Channel strip & fader" desc="Vertical fader with unity mark inside a .daw-channel, plus a horizontal fader." code={code("fader")}>
          <FaderDemo />
        </Example>
        <PropsTable
          title="FaderProps"
          rows={[
            ["value", "number", "", "min..max."],
            ["min / max / step", "number", "0 / 1 / range/100", ""],
            ["defaultValue", "number", "min", "Double-click reset value."],
            ["orientation", "\"vertical\" | \"horizontal\"", "\"vertical\"", ""],
            ["marks", "FaderMark[]", "", "Optional scale ticks { value, label, unity? }."],
            ["onChange / onCommit", "(value: number) => void", "", "Live value and once-per-gesture commit."],
            ["format", "(value: number) => string", "", "aria-valuetext."],
            ["disabled", "boolean", "false", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-fader (--horizontal), daw-fader-track, daw-fader-fill, daw-fader-cap, daw-fader-notch", "Fader geometry; set --daw-fader-pos (0..1)."],
            ["daw-fader-wrap, daw-fader-marks, daw-fader-mark (--unity)", "Scale marks beside a fader."],
            ["daw-channel (--selected, --master), daw-channel-*", "Mixer channel strip container."],
            ["daw-doc-tabs, daw-doc-tab (--active), daw-doc-tab-btn, daw-doc-tab-close", "Closeable document tab strip."],
          ]}
        />
      </>
    ),
  },
  {
    id: "track-toggles",
    title: "TrackToggle",
    group: "pro",
    icon: "toggles",
    summary: "Compact mute, solo, record-arm, and input-monitoring buttons for track headers and mixer strips.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { TrackToggle } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Track toggles" desc="Click to toggle. Pressed, each kind has its own colour; the last one is disabled." code={code("track-toggles")}>
          <TrackTogglesDemo />
        </Example>
        <PropsTable
          title="TrackToggleProps"
          rows={[
            ["kind", "\"mute\" | \"solo\" | \"arm\" | \"monitor\"", "", "Picks the colours and the default text."],
            ["pressed", "boolean", "", "aria-pressed."],
            ["onChange", "(pressed: boolean, ev: MouseEvent) => void", "", "The new state; the event carries modifiers (Ctrl+click for exclusive solo)."],
            ["label", "string", "M / S / R / I", "Text on the face. The defaults come from label(\"muteShort\") …, so setLabels() translates them."],
            ["aria-label", "string", "Mute / Solo / Record arm / Input monitoring", "Accessible name and tooltip; name the track in a list (\"Mute Vocals\")."],
            ["title / disabled / id / class", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["win-button daw-toggle", "A square .win-button of --sw-toggle-size with a bold letter."],
            ["daw-toggle--mute, --solo, --arm, --monitor", "The kind."],
            ["[aria-pressed=\"true\"] or .active", "Pressed: the kind's colours."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-toggle-size", "The square (density: 18px compact, 20px desktop, 24px touch, 28px mobile with a 44px touch area)."],
            ["--sw-toggle-mute-bg / -text / -border", "Pressed mute (coral)."],
            ["--sw-toggle-solo-bg / -text / -border", "Pressed solo (amber)."],
            ["--sw-toggle-arm-bg / -text / -border", "Pressed record arm (red)."],
            ["--sw-toggle-monitor-bg / -text / -border", "Pressed input monitoring (the accent)."],
          ]}
        />
        <P>Without Solid:</P>
        <CodeBlock code={TOGGLE_MARKUP} />
      </>
    ),
  },
  {
    id: "musical-icons",
    title: "Musical icons (Lucide)",
    group: "pro",
    icon: "music-note-beamed",
    summary: "Render Lucide IconNode SVG tuples via <Icon node={...} /> or svgIcon(), with optional diagonal strike-through for negated stems.",
    imports: `import { Icon } from "soulwindow/solid";\nimport { Drum, Guitar, MicVocal, Piano } from "lucide";`,
    render: () => (
      <>
        <Example title="Stem icons" desc="Bootstrap Icons handle standard UI chrome; pass optional Lucide IconNode tuples to <Icon node={...} /> for musical/DAW symbols." code={code("musical-icons")}>
          <MusicalIconsDemo />
        </Example>
        <P>
          <code>lucide</code> is an optional peer dependency matching the pattern used in Sabitori. Pass <code>struck</code> for negated stems such as &ldquo;No Drums&rdquo;.
        </P>
        <ClassTable
          rows={[
            ["sw-icon-svg", "Inline SVG wrapper with currentColor stroke styling and 1em sizing."],
            ["sw-icon-svg--struck", "Adds a diagonal strike-through line (e.g. No Drums)."],
          ]}
        />
      </>
    ),
  },
  {
    id: "piano-keys",
    title: "PianoKeys",
    group: "pro",
    icon: "music-note-list",
    summary: "A piano keyboard that shows and picks notes: chord editors, key and range pickers.",
    imports: `import "soulwindow/css/pro/daw.css";\nimport { PianoKeys } from "soulwindow/solid/pro";`,
    render: () => (
      <>
        <Example title="Chord" desc="Click keys to change the chord. The ring marks the root." code={code("piano-keys")}>
          <PianoDemo />
        </Example>
        <PropsTable
          title="PianoKeysProps"
          rows={[
            ["low / high", "number", "", "First and last note (MIDI, 60 is middle C). A black key at an end is widened to the white one beside it."],
            ["pressed", "number[]", "[]", "Notes shown as pressed."],
            ["root", "number", "", "Note with a ring."],
            ["onKey", "(note: number, ev: MouseEvent) => void", "", ""],
            ["noteName", "(note: number) => string", "C4 for 60", "Tooltip and accessible name."],
            ["keyLabel", "(note: number) => string | undefined", "", "Text on a key."],
            ["disabled", "boolean", "false", ""],
          ]}
        />
        <P>
          Two octaves are about as much as fits a phone; <code>pianoLayout()</code> in soulwindow/runtime has the key positions for drawing a keyboard on a canvas.
        </P>
        <ClassTable rows={[["daw-piano, daw-key (--black, --root)", "The keyboard and its keys; pressed keys have aria-pressed=\"true\"."]]} />
        <TokenTable
          rows={[
            ["--sw-piano-h", "Height (density: 72px compact, 84px desktop, 96px touch, 120px mobile)."],
            ["--sw-key-white / -black / -border / -label / -root", "The keys; the same in every theme."],
          ]}
        />
      </>
    ),
  },
  {
    id: "canvas-tokens",
    title: "Canvas tokens: waves and patterns",
    group: "pro",
    icon: "grid-3x3",
    summary: "Theme colours for sample, envelope and tracker pattern editors drawn on a canvas.",
    imports: `import { readTokens } from "soulwindow/runtime";`,
    render: () => (
      <>
        <Example title="Tracker pattern" desc="Read the tokens again in subscribe(), as here, and the canvas follows the theme." code={code("pattern-grid")}>
          <PatternGrid />
        </Example>
        <TokenTable
          title="Tracker pattern (--trk-)"
          rows={[
            ["--trk-bg / -beat / -measure / -line / -gutter", "Rows, first row of a beat and of a measure, lines between channels, row numbers."],
            ["--trk-text / -dim", "Row numbers and other text; empty cells."],
            ["--trk-note / -instr / -special", "Notes, instrument numbers, note off and cut."],
            ["--trk-volume / -panning / -pitch / -global / -normal", "Volume column and effects, by what they change."],
            ["--trk-selection / -cursor / -cursor-text / -cursor-row / -cursor-row-record / -play-row", "Selection, cursor and highlighted rows."],
            ["--trk-vu", "Channel meters."],
          ]}
        />
        <TokenTable
          title="Waves and envelopes (--tl-)"
          rows={[
            ["--tl-bg / -wave-mix / -wave-centre", "Background, wave, zero line."],
            ["--tl-selection / -playhead", "Selected range, playback position."],
            ["--tl-loop / -sustain", "Loop points and sustain loop points."],
          ]}
        />
      </>
    ),
  },
];
