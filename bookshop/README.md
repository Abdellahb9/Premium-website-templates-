# Bookshop and stationery website template (demo: La Marge rouge)

A static site in French, Arabic (right to left) and English: home, searchable catalogue, one page per book, school supplies, events, contact, and a reservation list sent by WhatsApp. No server, database or secret key.

## Run it

Needs Node.js 22.23.4 or newer.

```
npm install
npm run dev       # work on it, http://localhost:4321
npm run check     # type check, also finds missing translations and invalid content
npm run build     # creates dist/
npm run preview   # view the built site
```

Upload the contents of `dist/` to any static host.

## Customize for a new client

1. **`src/config/site.ts`**: name, address of the site, WhatsApp, phone, email, address, map position, opening hours, closed days, currency, languages, visible sections, price steps of the filter.
2. **`src/styles/theme.css`**: colours, fonts, corners, spacing. Check that text stays readable after a colour change: dark text is used on the four section colours.
3. **Logo**: put the file in `src/assets/` and write its name in `logo` in the config. It must be readable on every section colour. Replace `public/favicon.svg` (it has its own colours).
4. **`src/content/books.json`**: the catalogue, in shelf order. For a real cover, put the scan in `src/assets/covers/` and add `"photo": "../assets/covers/name.jpg"`; without it, a cover is drawn from the title.
5. **`src/content/supplies.json`** and **`schoolLists.json`**: stationery and the lists by school year.
6. **`src/content/events.json`**: weekly (`{ "weekday": 6 }`), monthly (`{ "weekday": 4, "nth": 1 }`, the first Thursday) or single (`{ "date": "2027-02-13" }`). The site works out the next date by itself and hides single events once they are over.
7. **`src/content/booksellers.json`**: who signs the margin notes. The first person signs the welcome note on the home page.
8. **`src/i18n/fr.json`, `ar.json`, `en.json`**: all other texts. `{shop}` is replaced by the name. Search for `Rabat`, `Agdal`, `tram` and their Arabic versions to find what is specific to this demo.
9. **Photos**: replace the three files in `src/assets/photos/`, keeping the names. Update the descriptions (`photoAlt`).
10. **Go live**: replace the sample content below, set `noindex: false` and the real `url` in the config, then build.

Remove a language by deleting it from `locales` in the config. The first one is the default.

## Sample content to replace before launch

| What | Where |
|---|---|
| All 30 books, authors, publishers, prices (invented) | `src/content/books.json`, marked `"sample": true` |
| Booksellers and their handwritten notes (invented people) | `src/content/booksellers.json`, `note` in the books and events |
| 27 stationery items and prices | `src/content/supplies.json` |
| School lists (examples, **not official lists**) | `src/content/schoolLists.json` |
| Events, prices, seats | `src/content/events.json` |
| Address, hours, email, reservation period (`holdDays`) | `src/config/site.ts` |
| Tram stop, back room, bikes | `contact.note`, `events.intro` in `src/i18n/` |
| Photographs | `src/assets/photos/`, sources in `CREDITS.md` |

The books are invented. If one happens to share a title or a name with a real one, it is a coincidence: replace them all.

## The reservation list

It is kept in the visitor's browser only. Nothing leaves it until the visitor opens WhatsApp or the mail app, and the page says that they still have to press send. Prices are marked as estimates and payment happens at the shop: this is not an online store.

While `whatsapp` is `null`, buttons open WhatsApp with the message written and the visitor chooses the contact. While `phone` is `null`, a placeholder is shown without a call link. This keeps a demo from reaching a stranger.

### Connect a form service later

1. Choose a service that accepts forms from static sites and create the form there.
2. In `src/pages/[...locale]/ma-liste.astro`, find `window.open(whatsapp`.
3. Before it, send the message: `const reply = await fetch('YOUR_ADDRESS', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) });` and make the submit function `async`.
4. Show a "reservation sent" text only when `reply.ok` is true. Otherwise keep the WhatsApp panel.
5. Do the same for the "book not found" form in `contact.astro` if needed. Tell visitors where their data goes.

## Search

Runs in the browser with [MiniSearch](https://github.com/lucaong/minisearch) (MIT). It ignores accents and capitals, treats the Arabic forms of alef as one letter, finds words from their first letters and forgives small typing mistakes. All books are listed on one page: comfortable up to a few hundred. For thousands of titles, add pages or a search service.

## Time zone

Morocco has used GMT all year since 20 September 2026, so `timeZone` is `'UTC'`.

## Structure

```
src/config/site.ts     shop details and switches
src/styles/theme.css   design tokens (global.css holds the shared rules)
src/content/           books, supplies, school lists, events, booksellers
src/content.config.ts  what each content file must contain
src/i18n/              interface texts
src/lib/               search, reservation list, dates, messages
src/components/        page parts    src/pages/  pages
```

Design choices are in `DESIGN.md`, photo and font licenses in `CREDITS.md`.
