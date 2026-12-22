# Medical clinic website template (demo: Clinique Rihab)

A static site in French, Arabic (right to left) and English: home, specialties, one page per specialty, doctors, practical information with questions, and a step-by-step appointment request. No server, database or secret key.

## Run it

Needs Node.js 22.23.4 or newer.

```
npm install
npm run dev       # work on it, http://localhost:4321
npm run check     # type check, also finds missing translations and invalid content
npm run build     # creates dist/
npm run preview   # view the built site
```

The first build takes longer because every photo is resized. Upload the contents of `dist/` to any static host.

## Customize for a new client

1. **`src/config/site.ts`**: name, address of the site, WhatsApp, phone, email, address, map position, reception hours, consultation hours, closed days, languages, visible sections.
2. **Emergency numbers**, in the same file: check them with the client for their city, and set `open247` to `false` if the clinic does not receive emergencies day and night.
3. **`src/styles/theme.css`**: colours, font, corners, spacing. Check that text stays readable after a colour change.
4. **Logo**: put the file in `src/assets/` and write its name in `logo` in the config. It sits on the main colour. Replace `public/favicon.svg` (it has its own colours).
5. **`src/content/specialties.json`**: add, remove or reorder. `asked` is how the specialty reads in the sentence ("un cardiologue"). Each one gets its own page.
6. **`src/content/doctors.json`**: name, specialty, languages and consultation half-days. The week board, the "today" list and the request form all follow this file. For a real portrait, add `"photo": "../assets/photos/name.jpg"`.
7. **`src/content/faq.json`** and **`src/i18n/fr.json`, `ar.json`, `en.json`**: questions and all other texts. Search for `Casablanca`, `Maârif`, `Huit` / `ثمانية` / `Eight` to find the ones specific to this demo.
8. **Photos**: replace the files in `src/assets/photos/`, keeping the names. Update the descriptions (`photoAlt`).
9. **Sample content**: replace everything in the list below.
10. **Go live**: set `noindex: false` and the real `url` in the config, then build.

Rename or remove a language with `locales` in the config. The first one is the default.

## Sample content to replace before launch

| What | Where |
|---|---|
| All 14 doctors (invented names, fields, languages, days) | `src/content/doctors.json`, marked `"sample": true` |
| Specialties, equipment, how visits go | `src/content/specialties.json` |
| Answers about insurance, prices, results, access | `src/content/faq.json` |
| Payment, visiting hours, parking, call-back delay | `info`, `home.visit` in `src/i18n/` |
| Name, address, email, hours, emergency care day and night | `src/config/site.ts` |
| Photographs (they show other places and people) | `src/assets/photos/`, sources in `CREDITS.md` |

There are no reviews, certifications or statistics on this site, on purpose.

## Before a real clinic uses it

This is a list of points to check, not legal advice.

- **Medical advertising is restricted in Morocco.** Have the clinic check every text, doctor profile and photo against law 131-13 and the medical code of ethics (decree 2-21-225), or with the Ordre national des médecins.
- **Personal data.** A request reveals which specialty a person wants to see. The clinic should check its duties under law 09-08 (CNDP), including for WhatsApp.
- **Keep the form free of health questions.** It has no free-text field for this reason, and tells patients not to write about their health.
- **Arabic.** Have a native speaker, ideally from the clinic, proofread the medical terms.

## WhatsApp, phone and email

While `whatsapp` is `null`, buttons open WhatsApp with the message written and the visitor chooses the contact. While `phone` is `null`, a placeholder is shown without a call link. This keeps a demo from reaching a stranger. The emergency numbers are real and do call.

The request form checks the answers, then opens WhatsApp or the mail app. **Nothing is sent from the site itself**, and the page says so. It offers the weeks and half-days when the doctor normally consults. It does not know real availability: the secretary confirms by phone.

### Connect a form service later

1. For health-related requests, choose the service with the clinic and check where data is stored.
2. In `src/components/RequestForm.astro`, find `window.open(whatsapp` near the end of the script.
3. Before it, send the message: `const reply = await fetch('YOUR_ADDRESS', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });` and make the submit function `async`.
4. Show a "request sent" text only when `reply.ok` is true. Otherwise keep the WhatsApp panel.
5. Update the `request.privacy` text, which says that the site stores nothing.

## Time zone

Morocco has used GMT all year since 20 September 2026, so `timeZone` is `'UTC'`. This is right even on phones whose time-zone data is outdated.

## Structure

```
src/config/site.ts     clinic details and switches
src/styles/theme.css   design tokens (global.css holds the shared rules)
src/content/           specialties, doctors, questions
src/content.config.ts  what each content file must contain
src/i18n/              interface texts
src/lib/schedule.ts    which half-days are possible
src/components/        page parts    src/pages/  pages
```

Design choices are in `DESIGN.md`, photo and font licenses in `CREDITS.md`.
