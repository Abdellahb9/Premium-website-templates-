// Runs on ../collection (showcase and demos together), so the links to the demos are really followed.
export default async ({ browser, url, ok, watch }) => {
  const open = async (path, o = {}) => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce', ...o }), p = await ctx.newPage(); watch(p, 'flow ' + path); await p.goto(url + path); p.done = () => ctx.close(); return p; };
  const ids = ['restaurant', 'clinic', 'bookshop', 'auto-parts', 'construction-equipment'], names = { '': ['Tafarnout', 'Clinique Rihab', 'La Marge rouge', 'Rotule', 'Jbel Matériel'], 'ar/': ['تافرنوت', 'مصحة رحاب', 'الهامش الأحمر', 'روتيل', 'جبل للمعدات'] };
  for (const [prefix, list] of Object.entries(names)) {
    const p = await open('/' + prefix);
    for (const [i, id] of ids.entries()) {
      await p.evaluate(() => scrollTo(0, 0)); await p.locator(`.slices li[data-site="${id}"] a`).click(); await p.waitForTimeout(80);
      ok(Math.abs(await p.locator(`section#${id}`).evaluate((e) => e.getBoundingClientRect().top)) < 3, `slice leads to ${prefix}${id}`);
      const row = p.locator(`section#${id}`), links = await row.locator('a').evaluateAll((all) => all.map((a) => a.href)); ok(links[1] === `${url}/${id}/${prefix}`, 'demo in the same language', links[1]);
      const [demo] = await Promise.all([p.context().waitForEvent('page'), row.locator('a.btn').click()]); await demo.waitForLoadState(); ok((await demo.title()).includes(list[i]), `demo opens ${prefix}${id}`, await demo.title()); ok(await demo.evaluate(() => document.documentElement.lang) === (prefix ? 'ar' : 'fr'), 'demo language');
      ok(await demo.evaluate(() => [...document.styleSheets].length > 0 && [...document.images].filter((x) => x.complete && x.currentSrc && !x.naturalWidth).length === 0), `demo assets ${id}`); await demo.close();
      const f = await p.context().newPage(), r = await f.goto(links[0]); ok(r.status() === 200 && await f.locator('h1').count() === 1, `feature page ${links[0]}`); await f.close();
      const text = new URL(links[2]); ok(text.origin + text.pathname === 'https://wa.me/' && text.searchParams.get('text').includes(list[i]), `WhatsApp names the site ${prefix}${id}`, links[2]);
      ok(await row.locator('img').evaluateAll((all) => all.length === 2 && new Set(all.map((x) => x.alt)).size === 2 && all.every((x) => x.alt.length > 15)), 'images described');
      ok(await p.evaluate(([font, name]) => document.fonts.load(`40px ${font}`, name).then((l) => l.length > 0 && l.every((x) => x.status === 'loaded')), [`"name-${id}"`, list[i]]), `lettering ${prefix}${id}`);
    } await p.done();
  }
  const p = await open('/'); const link = await p.locator('#restaurant a').nth(2).getAttribute('href');
  ok(new URL(link).searchParams.get('text') === 'Bonjour, votre site de démonstration « Tafarnout » (Restaurant) m’intéresse. J’aimerais en parler pour mon entreprise.', 'exact message', new URL(link).searchParams.get('text'));
  ok(await p.locator('header a[href^="https://wa.me/?text="]').isVisible(), 'WhatsApp in the header'); ok(await p.locator('a[href^="tel:"], a[href^="mailto:"]').count() === 0, 'no link on a placeholder');
  await p.locator('header a[lang=ar]').click(); ok(p.url() === url + '/ar/' && await p.locator('html').getAttribute('dir') === 'rtl', 'language switch'); await p.done();
  const k = await open('/'); await k.keyboard.press('Tab'); ok(await k.evaluate(() => document.activeElement.getAttribute('href')) === '#main' && await k.locator('a[href="#main"]').evaluate((e) => e.getBoundingClientRect().top >= 0), 'skip link');
  for (let i = 0; i < 5; i++) await k.keyboard.press('Tab'); const at = await k.evaluate(() => document.activeElement.getAttribute('href')); ok(at === '#restaurant', 'keyboard reaches the slices', at); const w = await k.locator('.slices li').first().evaluate((e) => e.offsetWidth); ok(w > 400, 'focused slice widens', w); await k.done();
  const n = await open('/', { javaScriptEnabled: false }); ok(await n.locator('section.row').count() === 5, 'works without JavaScript'); await n.done();
};
