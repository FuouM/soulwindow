// SoulWindow runtime — piano.js: key geometry of the .daw-piano keyboard, shared by PianoKeys (solid/pro)
// and pianoKeys() (vanilla).

var BLACK = [1, 3, 6, 8, 10];
/** A black key's width, in white keys. */
var BLACK_W = 0.62;

/**
 * The keys from `low` to `high` (MIDI note numbers, both included; 60 is middle C), white keys first so that the
 * black ones lie on top. A range that starts or ends on a black key is widened to the white key beside it.
 * `x` and `width` are fractions of the keyboard's width.
 * @param {number} low @param {number} high
 */
export function pianoLayout(low, high) {
  var isBlack = function (n) {
    return BLACK.indexOf(((n % 12) + 12) % 12) >= 0;
  };
  if (isBlack(low)) low--;
  if (isBlack(high)) high++;
  var whites = [], blacks = [];
  for (var n = low; n <= high; n++) {
    if (isBlack(n)) blacks.push({ note: n, black: true, x: whites.length - BLACK_W / 2, width: BLACK_W });
    else whites.push({ note: n, black: false, x: whites.length, width: 1 });
  }
  return whites.concat(blacks).map(function (k) {
    return { note: k.note, black: k.black, x: k.x / whites.length, width: k.width / whites.length };
  });
}
