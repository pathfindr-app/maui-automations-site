import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'scratch_blender', 'chaos_cards')

const CARDS = [
  { id: 'email', label: 'Email', sub: '47 unread', icon: 'M4 6h16v12H4z M4 7l8 6 8-6' },
  { id: 'website', label: 'Website', sub: 'Update hours', icon: 'M3 5h18v14H3z M3 9h18' },
  { id: 'webmaster', label: 'Webmaster', sub: 'Waiting…', icon: 'M12 6v6l4 2 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z' },
  { id: 'payments', label: 'Payments', sub: 'Square / Stripe', icon: 'M3 7h18v10H3z M3 11h18' },
  { id: 'finances', label: 'Finances', sub: 'P&L + Square', icon: 'M3 7h18v10H3z M3 11h18 M12 14h4' },
  { id: 'socials', label: 'Socials', sub: 'Post overdue', icon: 'M4 8h16v11H4z M9 5h6l1 3H8z' },
  { id: 'marketing', label: 'Marketing', sub: 'Ad spend?', icon: 'M4 18l5-6 4 3 7-8 M16 7h4v4' },
  { id: 'taxes', label: 'Taxes', sub: 'Receipts', icon: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3z M9 8h6 M9 12h6' },
  { id: 'schedule', label: 'Schedule', sub: 'Call-off!', icon: 'M4 6h16v14H4z M8 3v4 M16 3v4 M4 10h16' },
  { id: 'inventory', label: 'Inventory', sub: 'Low stock', icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z M12 12l8-4.5 M12 12v9 M12 12L4 7.5' },
]

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true })
  await fs.mkdir(OUT_DIR, { recursive: true })

  let browser
  try {
    browser = await chromium.launch({ headless: true })
  } catch {
    browser = await chromium.launch({ headless: true, channel: 'chrome' })
  }

  const context = await browser.newContext({ viewport: { width: 520, height: 220 }, deviceScaleFactor: 2 })
  const page = await context.newPage()

  for (const card of CARDS) {
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 520px; height: 220px;
    background: #17161a;
    color: #f4efe6;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    display: flex; align-items: center; gap: 28px;
    padding: 28px 34px;
    border: 3px solid rgba(244, 239, 230, 0.14);
  }
  .icon-wrap {
    width: 96px; height: 96px; border-radius: 26px;
    background: rgba(217, 119, 87, 0.16);
    border: 2px solid rgba(217, 119, 87, 0.45);
    display: grid; place-items: center; flex-shrink: 0;
    color: #e89578;
  }
  strong { display: block; font-size: 40px; font-weight: 700; letter-spacing: -0.03em; color: #f7f2e9; }
  small { display: block; margin-top: 8px; font-size: 24px; font-weight: 500; color: rgba(244, 239, 230, 0.58); }
</style>
</head>
<body>
  <div class="icon-wrap">
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="${card.icon}" />
    </svg>
  </div>
  <div>
    <strong>${card.label}</strong>
    <small>${card.sub}</small>
  </div>
</body>
</html>`
    await page.setContent(html, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: path.join(OUT_DIR, `${card.id}.png`) })
  }

  // Also render Central Chat Hub face texture
  const hubHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 960px; height: 220px;
    background: linear-gradient(135deg, #1b1a1e, #121316);
    color: #f4efe6;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 46px;
    border: 3px solid rgba(201, 166, 107, 0.48);
  }
  .left { display: flex; align-items: center; gap: 26px; }
  .dot { width: 24px; height: 24px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 22px #4ade80; }
  strong { display: block; font-size: 38px; font-weight: 600; letter-spacing: -0.025em; }
  small { display: block; margin-top: 6px; font-size: 22px; color: #d4b078; letter-spacing: 0.06em; text-transform: uppercase; }
  .pill { width: 76px; height: 76px; border-radius: 50%; background: #f4efe6; color: #09090b; font-size: 38px; font-weight: 800; display: grid; place-items: center; }
</style>
</head>
<body>
  <div class="left">
    <span class="dot"></span>
    <div>
      <small>Stay Automatic · One Chat</small>
      <strong>Say what you need. Done.</strong>
    </div>
  </div>
  <div class="pill">↑</div>
</body>
</html>`
  await page.setViewportSize({ width: 960, height: 220 })
  await page.setContent(hubHtml, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(OUT_DIR, 'central_hub.png') })

  // Render crisp 3D Productivity Graph backdrop plate
  const prodHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@600&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 640px; height: 340px;
    background: #141519;
    color: #f4f2ec;
    font-family: "Space Grotesk", sans-serif;
    padding: 24px 28px;
    border: 3px solid rgba(255,255,255,0.16);
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .top { display: flex; justify-content: space-between; align-items: baseline; }
  .lbl { font-family: "IBM Plex Mono", monospace; font-size: 20px; letter-spacing: 0.14em; color: rgba(244,242,236,0.78); }
  .sub { font-family: "IBM Plex Mono", monospace; font-size: 16px; color: rgba(244,242,236,0.42); }
  .grid { flex: 1; margin-top: 18px; display: flex; flex-direction: column; justify-content: space-between; }
  .line { width: 100%; height: 1.5px; background: rgba(255,255,255,0.09); }
</style>
</head>
<body>
  <div class="top">
    <span class="lbl">PRODUCTIVITY</span>
    <span class="sub">DAILY OUTPUT</span>
  </div>
  <div class="grid">
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
  </div>
</body>
</html>`
  await page.setViewportSize({ width: 640, height: 340 })
  await page.setContent(prodHtml, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(OUT_DIR, 'productivity_panel.png') })

  await browser.close()
  console.log('Done rendering Chaos->Order 3D card textures:', OUT_DIR)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
