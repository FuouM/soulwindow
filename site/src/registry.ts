/** Every page, in sidebar order (the order of GROUPS). */
import { pages as overview } from "./pages/overview";
import { pages as foundations } from "./pages/foundations";
import { pages as controls } from "./pages/controls";
import { pages as containers } from "./pages/containers";
import { pages as feedback } from "./pages/feedback";
import { pages as mobile } from "./pages/mobile";
import { pages as pro } from "./pages/pro";
import { pages as vanilla } from "./pages/vanilla";
import { GROUPS, type PageDef } from "./ui";

const all = [...overview, ...foundations, ...controls, ...containers, ...feedback, ...mobile, ...pro, ...vanilla];
export const PAGES: PageDef[] = GROUPS.flatMap((g) => all.filter((p) => p.group === g.id));
export const pageById = new Map(PAGES.map((p) => [p.id, p]));
