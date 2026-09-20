# Matylda Porębska

Personal site for Matylda Porębska (psychologist, psychotherapist, author). Live at https://matyldaporebska.pl. Polish.

This is not the shop. The shop is `../duoverse/` (https://duoverse.shop). Do not copy Duoverse layout, cart drawer, or shop navigation here. Workspace map: `../AGENTS.md`.

## Stack

- Astro, static HTML
- Content: markdown in `content/`
- Hosting: AWS S3 + CloudFront
- Shop data: Shopify Storefront API against `duoverse.myshopify.com` (same catalog as Duoverse)
- `@shopify/hydrogen-react` only for product/buy UI, as islands

Prices, stock, and checkout come from Shopify. Checkout is Shopify-hosted and Duoverse-branded.

## Content vs code

| Path | Who changes it | How it goes live |
|---|---|---|
| `content/posts/` | Agents and authors, constantly | Auto-build → preview bucket |
| `src/lib/copy.ts`, `src/lib/products.ts` | Agents, when page or product copy changes | Same watcher as content |
| `src/` | Agents, when design or shop widgets change | Same watcher as content |
| Production | Human / explicit agent command | `publish:prod` after preview looks right |

```text
content/
  posts/           # slug.md → /publikacje/slug/
```

Frontmatter:

```yaml
---
title: Kiedy kurs zmienia się o jeden stopień
description: …
publishedAt: 2026-08-16
category: relacje        # shown on the card and used by the blog filter
cover: /images/window-light.jpg
coverAlt: …
draft: false
---
```

- Markdown is for the blog only. Page copy is in `src/lib/copy.ts`, game copy in `src/lib/products.ts` — both follow the Figma design.
- Never put prices, SKUs, or availability in markdown or in copy files.
- `draft: true` is visible on preview only. Production builds drop drafts.
- Game pages are generated from `gameOrder` in `src/lib/products.ts`; handles must match Shopify: `blizej`, `gra-w-otwarcie`, `ile-o-mnie-wiesz`, `siedem-pytan`, `razem`.

## Preview and production

| URL | Bucket | Updates |
|---|---|---|
| https://preview.matyldaporebska.pl | `matylda-preview` | Automatic while `watch:preview` is running |
| https://matyldaporebska.pl | `matylda-prod` | Only `publish:prod` |

```bash
npm run dev                 # local, instant (drafts visible)
npm run check               # astro check — run after content or src changes
npm run watch:preview       # save → build (with drafts) → S3 preview
npm run publish:preview     # one-shot preview upload
npm run publish:prod        # production build (no drafts) → S3 prod → invalidate CDN
```

Copy `.env.example` to `.env`. Attach `infra/cloudfront-url-rewrite.js` to both distributions so `/o-mnie/` serves `index.html`.

`PUBLIC_NEWSLETTER_ENDPOINT` is the MailerLite form action for the newsletter block. Without it the form posts nowhere. Fonts come from the Adobe Fonts kit (`utile`, `utile-display`) plus Caveat from Google Fonts.

Shopify product data is fetched at **build** time. A token-less build still succeeds and links to `duoverse.shop`.

Preview CloudFront must not cache (or only for a few seconds) so the watcher does not invalidate on every save. Production caches and is invalidated on promote.

Do not sync `dist/` to production from the watcher. Do not promote by copying a draft-including preview build.

## Shopify

Use the Headless channel token for this site, not Duoverse’s Oxygen storefront id. Same shop, separate API credentials.

Show products and allow buy if asked; do not rebuild Hydrogen. A buy on preview hits the real shop — keep a visible preview banner.

## Conventions

- Public copy is Polish. Component and file names are English.
- Imports: aliases / absolute, not `../../`.
- Descriptive names. Keep existing comments; do not add new ones.
- No GitHub Actions. The watcher and publish scripts are the deploy path.
- Do not add Strapi, a CMS, or Oxygen.
- Do not edit `../duoverse/` from this project.

## UI

Personal brand, not a storefront theme. Quiet, editorial, current. Product blocks are secondary to writing.
