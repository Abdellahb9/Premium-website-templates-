export default async ({ browser, url, ok, watch, now, AxeBuilder }) => {
  const open = async (path, o = {}) => { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'], ...o }); const p = await ctx.newPage(); watch(p, 'flow ' + path); await p.clock.setFixedTime(new Date(o.at ?? now)); await p.goto(url + path); p.done = () => ctx.close(); p.params = () => new URL(p.url()).searchParams; return p; };
  const axe = async (p, m) => { const v = (await new AxeBuilder({ page: p }).analyze()).violations; ok(!v.length, m, v.map((x) => x.id + ' ' + x.nodes[0].html.slice(0, 120)).join('\n')); };

  const sentence = async () => {
    const p = await open('/'); const s = (n) => p.locator(`#sentence [name=${n}]`);
    await s('specialite').selectOption('cardiologie'); await s('quand').selectOption('next'); await s('moment').selectOption('pm'); await p.locator('#sentence button').click();
    ok(p.url().includes('/rendez-vous/?specialite=cardiologie&quand=next&moment=pm'), 'sentence opens the request', p.url()); ok((await p.locator('#told').innerText()).replace(/\s+/g, ' ') === 'Je souhaite voir un cardiologue, la semaine prochaine, l’après-midi.', 'sentence kept', await p.locator('#told').innerText()); ok(await p.locator('[data-step="2"]').isVisible(), 'starts at the doctor'); await p.done();
    for (const [at, value, label] of [['2026-12-26T13:00:00Z', 'next', 'lundi'], ['2026-12-27T10:00:00Z', 'next', 'demain'], ['2026-12-22T19:00:00Z', 'this', 'demain'], ['2026-12-22T09:00:00Z', 'this', 'aujourd’hui']]) {
      const q = await open('/', { at, timezoneId: 'Asia/Tokyo' }); ok(await q.locator('#sentence [name=quand]').inputValue() === value, `week offered ${at}`, await q.locator('#sentence [name=quand]').inputValue()); ok(await q.locator('#today [data-label]').innerText() === label, `day shown ${at}`, await q.locator('#today [data-label]').innerText()); await q.done();
    }
    const n = await open('/', { javaScriptEnabled: false }); ok(await n.locator('#today [data-panel]:visible').count() === 1, 'one day without JavaScript'); await n.locator('#sentence button').click(); ok(n.url().includes('specialite=medecine-generale'), 'sentence without JavaScript'); ok(await n.locator('#actions').isHidden(), 'no dead button without JavaScript'); await n.done();
    const d = await open('/'); await d.locator('#today [data-day="5"]').click(); ok(await d.locator('#today [data-label]').innerText() === 'samedi' && await d.locator('#today [data-panel]:visible h3').count() === 1, 'Saturday morning only'); await d.done();
  };
  const board = async () => {
    const p = await open('/medecins/'), shown = () => p.locator('#board li[data-specialite]:visible').count(); ok(await shown() === 14, 'all doctors', await shown());
    await p.selectOption('#jour', 'sat'); const sat = await shown(); ok(sat === 6, 'Saturday', sat); await p.selectOption('#langue', 'en'); ok(await shown() === 2, 'filters combine', await shown()); ok((await p.locator('#count').innerText()) === '2 médecins', 'count'); await p.reload(); ok(await shown() === 2, 'filters survive reload');
    await axe(p, 'axe with a day chosen'); await p.selectOption('#specialite', 'chirurgie'); ok(await shown() === 0 && await p.locator('#none').isVisible(), 'empty state'); await p.locator('#reset').click(); ok(await shown() === 14, 'reset');
    await p.locator('#board a', { hasText: 'Salma' }).click(); ok(await p.locator('[data-step="3"]').isVisible() && (await p.locator('#told').innerText()).includes('un cardiologue (Dr Salma Berkaoui)'), 'doctor link skips to the time', await p.locator('#told').innerText()); await p.done();
    const n = await open('/ar/medecins/', { javaScriptEnabled: false }); ok(await n.locator('#board li[data-specialite]:visible').count() === 14 && await n.locator('#filters').isHidden(), 'board without JavaScript'); await n.done();
  };
  const request = async (path, expected, reach) => {
    const p = await open(path); await p.evaluate(() => { window.opened = []; window.open = (u) => { window.opened.push(u); return null; }; });
    const next = () => p.locator('#next').click(), pick = (n, v) => p.locator(`label:has([name=${n}][value="${v}"])`).click(), step = (n) => p.locator(`[data-step="${n}"]`).isVisible();
    await next(); ok(await step(1) && (await p.locator('#error-1').innerText()).length > 5, 'specialty required'); await axe(p, 'axe step 1 error'); await pick('specialty', 'cardiologie'); await next(); ok(await step(2), 'step 2'); ok(await p.evaluate(() => document.activeElement.tagName) === 'LEGEND', 'focus on the question');
    ok(await p.locator('[data-step="2"] label:visible').count() === 3, 'only cardiologists', await p.locator('[data-step="2"] label:visible').count()); await next(); ok(await step(2), 'doctor required'); await axe(p, 'axe step 2'); await pick('doctor', 'driss-lamghari'); await next();
    ok(await step(3), 'step 3'); await pick('period', 'later'); await pick('moment', 'pm'); await p.goBack(); ok(await step(2), 'browser back = previous step'); await p.goForward(); ok(await step(3), 'browser forward');
    // Tuesday 13:30: Dr Lamghari still consults this afternoon, on Friday, and on Saturday morning.
    await pick('period', 'this'); await axe(p, 'axe step 3'); await next(); ok(await step(4), 'step 4'); await p.locator('#send').click(); ok(await p.locator('#name-error').innerText() && await p.locator('#phone-error').innerText() && await p.evaluate(() => window.opened.length) === 0, 'name and phone required'); ok(await p.evaluate(() => document.activeElement.id) === 'name', 'focus on first error'); await axe(p, 'axe step 4');
    await p.locator('#told [data-blank=who]').click(); ok(await step(1), 'sentence edits an answer'); await p.goBack(); ok(await step(4), 'back to the end');
    await pick('patient', 'child'); await p.fill('#name', 'Amina & Co #1'); await p.fill('#phone', '06 00 00 00 00'); await p.locator('#send').click();
    const link = await p.evaluate(() => window.opened[0]); ok(link?.startsWith('https://wa.me/?text='), 'WhatsApp link', link); const text = new URL(link).searchParams.get('text'); ok(text === expected, `message ${path}`, '\n' + text);
    ok(await p.locator('#after').isVisible(), 'next-step panel'); ok(!/envoyée avec|message sent|تم الإرسال/i.test(await p.locator('#after').innerText()), 'never claims sent'); ok((await p.locator('#after-email').getAttribute('href')).startsWith('mailto:accueil@clinique-rihab.example?subject='), 'email link');
    await p.locator('#after-copy').click(); await p.waitForTimeout(100); ok((await p.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '') === expected, 'copy'); await axe(p, 'axe after'); ok(!p.url().includes('Amina'), 'no personal data in the address');
    ok(await p.locator('textarea').count() === 0, 'no free text about health'); await p.screenshot({ path: `output/clinic/after${path.replace(/\W/g, '_')}.jpg`, fullPage: true }); await p.done();
  };
  const limits = async () => {
    const p = await open('/rendez-vous/?specialite=chirurgie&medecin=anas-tijaoui&quand=this&moment=pm', { at: '2026-12-25T10:00:00Z' }); ok(await p.locator('[name=moment][value=am]').isDisabled() && await p.locator('[name=moment][value=pm]').isChecked(), 'Friday: only the afternoon is left');
    await p.locator('label:has([name=period][value=next])').click(); await p.locator('label:has([name=moment][value=am])').click(); await p.locator('label:has([name=period][value=this])').click(); ok((await p.locator('#error-3').innerText()).length > 20 && !(await p.locator('[name=moment]:checked').count()), 'impossible moment explained'); await p.screenshot({ path: 'output/clinic/step3.jpg', fullPage: true }); await p.done();
    const s = await open('/rendez-vous/?specialite=chirurgie&quand=this', { at: '2026-12-27T10:00:00Z' }); ok(await s.locator('[name=period][value=this]').isDisabled(), 'Sunday: this week is over'); await s.done();
    const bad = await open('/rendez-vous/?specialite=xx&medecin="><b>'); ok(await bad.locator('[data-step="1"]').isVisible(), 'unknown answers ignored'); await bad.done();
    const mixed = await open('/rendez-vous/?specialite=pediatrie&medecin=salma-berkaoui'); ok(await mixed.locator('[data-step="2"]').isVisible() && !(await mixed.locator('#told').innerText()).includes('Salma'), 'doctor of another specialty ignored'); await mixed.done();
  };
  const navigation = async () => {
    for (const path of ['/', '/infos/', '/ar/specialites/radiologie/']) for (const viewport of [{ width: 360, height: 640 }, { width: 1280, height: 720 }, { width: 1366, height: 600 }]) {
      const p = await open(path, { viewport }); await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(60);
      ok(await p.evaluate(() => [...document.querySelectorAll('header a[href="tel:141"]')].some((a) => { const r = a.getBoundingClientRect(); return r.width && r.top >= 0 && r.bottom <= innerHeight; })), `emergency number stays on screen ${path} ${viewport.width}`); await p.done();
    }
    for (const path of ['/', '/ar/', '/en/']) for (const [width, height] of [[360, 740], [390, 844], [1280, 720], [1440, 900]]) { const p = await open(path, { viewport: { width, height } }); await p.evaluate(() => document.fonts.ready); const b = await p.evaluate(() => document.querySelector('#sentence button').getBoundingClientRect().bottom); ok(b <= height - (width < 1024 ? 64 : 0), `sentence and button on first screen ${path} ${width}`, b); await p.done(); }
    const p = await open('/specialites/cardiologie/'); await p.locator('header a[hreflang=ar]:visible').click(); ok(p.url().endsWith('/ar/specialites/cardiologie/') && await p.locator('html[dir=rtl]').count() === 1, 'language switch keeps the page', p.url()); await p.done();
    const k = await open('/', { viewport: { width: 1280, height: 800 } }); await k.keyboard.press('Tab'); ok(await k.evaluate(() => document.activeElement.getBoundingClientRect().top >= 0), 'skip link visible'); await k.keyboard.press('Enter'); ok(await k.evaluate(() => document.activeElement.id) === 'main', 'skip link works'); await k.done();
    const h = await open('/specialites/', { viewport: { width: 1440, height: 900 } }); await h.locator('[data-row="7"]').hover(); ok(await h.locator('[data-photo="7"]').isVisible() && await h.locator('[data-photo="0"]').isHidden(), 'photo follows the specialty'); await h.done();
    const f = await open('/infos/'); await f.locator('summary').nth(2).click(); ok(await f.locator('details[open] p').isVisible(), 'question opens'); await axe(f, 'axe question open'); await f.done();
  };
  const images = async () => { for (const path of ['/', '/specialites/', '/infos/']) { const p = await open(path); for (const img of await p.locator('main img:visible').all()) { await img.scrollIntoViewIfNeeded(); ok(await img.evaluate(async (i) => { for (let n = 0; n < 60 && !(i.complete && i.naturalWidth); n++) await new Promise((r) => setTimeout(r, 50)); return i.complete && i.naturalWidth > 0; }), `photo loads ${path}`); } await p.done(); } };
  await Promise.all([sentence(), board(), limits(), navigation(), images(),
    (async () => { await request('/rendez-vous/', 'Bonjour Clinique Rihab, je souhaite demander un rendez-vous.\n\nSpécialité : Cardiologie\nMédecin : Dr Driss Lamghari\nSemaine : cette semaine (du 22 décembre au 26 décembre)\nMoment : l’après-midi\n\nPour : mon enfant\nNom : Amina & Co #1\nTéléphone : 06 00 00 00 00');
    await request('/ar/rendez-vous/', 'السلام عليكم، أريد طلب موعد في مصحة رحاب.\n\nالتخصص: أمراض القلب والشرايين\nالطبيب: د. إدريس المغاري\nالأسبوع: هذا الأسبوع (من 22 دجنبر إلى 26 دجنبر)\nالفترة: بعد الزوال\n\nالموعد: لطفلي\nالاسم: Amina & Co #1\nالهاتف: 06 00 00 00 00'); })(),
  ]);
};
