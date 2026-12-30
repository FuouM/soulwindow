// The keys of a film or movie player, the same in each app. The app says what they do.

/** Focus here keeps its own keys. */
var FIELD = /^(input|select|textarea)$/i;
/** On/off keys: a held key repeats, and these act once per press. */
var ONCE = { " ": "toggle", k: "toggle", m: "mute", f: "full", l: "loop" };

/** Runs the player action of a keydown: see player-keys.d.ts. */
export function playerKey(ev, player) {
  if (ev.ctrlKey || ev.altKey || ev.metaKey) return false;
  var el = ev.target;
  if (el && (FIELD.test(el.tagName) || el.isContentEditable)) return false;
  var k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key, act = null;
  var once = player[ONCE[k]] || (player.press && Object.prototype.hasOwnProperty.call(player.press, k) && player.press[k]);
  var by = function (name, step) {
    if (player[name]) act = function () {
      player[name](step);
    };
  };
  var to = function (t) {
    act = function () {
      player.seek(t);
    };
  };
  if (once) act = function () {
    if (!ev.repeat) once();
  };
  else if (k === "ArrowLeft") to(player.time() - 5);
  else if (k === "ArrowRight") to(player.time() + 5);
  else if (k === "j") to(player.time() - 10);
  else if (k === "Home") to(0);
  else if (k === "End") to(player.duration() - 0.5);
  else if (k >= "0" && k <= "9") to((Number(k) / 10) * player.duration());
  else if (k === "PageUp") by("skip", -1);
  else if (k === "PageDown") by("skip", 1);
  else if (k === ",") by("frame", -1);
  else if (k === ".") by("frame", 1);
  else if (k === "ArrowUp") by("volume", 0.1);
  else if (k === "ArrowDown") by("volume", -0.1);
  else if (k === "<") by("speed", -1);
  else if (k === ">") by("speed", 1);
  if (!act) return false;
  act();
  ev.preventDefault();
  return true;
}
