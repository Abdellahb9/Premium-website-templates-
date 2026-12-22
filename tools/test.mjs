// Usage: node test.mjs <site> [static|flows|axe] [1/3]   Checks the built site in a real browser. Large sites: run static and axe in parts, one after another.
import { chromium } from 'playwright'; import { AxeBuilder } from '@axe-core/playwright'; import fs from 'node:fs/promises'; import path from 'node:path'; import { serve } from './serve.mjs';
const [site, only, part = '1/1'] = process.argv.slice(2), dist = path.resolve(site === 'showcase' ? '../collection' : `../${site}/dist`) /* the showcase is tested with its demos: run collection.mjs first */, s = await serve(dist), browser = await chromium.launch({ channel: 'chrome' });
let failed = 0, checked = 0; const ok = (c, m, extra = '') => { if (!c) failed++; if (!c || process.env.VERBOSE) console.log(c ? 'ok  ' : 'FAIL', m, c ? '' : extra); };
const routes = (await fs.readdir(dist, { recursive: true })).filter((f) => f.endsWith('index.html')).map((f) => '/' + f.replaceAll('\\', '/').replace(/index\.html$/, '')).filter((r) => site !== 'showcase' || !/^\/(restaurant|clinic|bookshop|auto-parts|construction-equipment)\//.test(r));
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { for (let i; (i = q.shift()) !== undefined; ) await fn(i); })); };
const watch = (page, name) => { page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) ok(false, `console ${name}`, m.text()); }); page.on('pageerror', (e) => ok(false, `script ${name}`, e.message)); };
const now = '2026-12-22T13:30:00Z'; // a Tuesday

const suites = {
  async static() {
    const links = new Set();
    const [nth, of] = part.split('/').map(Number);
    await pool(routes.filter((_, i) => i % of === nth - 1), 4, async (r) => {
      const page = await browser.newPage({ reducedMotion: 'reduce' }); watch(page, r);
      page.on('response', (x) => ok(x.status() < 400, `response ${r}`, `${x.status()} ${x.url()}`));
      for (const width of [360, 768, 1280, 1920]) {
        await page.setViewportSize({ width, height: 800 }); if (width === 360) await page.goto(s.url + r);
        const o = await page.evaluate(() => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w ? [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > w + 1 || e.getBoundingClientRect().left < -1).slice(0, 3).map((e) => e.outerHTML.slice(0, 90)) : null; });
        ok(!o, `no horizontal scroll ${r} ${width}`, o?.join(' | '));
      }
      const info = await page.evaluate(() => ({ hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.href), ids: [...document.querySelectorAll('[id]')].map((e) => e.id), h1: document.querySelectorAll('h1').length, title: document.title, desc: document.querySelector('meta[name=description]')?.content, og: document.querySelector('meta[property="og:image"]')?.content, alts: document.querySelectorAll('link[hreflang]').length, robots: document.querySelector('meta[name=robots]')?.content, noAlt: document.querySelectorAll('img:not([alt])').length, ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((x) => JSON.parse(x.textContent)['@type']), braces: /\{\w+\}|undefined|\[object/.test(document.body.innerText) }));
      info.hrefs.filter((h) => h.startsWith(s.url)).forEach((h) => links.add(h));
      ok(info.h1 === 1, `one h1 ${r}`, info.h1); ok(info.title.length > 15 && info.title.length < 70, `title length ${r}`, info.title.length + ' ' + info.title); ok(info.desc?.length > 50 && info.desc.length < 170, `description ${r}`, info.desc?.length);
      ok(info.alts === 4, `hreflang ${r}`, info.alts); ok(/noindex/.test(info.robots ?? ''), `noindex ${r}`); ok(!info.noAlt, `alt ${r}`); ok(info.ld.length, `structured data ${r}`); ok(!info.braces, `no unfilled text ${r}`); ok(new Set(info.ids).size === info.ids.length, `unique ids ${r}`);
      ok((await fetch(s.url + new URL(info.og).pathname)).ok, `share image ${r}`); await page.close();
    });
    for (const l of links) { const u = new URL(l), x = await fetch(u); ok(x.ok, 'link', l); if (u.hash && x.ok) ok((await x.text()).includes(`id="${u.hash.slice(1)}"`), 'anchor', l); }
    ok((await fetch(s.url + '/nope/')).status === 404, '404 page'); console.log('static:', routes.length, 'pages,', links.size, 'links');
  },
  async axe() {
    // Three browsers, renewed every 12 views: more of them, or older ones, run out of memory.
    const [nth, of] = part.split('/').map(Number);
    const views = routes.flatMap((r) => [[r, 390], [r, 1280]]).filter((_, i) => i % of === nth - 1), groups = []; while (views.length) groups.push(views.splice(0, 12));
    await pool(groups, 3, async (group) => {
      const own = await chromium.launch({ channel: 'chrome' });
      for (const [r, width] of group) {
        const ctx = await own.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' }), page = await ctx.newPage(); await page.goto(s.url + r);
        const v = (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()).violations;
        ok(!v.length, `axe ${r} ${width}`, v.map((x) => `${x.id}: ${x.nodes.slice(0, 2).map((n) => n.html.slice(0, 110)).join(' | ')}`).join('\n   ')); await ctx.close(); checked++;
      }
      await own.close();
    }); console.log('axe:', checked, 'views');
  },
  async flows() { await (await import(`./flows/${site}.mjs`)).default({ browser, url: s.url, ok, watch, now, AxeBuilder }); console.log('flows: done'); },
};
await Promise.all(Object.entries(suites).filter(([k]) => !only || k === only).map(([k, f]) => f().catch((e) => ok(false, k, e.stack))));
await browser.close(); s.close(); console.log(failed ? `${failed} FAILED` : 'ALL PASSED'); process.exit(failed ? 1 : 0);
