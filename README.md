# Shravan Tiwari — Filmmaker Website

React 19 · TypeScript · Vite · Tailwind v4 · Framer Motion

```bash
npm install
npm run dev          # local dev server
npm run typecheck    # tsc -b --noEmit
npm run lint         # eslint
npm run build        # production build -> dist/
```

## Where to edit (single sources of truth)

| What | File |
| --- | --- |
| Colours, fonts (design tokens) | `src/styles/index.css` (`@theme`) |
| Motion easing / durations / variants | `src/design/tokens.ts` |
| Page copy, nav, award, platforms, contact email | `src/content/site.ts` |
| Films & series (posters, trailers, credits) | `src/content/films.ts` |
| All images | `src/assets/registry.ts` + `src/assets/img/` |

To add a film: add an entry to `FILMS`, drop a poster in `src/assets/img/`, register it in `registry.ts`.

## To confirm before launch

- `CONTACT.email` in `src/content/site.ts` is a placeholder — set the real inbox.
- Wikipedia / IMDb links in `PROFILES` (same file).
