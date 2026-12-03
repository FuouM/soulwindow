// Solid 2 treats `false` on an attribute as "remove it", so a boolean ARIA state written as
// aria-expanded={open} disappears when closed instead of saying "false". These spell it out.

/** "true" / "false" for a boolean ARIA state; undefined leaves the attribute off. */
export function ariaBool(value: boolean | undefined): "true" | "false" | undefined {
  return value === undefined ? undefined : value ? "true" : "false";
}
