// SoulWindow runtime — menu.js: keyboard movement in menus and list boxes, shared by the Solid components and
// their plain-DOM twins, so both answer the same keys.

/**
 * The item a key moves to: arrows wrap around, Home / End jump, a letter or digit goes to the next item that
 * starts with it (Windows menus do the same). -1 when the key does not move.
 * @param {string} key KeyboardEvent.key
 * @param {readonly string[]} labels of the enabled items
 * @param {number} current index of the focused item, -1 for none
 * @returns {number}
 */
export function nextMenuIndex(key, labels, current) {
  var n = labels.length;
  if (!n) return -1;
  if (key === "ArrowDown") return (current + 1) % n;
  if (key === "ArrowUp") return current < 0 ? n - 1 : (current - 1 + n) % n;
  if (key === "Home") return 0;
  if (key === "End") return n - 1;
  if (key.length !== 1 || key === " ") return -1;
  var k = key.toLowerCase();
  for (var i = 1; i <= n; i++) {
    var at = (Math.max(current, -1) + i) % n;
    if (labels[at].trim().toLowerCase().indexOf(k) === 0) return at;
  }
  return -1;
}

/**
 * The row a key selects in a list box, past disabled rows: arrows, Page Up / Down (`page` rows), Home, End.
 * -1 when there is none, undefined for a key that list boxes do not use.
 * @param {string} key KeyboardEvent.key
 * @param {readonly { disabled?: boolean }[]} items
 * @param {number} current selected row, -1 for none
 * @param {number} page
 * @returns {number | undefined}
 */
export function nextListRow(key, items, current, page) {
  var last = items.length - 1, from, dir;
  if (key === "ArrowDown") (from = current + 1), (dir = 1);
  else if (key === "ArrowUp") (from = current < 0 ? last : current - 1), (dir = -1);
  else if (key === "PageDown") (from = Math.min(last, Math.max(current, 0) + page)), (dir = -1);
  else if (key === "PageUp") (from = Math.max(0, current - page)), (dir = 1);
  else if (key === "Home") (from = 0), (dir = 1);
  else if (key === "End") (from = last), (dir = -1);
  else return undefined;
  for (var i = from; i >= 0 && i <= last; i += dir) if (!items[i].disabled) return i;
  return -1;
}
