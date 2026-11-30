// PDF de la fiche « Les 10 erreurs en spé maths » (page /10-erreurs/), à partir du site construit.
// Usage : npm run build && node scripts/pdf-10-erreurs.mjs && npm run build
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';

const DIST = 'dist';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); } catch { /* 404 */ }
  try { const buf = await readFile(p); res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }); res.end(buf); }
  catch { res.writeHead(404); res.end(); }
}).listen(4398);

const exe = process.env.CHROMIUM_PATH || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const page = await browser.newPage();
await page.emulateMedia({ media: 'print' });
await page.goto('http://localhost:4398/10-erreurs/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
const out = 'public/pdf/10-erreurs-spe-maths.pdf';
await page.pdf({
  path: out, format: 'A4', printBackground: true,
  margin: { top: '10mm', bottom: '13mm', left: '12mm', right: '12mm' },
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: `<div style="width:100%;font:7px sans-serif;color:#8A8AA3;padding:0 12mm;display:flex;justify-content:space-between;gap:8mm">
    <span>© Astrolab Cours · astrolabcours.fr/10-erreurs/ · Tous droits réservés : usage personnel uniquement, republication et usage commercial interdits</span>
    <span style="font-weight:700;color:#1A1A40"><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
});
console.log('✓', out);
await browser.close();
server.close();
