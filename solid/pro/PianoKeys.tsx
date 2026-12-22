/**
 * Piano keyboard (`.daw-piano`, pro layer): shows and picks notes, e.g. the notes of a chord or a clip's key.
 * Notes are MIDI numbers (60 is middle C). It fills the width it is given; --sw-piano-h is the height.
 */
import { For, Show } from "solid-js";
import { pianoLayout } from "soulwindow/runtime";
import { ariaBool } from "../aria";

export interface PianoKeysProps {
  /** First and last note, both included. A black key at an end is widened to the white one beside it. */
  low: number;
  high: number;
  /** Notes shown as pressed. */
  pressed?: readonly number[];
  /** Note with a ring: the root of a chord, the key of a song. */
  root?: number;
  /** A click on a key, with the event for its modifiers. */
  onKey?: (note: number, ev: MouseEvent) => void;
  /** Name of a note, for the tooltip and screen readers. Default "C4" for 60. */
  noteName?: (note: number) => string;
  /** Text on a key, e.g. the name on every C; nothing by default. */
  keyLabel?: (note: number) => string | undefined;
  disabled?: boolean;
  id?: string;
  class?: string;
  "aria-label"?: string;
}

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const defaultName = (note: number) => `${NAMES[((note % 12) + 12) % 12]}${Math.floor(note / 12) - 1}`;

export function PianoKeys(props: PianoKeysProps) {
  return (
    <div id={props.id} class={["daw-piano", props.class]} role="group" aria-label={props["aria-label"]}>
      <For each={pianoLayout(props.low, props.high)} keyed={(k) => k.note}>
        {(k) => {
          const name = () => (props.noteName ?? defaultName)(k().note);
          return (
            <button
              type="button"
              class={["daw-key", { "daw-key--black": k().black, "daw-key--root": props.root === k().note }]}
              style={{ "--daw-key-x": String(k().x), "--daw-key-w": String(k().width) }}
              title={name()}
              aria-label={name()}
              aria-pressed={ariaBool(!!props.pressed?.includes(k().note))}
              disabled={props.disabled}
              onClick={(ev) => props.onKey?.(k().note, ev)}
            >
              <Show when={props.keyLabel?.(k().note)}>{(text) => <span>{text()}</span>}</Show>
            </button>
          );
        }}
      </For>
    </div>
  );
}
