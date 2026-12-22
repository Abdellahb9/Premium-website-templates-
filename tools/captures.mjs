// Usage: node captures.mjs   Real screenshots of the five built sites, saved in ../showcase/src/assets/screens. Build the sites first.
//        node captures.mjs --share   The share image, taken from the built showcase. Run it after a build, then build again.
import { chromium } from 'playwright'; import fs from 'node:fs/promises'; import sharp from 'sharp'; import { serve } from './serve.mjs';
const out = '../showcase/src/assets/screens'; await fs.mkdir(out, { recursive: true });
const sites = ['restaurant', 'clinic', 'bookshop', 'auto-parts', 'construction-equipment'];
const views = [['desktop', 'fr'], ['desktop', 'ar'], ['desktop', 'en'], ['phone', 'fr'], ['phone', 'ar']];
const sizes = { desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
if (process.argv.includes('--share')) {
  const s = await serve('../showcase/dist'), b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1200, height: 1000 } }); await p.goto(s.url, { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: 'body > :not(:has(.slices)), header, h1, h1 + p { display: none !important } .slices { height: 630px } .wrap:has(h1) { display: none !important }' }); await p.waitForTimeout(300);
  await p.locator('.slices').screenshot({ path: '../showcase/src/assets/share.png' }); await b.close(); s.close(); process.exit();
}
const b = await chromium.launch({ channel: 'chrome' });
const jobs = sites.flatMap((site) => views.map(([device, locale]) => ({ site, device, locale }))), hosts = Object.fromEntries(await Promise.all(sites.map(async (s) => [s, await serve(`../${s}/dist`)])));
await Promise.all([1, 2, 3, 4].map(async () => { for (let j; (j = jobs.shift()); ) {
  const ctx = await b.newContext({ ...sizes[j.device], reducedMotion: 'reduce' }), p = await ctx.newPage();
  if (j.site === 'auto-parts') await p.addInitScript(() => localStorage.setItem('vehicle:/:https://rotule.example', '{"engine":"dacia-logan-ii-1-5-dci","year":2016}'));
  await p.clock.setFixedTime(new Date('2026-12-22T13:30:00Z')); // a Tuesday, during opening hours
  await p.goto(hosts[j.site].url + (j.locale === 'fr' ? '/' : `/${j.locale}/`), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await sharp(await p.screenshot()).webp({ quality: 90 }).toFile(`${out}/${j.site}-${j.device}-${j.locale}.webp`); await ctx.close();
} }));
await b.close(); Object.values(hosts).forEach((h) => h.close());
