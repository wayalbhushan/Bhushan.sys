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

## Live bits

- **Latest commits** (under the hero diagram): your newest commit in each repo the site lists, refreshed every few hours (`lib/github.ts`). Works without a token; set `GITHUB_TOKEN` in Vercel for a higher rate limit. If GitHub is down the strip is hidden.
- **Demo status:** a project with `wakeUrl` pings that server when its page opens, which wakes it, and says whether it answered.
- **Console message and hidden CTF:** step 1 is printed in the browser console, step 2 is the `x-next-step` header on `/ctf` (set in `next.config.ts`), step 3 is `/ctf/rootrush`. Values live in `ctf` in `content/site.ts`.
- **"Your browser just told me":** in the footer, computed in the visitor's browser and never sent.

## Accessibility check

`npm run audit:a11y` runs axe (WCAG 2.2 AA) on every page in both themes at desktop and phone width, and checks for sideways scrolling and that reduced motion stops all animation. Run it against a production build on port 3100 (`npm run build`, then `npm start -- -p 3100`). Set `CHROME_PATH` if Chrome isn't in the default Windows location.

## Search and sharing

- `app/sitemap.ts` lists the home page and every project page; `app/robots.ts` keeps `/ctf` out of search.
- Share images are drawn by `components/share-card.tsx`: one for the site (`app/opengraph-image.tsx`) and one per project in its colour (`app/work/[slug]/opengraph-image.tsx`). The tab icon is `app/icon.svg`.
- Absolute URLs come from `lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL` if set (use it for a custom domain), otherwise Vercel's production domain.

## Deploying

Live at https://bhushan-sys.vercel.app. The Vercel project `bhushan-sys` is connected to this GitHub repo, so every push to `main` deploys to production and other branches get preview URLs. `vercel.json` pins the framework to Next.js. To deploy by hand: `npx vercel --prod`.
