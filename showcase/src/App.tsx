import { createEffect, createSignal, createStore, For, onCleanup, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import type { SoulWindow } from "../../runtime/soulwindow";
import { readTokens } from "../../runtime/index.js";
import * as v from "../../vanilla/index.js";
import {
  AppBar,
  Banner,
  BottomNav,
  Button,
  Checkbox,
  ConfirmDeleteButton,
  DropZone,
  EmptyState,
  ErrorRetryRow,
  FactList,
  FieldRow,
  GroupBox,
  Icon,
  IconText,
  InputField,
  Inspector,
  Kbd,
  label,
  LayoutSwitch,
  ListBox,
  ListItem,
  Loading,
  Modal,
  NumericUpDown,
  PathField,
  ProgressBar,
  ProgressLine,
  RadioGroup,
  SegmentedSwitch,
  Select,
  SettingsRow,
  SettingsToggleRow,
  StatCard,
  SubTabs,
  Switch,
  useSoulWindow,
} from "../../solid";
import { dbToLevel, Knob, LcdDigits, LevelMeter, MenuBar, PianoKeys, SeekBar, Splitter, TrackToggle } from "../../solid/pro";
import type { TrackToggleKind } from "../../solid/pro";

const TOKEN_GROUPS: [string, string[]][] = [
  ["Surfaces", ["--sys-control-bg", "--sys-window-bg", "--sys-card-bg", "--sys-menu-bg", "--sys-status-bg", "--sys-hover-bg", "--sys-bg-active"]],
  ["Text", ["--sys-control-text", "--sys-text-secondary", "--sys-text-muted", "--sys-link", "--sys-highlight-text"]],
  ["Lines", ["--sys-border-light", "--sys-border-medium", "--sys-border-dark", "--sys-border-focus", "--sys-button-border"]],
  ["Accent", ["--sys-accent", "--sys-primary", "--sys-highlight-bg", "--sys-button-hover", "--sys-button-active"]],
  ["Status", ["--sw-ok", "--sw-warn", "--sw-err", "--ds-danger-bg", "--ds-status-fresh-bg", "--ds-status-stale-bg"]],
];

function Swatch(props: { name: string; tick: number }) {
  const value = () => (props.tick, getComputedStyle(document.documentElement).getPropertyValue(props.name).trim());
  return (
    <div class="sc-token" title={`${props.name}: ${value()}`}>
      <span class="sc-chip" style={{ background: `var(${props.name})` }} />
      <span>{props.name.replace(/^--(sys|sw|ds)-/, "")}</span>
    </div>
  );
}

// #region daw (the components site shows this as the source of its editor example)
function Timeline(props: { tick: number }) {
  let canvas!: HTMLCanvasElement;
  const paint = () => {
    const c = readTokens("--tl-");
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = c.bg!;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = c.ruler!;
    ctx.fillRect(0, 0, w, 18);
    for (let x = 0, i = 0; x < w; x += 24, i++) {
      ctx.fillStyle = i % 4 === 0 ? c.downbeat! : c.beat!;
      ctx.fillRect(x, 18, 1, h - 18);
      if (i % 4 === 0) {
        ctx.fillStyle = c.rulerText!;
        ctx.font = "10px sans-serif";
        ctx.fillText(String(i / 4 + 1), x + 3, 12);
      }
    }
    ctx.strokeStyle = c.laneBorder!;
    ctx.beginPath();
    ctx.moveTo(0, 60.5);
    ctx.lineTo(w, 60.5);
    ctx.stroke();
    ctx.fillStyle = c.waveVocal!;
    for (let x = 0; x < w; x += 2) {
      const a = 14 * Math.abs(Math.sin(x / 17) * Math.cos(x / 41));
      ctx.fillRect(x, 40 - a, 1, a * 2);
    }
    const clips: [number, number, string, string, string][] = [
      [30, 90, c.clip!, c.clipHead!, "shi"],
      [130, 70, c.clipPinned!, c.clipPinnedHead!, "ra"],
      [210, 110, c.clipSelected!, c.clipSelected!, "nai"],
      [330, 80, c.clip!, c.clipHead!, "yo"],
    ];
    for (const [x, cw, fill, head, text] of clips) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, 66, cw, 26);
      ctx.fillStyle = head;
      ctx.fillRect(x, 66, cw, 4);
      ctx.fillStyle = c.clipText!;
      ctx.font = "11px sans-serif";
      ctx.fillText(text, x + 5, 85);
    }
    ctx.fillStyle = c.playhead!;
    ctx.fillRect(250, 0, 2, h);
  };
  onSettled(() => {
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    return () => ro.disconnect();
  });
  // Repaint when the theme or accent changes.
  createEffect(
    () => props.tick,
    () => {
      const frame = requestAnimationFrame(paint);
      return () => cancelAnimationFrame(frame);
    },
    { defer: true },
  );
  return <canvas ref={canvas} style={{ width: "100%", height: "100%", display: "block" }} />;
}

export function Daw(props: { tick: number }) {
  const [playing, setPlaying] = createSignal(false);
  const [loop, setLoop] = createSignal(true);
  const [frame, setFrame] = createSignal(40);
  const [timeline, setTimeline] = createSignal(100);
  return (
    <div class="daw-app sc-daw" data-density="compact">
      <MenuBar
        brand={
          <>
            <Icon name="soundwave" /> editor
          </>
        }
        menus={[
          { label: "File", items: [{ label: "Open folder…", shortcut: "Ctrl+O", action: () => {} }, { label: "Save", shortcut: "Ctrl+S", action: () => {} }, "separator", { label: "Export…", action: () => {}, disabled: true }] },
          { label: "Edit", items: [{ label: "Undo", shortcut: "Ctrl+Z", action: () => {} }, { label: "Redo", shortcut: "Ctrl+Y", action: () => {} }] },
          { label: "View", items: [{ label: "Loop playback", checked: loop(), action: () => setLoop(!loop()) }, { label: "Snap to beats", checked: true, action: () => {} }] },
        ]}
      >
        <span class="daw-doc-title">
          <span class="daw-dirty-dot" /> song.json <span class="daw-doc-path">~/songs/demo</span>
        </span>
      </MenuBar>
      <div class="daw-transport">
        <div class="daw-transport-group">
          <button class="daw-tbtn" title="To start">
            <Icon name="skip-start-fill" />
          </button>
          <button class="daw-tbtn" title="Previous frame (Left)" onClick={() => setFrame(Math.max(0, frame() - 1))}>
            <Icon name="caret-left-fill" />
          </button>
          <button class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]} onClick={() => setPlaying(!playing())} title="Play">
            <Icon name={playing() ? "pause-fill" : "play-fill"} />
          </button>
          <button class="daw-tbtn" title="Next frame (Right)" onClick={() => setFrame(Math.min(239, frame() + 1))}>
            <Icon name="caret-right-fill" />
          </button>
          <button class={["daw-tbtn", { "daw-on": loop() }]} onClick={() => setLoop(!loop())} title="Loop">
            <Icon name="repeat" />
          </button>
        </div>
        <div class="daw-lcd">
          <div class="daw-lcd-glass">
            <span class="daw-lcd-ann daw-lcd-ann--on">{playing() ? "PLAY" : "STOP"}</span>
            <span class="daw-lcd-main">
              <LcdDigits text="01:23.45" />
            </span>
            <span class="daw-lcd-sub">
              <span class="daw-lcd-label">BAR</span>
              <LcdDigits text="012.3" />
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
          <button class="daw-tbtn daw-tbtn--accent">
            <Icon name="magic" /> Solve
          </button>
        </div>
      </div>
      <div class="sc-seek">
        <SeekBar
          aria-label="Seek"
          value={frame()}
          max={239}
          marks={[{ value: 96, title: "Key frame 96" }]}
          format={(f) => `Frame ${f} · 0:${String(Math.floor(f / 24)).padStart(2, "0")}`}
          onInput={setFrame}
        />
      </div>
      <div class="daw-upper">
        <div class="daw-dock">
          <div class="daw-tabs">
            <span class="daw-tab daw-tab--active">
              Project <span class="daw-tab-count">12</span>
            </span>
            <span class="daw-tab">Lyrics</span>
          </div>
          <div class="daw-panel-body">
            <ListItem selected title={<div class="ds-item-title">Verse 1</div>} body={<div class="ds-item-meta">00:12 – 00:41</div>} onClick={() => {}} />
            <ListItem title={<div class="ds-item-title">Chorus</div>} body={<div class="ds-item-meta">00:41 – 01:05</div>} onClick={() => {}} />
          </div>
        </div>
        <div class="daw-center">
          <div class="daw-panel-title">
            Program monitor
            <span class="daw-panel-title-actions">
              <Button size="icon-sm" icon={<Icon name="fullscreen" />} title="Fullscreen" />
            </span>
          </div>
          <div class="daw-panel-body" style={{ display: "grid", "place-items": "center" }}>
            <Loading inline message="Extracting pitch contour" />
          </div>
        </div>
        <div class="daw-dock" style={{ width: "220px" }}>
          <div class="daw-panel-title">Inspector</div>
          <div class="daw-panel-body">
            <SettingsToggleRow label="Pinned" checked={true} onChange={() => {}} />
            <SettingsRow label="Offset" stacked>
              <InputField value="0.120" noClear />
            </SettingsRow>
          </div>
        </div>
      </div>
      <Splitter before size={timeline()} min={60} max={200} defaultSize={100} onInput={setTimeline} aria-label="Timeline height" />
      <div class="daw-timeline-panel" style={{ height: `${timeline()}px` }}>
        <div class="daw-timeline">
          <Timeline tick={props.tick} />
        </div>
      </div>
      <div class="daw-statusbar">
        <span class="daw-status-cell">
          <span class="daw-status-dot" /> Ready
        </span>
        <span class="daw-status-cell daw-status-cell--grow">
          <span class="daw-status-msg">Solved 128 syllables in 1.4 s</span>
        </span>
        <span class="daw-status-cell">48 kHz</span>
      </div>
    </div>
  );
}

// #endregion

/** The smaller pro primitives: tone buttons, beat dots, range, a CodeMirror host mock, vanilla seekBar(). */
function EditorParts() {
  const [beat, setBeat] = createSignal(0);
  const timer = setInterval(() => setBeat((b) => (b + 1) % 4), 500);
  onCleanup(() => clearInterval(timer));
  let seekHost!: HTMLDivElement;
  onSettled(() => {
    const label = document.createElement("span");
    label.className = "ds-mono";
    const bar = v.seekBar({
      max: 239,
      value: 120,
      marks: [{ value: 48, title: "In" }, { value: 200, title: "Out" }],
      format: (f) => `Frame ${f}`,
      onInput: (f) => (label.textContent = `vanilla seekBar(): ${f}`),
      ariaLabel: "Vanilla seek",
    });
    label.textContent = "vanilla seekBar(): 120";
    seekHost.append(bar, label);
  });
  return (
    <div class="sc-parts" data-density="compact">
      <div class="sc-row">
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
        <button class="win-button ds-btn-compact daw-btn-ghost">Ghost</button>
        <button class="win-button ds-btn-compact daw-btn-ok" disabled>
          Disabled
        </button>
        <button class="daw-tbtn daw-btn-err" title="Stop render">
          <Icon name="stop-fill" />
        </button>
        <button class="daw-tbtn daw-btn-ok" title="Pinned">
          <Icon name="pin-angle-fill" />
        </button>
      </div>
      <div class="sc-row">
        <span class="sc-row" role="img" aria-label="Beat indicator">
          <For each={[0, 1, 2, 3]}>{(i) => <span class={["daw-beat-dot", { "daw-beat-dot--on": beat() === i, "daw-beat-dot--down": i === 0 }]} />}</For>
        </span>
        <input class="daw-range sc-range" type="range" min="0" max="100" value="70" aria-label="Volume" />
        <input class="daw-range sc-range" type="range" min="0" max="100" value="30" aria-label="Gain (disabled)" disabled />
      </div>
      <div ref={seekHost} class="sc-seek-vanilla" />
      <div class="sc-cm">
        <div class="daw-cm-host">
          <div class="cm-editor cm-focused">
            <div class="cm-scroller">
              <div class="cm-gutters">
                <div class="cm-gutter cm-lineNumbers">
                  <For each={[1, 2, 3, 4]}>{(n) => <div class={["cm-gutterElement", { "cm-activeLineGutter": n === 2 }]}>{n}</div>}</For>
                </div>
              </div>
              <div class="cm-content">
                <div class="cm-line">[verse 1]</div>
                <div class="cm-line cm-activeLine">iwashi ga tsuchi kara</div>
                <div class="cm-line">haete kurunda</div>
                <div class="cm-line">
                  <span class="sc-cm-sel">selected text</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Knobs, level meters and track toggles: a small mixer fed by a made-up signal. Follows the page's density. */
interface ShowcaseTrack {
  name: string;
  mute: boolean;
  solo: boolean;
  arm: boolean;
  monitor: boolean;
}
interface ShowcaseChannel {
  db: number;
  peak: number;
  held: number;
  clipped: boolean;
}
const TOGGLE_KINDS: TrackToggleKind[] = ["mute", "solo", "arm", "monitor"];
const PEAK_HOLD_TICKS = 20; // 1 s at 50 ms a tick

function DawControls() {
  const [gain, setGain] = createSignal(0);
  const [pan, setPan] = createSignal(0);
  const [mix, setMix] = createSignal(0.8);
  const [committed, setCommitted] = createSignal("–");
  const [tracks, setTracks] = createStore<ShowcaseTrack[]>([
    { name: "Vocals", mute: false, solo: false, arm: true, monitor: false },
    { name: "Guitar", mute: false, solo: false, arm: false, monitor: true },
  ]);
  // Channels: master L, master R, then one per track.
  const [meters, setMeters] = createStore<ShowcaseChannel[]>(
    [0, 1, 2, 3].map(() => ({ db: -Infinity, peak: 0, held: 0, clipped: false })),
  );
  const audible = (i: number) => {
    const t = tracks[i]!;
    return !t.mute && (t.solo || !tracks.some((x) => x.solo));
  };
  const setToggle = (i: number, kind: TrackToggleKind, on: boolean, ev: MouseEvent) =>
    setTracks((list) => {
      // Ctrl / Cmd + click on a solo solos that track alone.
      if (kind === "solo" && on && (ev.ctrlKey || ev.metaKey)) list.forEach((t) => (t.solo = false));
      list[i]![kind] = on;
    });
  const readout = (db: number) => (db > -100 ? db.toFixed(1) : "-inf");

  onSettled(() => {
    let t = 0;
    const timer = setInterval(() => {
      t += 0.05;
      const g = gain();
      const live = [audible(0), audible(1)];
      setMeters((list) => {
        list.forEach((ch, i) => {
          const track = i < 2 ? -1 : i - 2;
          const on = track < 0 ? live.some(Boolean) : live[track];
          const wave = -16 + 7 * Math.sin(t * 1.7 + i) + 3 * Math.sin(t * 5.3 + 2 * i) + Math.random() * 3;
          const spike = Math.random() < 0.01 ? 14 : 0;
          const panGain = i === 0 ? -3 * pan() : i === 1 ? 3 * pan() : 0;
          ch.db = on ? wave + spike + g + panGain : -Infinity;
          const level = dbToLevel(ch.db);
          if (level >= ch.peak || ch.held >= PEAK_HOLD_TICKS) {
            ch.peak = Math.max(level, ch.peak - 0.02);
            if (level >= ch.peak) ch.held = 0;
          } else ch.held++;
          if (ch.db >= 0) ch.clipped = true;
        });
      });
    }, 50);
    return () => clearInterval(timer);
  });

  return (
    <div class="sc-parts">
      <div class="sc-row sc-knobs">
        <div class="sc-knob">
          <Knob
            aria-label="Gain"
            value={gain()}
            min={-24}
            max={12}
            step={0.1}
            defaultValue={0}
            origin={0}
            format={(v) => `${v.toFixed(1)} dB`}
            onChange={setGain}
            onCommit={(v) => setCommitted(`Gain ${v.toFixed(1)} dB`)}
          />
          <span class="ds-label-sm">Gain</span>
          <span class="ds-mono">{gain().toFixed(1)} dB</span>
        </div>
        <div class="sc-knob">
          <Knob
            aria-label="Pan"
            value={pan()}
            min={-1}
            max={1}
            step={0.01}
            defaultValue={0}
            origin={0}
            format={(v) => (v === 0 ? "Centre" : `${Math.round(Math.abs(v) * 100)}% ${v < 0 ? "left" : "right"}`)}
            onChange={setPan}
            onCommit={(v) => setCommitted(`Pan ${v.toFixed(2)}`)}
          />
          <span class="ds-label-sm">Pan</span>
          <span class="ds-mono">{pan() === 0 ? "C" : `${Math.round(Math.abs(pan()) * 100)}${pan() < 0 ? "L" : "R"}`}</span>
        </div>
        <div class="sc-knob">
          <Knob aria-label="Mix" value={mix()} defaultValue={1} format={(v) => `${Math.round(v * 100)}%`} onChange={setMix} onCommit={(v) => setCommitted(`Mix ${Math.round(v * 100)}%`)} />
          <span class="ds-label-sm">Mix</span>
          <span class="ds-mono">{Math.round(mix() * 100)}%</span>
        </div>
        <div class="sc-knob">
          <Knob aria-label="Drive (disabled)" value={0.3} disabled />
          <span class="ds-label-sm">Disabled</span>
        </div>
        <span class="ds-muted">Drag up or down (Shift: fine), wheel, arrow keys; double-click resets. Last commit: {committed()}</span>
      </div>
      <div class="sc-mixer">
        <div class="daw-meter-pair" role="group" aria-label="Master level">
          <LevelMeter level={dbToLevel(meters[0]!.db)} peak={meters[0]!.peak} clipped={meters[0]!.clipped} label="L" readout={readout(meters[0]!.db)} aria-label="Master left" />
          <LevelMeter level={dbToLevel(meters[1]!.db)} peak={meters[1]!.peak} clipped={meters[1]!.clipped} label="R" readout={readout(meters[1]!.db)} aria-label="Master right" />
        </div>
        <LevelMeter gradient level={dbToLevel(meters[0]!.db)} peak={meters[0]!.peak} clipped={meters[0]!.clipped} label="G" aria-label="Master left, zone gradient" />
        <div class="sc-tracks">
          <For each={[0, 1]}>
            {(i) => (
              <div class="sc-track">
                <span class="sc-track-name">{tracks[i]!.name}</span>
                <span class="sc-row sc-track-toggles">
                  <For each={TOGGLE_KINDS}>
                    {(kind) => (
                      <TrackToggle
                        kind={kind}
                        pressed={tracks[i]![kind]}
                        aria-label={`${label(kind === "arm" ? "recordArm" : kind)} ${tracks[i]!.name}`}
                        onChange={(on, ev) => setToggle(i, kind, on, ev)}
                      />
                    )}
                  </For>
                </span>
                <LevelMeter
                  orientation="horizontal"
                  level={dbToLevel(meters[i + 2]!.db)}
                  peak={meters[i + 2]!.peak}
                  clipped={meters[i + 2]!.clipped}
                  readout={readout(meters[i + 2]!.db)}
                  aria-label={`${tracks[i]!.name} level`}
                />
              </div>
            )}
          </For>
          <div class="sc-row">
            <Button size="xs" text="Reset clip" onClick={() => setMeters((list) => list.forEach((ch) => (ch.clipped = false)))} />
            <TrackToggle kind="arm" pressed disabled aria-label="Record arm (disabled)" />
            <span class="ds-muted">Mute silences a track, solo plays only soloed tracks; Ctrl+click a solo to solo it alone.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VanillaDemo() {
  let host!: HTMLDivElement;
  onSettled(() => {
    const box = v.groupBox({ title: "Built with soulwindow/vanilla", icon: "code-slash", actions: [v.button({ text: "Action" })] });
    const row = document.createElement("div");
    row.className = "sc-row";
    row.append(
      v.button({ text: "Save", icon: "save", variant: "primary" }),
      v.button({ icon: "gear", title: "Settings" }),
      v.toggle({ checked: true, label: "Enabled" }),
      v.segmented({ value: "grid", options: [{ value: "grid", icon: "grid" }, { value: "list", icon: "list" }], ariaLabel: "Layout" }),
    );
    const drop = v.dropZone({ text: "Drop files here", icon: "file-earmark-arrow-down", active: true });
    box.body.append(
      row,
      v.banner({ text: "Same markup as the Solid components.", tone: "ok", icon: "check-circle" }),
      v.progressBar({ value: 0.7, ariaLabel: "Vanilla progress" }),
      v.progressBar({ ariaLabel: "Vanilla busy" }),
      drop,
    );
    host.append(box.root);
  });
  return <div ref={host} />;
}

export function App(props: { sw: SoulWindow }): JSX.Element {
  const s = useSoulWindow(props.sw);
  const [tab, setTab] = createSignal<"all" | "reading" | "done">("all");
  const [view, setView] = createSignal<"grid" | "list">("grid");
  const [toggle, setToggle] = createSignal(true);
  const [collapsed, setCollapsed] = createSignal(false);
  const [modal, setModal] = createSignal(false);
  const [query, setQuery] = createSignal("");
  const [slot, setSlot] = createSignal<string | null>("2");
  const [dropping, setDropping] = createSignal(false);
  const [navTab, setNavTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  const [sheet, setSheet] = createSignal(false);
  const [checks, setChecks] = createSignal({ subs: true, raw: false });
  const [quality, setQuality] = createSignal("high");
  const [count, setCount] = createSignal(4);
  const [gain, setGain] = createSignal(-1.5);
  const tick = () => `${s.theme()}|${s.accent()}|${s.density()}`.length + Math.random();

  return (
    <>
      <div class="sc-toolbar">
        <span class="sc-brand">SoulWindow</span>
        <Select
          aria-label="Theme"
          value={s.theme()}
          options={Object.entries(props.sw.themes).map(([id, t]) => ({ value: id, label: t.label }))}
          onChange={(id) => props.sw.setTheme(id)}
        />
        <SegmentedSwitch
          aria-label="Density"
          value={s.density()}
          onChange={(d) => props.sw.setDensity(d)}
          options={[
            { value: "compact", text: "Compact" },
            { value: "comfortable", text: "Desktop" },
            { value: "touch", text: "Touch" },
          ]}
        />
        <LayoutSwitch sw={props.sw} id="sc-layout" />
        <span class="sc-swatches" role="group" aria-label="Accent colour">
          <For each={props.sw.kit.PRESETS}>
            {(p) => (
              <button
                class="sc-swatch"
                style={{ background: p.hex }}
                title={p.label}
                aria-label={p.label}
                aria-pressed={s.accent() === p.id ? "true" : "false"}
                onClick={() => props.sw.setAccent(p.id)}
              />
            )}
          </For>
        </span>
      </div>

      <div class="sc-page">
        <SubTabs
          tabs={[
            { id: "all", label: "All", icon: "bi-collection", count: 128 },
            { id: "reading", label: "Reading", icon: "bi-book", count: 7 },
            { id: "done", label: "Finished", icon: "bi-check2-all", count: 42 },
          ]}
          activeTab={tab()}
          onSwitch={setTab}
          right={
            <>
              <InputField placeholder="Search" value={query()} onInput={setQuery} wrapperClass="sc-search" />
              <SegmentedSwitch
                aria-label="Layout"
                value={view()}
                onChange={setView}
                options={[
                  { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
                  { value: "list", icon: <Icon name="list" />, title: "List" },
                ]}
              />
            </>
          }
        />

        <div class="sc-grid">
          <GroupBox title={<IconText icon={<Icon name="hand-index" />}>Buttons</IconText>}>
            <div class="sc-row">
              <Button text="Default" />
              <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
              <Button active text="Active" />
              <Button disabled text="Disabled" />
              <Button loading text="Loading" />
              <Button icon={<Icon name="arrow-clockwise" spin />} text="Checking" />
            </div>
            <div class="sc-row">
              <Button size="sm" text="Small" />
              <Button size="xs" text="Extra small" />
              <Button icon={<Icon name="gear" />} title="Icon button" />
              <Button size="icon-sm" icon={<Icon name="x-lg" />} title="Small icon" />
              <ConfirmDeleteButton icon={<Icon name="trash" />} text="Delete" onConfirm={() => {}} />
            </div>
          </GroupBox>

          <GroupBox
            title={<IconText icon={<Icon name="input-cursor-text" />}>Inputs</IconText>}
            actions={<Button size="xs" text="Reset" onClick={() => setQuery("")} />}
          >
            <InputField placeholder="Type to see the clear button" value={query()} onInput={setQuery} />
            <div class="sc-row">
              <Select
                value="en"
                aria-label="Language"
                options={[
                  { value: "en", label: "English" },
                  { value: "ja", label: "日本語" },
                ]}
              />
              <Switch checked={toggle()} onChange={setToggle} label="Toggle" />
              <Switch checked={false} disabled label="Disabled" />
            </div>
            <SegmentedSwitch
              fill
              value={view()}
              onChange={setView}
              options={[
                { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
                { value: "list", icon: <Icon name="list" />, text: "List" },
              ]}
            />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="ui-checks" />}>Check boxes, radio buttons, NumericUpDown</IconText>}>
            <div class="sc-row">
              <Checkbox
                text="All"
                checked={checks().subs && checks().raw}
                indeterminate={checks().subs !== checks().raw}
                onChange={(on) => setChecks({ subs: on, raw: on })}
              />
              <Checkbox text="Subtitles" checked={checks().subs} onChange={(on) => setChecks({ ...checks(), subs: on })} />
              <Checkbox text="Raw" checked={checks().raw} onChange={(on) => setChecks({ ...checks(), raw: on })} />
              <Checkbox text="Disabled" checked disabled />
              <Checkbox aria-label="No text" checked={false} />
            </div>
            <RadioGroup
              row
              aria-label="Quality"
              value={quality()}
              onChange={setQuality}
              options={[
                { value: "low", text: "Low" },
                { value: "high", text: "High" },
                { value: "lossless", text: "Lossless" },
                { value: "raw", text: "Raw (disabled)", disabled: true },
              ]}
            />
            <div class="sc-row">
              <NumericUpDown aria-label="Copies" value={count()} min={1} max={99} onChange={setCount} />
              <NumericUpDown aria-label="Gain (dB)" value={gain()} min={-24} max={24} step={0.5} decimals={1} onChange={setGain} />
              <NumericUpDown aria-label="Disabled" value={3} disabled />
            </div>
          </GroupBox>

          <GroupBox
            title={<IconText icon={<Icon name="sliders" />}>Settings rows</IconText>}
            collapsible
            collapsed={collapsed()}
            onToggle={() => setCollapsed(!collapsed())}
          >
            <SettingsToggleRow label="Open chapters in the reader" desc="Otherwise they open in the browser." checked={toggle()} onChange={setToggle} />
            <SettingsRow label="Reading direction" desc="Right to left for manga." divider>
              <SegmentedSwitch
                value="rtl"
                options={[
                  { value: "ltr", text: "LTR" },
                  { value: "rtl", text: "RTL" },
                  { value: "ttb", text: "Vertical" },
                ]}
              />
            </SettingsRow>
          </GroupBox>

          <Inspector>
            <GroupBox title={<IconText icon={<Icon name="file-earmark-music" />}>Inspector</IconText>}>
              <SettingsRow label="Format" title="One-line rows: label left, control right.">
                <Select value="wav" options={[{ value: "wav", label: "WAV, 24-bit" }, { value: "flac", label: "FLAC" }]} aria-label="Format" />
              </SettingsRow>
              <PathField path="/music/stems/2026" onBrowse={() => {}} />
            </GroupBox>
            <GroupBox title={<IconText icon={<Icon name="card-list" />}>Facts</IconText>}>
              <FactList items={[["Source", "vocals_take_3.wav"], ["Length", "3:41, 48 kHz"]]} aria-label="Clip" />
            </GroupBox>
          </Inspector>

          <GroupBox title={<IconText icon={<Icon name="list-ul" />}>List items</IconText>}>
            <ListItem
              followed
              followedTitle="Followed"
              leading={<div class="sc-cover" />}
              title={<div class="ds-item-title">A followed series</div>}
              body={
                <div class="sc-row" style={{ "margin-top": "4px" }}>
                  <span class="tag-pill tag-character">character</span>
                  <span class="tag-pill tag-artist">artist</span>
                  <span class="tag-pill tag-status">ongoing</span>
                </div>
              }
              actions={
                <>
                  <Button icon={<Icon name="bookmark" />} title="Bookmark" />
                  <Button icon={<Icon name="download" />} text="Get" />
                </>
              }
              onClick={() => {}}
            />
            <ListItem read leading={<div class="sc-cover" />} title={<div class="ds-item-title">A read chapter</div>} body={<div class="ds-item-meta">Read 2 days ago</div>} onClick={() => {}} />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="input-cursor-text" />}>Fields, list box, key caps, table</IconText>}>
            <FieldRow label="Title" for="sc-title">
              <input id="sc-title" class="input-field" value="Untitled" />
            </FieldRow>
            <FieldRow label="Volume" for="sc-volume" value="48 / 64">
              <input id="sc-volume" type="range" class="daw-range" min="0" max="64" value="48" />
            </FieldRow>
            <ListBox
              aria-label="Samples"
              items={[
                { value: "1", index: "01", label: "Kick", meta: "0:00.4" },
                { value: "2", index: "02", label: "Snare", meta: "0:00.6" },
                { value: "3", index: "03", label: "(empty)", dim: true },
              ]}
              value={slot()}
              onSelect={setSlot}
            />
            <div class="sc-row">
              <Kbd keys="Ctrl+S" />
              <Kbd keys="F2" onRemove={() => {}} />
              <Kbd keys="Space" conflict />
              <input type="color" class="sw-color" value="#0078d4" aria-label="Colour" />
            </div>
            <div class="sw-table-wrap">
              <table class="sw-table sw-table--fill">
                <thead><tr><th>Channel</th><th>Name</th></tr></thead>
                <tbody><tr><th scope="row">1</th><td>Drums</td></tr><tr><th scope="row">2</th><td>Bass</td></tr></tbody>
              </table>
            </div>
            <PianoKeys low={60} high={83} pressed={[60, 64, 67]} root={60} aria-label="Chord" />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="chat-square-text" />}>Feedback</IconText>}>
            <Banner tone="warn" icon="exclamation-triangle" actions={<Button size="xs" text="Details" />}>
              WebGPU is not available; prepare runs on the CPU.
            </Banner>
            <Banner tone="error" icon="x-octagon">
              Access to the library was lost. Reopen it.
            </Banner>
            <Banner tone="ok" icon="check-circle">
              Saved.
            </Banner>
            <ErrorRetryRow message="The server did not answer." onRetry={() => {}} />
            <Loading inline message="Downloading model" />
          </GroupBox>

          <GroupBox
            class={dropping() ? "ds-drop-active" : undefined}
            title={<IconText icon={<Icon name="image" />}>Media</IconText>}
            actions={<Button size="xs" active={dropping()} text="Simulate drag" onClick={() => setDropping(!dropping())} />}
          >
            <div class="sc-media sw-checker">
              <div class="sc-media-shape" />
            </div>
            <div class="ds-progress-col">
              <div class="ds-progress-header">
                <span>Exporting matte</span>
                <span class="ds-progress-pct">42%</span>
              </div>
              <ProgressBar value={0.42} aria-label="Export progress" />
            </div>
            <ProgressBar aria-label="Loading model" />
            <ProgressBar thin value={0.7} aria-label="Download progress" />
            <ProgressBar thin error value={0.35} aria-label="Failed download" />
            <ProgressLine thin value={0.25}>Separating 3/12</ProgressLine>
            <DropZone>Drop an image here</DropZone>
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="bar-chart" />}>Stats, tags, dialogs</IconText>}>
            <div class="sc-row">
              <StatCard value="1,284" label="Chapters" />
              <StatCard value="96%" label="Cached" variant="success" />
              <StatCard value="3" label="Failed" variant="danger" />
            </div>
            <div class="sc-row">
              <For each={["character", "copyright", "meta", "artist", "pairing", "status", "rank-3"]}>
                {(t) => <span class={`tag-pill tag-${t}`}>{t}</span>}
              </For>
            </div>
            <div class="sc-row">
              <Button variant="primary" text="Open dialog" onClick={() => setModal(true)} />
              <span class="ds-muted">Escape or the backdrop closes it.</span>
            </div>
          </GroupBox>
        </div>

        <GroupBox
          title={<IconText icon={<Icon name="phone" />}>Mobile layout: app bar, bottom nav, sheet ({s.layout()} now)</IconText>}
        >
          <p class="ds-muted sc-note">
            The layout switch in the toolbar sets <code>data-layout</code> on the page. Auto follows the screen. Mobile keeps the WinForms
            chrome and applies Apple HIG sizes: 44px targets, 17px titles, 16px gutters, a tab bar and bottom sheets. Mobile dense is the
            desktop UI made tappable (touch density), for those who want more on screen.
          </p>
          <div class="sc-phone">
            <AppBar
              title="Library"
              onBack={() => setNavTab("browse")}
              backText="Browse"
              actions={
                <>
                  <Button icon={<Icon name="search" />} title="Search" />
                  <Button icon={<Icon name="three-dots" />} title="More" onClick={() => setSheet(true)} />
                </>
              }
            />
            <div class="sw-app-main sc-phone-main">
              <SegmentedSwitch
                fill
                value={view()}
                onChange={setView}
                options={[
                  { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
                  { value: "list", icon: <Icon name="list" />, text: "List" },
                ]}
              />
              <For each={["Chapter 12", "Chapter 11", "Chapter 10", "Chapter 9"]}>
                {(c) => (
                  <ListItem
                    title={<div class="ds-item-title">{c}</div>}
                    body={<div class="ds-item-meta">Read 2 days ago</div>}
                    onClick={() => setSheet(true)}
                    actions={<Button icon={<Icon name="download" />} title="Download" />}
                  />
                )}
              </For>
              <Button variant="primary" text="Open sheet" onClick={() => setSheet(true)} />
            </div>
            <BottomNav
              aria-label="Sections"
              value={navTab()}
              onChange={setNavTab}
              items={[
                { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
                { value: "library", icon: <Icon name="collection" />, text: "Library" },
                { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
                { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
              ]}
            />
          </div>
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="soundwave" />}>Pro layer (DAW / NLE), compact density</IconText>}>
          <Daw tick={tick()} />
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="sliders2" />}>Pro parts: tone buttons, beat dots, range, seekBar(), CodeMirror host</IconText>}>
          <EditorParts />
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="speaker" />}>Pro controls: knobs, level meters, track toggles (page density)</IconText>}>
          <DawControls />
        </GroupBox>

        <div class="sc-grid">
          <VanillaDemo />
          <GroupBox title={<IconText icon={<Icon name="palette" />}>Tokens</IconText>}>
            <For each={TOKEN_GROUPS}>
              {([name, list]) => (
                <>
                  <div class="ds-label-sm">{name}</div>
                  <div class="sc-tokens">
                    <For each={list}>{(t) => <Swatch name={t} tick={tick()} />}</For>
                  </div>
                </>
              )}
            </For>
          </GroupBox>
        </div>

        <EmptyState icon="inbox">Nothing here yet.</EmptyState>
      </div>

      <Modal
        open={modal()}
        title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}
        width={420}
        onClose={() => setModal(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setModal(false)} />
            <Button variant="primary" text="OK" onClick={() => setModal(false)} />
          </>
        }
      >
        <SettingsToggleRow label="Example setting" desc="Dialogs become full-screen sheets in touch density." checked={toggle()} onChange={setToggle} />
        <SettingsRow label="Name" divider stacked>
          <InputField placeholder="Name" autofocus />
        </SettingsRow>
      </Modal>

      <Modal
        sheet
        open={sheet()}
        title="Chapter 12"
        width={360}
        onClose={() => setSheet(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setSheet(false)} />
            <Button variant="primary" text="Read" onClick={() => setSheet(false)} />
          </>
        }
      >
        <SettingsToggleRow label="Mark as read" desc="On a phone this is a bottom sheet: pull the header down to close it." checked={toggle()} onChange={setToggle} />
        <SettingsRow label="Layout" divider stacked>
          <LayoutSwitch sw={props.sw} fill />
        </SettingsRow>
      </Modal>
    </>
  );
}
