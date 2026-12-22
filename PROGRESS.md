# Progress

## Status
| Step | State |
|---|---|
| 1. Plan | Approved 2026-12-22 |
| 2. Restaurant pilot (`restaurant/`) | Built and tested, **waiting for feedback** |
| 3. Clinic, bookshop, auto parts, construction | Not started. One at a time, in this order |
| 4. Showcase | Not started. Needs agency name, WhatsApp, email, website |

## Decisions
- Stack: Astro 7.5, Tailwind 4.3, TypeScript 6.0 (`@astrojs/check` does not accept TypeScript 7 yet). Preact and MiniSearch only where planned. Restaurant uses neither.
- Fonts are declared in `theme.css` instead of Astro's font feature, so one file holds the whole look.
- Page names are shared by all languages (`/carte/`, `/ar/carte/`, `/en/carte/`).
- **Photos: Foodiesfeed (CC0), not Unsplash.** Unsplash puts a bot check in front of its search and Pexels refuses automated access. Pages labelled AI-generated are excluded. Foodiesfeed only covers food: the clinic and construction sites need another source. Openverse allows 10 anonymous searches a day.
- Demo contacts: no phone number, WhatsApp opens without a recipient, until the agency number is known.
- Morocco returned to GMT permanently on 20 September 2026: use `timeZone: 'UTC'`.
- Demos ship with `noindex: true`. Lighthouse SEO is measured with it off.

## Design directions for the remaining sites
- **Clinic "Clinique Rihab", Casablanca**: petrol blue, warm white, apricot; large humanist sans; side navigation, bottom bar on mobile; emergency number always visible. Signature: booking as a sentence with blanks.
- **Bookshop "La Marge", Rabat**: ruled school notebook, violet-blue lines, red margin; oversized type, uneven shelves, tabs. Signature: booksellers' notes in the margin.
- **Auto parts "Rotule", Casablanca**: white, graphite, one sharp green; condensed sans, compact rows, search first. Signature: chosen vehicle pinned on every page, exploded car drawing.
- **Construction "Jbel Matériel", Tangier**: concrete, black, vermilion; huge numerals, visible grid. Signature: machines drawn to scale beside a person.
- **Showcase**: neutral; each row takes the palette of the site it presents.
- Check each name for an existing business first. Never reuse the restaurant's layout.

## How to check a site
From `tools/` (after `npm install`, uses the installed Chrome): build the site, then
`node test.mjs <site> static`, `... axe`, `... flows` (can run in parallel), `node shots.mjs <site> home carte ar`, and `node lighthouse.mjs ../<site>/dist home carte` (alone).
Site-specific tests are in `tools/flows/<site>.mjs`.

## Restaurant: results on 2026-12-22
- Type check and build clean. All static, accessibility (axe) and flow tests pass in Chrome.
- Lighthouse mobile, `noindex` off, 6 pages: performance 99-100, accessibility, best practices and SEO 100.
- Installs and builds alone in another folder. Rebrand simulated through config and theme only.
- Not tested: real phones, Safari, Firefox, sending a WhatsApp message, a screen reader. Arabic needs a native proofread.
