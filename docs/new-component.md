# Adding a component

A component is done when an app can use it from Solid and from plain CSS, in every theme, density and layout. In order:

1. **CSS**: `css/components.css` (or `css/pro/daw.css`), class prefix `sw-` (`daw-` in pro).
   - Colours from tokens. Text on an accent fill is always the pair `--sys-highlight-bg` + `--sys-highlight-text`; the accent as text is `--sys-link`. `--sys-primary` and `--sys-accent` are for graphics (bars, spinners) and do not promise readable text.
   - Sizes from density tokens. A new size gets a token in `tokens.css` and values in `density.css` for `compact`, `touch` and `mobile`.
   - `:hover` goes inside `@media (hover: hover)`, or it sticks after a tap. Give tappable parts an `:active` look.
2. **Mobile**: `css/mobile.css`, under `[data-layout="mobile"]` only; `mobile-dense` stays dense.
   - 44px to tap. `.win-button` gets it from its `::after`; rows get a `min-height`.
   - Floating things dock to the bottom edge (`.sw-menu`, `.ds-modal--sheet`), and stay clear of the bottom nav and `env(safe-area-inset-bottom)`.
3. **Solid**: `solid/Name.tsx`, exported with its props type from `solid/index.ts` (`solid/pro/index.ts`). Words the component says itself go in `labels.ts`.
4. **Vanilla**, if an app without a framework needs it: a factory in `vanilla/index.js` with the same markup, and its type in `index.d.ts`.
5. **Site**: a page in `site/src/pages/`: an entry in that file's `pages` array, or a new file exporting `pages` (picked up automatically). Example code is cut from the source between `// #region name` and `// #endregion`.
6. **Showcase**: an entry in `showcase/src/App.tsx`.

Then:

```sh
npm run check                          # types, tests (tokens only, everything documented), build
npm run build:site && npm run audit    # every page × theme × layout: errors, overflow, contrast, tap targets
npm run audit -- my-component          # just your page
```

The audit cannot judge text on gradients or dimmed parts (most of Aero); look at those yourself.
