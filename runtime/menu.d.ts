/**
 * The item a key moves to in a menu: arrows wrap around, Home / End jump, a letter or digit goes to the next item
 * that starts with it. -1 when the key does not move. `labels` are those of the enabled items, `current` is the
 * index of the focused one (-1 for none).
 */
export function nextMenuIndex(key: string, labels: readonly string[], current: number): number;
/**
 * The row a key selects in a list box, past disabled rows: arrows, Page Up / Down (`page` rows), Home, End.
 * -1 when there is none, undefined for a key that list boxes do not use.
 */
export function nextListRow(key: string, items: readonly { disabled?: boolean }[], current: number, page: number): number | undefined;
