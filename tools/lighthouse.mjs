// Usage: node lighthouse.mjs <dist folder> path...   Mobile scores, one page at a time (parallel runs distort them).
import lighthouse from 'lighthouse'; import { chromium } from 'playwright'; import { serve } from './serve.mjs';
const [dir, ...paths] = process.argv.slice(2), s = await serve(dir), port = 9333, b = await chromium.launch({ channel: 'chrome', args: [`--remote-debugging-port=${port}`] });
for (const p of paths) {
  const { lhr } = await lighthouse(s.url + (p === 'home' ? '/' : `/${p}/`), { port, logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
  console.log(p.padEnd(12), Object.values(lhr.categories).map((c) => `${c.id} ${Math.round(c.score * 100)}`).join('  '), '| LCP', lhr.audits['largest-contentful-paint'].displayValue, 'CLS', lhr.audits['cumulative-layout-shift'].displayValue, 'TBT', lhr.audits['total-blocking-time'].displayValue, 'weight', lhr.audits['total-byte-weight'].displayValue);
  for (const c of Object.values(lhr.categories)) for (const r of c.auditRefs) { const a = lhr.audits[r.id]; if (r.weight && a.score !== null && a.score < 0.9) console.log('   -', a.id, a.displayValue ?? ''); }
}
await b.close(); s.close();
