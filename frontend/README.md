# SOVANN · សូវ៉ាន់ — Cambodia News Magazine

A production-quality frontend for a modern Cambodian digital news magazine.
Bilingual (Khmer default, English supported), editorial-first, mobile-friendly,
dark-mode ready, SEO- and accessibility-minded — built with realistic mock data
that is structured to be swapped for a real backend later.

> **Status:** Frontend only. No backend. All content is fictional mock data —
> people named in articles are invented, and no real news is reproduced.

---

## Stack

- **Next.js 16** (App Router, Server Components)
- **TypeScript** (strict)
- **Tailwind CSS v4** (design tokens in `app/globals.css`)
- **Lucide** icons
- Small shadcn-style UI primitives (`components/ui/*`) built on `cva` + `clsx` + `tailwind-merge`
- `next/image` everywhere, with seeded mock photos and local SVG fallbacks

No other runtime dependencies. No ad scripts, no analytics, no fonts CDN (fonts
are self-hosted via `next/font`).

---

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Start the dev server                  |
| `npm run build`  | Production build                      |
| `npm start`      | Serve the production build            |
| `npm run lint`   | ESLint                                |

---

## Routes

Every page lives under a locale prefix — `/km/…` (Khmer, default) and
`/en/…` (English) — and both editions are **statically pre-rendered** at build
time. Un-prefixed paths (including `/`) redirect to the preferred edition
(cookie → `Accept-Language` → Khmer) via `proxy.ts`.

| Route                    | Page                                  |
| ------------------------ | ------------------------------------- |
| `/`                      | Redirects to `/km` or `/en`           |
| `/[locale]`              | Homepage                              |
| `/[locale]/cambodia` … `/opinion` | Category pages (8 sections) |
| `/[locale]/cambodia/phnom-penh` … | Subcategory pages (~30)   |
| `/[locale]/cambodia/page/2` | Paginated category pages (path-based) |
| `/[locale]/article/[slug]` | Article reading page                |
| `/[locale]/video/[slug]` | Video story page (player placeholder) |
| `/[locale]/authors`      | Newsroom listing                      |
| `/[locale]/authors/[slug]` | Author profile                      |
| `/[locale]/search?q=`    | Search with filters (dynamic)         |
| `/[locale]/saved`        | Saved articles (localStorage)         |
| `/[locale]/about`, `/editorial-policy`, `/contact`, `/advertise`, `/privacy`, `/terms` | Trust pages |

SEO endpoints (un-prefixed): `/sitemap.xml` (both locales), `/news-sitemap.xml`,
`/robots.txt`, `/rss.xml`. Category pages expose `[locale]` + `hreflang`
alternates so each edition is crawlable independently.

---

## Languages

The default edition is **Khmer**; English is fully supported.

- The site is split into true `/km` and `/en` routes; each edition is
  statically pre-rendered (`generateStaticParams` + `dynamicParams = false`).
- Every text field in the data model is `Localized = { en, km }`.
- The header switcher (`ខ្មែរ | EN`) is a plain link between the current path's
  two editions (no reload) and also records the choice in the `sovann_lang`
  cookie so `proxy.ts` keeps sending un-prefixed visits to that edition.
- Pages derive their locale from the `[locale]` URL segment (`resolveLocale`)
  — not from cookies — which is what keeps them statically pre-rendered.
- Khmer typography: `Noto Sans Khmer` / `Noto Serif Khmer` are loaded via
  `next/font` and sit in the font stacks, so Khmer glyphs render with proper
  script fonts while Latin uses Inter / Source Serif 4. Khmer reading text gets
  larger size and taller line-height automatically (`[lang="km"]`).

## Dark mode

- Toggle in the header; persists to `localStorage` (`sovann_theme`), respects
  `prefers-color-scheme` as the default, and is applied before first paint via
  an inline script (no flash).
- Dark palette is designed, not inverted — see tokens in `app/globals.css`.

## Environment variables

| Variable                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Production origin (canonical URLs, sitemaps)   |

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` when deploying.

## Project structure

```
app/
  [locale]/               # Both editions — statically pre-rendered
    article/[slug]/       # Article page + skeleton loading
    [section]/            # Category pages (+ page/[page] for pagination)
    [section]/[subcategory]/  # Subcategory pages
    video/[slug]/         # Video stories
    authors/              # Newsroom + author profiles
    search/               # Search (dynamic — query params)
    saved/                # Saved (localStorage)
    about/, editorial-policy/, …  # Trust pages
    layout.tsx            # Root layout (fonts, header, footer, JSON-LD)
  sitemap.ts, robots.ts, rss.xml/, news-sitemap.xml/  # SEO endpoints
proxy.ts                  # Locale redirect + cookie sync
components/
  layout/                 # Header, Footer
  navigation/             # MainNav, MobileNav, Breadcrumbs, theme & language
  news/                   # Cards, hero, latest, trending, sections…
  article/                # Header, body, share, save, recommendations
  advertising/            # Labelled ad placeholders
  search/                 # Search box, filters, results
  category/               # Category page template
  ui/                     # Primitives (button, skeleton, image…)
lib/
  types.ts                # Domain contracts (future API shapes)
  data/                   # Mock data + selectors (the "API")
  i18n.ts                 # UI copy dictionary (km/en)
  seo.ts                  # Metadata + JSON-LD builders
  dates.ts, images.ts, locale.ts, site.ts, utils.ts
```

## Mock data → real backend

Everything a page needs goes through `lib/data/index.ts` — functions like
`getArticle(slug)`, `articlesInCategory(slug)`, `searchArticles(filters)`,
`getRelated(article)`, `paginate(items, page, size)`.

To connect a real API, replace the implementations in that file (or make them
call a client) while keeping the same signatures. Pages and components never
touch the mock arrays directly (the one exception: `components/saved/saved-articles.tsx`
resolves saved slugs, which is inherently a client concern).

Domain types in `lib/types.ts` map 1:1 to API payloads: `Article`, `Author`,
`Category`, `Tag`, `Sponsor`, `AdUnit`, `BreakingItem`, `Localized`.

## Advertising & sponsored content

- `AdBanner` renders clearly labelled placeholders (top banner, leaderboard,
  in-content, sidebar, mobile) sized like real slots. Wire an ad network here later.
- Sponsored articles are `type: "sponsored"`, carry a `sponsoredBy` sponsor slug,
  and render a visible **Sponsored** label — never styled like editorial.
- No external ad scripts are hardcoded anywhere.

## Accessibility & performance notes

- Semantic landmarks, one `h1` per page, visible focus rings, `aria-*` only
  where needed, keyboard-friendly menus/dialogs, `prefers-reduced-motion` support.
- Server Components by default; client components only for interaction
  (search box, theme/language, save/share, mobile nav, image fallback).
- `next/image` with correct `sizes`, `priority` on LCP images, lazy loading
  elsewhere; skeleton loaders instead of spinners.

## Fictional data disclaimer

Headlines, quotes and names in `lib/data/` are entirely fictional and created
for demonstration. Real institutions are referenced only generically.

---

Made for modern Cambodia 🇰🇭 — accurate news, elegant design.
