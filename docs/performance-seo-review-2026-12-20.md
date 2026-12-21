# Performance and SEO review — 2026-12-20

## Scope

The audit covered the public and dashboard route layouts, metadata, robots and sitemap, image usage, local fonts, client-side content loading, card rendering, caching headers, and production build. UI markup and backend API contracts were kept unchanged.

## Changes made

- Preload the site's existing Vazirmatn font so it is available earlier during initial rendering.
- Preload the first visible hero image with Next.js `priority`; later slides retain lazy loading.
- Reuse `Intl.NumberFormat` instances in frequently rendered content cards and animated statistics instead of recreating them on every render.
- Remove the unused Lahzeh font-face rule from global CSS. The displayed font remains Vazirmatn.
- Allow larger image and text previews in Googlebot metadata for public pages. Private route layouts still use their own `noindex` metadata.

## Existing protections retained

- Next.js image optimization and responsive `sizes` on local course images.
- Lazy loading for later hero slides and content images.
- `content-visibility` for below-the-fold home sections.
- Compression, static asset cache headers, icon import optimization, canonical URLs, robots, sitemap, and private-route `noindex`.

## Remaining constraints

- Public content lists and detail data are fetched after client mount. Server-rendered content, item-specific metadata, and a dynamic content sitemap would require new server-side backend calls, so they were not introduced.
- The sitemap requires `NEXT_PUBLIC_SITE_URL` in production. Without it, it intentionally has no URLs.
- Core Web Vitals require a running production site and browser measurements; source inspection alone cannot establish LCP, INP, CLS, or TTFB.

## Verification

- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: compilation passed, then page-data collection failed with `PageNotFoundError: /_not-found`. The generated `.next/server/app/_not-found/page.js` was present after the failure. A clean production build still needs confirmation in an isolated build environment.
