// Vite's ?raw imports: the file's text. The site shows each example's own source this way.
declare module "*?raw" {
  const text: string;
  export default text;
}

/** package.json version, set by vite.config.ts. */
declare const __SW_VERSION__: string;

/** The one Vite client feature the site uses besides ?raw (registry.ts). */
interface ImportMeta {
  glob<T>(pattern: string, options: { eager: true }): Record<string, T>;
}
