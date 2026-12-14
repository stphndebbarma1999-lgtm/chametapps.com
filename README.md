# ChametApps.com

Production source for **ChametApps.com**, a Chamet agency guidance website: agency and host registration, agency login/dashboard, host/agency withdrawal, MetWallet cash out and help pages.

Built with Next.js 16 (App Router, TypeScript), React 19 and Tailwind CSS 4. Every public route is statically prerendered. There's no database, authentication, CMS or contact form.

> The build brief, researched copy, links and original assets that this site implements are kept unchanged in [`design-source/`](design-source/) (`MASTER-PROMPT.md`, `content/`, `LINKS.json`, `assets/`).

## Requirements

- Node.js 20.9 or newer (tested with Node 24)
- npm (lockfile: `package-lock.json`)

## Setup and local development

```bash
npm ci
cp .env.example .env.local   # optional — every variable is optional
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (type-checks and prerenders all pages) |
| `npm start` | Serves the production build (`PORT` env or `-p` to change port) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run validate [-- http://localhost:3000]` | Crawls a running build and checks status codes, H1s, unique titles/descriptions, canonicals, sitemap, JSON-LD, internal links, assets and registration-link roles |
| `npm run validate:local [-- http://localhost:3123]` | Same crawl, defaulting to `http://localhost:3123` (use after `npm start -- -p 3123`) |

`scripts/prepare-assets.py` regenerates `public/images/**`, `public/og/*` and `src/content/image-dimensions.json` from `design-source/assets/` (requires Python 3 + Pillow). You only need it if you change source images. Afterwards run `python3 -I scripts/redact-screenshots.py`, which blurs personal details (names, IDs, phone numbers, emails, account numbers) in the served screenshots.

## Where things live

```
src/app/                 routes (one folder per URL; blog/[slug] renders the articles)
src/app/layout.tsx       header, footer, sticky WhatsApp button, Organization/WebSite JSON-LD
src/app/sitemap.ts       sitemap, robots.ts, manifest.ts, rss.xml/route.ts, not-found.tsx
src/app/blog/            blog hub and article template
src/components/          Hero, LongForm, QuickAnswer, Toc, Faq, Breadcrumbs, PageSchema, RichText, …
src/content/pages/       one PageContent module per page (prose, sections, quick answer, FAQs)
src/content/blog/        one BlogPost module per article and the BLOG_POSTS registry
public/llms.txt          short AI orientation file (llms-full.txt is the long version)
src/content/links.json   ← single source of all outbound links (copied from LINKS.json)
src/content/*.json       image filenames, alt text and dimensions
src/lib/site.ts          link helpers, WhatsApp messages, indexing switch, cited sources + date checked
src/lib/routes.ts        titles, descriptions, heroes, breadcrumbs, metadata builder
public/images/           delivery images (semantic filenames) and brand icons
docs/                    asset manifest, route/metadata map, validation report
```

### Changing links

Edit `src/content/links.json` only. The agency and host registration URLs are **different endpoints** (`inviteAgent/bind.html` vs `agent/bind.html`, both `companyId=87692`). `/chamet-agency-registration/` uses only the agency link and `/chamet-host-registration/` uses only the host link; `npm run validate` fails if they are swapped or used elsewhere.

### Changing content

Page copy lives in `src/content/pages/*.ts`; article copy lives in `src/content/blog/*.ts` and is registered in `src/content/blog/index.ts`. The page components only render the content and add layout, schema and links. When you materially change a page, update that route's `lastModified` in `src/lib/routes.ts` so its sitemap `lastmod` stays truthful (dates are never generated at build time). If you re-check the official Chamet sources, update `SOURCES_CHECKED` / `SOURCES_CHECKED_LABEL` in `src/lib/site.ts`. A new article also needs a `ROUTES` entry, a sitemap entry (automatic from `ROUTES`), a line in `public/llms.txt` / `llms-full.txt`, and a `BLOG_POSTS` entry with a unique slug.

FAQ answers: each FAQ item's `text` is used for the FAQPage structured data. Leave out `a` to render the same text visibly; if you add `a` (for links), keep its wording identical — `npm run validate` fails otherwise.

## Environment variables

See `.env.example`. None are secrets.

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_ALLOW_INDEXING` | Only used off Vercel. Set to `false` on a staging host to make every page `noindex` and disallow robots. |
| `NEXT_PUBLIC_GA4_ID` | Optional GA4 ID. If it's empty, no analytics code or consent notice is rendered. If it's set, a notice asks for consent and GA4 loads only after the visitor clicks Accept. Events: `agency_registration`, `host_registration`, `dashboard_outbound`, `whatsapp_chat`, `whatsapp_channel_follow`, `official_chamet`, `guide_interaction`. Each event records only the destination domain and page path, with no personal data. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console HTML-tag token. Defaults to the token in `src/app/layout.tsx`. |

On Vercel, indexing follows `VERCEL_ENV`: **production** is indexable, while **preview** deployments get `noindex, nofollow` (meta and `X-Robots-Tag`), `Disallow: /` and an empty sitemap.

## Deployment

The site needs a Node.js host. It isn't configured as a static export (`output: "export"`) because it relies on the Next.js image optimiser, response headers and trailing-slash redirects.

### Vercel (recommended)

1. Push this repository to GitHub and import it in Vercel. Vercel detects Next.js, so no build settings need changing.
2. Optionally add `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_GSC_VERIFICATION` under Project → Settings → Environment Variables (Production).
3. Deploy. Check the generated `*.vercel.app` preview URL. It should show `noindex`.
4. Add the domain `chametapps.com` (and `www.chametapps.com`, redirecting to the apex) under Project → Domains. Then update DNS at your registrar as Vercel instructs. **This DNS change is yours to make.** Nothing has been deployed or changed in DNS.
5. After going live, submit `https://chametapps.com/sitemap.xml` in Google Search Console.

### Any other Node host

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

Put it behind HTTPS (reverse proxy such as Nginx or Caddy) on `chametapps.com`. Set `NEXT_PUBLIC_ALLOW_INDEXING=false` **at build time** on any staging copy.

### Replacing the old site

The old `.html` URLs are kept as one-hop permanent redirects in `next.config.ts`: `/agency.html` → `/chamet-agency-registration/`, `/host.html` → `/chamet-host-registration/`, plus the slashless legacy paths. If the previous host served other URLs that still get traffic, list them before switching DNS and redirect each one once to its exact replacement. Don't redirect everything to the homepage.

### Vercel production alias

`next.config.ts` permanently redirects `chametapps-com.vercel.app` (that exact host only) to `https://chametapps.com`, preserving path and query. Preview URLs, `localhost` and the main domain are not affected. A non-canonical no-slash URL on that alias (e.g. `/chamet-help`) takes two hops because Next.js adds the trailing slash first.

## Known open items before launch

See [`docs/VALIDATION.md`](docs/VALIDATION.md). In short:

- The external destinations couldn't be reached from the build environment: the registration links, `agent.ichamet.com`, `chamet.com`, WhatsApp and `chametagency.org`. Open each one manually before launch.
- The header emblem was traced from the Chamet app icon in a supplied screenshot, because the reference site's logo file wasn't downloadable. Swap in the original file if you have it.
- Recheck the dated platform facts against `chamet.com/host-earnings` before launch: 10,000 Beans = US$1, and the US$10 host minimum.