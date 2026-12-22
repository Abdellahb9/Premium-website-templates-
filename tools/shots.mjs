// Usage: node shots.mjs <site> <label> path[@time]...   Full-page mobile (390) and desktop (1440) screenshots of dist.
import { chromium } from 'playwright'; import fs from 'node:fs/promises'; import { serve } from './serve.mjs';
const [site, ...paths] = process.argv.slice(2), out = `output/${site}`; await fs.mkdir(out, { recursive: true });
const s = await serve(`../${site}/dist`), browser = await chromium.launch({ channel: 'chrome' });
const jobs = paths.flatMap((p) => [['m', 390, 844], ['d', 1440, 900]].map(([k, width, height]) => ({ p, k, width, height })));
const run = async () => { for (let j; (j = jobs.shift()); ) {
  const [p, time = '13:30'] = j.p.split('@'), path = p === 'home' ? '/' : `/${p}/`, page = await browser.newPage({ viewport: { width: j.width, height: j.height }, reducedMotion: 'reduce' });
  await page.clock.setFixedTime(new Date(`2026-12-22T${time}:00Z`)); await page.goto(s.url + path, { waitUntil: 'load' });
  await page.evaluate(async () => { document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } await Promise.all([...document.images].filter((i) => i.checkVisibility()).map((i) => Promise.race([i.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]))); scrollTo(0, 0); });
  const name = `${path.replace(/\W+/g, '_')}${time.replace(':', '')}-${j.k}`; await page.screenshot({ path: `${out}/${name}.jpg`, fullPage: true, type: 'jpeg', quality: 70 }); await page.close(); console.log(name);
} };
await Promise.all([run(), run(), run(), run()]); await browser.close(); s.close();
