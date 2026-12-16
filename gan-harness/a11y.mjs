import { chromium } from 'playwright-core';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const BASE = 'http://localhost:5173';

const executablePath = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => {
  try { require('node:fs').readFileSync(p); return true; } catch { return false; }
});

const browser = await chromium.launch({ executablePath, headless: true });
const report = {};

async function audit(name, url, { width = 1440, height = 1000, mobile = false, before, blockApi = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: mobile });
  const page = await ctx.newPage();
  if (blockApi) await page.route('**/vpic.nhtsa.dot.gov/**', (route) => route.abort());
  await page.goto(BASE + url, { waitUntil: 'networkidle' });
  if (before) await before(page);
  // Reveal any scroll-triggered content so contrast checks cover every section.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  });
  await page.addScriptTag({ path: axePath });
  const result = await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
    });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target.join(' '), summary: (n.failureSummary || '').split('\n').slice(1, 3).join(' | ') })),
      })),
      passes: r.passes.length,
      incomplete: r.incomplete.flatMap((v) =>
        v.id === 'color-contrast'
          ? v.nodes.map((n) => ({
              target: n.target.join(' '),
              html: (n.html || '').slice(0, 110),
              summary: (n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 160),
            }))
          : [v.id],
      ),
    };
  });
  report[name] = result;
  await ctx.close();
}

await audit('home-desktop', '/');
await audit('home-mobile', '/', { width: 390, height: 844, mobile: true, before: (page) => page.getByRole('button', { name: 'Ouvrir le menu' }).click() });
await audit('report-demo', '/rapport/1HGCM82633A004352?demo=1');
await audit('report-invalid', '/rapport/ABC');
await audit('report-error', '/rapport/1HGCM82633A004352', { blockApi: true, before: (page) => page.getByRole('heading', { name: 'Décodage impossible' }).waitFor({ timeout: 15000 }) });

await browser.close();
console.log(JSON.stringify(report, null, 1));
