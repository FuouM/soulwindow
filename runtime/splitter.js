// The sizes a splitter gives, shared by the Solid and the plain-DOM one.

/** `size` in whole px between `min` and `max`; `min` wins when the window is too small for both. */
export function clampSize(size, min, max) {
  return Math.round(Math.min(Math.max(size, min), Math.max(min, max)));
}

/** The size a key gives, or undefined for a key that splitters do not use. */
export function splitterKeySize(key, big, o) {
  if (key === "Home") return clampSize(o.min, o.min, o.max);
  if (key === "End") return clampSize(o.max, o.min, o.max);
  var dir = key === (o.vertical ? "ArrowRight" : "ArrowDown") ? 1 : key === (o.vertical ? "ArrowLeft" : "ArrowUp") ? -1 : 0;
  if (!dir) return undefined;
  return clampSize(o.size + dir * (o.before ? -1 : 1) * (big ? 32 : 8), o.min, o.max);
}
