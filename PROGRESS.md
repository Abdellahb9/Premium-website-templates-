# Progress

## Status
| Step | State |
|---|---|
| 1. Plan | Approved 2026-12-22 |
| 2. Restaurant pilot (`restaurant/`) | Done. No changes requested |
| 3a. Clinic (`clinic/`) | Done. No changes requested |
| 3b. Bookshop (`bookshop/`) | Done. No changes requested |
| 3c. Auto parts (`auto-parts/`) | Built and tested, **waiting for feedback** |
| 3d. Construction (`construction-equipment/`) | Not started |
| 4. Showcase | Not started. Needs agency name, WhatsApp, email, website |

## Decisions
- Stack: Astro 7.5, Tailwind 4.3, TypeScript 6.0 (`@astrojs/check` does not accept TypeScript 7 yet). Preact and MiniSearch only where planned. Restaurant and clinic use neither; the bookshop and auto parts use MiniSearch only (Preact was planned for auto parts but plain TypeScript was enough). Decide again for construction.
- Fonts are declared in `theme.css` instead of Astro's font feature, so one file holds the whole look.
- Page names are shared by all languages (`/carte/`, `/ar/carte/`, `/en/carte/`).
- **Photos: Foodiesfeed (CC0), not Unsplash.** Unsplash puts a bot check in front of its search and Pexels refuses automated access. Pages labelled AI-generated are excluded. Foodiesfeed only covers food: the clinic and construction sites need another source. Openverse's robots.txt closes its image search to scripts.
- **Clinic photos: Burst by Shopify and Nappy (CC0).** Burst photos may not be sold as photo files; its robots.txt closes the search pages, so browse by category only. StockSnap and Kaboompics refuse scripts.
- Clinic: no reviews or statistics, no free-text field (no health details), emergency numbers are real links. The client must verify the numbers, the medical advertising rules and the CNDP duties (see `clinic/README.md`).
- Bookshop is named "La Marge rouge" ("La Marge" alone is a common bookshop name). Books, authors and publishers are invented, covers are drawn in code, photos come from Burst. The reservation list stays in the browser (localStorage).
- Auto parts "Rotule": no photos at all, 25 technical drawings made in code (`src/lib/drawings.ts`). Parts, references, brands and compatibility are invented; car makes are real, as plain text. The chosen vehicle and the quote stay in the browser.
- Prices are written "1 250", never "1.250" (what the Moroccan locale gives): see `price()` in `lib/format.ts`. Also corrected in the bookshop.
- Demo contacts: no phone number, WhatsApp opens without a recipient, until the agency number is known.
- Morocco returned to GMT permanently on 20 September 2026: use `timeZone: 'UTC'`.
- Demos ship with `noindex: true`. Lighthouse SEO is measured with it off.

## Design directions for the remaining sites
- **Construction "Jbel Matériel", Tangier**: concrete, black, vermilion; huge numerals, visible grid. Signature: machines drawn to scale beside a person.
- **Showcase**: neutral; each row takes the palette of the site it presents.
- Check each name for an existing business first. Never reuse the layout of a finished site (restaurant: magazine, clinic: side rail, bookshop: notebook margin and index tabs, auto parts: search header, pinned vehicle strip, dense rows).

## How to check a site
From `tools/` (after `npm install`, uses the installed Chrome): build the site, then
`node test.mjs <site> static`, `... axe`, `... flows` (static and flows can run together; run axe by itself, and both in parts on a large site: `axe 1/6` ... `6/6`, `static 1/2`, `2/2`), `node shots.mjs <site> home carte ar`, and `node lighthouse.mjs ../<site>/dist home carte` (alone).
`node look.mjs <site> name=path@width` and `montage.mjs` make quick screenshots.
Site-specific tests are in `tools/flows/<site>.mjs`.

## Restaurant: results on 2026-12-22
- Type check and build clean. All static, accessibility (axe) and flow tests pass in Chrome.
- Lighthouse mobile, `noindex` off, 6 pages: performance 99-100, accessibility, best practices and SEO 100.
- Installs and builds alone in another folder. Rebrand simulated through config and theme only.
- Not tested: real phones, Safari, Firefox, sending a WhatsApp message, a screen reader. Arabic needs a native proofread.

## Clinic: results on 2026-12-22
- Type check and build clean, 40 pages. All static, accessibility (axe) and flow tests pass in Chrome.
- Lighthouse mobile, `noindex` off, 7 pages: performance 99-100, accessibility, best practices and SEO 100.
- Installs and builds alone in another folder. Rebrand simulated through config and theme only.
- Not tested: real phones, Safari, Firefox, sending a WhatsApp message, a screen reader. Arabic needs a native proofread.

## Bookshop: results on 2026-12-22
- Type check and build clean, 109 pages. All static, accessibility (axe, 216 views) and flow tests pass in Chrome.
- Lighthouse mobile, `noindex` off, 7 pages: performance 93-100 (catalogue and Arabic home vary between 93 and 99), accessibility, best practices and SEO 100.
- Installs and builds alone in another folder. Rebrand simulated through config and theme only.
- Not tested: real phones, Safari, Firefox, sending a WhatsApp message, a screen reader. Arabic needs a native proofread.

## Auto parts: results on 2026-12-22
- Type check and build clean, 217 pages. All static, accessibility (axe, 432 views) and flow tests pass in Chrome.
- Lighthouse mobile, `noindex` off, 8 pages: performance 96-100, accessibility, best practices and SEO 100.
- Installs and builds alone in another folder. Rebrand simulated through config and theme only.
- Not tested: real phones, Safari, Firefox, sending a WhatsApp message, a screen reader. Arabic needs a native proofread, especially part names and workshop words.
