// Screenshot script using Playwright with system Chrome.
// Captures desktop + mobile fullpage shots and pitch deck sections.

import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = '/Users/hridey/Desktop/pod/safelink/screenshots';
const BASE = process.env.BASE_URL || 'http://localhost:3000';
const CHROME =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 393, height: 852 };

const captured = [];
const skipped = [];

async function safeGoto(page, url) {
  try {
    const resp = await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30000,
    });
    if (resp && resp.status() >= 400) {
      console.log(`  ! ${url} -> HTTP ${resp.status()}`);
      return false;
    }
    // Extra settle time for animations / fonts
    await page.waitForTimeout(800);
    return true;
  } catch (err) {
    console.log(`  ! goto failed for ${url}: ${err.message}`);
    return false;
  }
}

async function shoot(page, file, opts = {}) {
  const full = path.join(OUT, file);
  try {
    await page.screenshot({ path: full, fullPage: !!opts.fullPage });
    captured.push(file);
    console.log(`  ✓ ${file}`);
    return true;
  } catch (err) {
    console.log(`  ! screenshot failed ${file}: ${err.message}`);
    skipped.push(file);
    return false;
  }
}

async function run() {
  await mkdir(OUT, { recursive: true });

  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  // ---- DESKTOP ----
  const desktopCtx = await browser.newContext({ viewport: DESKTOP });
  const dPage = await desktopCtx.newPage();

  const desktopTargets = [
    { url: '/', file: 'marketing-desktop.png' },
    { url: '/admin', file: 'admin-desktop.png' },
    { url: '/app', file: 'app-desktop.png' },
    { url: '/pitch', file: 'pitch-desktop.png' },
  ];

  for (const t of desktopTargets) {
    console.log(`Desktop ${t.url}`);
    const ok = await safeGoto(dPage, BASE + t.url);
    if (!ok) {
      skipped.push(t.file);
      continue;
    }
    await shoot(dPage, t.file, { fullPage: true });
  }

  // Pitch sections — only if /pitch loaded
  console.log('Pitch sections (12)');
  const pitchOk = await safeGoto(dPage, BASE + '/pitch');
  if (pitchOk) {
    for (let i = 0; i < 12; i++) {
      try {
        await dPage.evaluate(
          (idx) => window.scrollTo(0, idx * window.innerHeight),
          i
        );
        await dPage.waitForTimeout(600);
        const num = String(i + 1).padStart(2, '0');
        await shoot(dPage, `pitch-section-${num}.png`, { fullPage: false });
      } catch (err) {
        console.log(`  ! pitch section ${i + 1}: ${err.message}`);
      }
    }
  } else {
    console.log('  ! /pitch not reachable, skipping section sweep');
  }

  await desktopCtx.close();

  // ---- MOBILE ----
  const mobileCtx = await browser.newContext({
    viewport: MOBILE,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  const mPage = await mobileCtx.newPage();

  const mobileTargets = [
    { url: '/', file: 'marketing-mobile.png' },
    { url: '/app', file: 'app-mobile.png' },
  ];

  for (const t of mobileTargets) {
    console.log(`Mobile ${t.url}`);
    const ok = await safeGoto(mPage, BASE + t.url);
    if (!ok) {
      skipped.push(t.file);
      continue;
    }
    await shoot(mPage, t.file, { fullPage: true });
  }

  await mobileCtx.close();
  await browser.close();

  // ---- INDEX ----
  const captions = {
    'marketing-desktop.png': 'Marketing landing page — desktop 1440×900 fullpage',
    'marketing-mobile.png': 'Marketing landing page — mobile 393×852 fullpage',
    'admin-desktop.png': 'Admin dashboard — desktop 1440×900 fullpage',
    'app-desktop.png': 'Main app interface — desktop 1440×900 fullpage',
    'app-mobile.png': 'Main app interface — mobile 393×852 fullpage',
    'pitch-desktop.png': 'Pitch deck — desktop 1440×900 fullpage',
  };
  for (let i = 1; i <= 12; i++) {
    const num = String(i).padStart(2, '0');
    captions[`pitch-section-${num}.png`] = `Pitch deck section ${i} — viewport snapshot`;
  }

  const lines = ['# Safelink Screenshots', ''];
  lines.push(`Captured: ${captured.length} · Skipped: ${skipped.length}`);
  lines.push('');
  for (const file of captured) {
    const cap = captions[file] || file;
    lines.push(`- **${file}** — ${cap}`);
  }
  if (skipped.length) {
    lines.push('', '## Skipped');
    for (const file of skipped) {
      const cap = captions[file] || file;
      lines.push(`- ~~${file}~~ — ${cap}`);
    }
  }
  await writeFile(path.join(OUT, 'INDEX.md'), lines.join('\n') + '\n');

  console.log(`\nDone. ${captured.length} captured, ${skipped.length} skipped.`);
}

run().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
