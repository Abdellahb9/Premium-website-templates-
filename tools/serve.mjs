// Minimal static server for a dist folder, behaving like a plain static host (gzip, 404.html).
import http from 'node:http'; import fs from 'node:fs/promises'; import path from 'node:path'; import zlib from 'node:zlib';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain' };
export async function serve(dir, port = 0) {
  const server = http.createServer(async (req, res) => {
    let file = path.join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname)), status = 200;
    if (file.endsWith(path.sep)) file += 'index.html';
    let body = await fs.readFile(file).catch(() => null);
    if (!body) { status = 404; file = path.join(dir, '404.html'); body = await fs.readFile(file); }
    const ext = path.extname(file), headers = { 'content-type': types[ext] ?? 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-cache' : 'max-age=31536000' };
    if (/html|css|js|svg|xml/.test(ext)) { body = zlib.gzipSync(body); headers['content-encoding'] = 'gzip'; }
    res.writeHead(status, headers).end(body);
  });
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}
