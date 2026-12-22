// Usage: node photoSearch.mjs <outDir> query...   Labelled contact sheets of CC0 photos from Foodiesfeed.
import sharp from 'sharp'; import fs from 'node:fs/promises';
const [out, ...qs] = process.argv.slice(2); await fs.mkdir(out, { recursive: true });
const headers = { 'User-Agent': 'Claude-User template-photo-search/1.0' }, W = 280, H = 215, C = 7, seen = new Set(), cells = [], index = [];
for (const q of qs) {
  const r = await fetch(`https://www.foodiesfeed.com/s/${q}`, { headers }); const t = r.ok ? await r.text() : '';
  const all = [...t.matchAll(/https:[^"\\ ]+?\/thumbnails\/([^"\\ ]+?)\.webp/g)].map((m) => ({ thumb: m[0], slug: m[1] }));
  const pages = [...new Set([...t.matchAll(/\/free-food-photo\/([a-z0-9-]+)/g)].map((m) => m[1]))];
  let n = 0;
  for (const p of all) { if (seen.has(p.slug) || n >= 14) continue; seen.add(p.slug); n++; index.push({ q, ...p }); }
  console.log(q, r.status, 'pages', pages.length, 'new', n);
  await fs.writeFile(`${out}/pages-${q}.json`, JSON.stringify(pages));
  await new Promise((r) => setTimeout(r, 400));
}
for (let k = 0; k < index.length; k += 8) await Promise.all(index.slice(k, k + 8).map(async (p, j) => {
  const i = k + j, r = await fetch(p.thumb, { headers }); if (!r.ok) return;
  const b = await sharp(Buffer.from(await r.arrayBuffer())).resize(W, H - 20, { fit: 'cover' }).toBuffer(); p.n = i;
  cells.push({ i, b, label: `#${i} ${p.slug.slice(0, 30)}` });
}));
const PER = 42;
for (let s = 0; s * PER < index.length; s++) await sharp({ create: { width: W * C, height: H * 6, channels: 3, background: '#fff' } }).composite(cells.filter((c) => Math.floor(c.i / PER) === s).flatMap((c) => { const k = c.i % PER, left = (k % C) * W, top = Math.floor(k / C) * H; return [{ input: c.b, left, top }, { input: Buffer.from(`<svg width="${W}" height="20"><rect width="100%" height="100%" fill="#fff"/><text x="4" y="15" font-size="14" font-family="Arial">${c.label}</text></svg>`), left, top: top + H - 20 }]; })).jpeg({ quality: 68 }).toFile(`${out}/sheet${s}.jpg`);
await fs.writeFile(`${out}/index.json`, JSON.stringify(index, null, 1)); console.log(index.length);
