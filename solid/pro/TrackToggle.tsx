/** Track toggle for `.daw-toggle` (pro layer): the small square mute / solo / record-arm / input
 * monitoring buttons of a track header or mixer strip. A `.win-button` with aria-pressed; pressed,
 * each kind takes its own colours (--sw-toggle-<kind>-*). The face is one letter (M / S / R / I,
 * from label() so setLabels() translates it) and the accessible name and tooltip the full word. */
import { ariaBool } from "../aria";
import { isTouch, label, type SoulWindowLabels } from "../labels";

export type TrackToggleKind = "mute" | "solo" | "arm" | "monitor";

export interface TrackToggleProps {
  kind: TrackToggleKind;
  pressed: boolean;
  /** Called with the new state and the click, so an app can read modifiers (Ctrl+click: exclusive solo). */
  onChange?: (pressed: boolean, ev: MouseEvent) => void;
  /** Text on the face. Default the kind's letter: label("muteShort") … */
  label?: string;
  /** Accessible name and tooltip. Default the kind's word: label("mute") …; name the track for a
   * list of tracks ("Mute Vocals"). */
  "aria-label"?: string;
  title?: string;
  disabled?: boolean;
  id?: string;
  class?: string;
}

const NAMES: Record<TrackToggleKind, [name: keyof SoulWindowLabels, short: keyof SoulWindowLabels]> = {
  mute: ["mute", "muteShort"],
  solo: ["solo", "soloShort"],
  arm: ["recordArm", "recordArmShort"],
  monitor: ["monitor", "monitorShort"],
};

export function TrackToggle(props: TrackToggleProps) {
  const name = () => props["aria-label"] ?? label(NAMES[props.kind][0]);
  return (
    <button
      type="button"
      id={props.id}
      class={["win-button", "daw-toggle", `daw-toggle--${props.kind}`, props.class]}
      title={isTouch() ? undefined : (props.title ?? name())}
      aria-label={name()}
      aria-pressed={ariaBool(props.pressed)}
      disabled={props.disabled}
      onClick={(ev) => props.onChange?.(!props.pressed, ev)}
    >
      {props.label ?? label(NAMES[props.kind][1])}
    </button>
  );
}
