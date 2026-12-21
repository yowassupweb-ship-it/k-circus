import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:5175';
const OUTDIR = process.argv[3] || 'C:/Users/a.nikolyuk/AppData/Local/Temp/opencode/kukl/shots';
const scheme = process.argv[4] || 'light';
const routes = (process.argv[5] || '/,/afisha,/shows,/shows/rozhdestvenskaya-istoriya,/gastroli,/history,/troupe,/hall,/documents,/faq,/contacts,/feedback,/cats,/shop,/shop/22,/cart,/events,/events/91,/press,/nope').split(',');
const width = Number(process.argv[6] || 1440), height = Number(process.argv[7] || 900);
const full = process.argv[8] === 'full';
fs.mkdirSync(OUTDIR, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width, height, deviceScaleFactor: 1 },
});
const results = [];
for (const route of routes) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text().slice(0, 200)); });
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message.slice(0, 200)));
  page.on('requestfailed', (r) => { const u = r.url(); if (!u.includes('maps.google') && !u.includes('fonts.g')) errors.push('REQFAIL: ' + u.slice(0, 140)); });
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errors.push(`HTTP ${r.status()}: ${r.url().replace(BASE, '')}`); });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
  await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 45000 }).catch((e) => errors.push('GOTO: ' + e.message));
  // scroll through to trigger lazy loading
  await page.evaluate(async () => { await new Promise((res) => { let y = 0; const step = () => { y += 700; window.scrollTo(0, y); if (y < document.documentElement.scrollHeight + 700) setTimeout(step, 40); else { window.scrollTo(0, 0); setTimeout(res, 250); } }; step(); }); });
  await new Promise((r) => setTimeout(r, 400));
  const metrics = await page.evaluate(() => ({
    title: document.title,
    h1: (document.querySelector('h1')?.textContent || '').trim().slice(0, 70),
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    scrollH: document.documentElement.scrollHeight,
    brokenImgs: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src')).slice(0, 5),
  }));
  const name = route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '_');
  await page.screenshot({ path: `${OUTDIR}/${scheme}-${width}-${name}.png`, fullPage: full });
  results.push({ route, ...metrics, overflow: metrics.scrollW > metrics.clientW, errors: errors.slice(0, 6) });
  await page.close();
}
await browser.close();
for (const r of results) {
  console.log(`${r.route} | h1="${r.h1}" | ${r.scrollH}px | overflow=${r.overflow ? 'YES ' + r.scrollW + '>' + r.clientW : 'no'} | broken=${r.brokenImgs.length ? r.brokenImgs.join(',') : '0'} | errs=${r.errors.length ? r.errors.join(' || ') : '0'}`);
}
