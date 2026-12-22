# Construction equipment website template (demo: Jbel Matériel)

A static site in French, Arabic (right to left) and English: home, equipment, one page per machine, comparison of up to three machines, rental and sales, projects, and a four-step quote request sent by WhatsApp. Machines are drawn to true scale beside a person. No server, database or secret key.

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

1. **`src/config/site.ts`**: name, address of the site, WhatsApp, phone, email, address, map position, opening hours, currency, languages, visible sections. `prices: false` hides every price.
2. **`src/styles/theme.css`**: colours, fonts, spacing. `vermillon` paints the machines and the quote buttons: use the client's machine colour, and check that white text stays readable on it.
3. **Logo**: put the file in `src/assets/` and write its name in `logo` in the config. Replace `public/favicon.svg` (it has its own colours) and `src/assets/share.png` (1200 x 630, shown when a link is shared; it shows vermilion machines).
4. **`src/content/machines.json`**: the fleet. `length` and `height` are in metres and set the size of the drawing; the build stops if they would distort it. `rent` or `sale` can be `null`.
5. **`src/content/families.json`** and **`jobs.json`**: types of work with their capacity ranges, and the machine teams on the home page.
6. **`src/content/projects.json`** and `src/assets/photos/`: finished projects with the client's own photos.
7. **`src/i18n/fr.json`, `ar.json`, `en.json`**: all other texts, including rental and sales terms. `{company}` is replaced by the name. Search for `Tanger`, `Gzenaya` and their versions in the other languages to find what is specific to this demo.
8. **Go live**: replace the sample content below, set `noindex: false` and the real `url` in the config, then build.

Remove a language by deleting it from `locales` in the config. The first one is the default.

## Sample content to replace before launch

| What | Where |
|---|---|
| **All 29 machines: brands, models, capacities, dimensions and prices are invented. Never use them to choose a machine or plan a lift.** | `src/content/machines.json`, marked `"sample": true` |
| The machine teams suggested for each job | `src/content/jobs.json` |
| The 5 projects: places, durations and stories are invented, and the photos show other sites | `src/content/projects.json`, marked `"sample": true` |
| Rental and sales terms: minimum period, deposit, maintenance, breakdowns, warranties, papers | `terms` in `src/i18n/` |
| Transport zones and delays | `terms.zones` in `src/i18n/` |
| Address, map position, hours, email, LinkedIn link | `src/config/site.ts` |

**To check with the client:** capacities and dimensions must come from the manufacturer's documents, and for lifting machines from the load chart, not from this site. Rental terms, insurance, operator certificates and used-machine warranties must match the client's contracts and Moroccan law. These texts are examples, not legal advice.

## The quote and the comparison

Both are kept in the visitor's browser only. Nothing leaves it until the visitor opens WhatsApp or the mail app, and the page says that they still have to press send. A comparison can be shared by its address (`/comparer/?m=ke-220,ke-140`).

While `whatsapp` is `null`, buttons open WhatsApp with the message written and the visitor chooses the contact. While `phone` is `null`, a placeholder is shown without a call link. This keeps a demo from reaching a stranger.

### Connect a form service later

1. Choose a service that accepts forms from static sites and create the form there.
2. In `src/pages/[...locale]/devis.astro`, find `window.open(whatsapp`.
3. Before it, send the message: `const reply = await fetch('YOUR_ADDRESS', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) });` and make the submit function `async`.
4. Show a "request sent" text only when `reply.ok` is true. Otherwise keep the WhatsApp panel.
5. Tell visitors where their data goes.

## Add a drawing

`src/lib/drawings.ts` holds 16 kinds of machine, drawn in metres from the side. Add yours there under a new name, then use that name as `kind` in `machines.json`.

## Structure

```
src/config/site.ts     company details and switches
src/styles/theme.css   design tokens (global.css holds the shared rules)
src/content/           machines, families, jobs, projects
src/content.config.ts  what each content file must contain
src/i18n/              interface texts
src/lib/               drawings, scale, quote and comparison, messages
src/components/        page parts    src/pages/  pages
```

Design choices are in `DESIGN.md`, licenses in `CREDITS.md`.
