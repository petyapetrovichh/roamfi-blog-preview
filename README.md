# RoamFi blog: frontend prototype (for Tino)

Working React 19 + Vite + TypeScript + Tailwind + TanStack Router code for the blog index (`/blog`) and the article page (`/blog/<slug>`), matching the live roamfi.net stack (read from its bundle: React 19.1, TanStack Router with `/plan/$cc`-style file routes and `head` meta objects, TanStack Query, Zustand, Tailwind). Screenshots: `preview/`.

Run: `npm install && npm run dev` (or `npm run build && npm run preview`).

## What to copy into the real site
| Prototype | Real site |
|---|---|
| `src/pages/BlogIndex.tsx`, `src/pages/ArticlePage.tsx` | pages as they are |
| `src/components/*` (except `Layout.tsx`) | `src/components/blog/` |
| `src/seo/head.ts` | used in the route `head` option (same `{meta, links}` shape as `/faq`, plus `scripts` for JSON-LD) |
| `src/router.tsx` (code-based) | split into file routes `routes/blog/index.tsx` and `routes/blog/$slug.tsx`, keep `loader` and `head` |
| `src/api.ts` + `src/types.ts` | replace the bodies with the real blog API (types are the contract) |
| `src/components/Layout.tsx`, `src/data/mock.ts` | delete (the real layout and the real API replace them) |
| `tailwind.config.js` colors | map to the site's tokens (`brand`, `ink`, `font-secondary`, `surface`, `line`) |

## Must-haves for AI crawlers (GEO)
1. Every `/blog` and `/blog/<slug>` page must be **prerendered to static HTML with the article already inside** (title, H1, text, tables, FAQ, JSON-LD). Use the site's existing `data-prerender` mechanism that already works for `/faq`. A page that fills in after JavaScript is an empty shell for GPTBot, ClaudeBot and PerplexityBot.
2. Unknown URLs must return **HTTP 404**, not the shell with 200.
3. Add every article to `sitemap.xml` with `lastmod`; add an RSS feed and a `/llms.txt` that lists the articles.
4. Tables are real `<table>` elements, FAQ uses `<details>` (answers stay in the HTML), images have `alt`.
5. `react-markdown` blocks `data:` image URLs by default: images must be normal `https://` or `/` URLs (uploaded to the CDN).

## Blog API contract (what the admin produces)
`GET /api/blog/posts?page=1&category=Guides` -> `{ items: ArticleSummary[], page, pages }`
`GET /api/blog/posts/:slug` -> `Article` (fields in `src/types.ts`: title, description, category, author, publishedAt, updatedAt, readingMinutes, tldr[], bodyMd (Markdown with GFM tables), faq[], sources, coverUrl)
Admin (Markdown editor) writes these fields; agents create only drafts through the API; a human publishes.
