import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const ROOT = process.cwd();
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const candidates = [
        path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath),
        path.join(ROOT, urlPath, 'index.html'),
        path.join(ROOT, `${urlPath}.html`),
      ];
      for (const file of candidates) {
        if (file.startsWith(ROOT) && fs.existsSync(file) && fs.statSync(file).isFile()) {
          const ext = path.extname(file).toLowerCase();
          res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
          fs.createReadStream(file).pipe(res);
          return;
        }
      }
      const notFound = path.join(ROOT, '404.html');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      if (fs.existsSync(notFound)) fs.createReadStream(notFound).pipe(res);
      else res.end('404 Not Found');
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function assert(cond, msg) {
  if (!cond) throw new Error(`E2E FAIL: ${msg}`);
}

const { server, baseUrl } = await startServer();
const browser = await chromium.launch();
const failures = [];

async function runCheck(name, fn) {
  try {
    await fn();
    console.log(`PASS  ${name}`);
  } catch (err) {
    console.error(`FAIL  ${name}: ${err.message}`);
    failures.push(`${name}: ${err.message}`);
  }
}

try {
  // 1. Homepage desktop 1440x900
  await runCheck('Homepage desktop 1440x900 (no overflow, 0 errors, QR visible)', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errs = [];
    const badRes = [];
    page.on('pageerror', (e) => errs.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('response', (r) => { if (r.url().startsWith(baseUrl) && r.status() >= 400) badRes.push(`${r.status()} ${r.url()}`); });

    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!overflow, 'Horizontal overflow detected at 1440x900');

    const qrOk = await page.evaluate(() => {
      const img = document.querySelector('img[src*="qr-chinmaydhok"]');
      if (!img) return false;
      const r = img.getBoundingClientRect();
      return r.width >= 30 && r.height >= 30;
    });
    assert(qrOk, 'Footer QR image missing or collapsed');
    assert(badRes.length === 0, `Same-origin HTTP errors: ${badRes.join(', ')}`);
    assert(errs.length === 0, `Console/page errors: ${errs.join(' | ')}`);
    await ctx.close();
  });

  // 2. Homepage mobile 390x844
  await runCheck('Homepage mobile 390x844 (no overflow)', async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert(!overflow, 'Horizontal overflow detected at 390x844');
    await ctx.close();
  });

  // 3. Theme toggle persistence
  await runCheck('Theme toggle persists across reload', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    const before = await page.getAttribute('html', 'data-theme');
    await page.click('#theme-toggle');
    const after = await page.getAttribute('html', 'data-theme');
    assert(after !== before, `Theme did not toggle (${before} -> ${after})`);
    await page.reload({ waitUntil: 'domcontentloaded' });
    const persisted = await page.getAttribute('html', 'data-theme');
    assert(persisted === after, `Theme did not persist (${persisted} !== ${after})`);
    await ctx.close();
  });

  // 4. Secondary pages (no broken local assets, zero pageerrors, clean 404)
  for (const route of [
    '/strategic-playbook',
    '/cover-letter',
    '/gemini-spark',
    '/job-prep',
    '/cyber-safety',
    '/parents',
    '/sparks/job-search',
    '/sparks/weekly-cloud-radar',
    '/privacy',
    '/security',
    '/offline',
  ]) {
    await runCheck(`Subpage ${route} (200, 0 local 404s, 0 pageerrors)`, async () => {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      const errs = [];
      const badRes = [];
      page.on('pageerror', (e) => errs.push(e.message));
      page.on('response', (r) => { if (r.url().startsWith(baseUrl) && r.status() >= 400) badRes.push(`${r.status()} ${r.url()}`); });
      const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' });
      assert(resp && resp.status() === 200, `Expected 200, got ${resp?.status()}`);
      assert(badRes.length === 0, `Same-origin HTTP errors: ${badRes.join(', ')}`);
      assert(errs.length === 0, `Page errors: ${errs.join(' | ')}`);
      await ctx.close();
    });
  }

  for (const route of ['/strategic-playbook', '/job-prep', '/cyber-safety']) {
    await runCheck(`Subpage mobile 390x844 ${route} (no overflow)`, async () => {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await ctx.newPage();
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      assert(!overflow, `Horizontal overflow detected on ${route} at 390x844`);
      await ctx.close();
    });
  }

  await runCheck('Missing route returns HTTP 404', async () => {
    const res = await fetch(`${baseUrl}/definitely-missing-page-e2e`);
    assert(res.status === 404, `Expected 404, got ${res.status}`);
  });

  await runCheck('Ecosystem Switcher button opens menu on / with solid bg & keyboard nav', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
    await page.click('#eco-switcher-btn');
    const menu = page.locator('#eco-switcher-menu');
    assert(await menu.isVisible(), 'Ecosystem switcher menu did not open on click');

    const bg = await menu.evaluate((el) => getComputedStyle(el).backgroundColor);
    assert(bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent', `Expected non-transparent eco-menu bg, got ${bg}`);

    await page.waitForTimeout(60);
    const items = page.locator('#eco-switcher-menu [role="menuitem"]');
    const count = await items.count();
    assert(count >= 3, `Expected at least 3 menu items, got ${count}`);

    const activeLabel = () => page.evaluate(() => document.activeElement?.textContent?.trim() || '');
    const itemText = async (i) => ((await items.nth(i).textContent()) || '').trim();

    await page.keyboard.press('ArrowDown');
    assert((await activeLabel()) === (await itemText(1)), 'ArrowDown did not move focus to item 1');

    await page.keyboard.press('End');
    assert((await activeLabel()) === (await itemText(count - 1)), 'End did not move focus to last item');

    await page.keyboard.press('Home');
    assert((await activeLabel()) === (await itemText(0)), 'Home did not move focus to item 0');

    await page.keyboard.press('Escape');
    assert(await menu.evaluate((el) => el.hidden), 'Escape did not close #eco-switcher-menu');
    const focusedId = await page.evaluate(() => document.activeElement?.id || '');
    assert(focusedId === 'eco-switcher-btn', `Expected focus restored to #eco-switcher-btn after Escape, got "${focusedId}"`);

    await page.click('#eco-switcher-btn');
    await page.waitForTimeout(40);
    await page.keyboard.press('Tab');
    assert(await menu.evaluate((el) => el.hidden), 'Tab did not close #eco-switcher-menu');
    await ctx.close();
  });
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`\n${failures.length} E2E check(s) failed.`);
  process.exit(1);
}
console.log('\nAll Playwright E2E smoke checks passed.');
