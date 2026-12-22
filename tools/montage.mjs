// Usage: node montage.mjs <site> <out> <name:width:top:height> ...   Puts crops of the screenshots side by side.
import { createRequire } from 'node:module';
const sharp = createRequire(new URL('../restaurant/', import.meta.url))('sharp');
const [site, out, ...crops] = process.argv.slice(2), dir = `output/${site}/`, parts = []; let x = 0, tall = 0;
for (const c of crops) {
  const [name, w, top = 0, h = 1000] = c.split(':').map((v, i) => (i ? +v : v));
  const img = await sharp(`${dir}${name}.jpg`).resize({ width: w }).toBuffer(), m = await sharp(img).metadata(), height = Math.min(h, m.height - top);
  parts.push({ input: await sharp(img).extract({ left: 0, top, width: w, height }).toBuffer(), left: x, top: 0 }); x += w + 12; tall = Math.max(tall, height);
}
await sharp({ create: { width: x - 12, height: tall, channels: 3, background: '#d33' } }).composite(parts).jpeg({ quality: 82 }).toFile(`${dir}${out}.jpg`);
