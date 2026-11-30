#!/usr/bin/env node
/**
 * md2pdf — converte os currículos .md em PDF via Chromium headless
 * (mesmo pipeline do plugin yzane "Markdown PDF", para linha de comando).
 *
 * Uso:  node scripts/md2pdf/convert.js [cv|web|all]     (default: cv)
 *   cv  -> cv/*.md  => eduardo-pereira-garcia-{br,en,es}.pdf      (raiz)
 *   web -> web/*.md => eduardo-pereira-garcia-{br,en,es}-web.pdf  (raiz)
 *   all -> ambos
 */
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..', '..');

const BROWSERS = [
  '/usr/lib64/chromium-browser/chromium-browser',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/mnt/c/Program Files/Google/Chrome/Application/chrome.exe',
  '/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];

function findBrowser() {
  for (const b of BROWSERS) if (fs.existsSync(b)) return b;
  throw new Error('Nenhum Chromium/Chrome/Edge encontrado. Instale com: sudo dnf install chromium');
}

const CSS = `
@page { size: A4; }
* { box-sizing: border-box; }
body {
  font-family: 'Liberation Sans', 'DejaVu Sans', 'Segoe UI', Arial, sans-serif;
  font-size: 10.5pt; line-height: 1.45; color: #1a1a1a; margin: 0;
}
h1 { font-size: 21pt; margin: 0 0 6pt; color: #0b3d2e; }
h2 { font-size: 13.5pt; color: #0b3d2e; border-bottom: 1.2pt solid #00A05A;
     padding-bottom: 2pt; margin: 16pt 0 6pt; break-after: avoid; }
h3 { font-size: 11.5pt; color: #2a2a2a; margin: 10pt 0 4pt; break-after: avoid; }
h4 { font-size: 10.5pt; color: #555; margin: 8pt 0 3pt; font-weight: 600; break-after: avoid; }
p { margin: 4pt 0; }
ul { padding-left: 14pt; margin: 4pt 0; }
li { margin: 1.5pt 0; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 9.5pt; }
th, td { border: 0.5pt solid #c8c8c8; padding: 2.5pt 5pt; text-align: left; }
th { background: #eef4ef; color: #0b3d2e; }
tr:nth-child(even) td { background: #fafcfa; }
img { max-width: 55%; vertical-align: middle; }
a { color: #0a6b4a; text-decoration: none; }
hr { border: none; border-top: 0.75pt solid #ccc; margin: 10pt 0; }
.page-break { page-break-after: always; break-after: page; }
details { margin: 4pt 0; }
summary { font-weight: 600; }
div[align="center"] { text-align: center; }
blockquote { color: #555; border-left: 2pt solid #00A05A; margin: 6pt 0; padding-left: 8pt; }
`;

marked.setOptions({ gfm: true, breaks: false });

(async () => {
  const target = process.argv[2] || 'cv';
  if (!['cv', 'web', 'all'].includes(target)) {
    console.error('Uso: node scripts/md2pdf/convert.js [cv|web|all]');
    process.exit(1);
  }
  const dirs = target === 'all' ? ['cv', 'web'] : [target];
  const browserPath = findBrowser();
  const browser = await puppeteer.launch({
    executablePath: browserPath,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  });
  console.log(`Browser: ${browserPath}`);
  let ok = 0, fail = 0;
  for (const dir of dirs) {
    const files = fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.md')).sort();
    for (const f of files) {
      const m = f.match(/^(.+)-(br|en|es)\.md$/);
      if (!m) continue;
      const lang = m[2];
      try {
        const md = fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
        const body = marked.parse(md);
        const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'networkidle0', timeout: 90000 });
        // abrir <details> (versão web) para impressão
        await page.evaluate(() =>
          document.querySelectorAll('details').forEach(d => d.setAttribute('open', '')));
        const out = path.join(ROOT, dir === 'cv'
          ? `eduardo-pereira-garcia-${lang}.pdf`
          : `eduardo-pereira-garcia-${lang}-web.pdf`);
        await page.pdf({
          path: out,
          format: 'A4',
          printBackground: true,
          margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
        });
        await page.close();
        ok++;
        console.log(`✔ ${dir}/${f} -> ${path.relative(ROOT, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
      } catch (err) {
        fail++;
        console.error(`✖ ${dir}/${f}: ${err.message}`);
      }
    }
  }
  await browser.close();
  console.log(`\nConcluído: ${ok} PDF(s) gerados, ${fail} falha(s).`);
  process.exit(fail ? 1 : 0);
})();
