import puppeteer from 'puppeteer-core';

const BASE = process.argv[2] || 'http://127.0.0.1:5175';
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
  defaultViewport: { width: 1440, height: 900 },
});
const results = [];
const check = (name, ok, extra = '') => {
  results.push({ name, ok: !!ok, extra });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function newPage(width = 1440, height = 900) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.errors = errors;
  return page;
}
const text = (page, sel) => page.$eval(sel, (el) => el.textContent.replace(/\s+/g, ' ').trim()).catch(() => null);
const count = (page, sel) => page.$$eval(sel, (els) => els.length).catch(() => 0);

/* ---------- 1. Theme toggle ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle2' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle2' });
  const initial = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('theme: light by default', initial === 'light', `data-theme=${initial}`);
  await page.click('.site-header__theme');
  await sleep(150);
  const dark = await page.evaluate(() => ({ attr: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('k-circus:theme'), bg: getComputedStyle(document.body).backgroundColor }));
  check('theme: toggle switches to dark', dark.attr === 'dark' && dark.stored === 'dark', JSON.stringify(dark));
  await page.reload({ waitUntil: 'networkidle2' });
  const persists = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('theme: dark persists after reload', persists === 'dark');
  await page.click('.site-header__theme');
  await sleep(150);
  const light = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  check('theme: toggle back to light', light === 'light');
  await page.close();
}

/* ---------- 2. Header dropdown + navigation ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle2' });
  const btn = await page.$('.nav-dropdown__toggle');
  await btn.click();
  await sleep(200);
  const open = await page.evaluate(() => ({ expanded: document.querySelector('.nav-dropdown__toggle').getAttribute('aria-expanded'), panel: !!document.querySelector('#about-menu') }));
  check('dropdown: opens on click', open.expanded === 'true' && open.panel, JSON.stringify(open));
  await page.keyboard.press('Escape');
  await sleep(150);
  const closed = await page.evaluate(() => ({ expanded: document.querySelector('.nav-dropdown__toggle').getAttribute('aria-expanded'), panel: !!document.querySelector('#about-menu') }));
  check('dropdown: closes on Escape', closed.expanded === 'false' && !closed.panel, JSON.stringify(closed));
  await btn.click();
  await sleep(150);
  await page.click('#about-menu a[href="/history"]');
  await sleep(400);
  check('dropdown: link navigates', page.url().endsWith('/history'), page.url());
  await page.close();
}

/* ---------- 3. Mobile menu ---------- */
{
  const page = await newPage(375, 812);
  await page.goto(BASE + '/', { waitUntil: 'networkidle2' });
  await page.click('.site-header__burger');
  await sleep(250);
  const opened = await page.evaluate(() => ({ expanded: document.querySelector('.site-header__burger').getAttribute('aria-expanded'), menu: !!document.querySelector('#mobile-menu') }));
  check('mobile: menu opens', opened.expanded === 'true' && opened.menu, JSON.stringify(opened));
  await page.click('#mobile-menu a[href="/afisha"].mobile-menu__primary');
  await sleep(500);
  const after = await page.evaluate(() => ({ path: location.pathname, menu: !!document.querySelector('#mobile-menu') }));
  check('mobile: menu link navigates and closes', after.path === '/afisha' && !after.menu, JSON.stringify(after));
  await page.close();
}

/* ---------- 4. Afisha filters ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/afisha', { waitUntil: 'networkidle2' });
  const totalGroups = await count(page, '.afisha-group');
  const totalRows = await count(page, '.event-row');
  check('afisha: renders full schedule', totalRows === 79, `rows=${totalRows} groups=${totalGroups}`);
  // month: Январь 2027
  const monthBtns = await page.$$('.afisha-filters .segmented__btn');
  await monthBtns[2].click();
  await sleep(250);
  const jan = await page.evaluate(() => ({ rows: document.querySelectorAll('.event-row').length, pressed: document.querySelectorAll('.afisha-filters .segmented__btn')[2].getAttribute('aria-pressed') }));
  check('afisha: month filter works', jan.pressed === 'true' && jan.rows === 38, JSON.stringify(jan));
  // date chip
  await page.click('.date-chip');
  await sleep(250);
  const oneDate = await count(page, '.afisha-group');
  check('afisha: date chip narrows to a single day', oneDate === 1, `groups=${oneDate}`);
  // reset via chip toggle
  await page.click('.date-chip');
  await sleep(200);
  // venue select
  await page.select('#afisha-venue', 'theatre');
  await sleep(250);
  const venueRows = await count(page, '.event-row');
  check('afisha: venue filter works', venueRows > 0 && venueRows < 38, `rows=${venueRows}`);
  // search
  await page.select('#afisha-venue', 'all');
  await page.type('#afisha-search', 'кот');
  await sleep(300);
  const searchRows = await count(page, '.event-row');
  check('afisha: search works', searchRows > 0 && searchRows < 38, `rows=${searchRows}`);
  // empty state
  await page.click('.input-wrap__clear');
  await page.type('#afisha-search', 'несуществующийспектакль');
  await sleep(300);
  const empty = await text(page, '.empty-state .h3');
  check('afisha: empty state shown', !!empty, empty || '');
  await page.click('.empty-state .btn');
  await sleep(300);
  const resetRows = await count(page, '.event-row');
  check('afisha: reset restores all events', resetRows === 79, `rows=${resetRows}`);
  await page.close();
}

/* ---------- 5. FAQ accordion ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/faq', { waitUntil: 'networkidle2' });
  const triggers = await page.$$('.accordion__trigger');
  const before = await page.evaluate(() => document.querySelectorAll('.accordion__trigger')[1].getAttribute('aria-expanded'));
  await triggers[1].click();
  await sleep(200);
  const after = await page.evaluate(() => {
    const b = document.querySelectorAll('.accordion__trigger')[1];
    const panel = document.getElementById(b.getAttribute('aria-controls'));
    return { expanded: b.getAttribute('aria-expanded'), hidden: panel.hasAttribute('hidden'), text: panel.textContent.trim().length };
  });
  check('faq: accordion expands', before === 'false' && after.expanded === 'true' && !after.hidden && after.text > 20, JSON.stringify(after));
  await page.close();
}

/* ---------- 6. Show page gallery lightbox ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/shows/koty-chempiony', { waitUntil: 'networkidle2' });
  const dateRows = await count(page, '.date-row');
  check('show: dates list rendered', dateRows >= 5, `rows=${dateRows}`);
  const photos = await count(page, '.gallery-grid__item');
  check('show: gallery preview limited to 8', photos === 8, `photos=${photos}`);
  await page.click('.gallery-grid__item');
  await sleep(300);
  const lb = await page.evaluate(() => ({ dialog: !!document.querySelector('.lightbox'), counter: document.querySelector('.lightbox__counter')?.textContent?.trim(), focused: document.activeElement?.className || '' }));
  check('show: lightbox opens', lb.dialog && lb.counter === '1 / 34', JSON.stringify(lb));
  await page.keyboard.press('ArrowRight');
  await sleep(200);
  const lb2 = await text(page, '.lightbox__counter');
  check('show: lightbox arrow navigation', lb2 === '2 / 34', lb2 || '');
  await page.keyboard.press('Escape');
  await sleep(250);
  const lbClosed = await count(page, '.lightbox');
  check('show: lightbox closes on Escape', lbClosed === 0);
  // expand gallery
  await page.click('.gallery-more .btn');
  await sleep(200);
  const allPhotos = await count(page, '.gallery-grid__item');
  check('show: show-all gallery expands', allPhotos === 34, `photos=${allPhotos}`);
  await page.close();
}

/* ---------- 7. Shop -> cart -> checkout ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/shop', { waitUntil: 'networkidle2' });
  await page.evaluate(() => localStorage.removeItem('k-circus:cart'));
  await page.reload({ waitUntil: 'networkidle2' });
  const products = await count(page, '.product-card');
  check('shop: product grid rendered', products === 14, `cards=${products}`);
  await page.click('.product-card .btn--primary');
  await sleep(300);
  const state = await page.evaluate(() => ({ toast: document.querySelector('.toast')?.textContent || '', badge: document.querySelector('.cart-badge')?.textContent || '', stored: localStorage.getItem('k-circus:cart') }));
  check('shop: add to cart shows toast + badge', state.toast.includes('в корзине') && state.badge === '1' && state.stored.includes('"qty":1'), JSON.stringify(state));
  await page.goto(BASE + '/cart', { waitUntil: 'networkidle2' });
  const cart1 = await page.evaluate(() => ({ items: document.querySelectorAll('.cart-item').length, total: document.querySelector('.cart-summary__grand dd')?.textContent?.trim() }));
  check('cart: item persisted and total shown', cart1.items === 1 && cart1.total?.includes('700'), JSON.stringify(cart1));
  await page.click('.qty__btn:last-child');
  await sleep(200);
  const cart2 = await page.evaluate(() => ({ qty: document.querySelector('.qty__value')?.textContent?.trim(), total: document.querySelector('.cart-summary__grand dd')?.textContent?.trim() }));
  check('cart: quantity stepper updates total', cart2.qty === '2' && cart2.total?.includes('1'), JSON.stringify(cart2));
  // validation
  await page.click('.cart-summary button[type="submit"]');
  await sleep(200);
  const errs = await count(page, '.cart-summary .field__error');
  check('cart: empty checkout shows validation errors', errs === 2, `errors=${errs}`);
  await page.type('#cart-fio', 'Анна Иванова');
  await page.type('#cart-phone', '+7 999 123-45-67');
  await page.click('.cart-summary button[type="submit"]');
  await sleep(1200);
  const success = await page.evaluate(() => ({ heading: document.querySelector('.cart-success h2')?.textContent || '', badge: document.querySelector('.cart-badge')?.textContent || '', stored: localStorage.getItem('k-circus:cart') }));
  check('cart: checkout success clears cart', success.heading === 'Заказ оформлен' && !success.badge && success.stored === '[]', JSON.stringify(success));
  await page.close();
}

/* ---------- 8. Feedback form ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/feedback', { waitUntil: 'networkidle2' });
  await page.click('.feedback-form button[type="submit"]');
  await sleep(200);
  const errs = await count(page, '.feedback-form .field__error');
  check('feedback: empty submit shows errors', errs === 2, `errors=${errs}`);
  await page.type('#fb-email', 'bad-email');
  await page.type('#fb-message', 'Здравствуйте! Хочу узнать о билетах.');
  await page.click('.feedback-form button[type="submit"]');
  await sleep(200);
  const emailErr = await text(page, '#fb-email-error');
  check('feedback: invalid email rejected', !!emailErr && emailErr.includes('Почта') === false && emailErr.length > 5, emailErr || '');
  await page.click('#fb-email', { clickCount: 3 });
  await page.type('#fb-email', 'anna@example.ru');
  await page.click('.feedback-form button[type="submit"]');
  await sleep(1100);
  const sent = await text(page, '.feedback-success h2');
  check('feedback: valid submit reaches success state', sent === 'Письмо готово к отправке', sent || '');
  await page.close();
}

/* ---------- 9. OVZ mode ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle2' });
  await page.evaluate(() => localStorage.removeItem('k-circus:ovz'));
  await page.reload({ waitUntil: 'networkidle2' });
  await page.click('.site-header__eye');
  await sleep(350);
  const ovz = await page.evaluate(() => ({ panel: !!document.querySelector('.ovz-panel'), attr: document.documentElement.getAttribute('data-ovz'), scale: document.documentElement.style.getPropertyValue('--ovz-scale') }));
  check('ovz: opens panel and enables white mode', ovz.panel && ovz.attr === 'white' && ovz.scale === '1', JSON.stringify(ovz));
  const plusBtn = (await page.$$('.ovz-fontsize .btn'))[1];
  await plusBtn.click();
  await sleep(150);
  const scale2 = await page.evaluate(() => document.documentElement.style.getPropertyValue('--ovz-scale'));
  check('ovz: font size increases', scale2 === '1.15', scale2);
  const themeBtns = await page.$$('.ovz-panel .segmented--wrap');
  const blackBtn = (await themeBtns[0].$$('.segmented__btn'))[1];
  await blackBtn.click();
  await sleep(150);
  const attr2 = await page.evaluate(() => document.documentElement.getAttribute('data-ovz'));
  check('ovz: black theme applies', attr2 === 'black', attr2 || '');
  const imgHideBtn = (await themeBtns[1].$$('.segmented__btn'))[2];
  await imgHideBtn.click();
  await sleep(150);
  const imgHidden = await page.evaluate(() => { const im = document.querySelector('main img'); return im ? getComputedStyle(im).display : 'none'; });
  check('ovz: images can be hidden', imgHidden === 'none', imgHidden);
  await page.click('.ovz-panel__foot .btn--primary');
  await sleep(300);
  const afterExit = await page.evaluate(() => ({ attr: document.documentElement.getAttribute('data-ovz'), panel: !!document.querySelector('.ovz-panel'), ribbon: !!document.querySelector('.ovz-ribbon') }));
  check('ovz: exit removes mode', !afterExit.attr && !afterExit.panel && !afterExit.ribbon, JSON.stringify(afterExit));
  await page.close();
}

/* ---------- 10. Documents search ---------- */
{
  const page = await newPage();
  await page.goto(BASE + '/documents', { waitUntil: 'networkidle2' });
  const allDocs = await count(page, '.doc-row');
  check('documents: all 48 rendered', allDocs === 48, `docs=${allDocs}`);
  await page.type('#docs-search', 'устав');
  await sleep(250);
  const found = await count(page, '.doc-row');
  check('documents: search narrows list', found === 1, `docs=${found}`);
  await page.click('.input-wrap__clear');
  await sleep(150);
  const chipBtns = await page.$$('.docs-toolbar .chip');
  await chipBtns[2].click(); // Билеты, услуги и льготы
  await sleep(250);
  const groupDocs = await count(page, '.doc-row');
  const groups = await count(page, '.docs-group');
  check('documents: group filter works', groupDocs === 7 && groups === 1, `docs=${groupDocs} groups=${groups}`);
  await page.close();
}

/* ---------- 11. Legacy URL redirects ---------- */
{
  const page = await newPage();
  const cases = [
    ['/shows/view/48051', '/shows/rozhdestvenskaya-istoriya'],
    ['/content/articles_view/91', '/events/91'],
    ['/content/page/6-istoriya', '/history'],
    ['/content/module/4-spektakli', '/shows'],
    ['/shop/cart/', '/cart'],
  ];
  for (const [from, to] of cases) {
    await page.goto(BASE + from, { waitUntil: 'networkidle2' });
    await sleep(200);
    const path = await page.evaluate(() => location.pathname);
    check(`redirect: ${from} -> ${to}`, path === to, path);
  }
  await page.close();
}

const failed = results.filter((r) => !r.ok);
console.log(`\n==== ${results.length - failed.length}/${results.length} checks passed ====`);
if (failed.length) console.log('FAILED:\n' + failed.map((f) => ` - ${f.name} ${f.extra}`).join('\n'));
await browser.close();
process.exit(failed.length ? 1 : 0);
