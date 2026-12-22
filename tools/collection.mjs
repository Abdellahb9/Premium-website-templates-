// Usage: node tools/collection.mjs [--url https://demos.my-agency.com] [--only showcase] [--serve] [--serve-only]
// Builds the showcase and the five demos into ../collection, one folder each, ready to upload to one static host.
// On Vercel the address is found automatically (see ../vercel.json).
// The sites themselves are not changed: each is built from a temporary copy with its address set to /<folder>/. Needs `npm install` done once in every site.
import { execFile } from 'node:child_process'; import fs from 'node:fs/promises'; import os from 'node:os'; import path from 'node:path'; import { promisify } from 'node:util'; import { serve } from './serve.mjs';
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'collection'), args = process.argv.slice(2), url = args.includes('--url') ? args[args.indexOf('--url') + 1].replace(/\/$/, '')  : process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null, run = promisify(execFile);
const demos = ['restaurant', 'clinic', 'bookshop', 'auto-parts', 'construction-equipment'];

async function build(site) {
  const from = path.join(root, site), copy = await fs.mkdtemp(path.join(os.tmpdir(), `${site}-`)), modules = path.join(copy, 'node_modules'), base = site === 'showcase' ? null : `/${site}`;
  await fs.access(path.join(from, 'node_modules')).catch(() => { throw new Error(`Run this first: npm --prefix ${site} install`); });
  await fs.cp(from, copy, { recursive: true, filter: (f) => !['node_modules', 'dist', '.astro'].includes(path.basename(f)) });
  await fs.symlink(path.join(from, 'node_modules'), modules, 'junction');
  const config = path.join(copy, 'src/config/site.ts'); let text = await fs.readFile(config, 'utf8');
  const set = (key, value) => { const next = text.replace(new RegExp(`^(  ${key}: )'[^']*'`, 'm'), `$1'${value}'`); if (next === text && !text.includes(`  ${key}: '${value}'`)) throw new Error(`"${key}" not found in ${site}/src/config/site.ts`); text = next; };
  if (base) set('base', base); if (url) set('url', url);
  await fs.writeFile(config, text);
  try {
    await run(process.execPath, [path.join(from, 'node_modules/astro/bin/astro.mjs'), 'build'], { cwd: copy, maxBuffer: 5e7, env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
    await fs.cp(path.join(copy, 'dist'), base ? path.join(out, site) : out, { recursive: true }); console.log('built', site);
  } finally { await fs.unlink(modules); await fs.rm(copy, { recursive: true, force: true }); }
}
if (!args.includes('--serve-only')) {
  const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null; // rebuilds one site inside an existing collection
  if (!only) await fs.rm(out, { recursive: true, force: true }); await fs.mkdir(out, { recursive: true });
  const queue = only ? [only] : ['showcase', ...demos], failed = [];
  await Promise.all([1, 2, 3].map(async () => { for (let s; (s = queue.shift()); ) await build(s).catch((e) => { failed.push(s); console.error(`FAILED ${s}:`, e.stderr || e.stdout || e.message); }); }));
  if (failed.length) process.exit(1);
}
if (args.some((a) => a.startsWith('--serve'))) { const s = await serve(out, 4321); console.log(`Open ${s.url}   (Ctrl+C to stop)`); }
