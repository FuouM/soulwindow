// The few words SoulWindow components say on their own. Apps with i18n call setLabels() once at
// startup (and again when the language changes) with their translations. The labels live in a
// store, so components already on screen re-render with the new words.
import { createStore } from "solid-js";

export interface SoulWindowLabels {
  close: string;
  cancel: string;
  dismiss: string;
  clear: string;
  browse: string;
  retry: string;
  delete: string;
  confirm: string;
  expandSection: string;
  collapseSection: string;
  loading: string;
  layout: string;
  layoutAuto: string;
  layoutDesktop: string;
  layoutMobile: string;
  layoutMobileDense: string;
  back: string;
  increase: string;
  decrease: string;
  /** Track toggles (pro TrackToggle): the full name is the accessible name and tooltip, the short one the face. */
  mute: string;
  muteShort: string;
  solo: string;
  soloShort: string;
  recordArm: string;
  recordArmShort: string;
  monitor: string;
  monitorShort: string;
}

const [labels, setStore] = createStore<SoulWindowLabels>({
  close: "Close",
  cancel: "Cancel",
  dismiss: "Dismiss",
  clear: "Clear",
  browse: "Browse…",
  retry: "Retry",
  delete: "Delete",
  confirm: "Click again to confirm",
  expandSection: "Expand section",
  collapseSection: "Collapse section",
  loading: "Loading",
  layout: "Layout",
  layoutAuto: "Auto",
  layoutDesktop: "Desktop",
  layoutMobile: "Mobile",
  layoutMobileDense: "Mobile dense",
  back: "Back",
  increase: "Increase",
  decrease: "Decrease",
  mute: "Mute",
  muteShort: "M",
  solo: "Solo",
  soloShort: "S",
  recordArm: "Record arm",
  recordArmShort: "R",
  monitor: "Input monitoring",
  monitorShort: "I",
});

export function setLabels(next: Partial<SoulWindowLabels>): void {
  setStore((s) => {
    Object.assign(s, next);
  });
}

export function label(key: keyof SoulWindowLabels): string {
  return labels[key];
}

/**
 * True while the document is in touch density or either mobile layout (tooltips are suppressed,
 * sheets go full screen).
 */
export function isTouch(): boolean {
  if (typeof document === "undefined") return false;
  const root = document.documentElement;
  return root.getAttribute("data-density") === "touch" || (root.getAttribute("data-layout") ?? "").startsWith("mobile");
}
