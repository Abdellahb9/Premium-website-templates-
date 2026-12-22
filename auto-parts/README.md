# Auto parts website template (demo: Rotule)

A static site in French, Arabic (right to left) and English: home, catalogue, one page per part, brands, delivery and returns, contact, and a quote list sent by WhatsApp. The visitor chooses a car once and the whole site answers for that car. No server, database or secret key.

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

1. **`src/config/site.ts`**: name, address of the site, WhatsApp, phone, email, address, map position, opening hours, currency, languages, visible sections.
2. **`src/styles/theme.css`**: colours, fonts, corners, spacing. `vert` means "it fits": keep a light colour there, with dark text on it, and check that text stays readable.
3. **Logo**: put the file in `src/assets/` and write its name in `logo` in the config. Replace `public/favicon.svg` (it has its own colours) and `src/assets/share.png` (1200 x 630, shown when a link is shared).
4. **`src/content/vehicles.json`**: makes, models, years and engines. Each engine has a unique `id`.
5. **`src/content/parts.json`**: the catalogue. `fits` is `"all"` or a list of engine ids; the build stops if an id does not exist. `kind` chooses the drawing. The first `specs` are the ones marked A, B, C on it, so keep their order. `aka` holds workshop words for the search.
6. **`src/content/brands.json`** and **`delivery.json`**: part brands, delivery times and prices.
7. **`src/i18n/fr.json`, `ar.json`, `en.json`**: all other texts, including the return rules. `{shop}` is replaced by the name. Search for `Casablanca`, `Derb Omar`, `11 h` and their versions in the other languages to find what is specific to this demo.
8. **Go live**: replace the sample content below, set `noindex: false` and the real `url` in the config, then build.

Remove a language by deleting it from `locales` in the config. The first one is the default.

## Sample content to replace before launch

| What | Where |
|---|---|
| **All 66 parts: references, prices, sizes and compatibility are invented. Never use them to order or fit a real part.** | `src/content/parts.json`, marked `"sample": true` |
| Years and engines of the 25 vehicles (simplified) | `src/content/vehicles.json` |
| The 6 part brands and their claims | `src/content/brands.json`, marked `"sample": true` |
| Delivery times and prices | `src/content/delivery.json`, `home.delivery` in `src/i18n/` |
| Return rules (7 days, who pays transport, what is excluded) | `delivery` in `src/i18n/` |
| Payment on delivery, courier for garages | `delivery.note`, `contact.garagesText` in `src/i18n/` |
| Address, hours, email | `src/config/site.ts` |

**To check with the client:** the return rules must match Moroccan consumer law for distance sales. This text is an example, not legal advice. Compatibility is a safety matter for brakes and steering: it must come from the client's supplier data.

## The vehicle and the quote list

Both are kept in the visitor's browser only. Nothing leaves it until the visitor opens WhatsApp or the mail app, and the page says that they still have to press send. The message names the vehicle and flags parts that do not match it. Prices are estimates: this is not an online store.

While `whatsapp` is `null`, buttons open WhatsApp with the message written and the visitor chooses the contact. While `phone` is `null`, a placeholder is shown without a call link. This keeps a demo from reaching a stranger.

### Connect a form service later

1. Choose a service that accepts forms from static sites and create the form there.
2. In `src/pages/[...locale]/devis.astro`, find `window.open(whatsapp`.
3. Before it, send the message: `const reply = await fetch('YOUR_ADDRESS', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) });` and make the submit function `async`.
4. Show a "request sent" text only when `reply.ok` is true. Otherwise keep the WhatsApp panel.
5. Tell visitors where their data goes.

## Search

Runs in the browser. References are found with or without spaces, dots and dashes, including equivalent ones. Words use [MiniSearch](https://github.com/lucaong/minisearch) (MIT): accents, capitals and small typing mistakes are forgiven, and parts are also found in the other languages and by car model.

All parts are listed on one page: comfortable up to a few hundred. For thousands of references, add pages or a search service.

## Add a drawing

Add a name to `kinds` in `src/content.config.ts` and its drawing to `src/lib/drawings.ts`, on a 240 x 180 sheet.

## Structure

```
src/config/site.ts     shop details and switches
src/styles/theme.css   design tokens (global.css holds the shared rules)
src/content/           parts, vehicles, brands, delivery
src/content.config.ts  what each content file must contain
src/i18n/              interface texts
src/lib/               vehicle, search, quote list, drawings, messages
src/components/        page parts    src/pages/  pages
```

Design choices are in `DESIGN.md`, licenses in `CREDITS.md`.
