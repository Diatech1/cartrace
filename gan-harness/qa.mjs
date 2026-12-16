import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:5173';
const OUT = 'gan-harness/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});

const report = { consoleErrors: [], checks: {}, viewports: {} };

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 450));
  });
}

async function attachConsole(page, tag) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') report.consoleErrors.push(tag + ': ' + msg.text());
  });
  page.on('pageerror', (err) => report.consoleErrors.push(tag + ' pageerror: ' + err.message));
}

// 1. Landing page across viewports
for (const vp of [
  { name: 'mobile', width: 390, height: 844, mobile: true },
  { name: 'tablet', width: 768, height: 1024, mobile: false },
  { name: 'desktop', width: 1440, height: 1000, mobile: false },
]) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.mobile,
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await attachConsole(page, 'home-' + vp.name);
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await autoScroll(page);
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' '),
    sections: document.querySelectorAll('section').length,
    title: document.title,
  }));
  report.viewports[vp.name] = metrics;
  await page.screenshot({ path: OUT + '/home-' + vp.name + '.png', fullPage: vp.name !== 'tablet' });
  if (vp.mobile) {
    await page.screenshot({ path: OUT + '/home-mobile-hero.png' });
  }
  if (vp.name === 'desktop') {
    for (const sel of ['comment', 'verifications', 'apercu', 'senegal', 'tarifs', 'temoignages', 'faq']) {
      await page.locator('#' + sel).screenshot({ path: OUT + '/section-' + sel + '.png' });
    }
    await page.locator('footer').screenshot({ path: OUT + '/section-footer.png' });
  }
  await ctx.close();
}

// 2. Report demo page + mobile report
for (const vp of [
  { name: 'mobile', width: 390, height: 844, mobile: true },
  { name: 'desktop', width: 1440, height: 1100, mobile: false },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await attachConsole(page, 'report-' + vp.name);
  await page.goto(BASE + '/rapport/1HGCM82633A004352?demo=1', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await autoScroll(page);
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    h1: document.querySelector('h1')?.innerText,
    title: document.title,
  }));
  report.viewports['report-' + vp.name] = metrics;
  await page.screenshot({ path: OUT + '/report-' + vp.name + (vp.mobile ? '-full' : '') + '.png', fullPage: vp.mobile });
  await ctx.close();
}

// 3. Interactive checks on desktop
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  await attachConsole(page, 'interactive');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });

  // invalid VIN
  await page.getByRole('textbox', { name: 'Numéro de châssis (VIN)' }).fill('ABC123');
  await page.getByRole('button', { name: /Vérifier le VIN/i }).click();
  report.checks.invalidVinAlert = await page.getByRole('alert').innerText();
  report.checks.invalidVinAriaInvalid = await page.getByRole('textbox', { name: 'Numéro de châssis (VIN)' }).getAttribute('aria-invalid');

  // valid VIN -> live decode
  await page.getByRole('textbox', { name: 'Numéro de châssis (VIN)' }).fill('2t1burhe0jc123456');
  await page.getByRole('button', { name: /Vérifier le VIN/i }).click();
  await page.waitForURL('**/rapport/2T1BURHE0JC123456');
  await page.getByRole('heading', { level: 1 }).waitFor({ timeout: 20000 });
  report.checks.liveH1 = await page.locator('h1').innerText();
  report.checks.liveSourceChip = await page.locator('main').getByText('Décodage constructeur · NHTSA vPIC').count();
  report.checks.liveTitle = await page.title();
  await page.screenshot({ path: OUT + '/report-live-desktop.png', fullPage: true });

  // FAQ accordion
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const faqBtn = page.locator('#faq-button-1');
  const before = await faqBtn.getAttribute('aria-expanded');
  await faqBtn.scrollIntoViewIfNeeded();
  await faqBtn.click();
  const after = await faqBtn.getAttribute('aria-expanded');
  const panelVisible = await page.locator('#faq-panel-1').isVisible();
  report.checks.faq = { before, after, panelVisible };

  // hash nav scroll
  await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Tarifs' }).click();
  await page.waitForTimeout(900);
  report.checks.hashNav = await page.evaluate(() => ({ hash: location.hash, tarifsTop: Math.round(document.getElementById('tarifs').getBoundingClientRect().top) }));

  // pricing demo note
  await page.getByRole('button', { name: 'Commander le rapport' }).click();
  report.checks.pricingNote = await page.getByRole('status').innerText();

  await ctx.close();
}

// 4. Mobile menu interaction + overflow check on all sections
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await attachConsole(page, 'mobile-interactive');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const menuButton = page.getByRole('button', { name: 'Ouvrir le menu' });
  await menuButton.click();
  report.checks.mobileMenu = {
    expanded: await page.getByRole('button', { name: 'Fermer le menu' }).getAttribute('aria-expanded'),
    items: await page.locator('#mobile-nav a').count(),
  };
  await page.screenshot({ path: OUT + '/home-mobile-menu.png' });
  await page.locator('#mobile-nav').getByRole('link', { name: 'Tarifs' }).click();
  await page.waitForTimeout(700);
  report.checks.mobileMenuAfterNav = {
    menuGone: (await page.locator('#mobile-nav').count()) === 0,
    hash: await page.evaluate(() => location.hash),
  };

  // invalid VIN route
  await page.goto(BASE + '/rapport/ABC', { waitUntil: 'networkidle' });
  report.checks.invalidRouteH1 = await page.locator('h1').innerText();
  await page.screenshot({ path: OUT + '/report-invalid-mobile.png' });
  await ctx.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
