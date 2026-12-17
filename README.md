# Dagna Holdbrook — Portfolio

Personal portfolio for Dagna Holdbrook, brand strategist and communications professional based in Accra, Ghana.

Built with **Next.js 16** (App Router, Cache Components, Turbopack), **React 19** and **TypeScript**. Every route is prerendered at build time.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Import it at https://vercel.com/new. The framework (Next.js) is detected automatically; no settings needed.
3. Optional but recommended once a custom domain is connected: add an environment variable
   `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (no trailing slash) and redeploy.
   Without it, canonical URLs, the sitemap and structured data use Vercel's production domain.
4. In the Vercel dashboard, enable **Analytics** and **Speed Insights** for the project (the code is already wired in).
5. After the first deploy, submit `https://your-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where things live

| What | Where |
| --- | --- |
| Name, email, links, SEO keywords, site URL | `src/lib/site.ts` |
| Case studies, practice areas, education, courses | `src/lib/content.ts` |
| Page sections | `src/components/sections/*` |
| Styles | `src/app/globals.css` |
| Metadata (title, Open Graph, robots) | `src/app/layout.tsx` |
| Structured data (schema.org Person / WebSite / ProfilePage) | `src/components/JsonLd.tsx` |
| Social share image, favicon, touch icon | `src/app/opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx` |
| sitemap.xml, robots.txt, web manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| Portrait | `src/assets/portrait.png` (`og-portrait.jpg` is the crop used in the share image) |

When content changes meaningfully, update `lastModified` in `src/lib/site.ts`.

## SEO & accessibility notes

- Static HTML with full metadata in `<head>`, canonical URL, Open Graph `profile` + Twitter large card, generated 1200×630 share image.
- schema.org JSON-LD for the person (job title, location, education, credentials, LinkedIn/Elsbeth `sameAs`).
- Fonts (Bodoni Moda, Manrope, Space Grotesk) self-hosted via `next/font` with `display: swap`; portrait served as AVIF/WebP via `next/image` with a blur placeholder and preload.
- Accessibility: semantic landmarks and one `<h1>`, skip link, visible focus styles, native `<details>` disclosures with unique names, lists/definition lists for structured content, decorative art hidden from screen readers, new-tab links announced, reduced-motion and forced-colours support, print styles. Audited with axe-core (WCAG 2.2 AA + best practices): 0 violations on desktop and mobile.

## Fonts

Bodoni Moda, Manrope and Space Grotesk are licensed under the SIL Open Font License 1.1. The TTFs in `src/assets/fonts` are used only to render the share image and icons.

The original single-file site is kept in `legacy/index.html` for reference.
