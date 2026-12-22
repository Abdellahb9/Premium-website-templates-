# Restaurant website template (demo: Tafarnout)

A static site in French, Arabic (right to left) and English: home, menu, story, gallery, booking and contact. No server, database or secret key.

## Run it

Needs Node.js 22.23.4 or newer.

```
npm install
npm run dev       # work on it, http://localhost:4321
npm run check     # type check, also finds missing translations and invalid content
npm run build     # creates dist/
npm run preview   # view the built site
```

The first build takes a minute or two because every photo is resized. Later builds take seconds. Upload the contents of `dist/` to any static host.

## Customize for a new client

1. **`src/config/site.ts`**: name, address of the site, WhatsApp, phone, email, address, map position, opening hours, social links, currency, languages, visible sections.
2. **`src/styles/theme.css`**: colours, fonts, corners, spacing. Check that text stays readable after a colour change.
3. **Logo**: put the file in `src/assets/` and write its name in `logo` in the config. Replace `public/favicon.svg` (it has its own colours).
4. **`src/content/dishes.json`**: the menu, shown in the order of the file. `npm run check` and the build report mistakes.
5. **`src/content/moments.json`**: the six moments of the oven's day on the home page. No oven? Rewrite them as the client's own day, or set `ovenTimeline: false`.
6. **Photos**: replace the files in `src/assets/photos/`. Keep the same names and nothing else needs to change. Update the image descriptions in the content files, and in the `alt` lists at the top of `index.astro` and `maison.astro`.
7. **`src/i18n/fr.json`, `ar.json`, `en.json`**: all texts. Search for `Marrakech`, `Guéliz`, `four` and `WhatsApp` to find the ones specific to this demo.
8. **Sample content**: replace everything in the list below.
9. **Go live**: set `noindex: false` and the real `url` in the config, then build.

Rename or remove a language with `locales` in the config. The first one is the default.

## Sample content to replace before launch

| What | Where |
|---|---|
| Customer reviews (invented) | `src/content/testimonials.json`, marked `"sample": true` |
| Team members (invented) | `src/content/team.json`, marked `"sample": true` |
| Dishes, prices, dietary labels, origins | `src/content/dishes.json` |
| Story, suppliers, wood, market | `about` texts in `src/i18n/` |
| Name, address, email, hours | `src/config/site.ts` |
| Photographs | `src/assets/photos/`, sources in `CREDITS.md` |

**Dietary labels matter.** The demo labels were written from invented recipes. The client must confirm each one against the real recipe.

## WhatsApp, phone and email

While `whatsapp` is `null`, buttons open WhatsApp with the message written and the visitor chooses the contact. While `phone` is `null`, a placeholder is shown without a call link. This keeps a demo from reaching a stranger.

The booking form checks the request, then opens WhatsApp or the mail app. **Nothing is sent from the site itself**, and the page says so. Bookable times come from `hours`, `closedDates` and `booking` in the config.

### Connect a form service later

1. Create a form at a service such as Formspree, Web3Forms or Basin and copy its address.
2. In `src/components/BookingForm.astro`, find `window.open(whatsapp` near the end of the script.
3. Before it, send the message: `const reply = await fetch('YOUR_ADDRESS', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });` and make the submit function `async`.
4. Show a "request sent" text only when `reply.ok` is true. Otherwise keep the WhatsApp panel.
5. Update the `booking.privacy` text: data then goes through that service. Check what Moroccan data-protection law (09-08, CNDP) requires of the client.

## Time zone

Morocco has used GMT all year since 20 September 2026, so `timeZone` is `'UTC'`. This is right even on phones whose time-zone data is outdated. Change it for a client in another country, for example `'Europe/Paris'`.

## Structure

```
src/config/site.ts     business details and switches
src/styles/theme.css   design tokens (global.css holds the shared rules)
src/content/           menu, moments, gallery, team, reviews
src/content.config.ts  what each content file must contain
src/i18n/              interface texts
src/components/        page parts    src/pages/  pages    src/lib/  helpers
```

Design choices are in `DESIGN.md`, photo and font licenses in `CREDITS.md`.
