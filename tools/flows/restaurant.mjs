export default async ({ browser, url, ok, watch, now, AxeBuilder }) => {
  const open = async (path, o = {}) => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'], ...o }); const p = await ctx.newPage(); watch(p, 'flow ' + path); await p.clock.setFixedTime(new Date(o.at ?? now)); await p.goto(url + path); p.done = () => ctx.close(); return p; };

  const timeline = async () => {
    for (const [at, id, text] of [['05:59', 5, '05:59'], ['06:00', 0, '06:00'], ['13:30', 2, '13:30'], ['18:59', 3, '18:59'], ['19:00', 4, '19:00'], ['23:30', 5, '23:30']]) {
      const p = await open('/', { at: `2026-12-22T${at}:00Z`, timezoneId: 'Asia/Tokyo' });
      ok(await p.locator('[data-moment]').nth(id).getAttribute('aria-pressed') === 'true', `timeline at ${at}`); ok((await p.locator('[data-panel]:visible').innerText()).includes(text), `clock text ${at}`);
      ok(await p.locator('[data-photo]:visible').count() === 1, 'one photo');
      if (id === 2) { await p.locator('[data-moment]').nth(4).click(); ok((await p.locator('[data-panel]:visible h2').innerText()).includes('bois'), 'timeline click'); }
      await p.done();
    }
  };
  const fold = async () => {
    for (const path of ['/', '/ar/', '/en/']) for (const [width, height] of [[1280, 720], [1440, 900], [1920, 1080]]) {
      const p = await open(path, { viewport: { width, height } }); await p.evaluate(() => document.fonts.ready);
      for (let i = 0; i < 6; i++) { await p.locator('[data-moment]').nth(i).click(); await p.evaluate(() => scrollTo(0, 0)); const bottom = await p.evaluate(() => Math.round(document.querySelector('.oven-day').getBoundingClientRect().bottom)); ok(bottom <= height + 2, `timeline in view ${path} ${width}x${height} moment ${i}`, bottom); }
      await p.done();
    }
  };
  const menu = async () => {
    const p = await open('/carte/'), shown = () => p.locator('[data-dish]:visible').count(), tag = (t) => p.locator('label.chip', { hasText: new RegExp(`^${t}$`) }).click();
    ok(await shown() === 32, 'all dishes', await shown()); const names = await p.locator('[data-group=tanjia] h3').allInnerTexts(); ok(names[0] === 'Tanjia marrakchia', 'file order kept', names[0]);
    await tag('Végan'); const vegan = await shown(); ok(vegan > 5 && vegan < 32, 'vegan filter', vegan); ok((await p.locator('#count').innerText()) === `${vegan} plats`, 'count text');
    await tag('Sans gluten'); ok(await shown() < vegan, 'filters combine'); ok(p.url().includes('regime=vegan&regime=glutenFree'), 'address keeps filters', p.url());
    await p.reload(); ok(await shown() < vegan, 'filters survive reload');
    await tag('Feu vif'); ok(await shown() === 0 && await p.locator('#none').isVisible(), 'empty state'); await p.locator('[type=reset]').click(); await p.waitForTimeout(50); ok(await shown() === 32, 'reset'); await p.done();
  };
  const booking = async (path, expected) => {
    const p = await open(path), submit = () => p.locator('button[value=whatsapp]').click();
    await p.addInitScript(() => {}); await p.evaluate(() => { window.opened = []; window.open = (u) => { window.opened.push(u); return null; }; });
    await submit(); ok(await p.locator('#errors li').count() === 3, `errors ${path}`, await p.locator('#errors li').allInnerTexts()); ok(await p.evaluate(() => window.opened.length) === 0, 'nothing opened when invalid'); ok(await p.evaluate(() => document.activeElement.id) === 'errors', 'focus on errors');
    ok(!(await new AxeBuilder({ page: p }).analyze()).violations.length, 'axe with errors');
    await p.fill('#date', '2026-12-28'); ok(await p.locator('#time').isDisabled(), 'Monday has no times'); ok((await p.locator('#date-error').innerText()).length > 10, 'closed day explained');
    await p.fill('#date', '2026-12-27'); ok(await p.locator('#time option').count() === 7, 'Sunday lunch only', await p.locator('#time option').count());
    await p.fill('#date', '2026-12-22'); ok((await p.locator('#time option').nth(1).getAttribute('value')) === '14:00', 'past times removed today', await p.locator('#time option').nth(1).getAttribute('value'));
    await p.check('#jar'); await p.selectOption('#time', '20:00'); await p.fill('#name', 'Amina & Co #1'); await p.fill('#phone', '12'); await submit(); ok(await p.locator('#errors li').count() === 2, 'jar today + short phone', await p.locator('#errors li').allInnerTexts());
    await p.fill('#date', '2026-12-24'); await p.selectOption('#time', '20:30'); await p.selectOption('#guests', '4'); await p.selectOption('#place', { index: 1 }); await p.fill('#phone', '06 00 00 00 00'); await p.fill('#note', 'Anniversaire'); await submit();
    const link = await p.evaluate(() => window.opened[0]); ok(link?.startsWith('https://wa.me/?text='), 'WhatsApp link', link); const text = new URL(link).searchParams.get('text'); ok(text === expected, `message ${path}`, '\n' + text);
    ok(await p.locator('#after').isVisible() && await p.locator('#errors').isHidden(), 'next-step panel'); ok(!/envoyé avec|message sent|تم الإرسال/i.test(await p.locator('#after').innerText()), 'never claims sent');
    ok((await p.locator('#after-email').getAttribute('href')).startsWith('mailto:bonjour@tafarnout.example?subject='), 'email link'); await p.locator('#after-copy').click(); await p.waitForTimeout(100); ok((await p.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '') === expected, 'copy');
    await p.screenshot({ path: `output/restaurant/after${path.replace(/\W/g, '_')}.jpg`, fullPage: true }); await p.done();
  };
  const images = async () => {
    for (const path of ['/', '/carte/', '/maison/']) {
      const p = await open(path);
      for (const img of await p.locator('main img:visible').all()) { await img.scrollIntoViewIfNeeded(); ok(await img.evaluate(async (i) => { for (let n = 0; n < 60 && !(i.complete && i.naturalWidth); n++) await new Promise((r) => setTimeout(r, 50)); return i.complete && i.naturalWidth > 0; }), `photo loads ${path}`, await img.getAttribute('src')); }
      await p.done();
    }
  };
  const navigation = async () => {
    const p = await open('/carte/'); await p.locator('#index-open').click(); ok(await p.locator('#index').isVisible(), 'index opens'); await p.screenshot({ path: 'output/restaurant/index-m.jpg' });
    ok(!(await new AxeBuilder({ page: p }).analyze()).violations.length, 'axe index'); await p.keyboard.press('Escape'); ok(await p.locator('#index').isHidden(), 'Escape closes'); ok(await p.evaluate(() => document.activeElement.id) === 'index-open', 'focus returns');
    await p.locator('footer a[hreflang=ar]').click(); ok(p.url().endsWith('/ar/carte/') && await p.locator('html[dir=rtl][lang=ar]').count() === 1, 'language switch keeps the page', p.url()); await p.done();
    const g = await open('/galerie/'); await g.locator('[data-photo]').nth(0).click(); const first = await g.locator('#viewer-image').getAttribute('src'); await g.keyboard.press('ArrowRight'); ok(await g.locator('#viewer-image').getAttribute('src') !== first, 'gallery next'); await g.keyboard.press('Escape'); await g.waitForTimeout(100); ok(await g.evaluate(() => document.activeElement.dataset.photo) === '1', 'gallery focus returns'); await g.done();
    const k = await open('/', { viewport: { width: 1280, height: 800 } }); await k.keyboard.press('Tab'); ok(await k.evaluate(() => document.activeElement.getBoundingClientRect().top >= 0), 'skip link visible'); await k.keyboard.press('Enter'); ok(await k.evaluate(() => document.activeElement.id) === 'main', 'skip link works'); await k.done();
    const n = await open('/carte/', { javaScriptEnabled: false }); ok(await n.locator('[data-dish]:visible').count() === 32 && await n.locator('#filters').isHidden(), 'menu without JavaScript'); await n.done();
  };
  await Promise.all([timeline(), fold(), menu(), navigation(), images(), (async () => {
    await booking('/reserver/', 'Bonjour Tafarnout, je voudrais réserver une table.\n\nJour : jeudi 24 décembre 2026\nHeure : 20:30\nPersonnes : 4\nPlacement : Près du four\nAvec la jarre entière (tanjia pour quatre)\n\nNom : Amina & Co #1\nTéléphone : 06 00 00 00 00\nRemarque : Anniversaire');
    await booking('/ar/reserver/', 'السلام عليكم، أريد حجز طاولة في تافرنوت.\n\nاليوم: الخميس، 24 دجنبر 2026\nالساعة: 20:30\nعدد الأشخاص: 4\nالمكان: قرب الفرن\nمع الطنجية الكاملة لأربعة أشخاص\n\nالاسم: Amina & Co #1\nالهاتف: 06 00 00 00 00\nملاحظة: Anniversaire');
  })()]);
};
