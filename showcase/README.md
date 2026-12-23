# Showcase

One page, in French, Arabic and English, that presents the five demo sites with real screenshots and links to them. Static files only, no JavaScript.

## Run it

```bash
npm install
npm run dev        # the showcase alone: links to the demos do not open here
npm run check      # type check
npm run build      # static files in dist/
```

To see it **with the five demos behind the links**, from the root of the collection (each site needs `npm install` once):

```bash
node tools/collection.mjs --serve        # builds everything, then opens on http://127.0.0.1:4321
node tools/collection.mjs --serve-only   # shows the last build again
node tools/collection.mjs --only showcase --serve   # rebuilds one site only
```

## Before you publish: replace the placeholders

All in `src/config/site.ts`. The build prints what is still missing.

- [ ] `name` in the three languages, and `logo` if you have one
- [ ] `contact`: WhatsApp number (digits only, with 212), phone, email, website. Until then WhatsApp opens **without a recipient**, and phone and email show "à compléter"
- [ ] `url`: the final address
- [ ] `social`: your links, or leave empty
- [ ] `noindex: false` once everything is real
- [ ] The WhatsApp number of each demo (`contact.whatsapp` in that site's own `src/config/site.ts`), so that messages from the demos reach you too
- [ ] Read `src/i18n/*.json`: "what we replace" and "what stays" are promises to clients. Check they match what you sell
- [ ] Have the Arabic proofread by a native speaker

## Put it online

`node tools/collection.mjs --url https://demos.my-agency.com` prepares the folder `collection/`: the showcase at the root and each demo in its own folder. Upload it as it is to any static host (set its "not found" page to `404.html`). The demos stay hidden from search engines.

**On Vercel** this is already set up: `vercel.json` at the root of the collection installs and builds everything, and finds the address by itself. Every push to `main` publishes again. After a domain change, redeploy once so the pages carry the new address. `node tools/live.mjs https://your-address` checks the published site.

If the demos have their own domains instead, put the full addresses in `demos` in the config.

## Change what is shown

| What | Where |
|---|---|
| Texts of each site, order of the rows, part shown in the top slices | `src/content/sites.json` |
| Colours of each row, lettering, fonts | `src/styles/theme.css` |
| Other texts and WhatsApp messages | `src/i18n/*.json` |

**New screenshots** after changing a demo: build that demo, run `node captures.mjs` in `tools/` (after `npm install` there), then build again. `node captures.mjs --share` renews the image shown when the link is shared.

**Add a site:** add an entry in `sites.json`, its address in `demos`, a `[data-site='...']` block in `theme.css`, its five screenshots in `src/assets/screens`, and correct "five" in the texts.

**Site names use small font files that contain only the letters of that name.** If a name changes, missing letters appear in the general font. Copy the full font from the demo's `src/assets/fonts` to fix it.

## Facts stated on the page

"93 to 100" is the range of Lighthouse mobile performance scores measured on the demo pages on 2026-12-22, on a local server. Results on your host will differ: measure again before you rely on it.
