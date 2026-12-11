/**
 * Hash routes (#/button), so the built site works from any static host, GitHub Pages included,
 * without a 404 fallback. route() is the page id; "" is the overview.
 */
import { createSignal } from "solid-js";

const read = () => decodeURIComponent(location.hash.replace(/^#\/?/, "").split(/[?#]/)[0] ?? "");
const [route, setRoute] = createSignal(read());
window.addEventListener("hashchange", () => setRoute(read()));

export { route };

export function href(id: string): string {
  return id ? `#/${id}` : "#/";
}

export function go(id: string): void {
  location.hash = href(id);
}
