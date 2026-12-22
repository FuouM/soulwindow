/**
 * Every page, in sidebar order: the order of GROUPS, then the order inside each pages/*.tsx file.
 * A new file in pages/ that exports `pages` is picked up on its own; nothing to register here.
 */
import { GROUPS, type PageDef } from "./ui";

const modules = import.meta.glob<{ pages: PageDef[] }>("./pages/*.tsx", { eager: true });
const all = Object.values(modules).flatMap((m) => m.pages);
export const PAGES: PageDef[] = GROUPS.flatMap((g) => all.filter((p) => p.group === g.id));
export const pageById = new Map(PAGES.map((p) => [p.id, p]));
if (pageById.size !== PAGES.length) throw new Error("Two site pages share an id");

/** For scripts/audit.mjs, which visits every page. */
Object.assign(window, { __SITE_PAGES__: PAGES.map((p) => p.id) });
