import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const axeSource = fs.readFileSync(axePath, 'utf8');

const BASE = process.argv[2] || 'http://127.0.0.1:5175';
const theme = process.argv[3] || 'light';
const routes = (process.argv[4] || '/,/afisha,/shows,/shows/koty-chempiony,/history,/troupe,/cats,/shop,/shop/22,/cart,/events,/events/91,/documents,/faq,/contacts,/feedback,/gastroli,/hall').split(',');

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
  defaultViewport: { width: 1440, height: 900 },
});
const page = await browser.newPage();
await page.evaluateOnNewDocument((t) => { try { localStorage.setItem('k-circus:theme', t); } catch {} }, theme);
let total = 0;
for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(async () => { await new Promise((res) => { let y = 0; const step = () => { y += 800; window.scrollTo(0, y); if (y < document.documentElement.scrollHeight) setTimeout(step, 30); else { window.scrollTo(0, 0); setTimeout(res, 200); } }; step(); }); });
  await page.evaluate(axeSource);
  const res = await page.evaluate(async () => {
    const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 3).map((n) => ({ target: n.target.join(' '), summary: (n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 170) })), count: v.nodes.length }));
  });
  total += res.length;
  console.log(`\n== ${route} [${theme}] — ${res.length} violation types`);
  for (const v of res) {
    console.log(`  [${v.impact}] ${v.id} ×${v.count}: ${v.help}`);
    for (const n of v.nodes) console.log(`      ${n.target} :: ${n.summary}`);
  }
}
console.log(`\nTOTAL violation types: ${total}`);
await browser.close();
