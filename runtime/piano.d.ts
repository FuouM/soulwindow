export interface PianoKey {
  /** MIDI note number; 60 is middle C. */
  note: number;
  black: boolean;
  /** Left edge and width as fractions of the keyboard's width. */
  x: number;
  width: number;
}
/**
 * The keys from `low` to `high` (both included), white keys first so that the black ones lie on top. A range that
 * starts or ends on a black key is widened to the white key beside it.
 */
export function pianoLayout(low: number, high: number): PianoKey[];
