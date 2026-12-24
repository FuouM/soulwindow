// Parts of a media player that need no DOM: time text, sections of a song or movie, button pictures.

/** 83.4 -> "1:23"; minutes go on past the hour ("62:03"). */
export function formatTime(seconds) {
  var s = Math.max(0, Math.floor(seconds) || 0), rest = s % 60;
  return Math.floor(s / 60) + ":" + (rest < 10 ? "0" : "") + rest;
}

/** The section that holds time `t`: the last that starts at or before it. */
export function sectionAt(sections, t) {
  var found;
  for (var i = 0; i < sections.length; i++) if (sections[i].start <= t) found = sections[i];
  return found;
}

function svg(size, body) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' + body + "</svg>";
}
var SPEAKER = '<path d="M2 6v4h3l4 3V3L5 6H2z"/><path d="';
var STROKE = '" fill="none" stroke="currentColor" stroke-width="1.2"/>';

/** SVG text for `.daw-tbtn` buttons, for apps that do not load an icon font. */
export var TRANSPORT_ICONS = {
  start: svg(12, '<path d="M4 4h2v8H4V4zm7.5 4L7 4.5v7l4.5-3.5z"/>'),
  prev: svg(12, '<path d="M10.5 4L6 8l4.5 4V4z"/>'),
  next: svg(12, '<path d="M5.5 4L10 8l-4.5 4V4z"/>'),
  frameBack: svg(12, '<path d="M4 4h1.5v8H4V4zm7 0L6.5 8l4.5 4V4z"/>'),
  frameFwd: svg(12, '<path d="M10.5 4H12v8h-1.5V4zM5 4l4.5 4L5 12V4z"/>'),
  play: svg(14, '<path d="M5 3.5v9l7-4.5-7-4.5z"/>'),
  pause: svg(14, '<path d="M4 3.5h3v9H4v-9zm5 0h3v9H9v-9z"/>'),
  loop: svg(12, '<path d="M11 1v2A5 5 0 0 0 6 8h2a3 3 0 0 1 3-3V7l4-3-4-3zm-6 8a3 3 0 0 1-3 3V10L1 13l4 3v-2a5 5 0 0 0 5-5H8z"/>'),
  vol: svg(12, SPEAKER + "M11 5.5a3.5 3.5 0 0 1 0 5" + STROKE),
  mute: svg(12, SPEAKER + "M11 6l4 4m0-4l-4 4" + STROKE),
  more: svg(12, '<path fill-rule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z"/>'),
  fsOn: svg(12, '<path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 1 0V2h3.5a.5.5 0 0 0 0-1h-4zm13 0h-4a.5.5 0 0 0 0 1H14v3.5a.5.5 0 0 0 1 0v-4a.5.5 0 0 0-.5-.5zm-13 14a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 0-1H2v-3.5a.5.5 0 0 0-1 0v4zm13.5 0v-4a.5.5 0 0 0-1 0V14h-3.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 .5-.5z"/>'),
  fsOff: svg(12, '<path d="M5.5 0a.5.5 0 0 1 .5.5v4A1.5 1.5 0 0 1 4.5 6h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5zm5 0a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 10 4.5v-4a.5.5 0 0 1 .5-.5zM0 10.5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 6 11.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5zm10 1a1.5 1.5 0 0 1 1.5-1.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4z"/>'),
};
