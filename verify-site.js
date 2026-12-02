const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const errors = [];
  const page = await browser.newPage();
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle0' });
  await new Promise(resolve => setTimeout(resolve, 1100));
  await page.screenshot({ path: path.join(process.cwd(), 'site-desktop.png'), fullPage: false });

  const initial = await page.evaluate(() => ({
    title: document.title,
    newCards: document.querySelectorAll('#newRail .product-card').length,
    classicCards: document.querySelectorAll('#classicGrid .product-card').length,
    loaded: document.body.classList.contains('loaded'),
    heroImageLoaded: document.querySelector('.hero img').complete && document.querySelector('.hero img').naturalWidth > 0
  }));

  await page.click('#newRail .product-card');
  await page.waitForSelector('#productDialog[open]');
  const dialog = await page.evaluate(() => ({
    open: document.querySelector('#productDialog').open,
    name: document.querySelector('#dialogName').textContent,
    sizes: document.querySelectorAll('#dialogSizes button').length
  }));
  await page.click('.dialog-close');

  await page.click('[data-filter="dark"]');
  const visibleDark = await page.evaluate(() => [...document.querySelectorAll('#classicGrid .product-card')].filter(card => getComputedStyle(card).display !== 'none').length);

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(resolve => setTimeout(resolve, 1100));
  await page.screenshot({ path: path.join(process.cwd(), 'site-mobile.png'), fullPage: false });
  await page.click('.menu-button');
  const mobileMenu = await page.evaluate(() => ({
    open: document.body.classList.contains('menu-open'),
    expanded: document.querySelector('.menu-button').getAttribute('aria-expanded')
  }));

  console.log(JSON.stringify({ initial, dialog, visibleDark, mobileMenu, errors }, null, 2));
  await browser.close();
  if (errors.length) process.exitCode = 1;
})();
