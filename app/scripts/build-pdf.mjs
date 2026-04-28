// Build a single PDF deck from all PNG screenshots.
// Order: pitch-desktop → 12 pitch sections → marketing-desktop → marketing-mobile → app-desktop → app-mobile → admin-desktop
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const DIR = '/Users/hridey/Desktop/pod/safelink/screenshots';
const ORDER = [
  'pitch-desktop.png',
  ...Array.from({ length: 12 }, (_, i) => `pitch-section-${String(i + 1).padStart(2, '0')}.png`),
  'marketing-desktop.png',
  'marketing-mobile.png',
  'app-desktop.png',
  'app-mobile.png',
  'admin-desktop.png',
];

const slides = ORDER
  .filter((f) => fs.existsSync(path.join(DIR, f)))
  .map((f) => {
    const data = fs.readFileSync(path.join(DIR, f)).toString('base64');
    return `<section><img src="data:image/png;base64,${data}" alt="${f}"/><div class="cap">${f}</div></section>`;
  })
  .join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"/>
<style>
  @page { size: 1440px 900px; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #05060A; font-family: -apple-system, system-ui, sans-serif; }
  section {
    width: 1440px; height: 900px;
    page-break-after: always;
    display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
    background: radial-gradient(ellipse at top, #0a0d18 0%, #05060A 70%);
  }
  section:last-child { page-break-after: auto; }
  img { max-width: 96%; max-height: 92%; object-fit: contain; box-shadow: 0 20px 80px rgba(34,211,238,.12); border-radius: 8px; }
  .cap { position: absolute; bottom: 18px; right: 24px; color: #6b7280; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; }
</style></head><body>${slides}</body></html>`;

const tmp = '/tmp/safelink-deck.html';
fs.writeFileSync(tmp, html);

const browser = await chromium.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--no-sandbox'],
});
const page = await browser.newPage();
await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
await page.pdf({
  path: path.join(DIR, 'SafeLink-Deck.pdf'),
  width: '1440px',
  height: '900px',
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});
await browser.close();
console.log('PDF written:', path.join(DIR, 'SafeLink-Deck.pdf'));
