import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://127.0.0.1:5175';
const OUT = process.argv[3] || 'C:/Users/a.nikolyuk/AppData/Local/Temp/opencode/kukl/shots';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'], defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
await page.goto(BASE + '/', { waitUntil: 'networkidle2' });
await page.evaluate(() => { localStorage.removeItem('k-circus:ovz'); localStorage.setItem('k-circus:theme', 'light'); });
await page.reload({ waitUntil: 'networkidle2' });
await page.click('.site-header__eye');
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: `${OUT}/ovz-panel.png` });
// switch to black theme, close panel
const groups = await page.$$('.ovz-panel .segmented--wrap');
await (await groups[0].$$('.segmented__btn'))[1].click();
await new Promise((r) => setTimeout(r, 200));
await page.screenshot({ path: `${OUT}/ovz-panel-black.png` });
await page.click('.ovz-panel__head .icon-btn');
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: `${OUT}/ovz-black-page.png` });
// white theme + larger font
await page.click('.ovz-ribbon__btn');
await new Promise((r) => setTimeout(r, 400));
const g2 = await page.$$('.ovz-panel .segmented--wrap');
await (await g2[0].$$('.segmented__btn'))[0].click();
const plus = (await page.$$('.ovz-fontsize .btn'))[1];
await plus.click(); await plus.click();
await page.click('.ovz-panel__head .icon-btn');
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: `${OUT}/ovz-white-page.png` });
// reset ovz state for following runs
await page.evaluate(() => localStorage.removeItem('k-circus:ovz'));
await browser.close();
console.log('done');
