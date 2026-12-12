/** Level meter for `.daw-meter` (pro layer): a rail filled to `level`, a peak-hold line, a clip LED
 * and an optional label and readout, vertical or horizontal. Purely presentational: the app owns the
 * audio, the ballistics (decay, peak hold time) and the clip latch, and passes levels as 0..1 positions
 * on its scale (dbToLevel maps dBFS). The fill takes the colour of the zone the level is in, through
 * the .is-warn / .is-hot / .is-clip classes, never an inline colour.
 *
 * Accessibility: by default the meter is role="meter" (a measurement in a known range, ARIA 1.2) with
 * aria-valuenow in percent and the readout as aria-valuetext; screen readers read it when the user
 * goes to it and do not announce every change. Name it with aria-label (or `label`). When the same
 * value is already readable elsewhere (a fader's readout), or for the second meter of a stereo pair
 * whose group is named, pass `decorative`: the meter is then aria-hidden. */
import { Show } from "solid-js";

export interface LevelMeterProps {
  /** Current level, 0..1 (clamped). */
  level: number;
  /** Peak-hold position, 0..1; no line when left out. */
  peak?: number;
  /** Lights the clip LED. The app latches it and clears it (e.g. from a reset button or on playback start). */
  clipped?: boolean;
  /** Default "vertical". */
  orientation?: "vertical" | "horizontal";
  /** Zone edges, 0..1. Defaults 0.7, 0.9 and 1: -18, -6 and 0 dBFS with dbToLevel's -60 dB floor. */
  warnAt?: number;
  hotAt?: number;
  clipAt?: number;
  /** Paint every zone up to the level (.daw-meter--gradient) instead of one colour for the current zone. */
  gradient?: boolean;
  /** Short visible label under (vertical) or before (horizontal) the rail, e.g. "L". */
  label?: string;
  /** Visible value text, e.g. "-12.0"; also the screen-reader value. */
  readout?: string;
  /** Hide the meter from assistive technology (see above). */
  decorative?: boolean;
  id?: string;
  class?: string;
  "aria-label"?: string;
}

/** Default zone edges, as in the CSS fallbacks of .daw-meter--gradient. */
const WARN_AT = 0.7;
const HOT_AT = 0.9;
const CLIP_AT = 1;

/** Maps dBFS to a 0..1 meter position, linear in dB from floorDb (0) to 0 dBFS (1); clamped, and
 * -Infinity or NaN (silence) give 0. With the default -60 dB floor, -18 dB is 0.7 and -6 dB is 0.9. */
export function dbToLevel(db: number, floorDb = -60): number {
  if (!(floorDb < 0) || !(db > floorDb)) return 0;
  return Math.min(1, 1 - db / floorDb);
}

const unit = (v: number) => (v > 0 ? Math.min(1, v) : 0); // NaN → 0
/** A short CSS number (custom properties are strings; four places is finer than any pixel). */
const css = (v: number | undefined) => (v === undefined ? undefined : String(Math.round(v * 1e4) / 1e4));

export function LevelMeter(props: LevelMeterProps) {
  const level = () => unit(props.level);
  const zone = () => {
    const l = level();
    if (l >= (props.clipAt ?? CLIP_AT)) return "is-clip";
    if (l >= (props.hotAt ?? HOT_AT)) return "is-hot";
    if (l >= (props.warnAt ?? WARN_AT)) return "is-warn";
    return undefined;
  };
  const named = () => !props.decorative;

  return (
    <div
      id={props.id}
      class={[
        "daw-meter",
        props.class,
        zone(),
        { "daw-meter--horizontal": props.orientation === "horizontal", "daw-meter--gradient": !!props.gradient },
      ]}
      style={{
        "--daw-meter-level": css(level()),
        "--daw-meter-peak": props.peak === undefined ? undefined : css(unit(props.peak)),
        "--daw-meter-warn-at": css(props.warnAt),
        "--daw-meter-hot-at": css(props.hotAt),
        "--daw-meter-clip-at": css(props.clipAt),
      }}
      role={named() ? "meter" : undefined}
      aria-hidden={named() ? undefined : "true"}
      aria-label={named() ? (props["aria-label"] ?? props.label) : undefined}
      aria-valuemin={named() ? 0 : undefined}
      aria-valuemax={named() ? 100 : undefined}
      aria-valuenow={named() ? Math.round(level() * 100) : undefined}
      aria-valuetext={named() ? props.readout : undefined}
    >
      <span class={["daw-meter-clip", { "is-clipped": !!props.clipped }]} />
      <span class="daw-meter-rail">
        <span class="daw-meter-fill" />
        <Show when={props.peak !== undefined}>
          <span class="daw-meter-peak" />
        </Show>
      </span>
      <Show when={props.label}>
        <span class="daw-meter-label">{props.label}</span>
      </Show>
      <Show when={props.readout !== undefined}>
        <span class="daw-meter-readout">{props.readout}</span>
      </Show>
    </div>
  );
}
