// The site's one SoulWindow controller. ?theme=dark&density=touch&accent=pink&layout=mobile in the
// URL overrides the saved choices (handy for links and screenshots).
import { createSoulWindow } from "../../runtime/index.js";
import { SITE_OPTIONS } from "./options.js";

export const sw = createSoulWindow(SITE_OPTIONS);

const params = new URLSearchParams(location.search);
const qTheme = params.get("theme");
if (qTheme && qTheme in sw.themes) sw.setTheme(qTheme);
const qAccent = params.get("accent");
if (qAccent) sw.setAccent(qAccent);
const qDensity = params.get("density");
if (qDensity === "compact" || qDensity === "comfortable" || qDensity === "touch") sw.setDensity(qDensity);
const qLayout = params.get("layout");
if (qLayout === "auto" || qLayout === "desktop" || qLayout === "mobile" || qLayout === "mobile-dense") sw.setLayout(qLayout);
