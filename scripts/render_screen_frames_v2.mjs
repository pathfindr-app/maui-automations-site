import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'scratch_blender', 'screen_frames_v2')
const TOTAL_FRAMES = 240 // 10.0 seconds @ 24fps

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true })
  await fs.mkdir(OUT_DIR, { recursive: true })

  let browser
  try {
    browser = await chromium.launch({ headless: true })
  } catch {
    browser = await chromium.launch({ headless: true, channel: 'chrome' })
  }

  // 3x Retina (1170 x 2532) for razor-sharp text inside 1080x1350 Cycles render
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
  })
  const page = await context.newPage()

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 390px;
    height: 844px;
    overflow: hidden;
    background: #0e1621;
    color: #f5f7fa;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Helvetica Neue", sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .tg-app {
    position: relative;
    width: 390px;
    height: 844px;
    display: grid;
    grid-template-rows: 102px 1fr 82px;
    background:
      radial-gradient(circle at 20% 25%, rgba(43, 82, 120, 0.16), transparent 52%),
      radial-gradient(circle at 82% 72%, rgba(34, 72, 98, 0.14), transparent 50%),
      #0e1621;
  }

  .status-bar {
    position: absolute;
    top: 16px;
    left: 26px;
    right: 26px;
    height: 22px;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
  }
  .signals {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 700;
  }
  .battery {
    width: 23px;
    height: 11px;
    border: 1.3px solid rgba(255, 255, 255, 0.72);
    border-radius: 3.5px;
    padding: 1.5px;
    display: flex;
  }
  .battery i {
    width: 86%;
    height: 100%;
    border-radius: 1.5px;
    background: #ffffff;
  }

  .tg-header {
    padding: 50px 14px 10px;
    background: rgba(23, 33, 43, 0.94);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    display: grid;
    grid-template-columns: 34px 1fr 36px;
    align-items: center;
    gap: 8px;
  }
  .tg-back {
    display: flex;
    align-items: center;
    color: #6ab2f2;
    font-size: 26px;
    line-height: 1;
    padding-left: 2px;
  }
  .tg-title { text-align: center; }
  .tg-title strong {
    display: block;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #ffffff;
  }
  .tg-title small {
    display: block;
    margin-top: 1px;
    font-size: 11.5px;
    color: #6ab2f2;
  }
  .tg-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(145deg, #2b6cb0, #1e4268);
    display: grid;
    place-items: center;
    font-size: 13px;
    font-weight: 700;
    color: #ffffff;
  }

  .tg-viewport {
    position: relative;
    overflow: hidden;
    padding: 12px 12px 0;
  }
  .tg-thread {
    display: flex;
    flex-direction: column;
    gap: 11px;
    will-change: transform;
  }
  .date-pill {
    align-self: center;
    padding: 4px 11px;
    border-radius: 999px;
    background: rgba(23, 33, 43, 0.78);
    font-size: 11.5px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.74);
  }

  .msg-group {
    display: flex;
    flex-direction: column;
    width: 314px;
    max-width: 88%;
    opacity: 0;
    transform: translateY(14px);
  }
  .msg-group.out { align-self: flex-end; width: 288px; }
  .msg-group.in { align-self: flex-start; }

  .bubble {
    width: 100%;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.24);
  }
  .out .bubble {
    background: #2b5278;
    border-bottom-right-radius: 5px;
  }
  .in .bubble {
    background: #182533;
    border-bottom-left-radius: 5px;
  }
  .bubble-text {
    padding: 10px 13px 9px;
    font-size: 13.8px;
    line-height: 1.4;
    color: #f5f7fa;
  }
  .bubble-text b { font-weight: 650; color: #ffffff; }
  .meta {
    float: right;
    margin-left: 10px;
    margin-top: 4px;
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.52);
  }
  .out .meta { color: rgba(190, 224, 255, 0.75); }

  /* Structured Square / Inventory Card inside Bubble */
  .report-box {
    margin: 7px 0 6px;
    padding: 9px 11px;
    border-radius: 10px;
    background: rgba(11, 18, 27, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .report-top {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    font-weight: 600;
    color: #7cc4fa;
    margin-bottom: 6px;
  }
  .report-top span:last-child { color: #6ee7b7; }
  .report-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding-bottom: 7px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }
  .report-grid strong { display: block; font-size: 17px; color: #ffffff; letter-spacing: -0.02em; }
  .report-grid small { display: block; font-size: 10.5px; color: rgba(255, 255, 255, 0.56); }
  .low-stock {
    margin-top: 7px;
    font-size: 12px;
    color: #fcd34d;
    line-height: 1.38;
  }

  /* Staff / Channel list inside Bubble */
  .info-list {
    margin: 7px 0 5px;
    display: grid;
    gap: 5px;
  }
  .info-row {
    padding: 7px 9px;
    border-radius: 8px;
    background: rgba(106, 178, 242, 0.09);
    border-left: 2.5px solid #6ab2f2;
    font-size: 12.6px;
    line-height: 1.35;
  }
  .info-row b { color: #ffffff; }

  /* Authentic Telegram Inline Buttons */
  .inline-kb {
    margin-top: 5px;
    display: grid;
    gap: 5px;
    width: 100%;
  }
  .kb-row { display: grid; gap: 5px; }
  .kb-row.cols-2 { grid-template-columns: 1fr 1fr; }
  .kb-btn {
    height: 36px;
    padding: 0 10px;
    border-radius: 10px;
    background: rgba(34, 49, 66, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12.4px;
    font-weight: 550;
    color: #e9f1f8;
  }
  .kb-btn.pressed {
    background: #316ea5;
    border-color: rgba(132, 198, 255, 0.55);
    color: #ffffff;
    transform: scale(0.97);
  }
  .kb-btn.done {
    background: rgba(46, 125, 92, 0.36);
    border-color: rgba(74, 222, 128, 0.45);
    color: #a7f3d0;
  }

  .tg-composer {
    padding: 10px 12px 26px;
    background: rgba(23, 33, 43, 0.96);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    display: grid;
    grid-template-columns: 30px 1fr 30px;
    align-items: center;
    gap: 10px;
  }
  .tg-icon { display: grid; place-items: center; color: #7c8d9e; }
  .tg-input {
    height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    background: #0e1621;
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #6c7c8c;
  }
  .home-bar {
    position: absolute;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
    width: 128px;
    height: 4.5px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.36);
  }
</style>
</head>
<body>
  <div class="tg-app">
    <div class="status-bar">
      <span>9:41</span>
      <div class="signals">
        <svg width="15" height="11" viewBox="0 0 14 10" fill="currentColor">
          <rect x="0" y="6.5" width="2.2" height="3.5" rx="0.6"/>
          <rect x="3.4" y="4.5" width="2.2" height="5.5" rx="0.6"/>
          <rect x="6.8" y="2.3" width="2.2" height="7.7" rx="0.6"/>
          <rect x="10.2" y="0" width="2.2" height="10" rx="0.6"/>
        </svg>
        <span>5G</span>
        <span class="battery"><i></i></span>
      </div>
    </div>

    <header class="tg-header">
      <div class="tg-back">‹</div>
      <div class="tg-title">
        <strong>Business Manager</strong>
        <small id="botStatus">online</small>
      </div>
      <div class="tg-avatar">BM</div>
    </header>

    <div class="tg-viewport">
      <div class="tg-thread" id="thread">
        <div class="date-pill">Today</div>

        <!-- SCENARIO 1: Square Report + Inventory Tracking -->
        <div class="msg-group out" id="m1">
          <div class="bubble">
            <div class="bubble-text">
              How did Square look today? Anything running low?
              <span class="meta">9:41 ✓✓</span>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m2">
          <div class="bubble">
            <div class="bubble-text">
              Here’s today’s Square snapshot &amp; stock check:
              <div class="report-box">
                <div class="report-top">
                  <span>SQUARE POS · TODAY</span>
                  <span>+18% vs last Sat</span>
                </div>
                <div class="report-grid">
                  <div><strong>$2,840</strong><small>Gross sales</small></div>
                  <div><strong>64</strong><small>Completed orders</small></div>
                </div>
                <div class="low-stock">
                  Low stock: <b>4" Terracotta Pots</b> (6 left) · <b>Monstera 3gal</b> (2 left)
                </div>
              </div>
              Want me to draft the vendor reorder?
              <span class="meta">9:41</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnReorder">Draft Reorder</div>
              <div class="kb-btn">Full Report</div>
            </div>
          </div>
        </div>

        <!-- SCENARIO 2: Susan Calling Off -> Text Available Staff -->
        <div class="msg-group out" id="m3">
          <div class="bubble">
            <div class="bubble-text">
              Susan’s calling off today. We need to get somebody in.
              <span class="meta">9:42 ✓✓</span>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m4">
          <div class="bubble">
            <div class="bubble-text">
              Checked availability for today’s 10am–5pm shift:
              <div class="info-list">
                <div class="info-row"><b>Kai</b> — marked free all day</div>
                <div class="info-row"><b>Elena</b> — marked free after 11am</div>
              </div>
              Would you like me to send them a text?
              <span class="meta">9:42</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnTextKai">Text Kai First</div>
              <div class="kb-btn">Text Both</div>
            </div>
          </div>
        </div>

        <!-- SCENARIO 3: 5 Days -> 7 Days Open Across Website, Google & Socials -->
        <div class="msg-group out" id="m5">
          <div class="bubble">
            <div class="bubble-text">
              Update our website, Google listing, and all socials—we’re open 7 days a week now instead of 5.
              <span class="meta">9:43 ✓✓</span>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m6">
          <div class="bubble">
            <div class="bubble-text">
              Ready to set <b>Open Daily 8am–5pm</b> across your Website, Google Business, Instagram &amp; Facebook. Push everywhere?
              <span class="meta">9:43</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnHours">Update All 4</div>
              <div class="kb-btn">Preview First</div>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m7">
          <div class="bubble">
            <div class="bubble-text">
              <b>Done ✓</b> — Website, Google, Instagram &amp; Facebook now show 7 days a week.
              <span class="meta">9:43</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="tg-composer">
      <div class="tg-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
        </svg>
      </div>
      <div class="tg-input">Message</div>
      <div class="tg-icon">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          <line x1="12" y1="19" x2="12" y2="23"/>
        </svg>
      </div>
    </div>
    <div class="home-bar"></div>
  </div>

  <script>
    const clamp = (v, a=0, b=1) => Math.max(a, Math.min(b, v));
    const smooth = (e0, e1, x) => {
      const t = clamp((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };

    window.setTime = (t) => {
      // t in [0, 10.0) seconds
      const thread = document.getElementById('thread');
      const status = document.getElementById('botStatus');
      const loopFade = t > 9.45 ? 1 - smooth(9.45, 9.95, t) : 1;

      const msgs = [
        ['m1', 0.0, 0.3],
        ['m2', 0.65, 1.05],
        ['m3', 3.25, 3.65],
        ['m4', 4.05, 4.45],
        ['m5', 6.45, 6.85],
        ['m6', 7.25, 7.65],
        ['m7', 8.55, 8.95],
      ];
      msgs.forEach(([id, s, e]) => {
        const el = document.getElementById(id);
        const a = smooth(s, e, t) * loopFade;
        el.style.opacity = a;
        el.style.transform = \`translateY(\${(1 - a) * 14}px)\`;
      });

      if (t >= 0.32 && t < 0.65) status.textContent = 'checking Square…';
      else if (t >= 3.65 && t < 4.05) status.textContent = 'checking schedule…';
      else if (t >= 6.85 && t < 7.25) status.textContent = 'preparing updates…';
      else if (t >= 8.20 && t < 8.55) status.textContent = 'updating 4 channels…';
      else status.textContent = 'online';

      // Smooth upward scrolling to frame each scenario cleanly in the viewport
      const s1 = smooth(3.25, 4.2, t) * 292;
      const s2 = smooth(6.45, 7.4, t) * 265;
      const s3 = smooth(8.45, 8.95, t) * 34;
      const reset = t > 9.45 ? (1 - smooth(9.45, 9.98, t)) : 1;
      thread.style.transform = \`translateY(\${-(s1 + s2 + s3) * reset}px)\`;

      // Interactive inline Telegram button tap highlights
      const setBtn = (id, label, doneLabel, pressStart, doneStart) => {
        const b = document.getElementById(id);
        if (t >= pressStart && t < doneStart) {
          b.className = 'kb-btn pressed';
          b.textContent = label;
        } else if (t >= doneStart && t < 9.5) {
          b.className = 'kb-btn done';
          b.textContent = doneLabel;
        } else {
          b.className = 'kb-btn';
          b.textContent = label;
        }
      };

      setBtn('btnReorder', 'Draft Reorder', '✓ Reorder Drafted', 2.20, 2.50);
      setBtn('btnTextKai', 'Text Kai First', '✓ Texted Kai', 5.35, 5.65);
      setBtn('btnHours', 'Update All 4', '✓ Updated All 4', 7.95, 8.25);
    };
  </script>
</body>
</html>`

  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const t = (i / TOTAL_FRAMES) * 10.0
    await page.evaluate((sec) => window.setTime(sec), t)
    const frameFile = path.join(OUT_DIR, `frame_${String(i + 1).padStart(4, '0')}.png`)
    await page.screenshot({ path: frameFile, type: 'png' })
    if ((i + 1) % 60 === 0) {
      console.log(`Rendered Telegram v3 frame ${i + 1}/${TOTAL_FRAMES}`)
    }
  }

  await browser.close()
  console.log('Done rendering 3x Retina Telegram Business Manager frames:', OUT_DIR)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
