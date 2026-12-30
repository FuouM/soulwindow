/** What the keys of a player do. A key whose action is not here is left to the page. */
export interface PlayerKeys {
  /** Space and K: play or pause. */
  toggle(): void;
  /** Where the player is now, and its length (s). */
  time(): number;
  duration(): number;
  /** Left and right go 5 s, J goes 10 s back, Home and End go to the ends, 0 to 9 to the tenths. `t` can lie outside the film: keep it inside. */
  seek(t: number): void;
  /** PageUp (-1) and PageDown (1): the section or the movie before and after. */
  skip?(step: -1 | 1): void;
  /** Comma (-1) and full stop (1): one frame. */
  frame?(step: -1 | 1): void;
  /** Up (0.1) and down (-0.1), of a volume from 0 to 1. */
  volume?(step: number): void;
  /** `<` (-1) and `>` (1): the next slower or faster speed. */
  speed?(step: -1 | 1): void;
  /** M, F and L. */
  mute?(): void;
  full?(): void;
  loop?(): void;
  /** Other keys of the app that switch something, by `KeyboardEvent.key` in lower case. */
  press?: Readonly<Record<string, () => void>>;
}

/**
 * Runs the player action of a `keydown` and keeps the key from the page. Returns false for a key that is not the
 * player's: with Ctrl, Alt or Meta, while a text field, a select or a slider has the focus, or without an action.
 *
 * Call it in the app's own listener, after the keys that go first there (a dialog, Ctrl+C):
 * `document.addEventListener("keydown", (ev) => playerKey(ev, keys))`. A held key goes on for seek, volume and speed, and acts once
 * for play, mute, fullscreen, loop and `press`.
 */
export function playerKey(ev: KeyboardEvent, player: PlayerKeys): boolean;
