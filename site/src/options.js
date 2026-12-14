// Shared by vite.config.ts (pre-paint boot script) and main.tsx (controller): both must agree.
import { AERO_THEME, DEFAULT_THEMES } from "../../runtime/config.js";

// The site shows the opt-in Aero theme too, so its picker lists four themes.
export const SITE_OPTIONS = { storagePrefix: "sw-site-", layout: "auto", themes: { ...DEFAULT_THEMES, aero: AERO_THEME } };
