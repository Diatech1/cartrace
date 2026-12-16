import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';

const b64 = (p) => readFileSync(p).toString('base64');
const sora = b64('node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2');
const inter = b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const mono = b64('node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2');

const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:'Sora';src:url(data:font/woff2;base64,${sora}) format('woff2');font-weight:100 800;font-display:block}
@font-face{font-family:'Inter';src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900;font-display:block}
@font-face{font-family:'JetBrains Mono';src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:100 800;font-display:block}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:'Inter',sans-serif;background:#0A1A2F;color:#F2F8FB;position:relative}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(242,248,251,.13) 1px,transparent 1px);background-size:24px 24px;mask-image:linear-gradient(110deg,transparent 8%,black 55%,black 100%)}
.glow{position:absolute;right:-140px;top:-120px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(10,116,196,.5),transparent 62%);filter:blur(10px)}
.glow2{position:absolute;left:-180px;bottom:-220px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(96,193,229,.16),transparent 65%)}
.wrap{position:relative;display:grid;grid-template-columns:1.08fr .92fr;gap:44px;height:100%;padding:56px 64px;align-items:center}
.brand{display:flex;align-items:center;gap:14px}
.brand span{font-family:'Sora',sans-serif;font-weight:600;font-size:32px;letter-spacing:-.02em}
.eyebrow{margin-top:44px;font-size:14px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#60C1E5}
h1{margin-top:16px;font-family:'Sora',sans-serif;font-weight:600;font-size:64px;line-height:1.04;letter-spacing:-.035em}
h1 em{font-style:normal;color:#60C1E5}
p.sub{margin-top:22px;max-width:520px;font-size:19px;line-height:1.55;color:#9DB2CC}
.meta{margin-top:34px;display:flex;gap:10px;align-items:center}
.pill{font-size:13px;font-weight:600;color:#F2F8FB;border:1px solid rgba(242,248,251,.16);background:rgba(255,255,255,.04);border-radius:999px;padding:9px 16px}
.pill b{color:#60C1E5;font-weight:600}
.card{background:#12263F;border:1px solid rgba(255,255,255,.1);border-radius:28px;padding:30px 30px 26px;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);transform:rotate(-1.2deg)}
.card .top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.card .k{font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#9DB2CC}
.card h2{margin-top:8px;font-family:'Sora',sans-serif;font-weight:600;font-size:30px;letter-spacing:-.02em}
.card .sb{margin-top:5px;font-size:14px;color:#9DB2CC}
.badge{font-size:12px;font-weight:600;color:#FCD34D;background:rgba(252,211,77,.12);border:1px solid rgba(252,211,77,.28);border-radius:999px;padding:6px 12px;white-space:nowrap}
.vin{margin-top:20px;background:rgba(255,255,255,.05);border-radius:14px;padding:14px 18px;font-family:'JetBrains Mono',monospace;font-size:19px;letter-spacing:.08em;color:rgba(242,248,251,.92)}
.grid{margin-top:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.cell{background:rgba(255,255,255,.05);border-radius:14px;padding:13px 14px}
.cell small{display:block;font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#9DB2CC}
.cell strong{display:block;margin-top:5px;font-size:15px;font-weight:600}
.row{margin-top:10px;display:flex;justify-content:space-between;align-items:center;border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:11px 14px;font-size:14px}
.row span:first-child{color:rgba(242,248,251,.9)}
.row span:last-child{font-size:12px;font-weight:600;color:#60C1E5}
.row.warn span:last-child{color:#FCD34D}
.foot{margin-top:14px;font-size:11px;color:#9DB2CC;line-height:1.5}
</style></head><body>
<div class="dots"></div><div class="glow"></div><div class="glow2"></div>
<div class="wrap">
  <div>
    <div class="brand">
      <svg width="52" height="52" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#F2F8FB" fill-opacity=".08"/><rect x=".5" y=".5" width="39" height="39" rx="10.5" fill="none" stroke="rgba(242,248,251,.18)"/><path d="M8 26c5-1.5 6.5-9 11.5-10.5S26 18 33 16" fill="none" stroke="#60C1E5" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><circle cx="20" cy="15" r="3.6" fill="#60C1E5"/><path d="M13 30h14" stroke="#F2F8FB" stroke-width="2.6" stroke-linecap="round"/></svg>
      <span>CarTrace</span>
    </div>
    <div class="eyebrow">Vérification VIN · Sénégal</div>
    <h1>Un VIN. <em>Toute l'histoire</em> du véhicule.</h1>
    <p class="sub">Identité constructeur, historique, kilométrage, import et gage — avant d'acheter au Sénégal.</p>
    <div class="meta">
      <div class="pill"><b>Gratuit</b> · décodage constructeur</div>
      <div class="pill">Source : NHTSA vPIC</div>
    </div>
  </div>
  <div class="card">
    <div class="top">
      <div>
        <div class="k">Rapport véhicule</div>
        <h2>2018 Toyota Corolla</h2>
        <div class="sb">ZRE172L · Berline · 4 cyl. 1,8 L</div>
      </div>
      <div class="badge">Démo</div>
    </div>
    <div class="vin">2T1BURHE0JC123456</div>
    <div class="grid">
      <div class="cell"><small>Énergie</small><strong>Essence</strong></div>
      <div class="cell"><small>Puissance</small><strong>132 ch</strong></div>
      <div class="cell"><small>Origine</small><strong>Canada</strong></div>
    </div>
    <div class="row"><span>Historique sinistres</span><span>✓ Aucun signalement</span></div>
    <div class="row warn"><span>Kilométrage</span><span>⚠ Écart relevé · 112 400 km</span></div>
    <div class="row"><span>Import &amp; douane</span><span>✓ Import déclaré · États-Unis</span></div>
    <div class="foot">Données constructeur : NHTSA vPIC. Contrôles et score simulés — marqués « Démo ».</div>
  </div>
</div>
</body></html>`;

const executablePath = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => {
  try { readFileSync(p, { flag: 'r' }).length; return true; } catch { return false; }
});
const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(250);
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
console.log('og-image.png written');
