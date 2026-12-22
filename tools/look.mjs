// Usage: node look.mjs <site> <name=path@width[!]> ...   Quick screenshots into output/<site>/<name>.jpg. "!" = with a vehicle chosen (auto parts).
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const [site, ...views] = process.argv.slice(2);
const s = await serve(`../${site}/dist`), b = await chromium.launch({ channel: 'chrome' });
const queue = [...views];
await Promise.all([1, 2, 3, 4].map(async () => {
  for (let v; (v = queue.shift()); ) {
    const [, name, path, width, car] = v.match(/^([^=]+)=(.*)@(\d+)(!?)$/);
    const p = await b.newPage({ viewport: { width: +width, height: +width < 700 ? 800 : 900 }, reducedMotion: 'reduce' });
    p.on('pageerror', (e) => console.log(name, 'ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(name, m.text()));
    if (car) await p.addInitScript(() => localStorage.setItem('vehicle:/:https://rotule.example', '{"engine":"dacia-logan-ii-1-5-dci","year":2016}'));
    await p.goto(s.url + '/' + path); await p.waitForTimeout(350);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 0) console.log(name, 'overflow', over);
    await p.screenshot({ path: `output/${site}/${name}.jpg`, quality: 80, type: 'jpeg', fullPage: true }); await p.close();
  }
}));
await b.close(); s.close();
