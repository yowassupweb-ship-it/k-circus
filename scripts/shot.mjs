import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const url = process.argv[2] || 'http://127.0.0.1:5175/';
const out = process.argv[3] || 'C:/Users/a.nikolyuk/AppData/Local/Temp/opencode/kukl/shots/home.png';
const width = Number(process.argv[4] || 1440);
const height = Number(process.argv[5] || 900);
const full = process.argv[6] !== 'viewport';
const dark = process.argv[7] === 'dark';

fs.mkdirSync(out.replace(/[\\/][^\\/]+$/, ''), { recursive: true });
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width, height, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
page.on('requestfailed', (r) => errors.push('REQFAIL: ' + r.url() + ' ' + (r.failure()?.errorText || '')));
if (dark) await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 }).catch((e) => errors.push('GOTO: ' + e.message));
await new Promise((r) => setTimeout(r, 1200));
const metrics = await page.evaluate(() => ({
  title: document.title,
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
  scrollH: document.documentElement.scrollHeight,
  h1: document.querySelector('h1')?.textContent?.trim() || '',
}));
await page.screenshot({ path: out, fullPage: full });
console.log(JSON.stringify({ url, out, width, height, dark, ...metrics, errors: errors.slice(0, 15) }, null, 2));
await browser.close();
