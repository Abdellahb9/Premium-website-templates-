// Usage: node lhDetail.mjs <dist folder> path runs   Where the main thread time goes, over several runs.
import lighthouse from 'lighthouse'; import { chromium } from 'playwright'; import { serve } from './serve.mjs';
const [dir, p, runs = 3] = process.argv.slice(2), s = await serve(dir), port = 9334, b = await chromium.launch({ channel: 'chrome', args: [`--remote-debugging-port=${port}`] });
for (let i = 0; i < +runs; i++) {
  const { lhr } = await lighthouse(s.url + (p === 'home' ? '/' : `/${p}/`), { port, logLevel: 'error', onlyCategories: ['performance'] });
  console.log(Math.round(lhr.categories.performance.score * 100), 'TBT', lhr.audits['total-blocking-time'].displayValue, '|', (lhr.audits['mainthread-work-breakdown'].details?.items ?? []).map((x) => `${x.groupLabel} ${Math.round(x.duration)}`).join(', '), '| long:', (lhr.audits['long-tasks'].details?.items ?? []).map((x) => `${x.url.split('/').pop() || '/'} ${Math.round(x.duration)}@${Math.round(x.startTime)}`).join(' '));
}
await b.close(); s.close();
