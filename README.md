# Bhushan Wayal: portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Change the content

Every word, number and link lives in [`content/site.ts`](content/site.ts). Components only read from it.

- **Add a featured project:** add an object to `featured`. It gets a page at `/work/<slug>` automatically.
- **Add a smaller project:** add an object to `moreBuilds`.
- **Project previews:** put images in `public/work/` and set `preview.src` (`screenshot`), `preview.poster` (`live`) or paste real output into `preview.lines` (`terminal`). With nothing set, production shows only the "How it works" diagram.
- **How it works:** each project's `flow` lanes. Use only facts already in the file.
- **Page layout:** each project's `layout` is `split`, `wide` or `story`.
- **Unconfirmed facts:** put the note in a `todo` field. In development it shows as a red dashed tag; in production it is hidden. Keep `openTodos` at the bottom of the file up to date.

## Design tokens

Colours and fonts are set once in [`app/globals.css`](app/globals.css) (`@theme`) and [`app/layout.tsx`](app/layout.tsx).

- Themes: dark by default, light via the toggle in the header. Each theme's colours are CSS variables at the top of `globals.css`; the choice is saved in `localStorage`.
- Fonts: Anybody (headlines), Geologica (body), Doto (digits in big numbers only; `BigNumber` sets symbols like `%` in Geologica).
- Icons: [Lucide](https://lucide.dev). Which icon goes with which project, skill group or section is set in `components/icons.tsx`.
- Orange (`signal`) is only for moving requests in the diagram. Never for text.

## Layout

```
app/                 routes (home, /work/[slug])
components/          UI pieces
content/site.ts      all content
docs/                research, concepts and the build plan
legacy/              the previous static site, kept for reference
```
