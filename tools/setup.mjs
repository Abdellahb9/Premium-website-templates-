// Usage: npm run setup   Installs the packages of the showcase and the five demos, two at a time.
import { exec } from 'node:child_process'; import path from 'node:path'; import { promisify } from 'node:util';
const root = path.resolve(import.meta.dirname, '..'), run = promisify(exec), queue = ['showcase', 'restaurant', 'clinic', 'bookshop', 'auto-parts', 'construction-equipment'];
await Promise.all([1, 2].map(async () => { for (let s; (s = queue.shift()); ) { await run('npm ci --no-audit --no-fund', { cwd: path.join(root, s), maxBuffer: 5e7 }); console.log('installed', s); } }));
