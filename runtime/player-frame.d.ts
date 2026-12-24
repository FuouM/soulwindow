export interface PlayerFrameOptions {
  /** Play or pause: a click or a tap on the picture. In fullscreen a tap first shows the controls. */
  onToggle(): void;
  /** Its fullscreen button: gets the icon, the name and the click. */
  fullButton?: HTMLElement;
  /** Whether the picture is wider than high (default: always). Only a wide one turns with the phone. */
  wide?(): boolean;
  /** Fill the window while it plays on a phone held sideways (default true). */
  turnToFull?: boolean;
  onFullChange?(full: boolean): void;
  /** Translations. */
  labels?: { fullscreen?: string; exitFullscreen?: string; settings?: string; done?: string };
}

export interface PlayerFrame {
  /** Tell it each time the player starts or stops: the controls hide and the screen stays on only while it plays. Cheap to call every frame. */
  setPlaying(playing: boolean): void;
  isFull(): boolean;
  /** For a key or a menu item: call it in the event of the user. */
  toggleFull(): void;
  /** Shows the controls in fullscreen; they hide again after 3 s while it plays. */
  showControls(): void;
  hideControls(): void;
  destroy(): void;
}

/**
 * Wires a `.daw-player` frame (soulwindow/css/pro/daw.css) for mouse and touch, in Solid or plain DOM:
 * - a click on the picture plays or pauses, a double click is fullscreen; a tap acts at once
 * - in fullscreen a tap shows the controls, which hide again while it plays
 * - where the browser has no element fullscreen (Safari on iPhone) the frame covers the window (`.is-full`)
 * - on a phone held sideways the playing picture fills the window, until the phone is turned back or the user leaves it
 * - `.daw-player-more-btn` opens `.daw-player-more` as a sheet in the mobile layout; elsewhere its fields are part of the bar
 * - the screen stays on while it plays
 *
 * The picture is a `canvas` or `video` in `.daw-player-view`, or the view itself; other parts in the view keep their clicks.
 */
export function attachPlayer(frame: HTMLElement, opts: PlayerFrameOptions): PlayerFrame;
