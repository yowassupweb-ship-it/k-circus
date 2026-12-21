import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const url = process.argv[2];
const selectors = (process.argv[3] || 'body').split('|');
const outPrefix = process.argv[4] || 'C:/Users/a.nikolyuk/AppData/Local/Temp/opencode/kukl/shots/sec';
const width = Number(process.argv[5] || 1440), height = Number(process.argv[6] || 900);
const dark = process.argv[7] === 'dark';
fs.mkdirSync(outPrefix.replace(/[\\/][^\\/]+$/, ''), { recursive: true });
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width, height, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
if (dark) await page.evaluateOnNewDocument(() => localStorage.setItem('k-circus:theme', 'dark'));
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise((r) => setTimeout(r, 500));
let i = 0;
for (const sel of selectors) {
  await page.evaluate((s) => {
    const el = s === 'body' ? document.body : document.querySelector(s);
    if (el) el.scrollIntoView({ block: s === 'body' ? 'start' : 'start' });
  }, sel);
  await new Promise((r) => setTimeout(r, 1100));
  const path = `${outPrefix}-${i}.png`;
  await page.screenshot({ path });
  console.log(sel, '->', path);
  i++;
}
const pending = await page.evaluate(() => Array.from(document.images).filter((im) => !im.complete || im.naturalWidth === 0).map((im) => im.getAttribute('src')).slice(0, 10));
console.log('pending/broken images:', pending);
await browser.close();
