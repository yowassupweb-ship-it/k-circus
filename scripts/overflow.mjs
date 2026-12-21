import puppeteer from 'puppeteer-core';
const url = process.argv[2];
const width = Number(process.argv[3] || 320), height = Number(process.argv[4] || 720);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'], defaultViewport: { width, height } });
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise((r) => setTimeout(r, 600));
const res = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right > vw + 0.5 || r.left < -0.5) {
      const style = getComputedStyle(el);
      // skip elements inside a clipping/scroll container
      let clipped = false, p = el.parentElement;
      while (p) { const ps = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(ps.overflowX + ps.overflow)) { const pr = p.getBoundingClientRect(); if (pr.right <= vw + 0.5 && pr.left >= -0.5) { clipped = true; break; } } p = p.parentElement; }
      if (clipped) continue;
      bad.push({ tag: el.tagName.toLowerCase(), cls: (el.getAttribute('class') || '').slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), text: (el.textContent || '').trim().slice(0, 40) });
    }
  }
  return { vw, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 12) };
});
console.log(JSON.stringify(res, null, 2));
await browser.close();
