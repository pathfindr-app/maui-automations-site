import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'scratch_blender', 'screen_frames_v2')
const TOTAL_FRAMES = 360 // 15.0 seconds @ 24fps — calm, unhurried, super easy to read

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
    padding: 14px 12px 0;
  }
  .tg-thread {
    display: flex;
    flex-direction: column;
    gap: 12px;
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
    width: 316px;
    max-width: 88%;
    opacity: 0;
    transform: translateY(12px);
  }
  .msg-group.out { align-self: flex-end; width: 294px; }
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
    padding: 11px 14px 10px;
    font-size: 14.2px;
    line-height: 1.42;
    color: #f5f7fa;
  }
  .bubble-text b { font-weight: 650; color: #ffffff; }
  .meta {
    float: right;
    margin-left: 10px;
    margin-top: 5px;
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.52);
  }
  .out .meta { color: rgba(190, 224, 255, 0.76); }

  .info-list {
    margin: 8px 0 6px;
    display: grid;
    gap: 6px;
  }
  .info-row {
    padding: 8px 10px;
    border-radius: 9px;
    background: rgba(106, 178, 242, 0.09);
    border-left: 2.5px solid #6ab2f2;
    font-size: 13px;
    line-height: 1.38;
  }
  .info-row.ok {
    background: rgba(52, 211, 153, 0.1);
    border-left-color: #34d399;
  }
  .info-row b { color: #ffffff; }

  .inline-kb {
    margin-top: 6px;
    display: grid;
    gap: 5px;
    width: 100%;
  }
  .kb-row { display: grid; gap: 5px; }
  .kb-row.cols-2 { grid-template-columns: 1fr 1fr; }
  .kb-btn {
    height: 38px;
    padding: 0 10px;
    border-radius: 10px;
    background: rgba(34, 49, 66, 0.94);
    border: 1px solid rgba(255, 255, 255, 0.07);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12.8px;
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

        <!-- SCENARIO 1 (0s - 7.6s): Full Website + Google + Socials Control -->
        <div class="msg-group out" id="m1">
          <div class="bubble">
            <div class="bubble-text">
              We’re open 7 days a week now instead of 5. Update our website, Google listing, and socials?
              <span class="meta">9:41 ✓✓</span>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m2">
          <div class="bubble">
            <div class="bubble-text">
              Ready to set <b>Open Daily · 8am–5pm</b> everywhere:
              <div class="info-list">
                <div class="info-row ok"><b>Website</b> — Header, footer &amp; hours page</div>
                <div class="info-row"><b>Google + Socials</b> — Listing, IG &amp; Facebook</div>
              </div>
              Push all updates live?
              <span class="meta">9:41</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnPublish">Update All 4</div>
              <div class="kb-btn">Preview Site</div>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m3">
          <div class="bubble">
            <div class="bubble-text">
              <b>Done ✓</b> — Your website, Google listing, Instagram &amp; Facebook now show 7 days a week.
              <span class="meta">9:41</span>
            </div>
          </div>
        </div>

        <!-- SCENARIO 2 (7.8s - 15.0s): Staff Call-Off Coverage -->
        <div class="msg-group out" id="m4">
          <div class="bubble">
            <div class="bubble-text">
              Susan’s calling off today. We need to get somebody in.
              <span class="meta">9:42 ✓✓</span>
            </div>
          </div>
        </div>

        <div class="msg-group in" id="m5">
          <div class="bubble">
            <div class="bubble-text">
              Checked availability for today’s 10am–5pm shift:
              <div class="info-list">
                <div class="info-row"><b>Kai</b> — marked free all day</div>
                <div class="info-row"><b>Elena</b> — marked free after 11am</div>
              </div>
              Want me to send them a text?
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

        <div class="msg-group in" id="m6">
          <div class="bubble">
            <div class="bubble-text">
              <b>Sent ✓</b> — Kai replied “On my way, I’ve got 10–5 covered.”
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
      // Unhurried 15.0s loop — ~7.5s per scenario so every message is effortless to read
      const thread = document.getElementById('thread');
      const status = document.getElementById('botStatus');
      const loopFade = t > 14.3 ? 1 - smooth(14.3, 14.95, t) : 1;

      const msgs = [
        ['m1', 0.0, 0.45],
        ['m2', 1.15, 1.65],
        ['m3', 4.35, 4.85],
        ['m4', 7.35, 7.85],
        ['m5', 8.75, 9.25],
        ['m6', 11.75, 12.25],
      ];
      msgs.forEach(([id, s, e]) => {
        const el = document.getElementById(id);
        const a = smooth(s, e, t) * loopFade;
        el.style.opacity = a;
        el.style.transform = \`translateY(\${(1 - a) * 12}px)\`;
      });

      if (t >= 0.55 && t < 1.15) status.textContent = 'preparing website update…';
      else if (t >= 3.85 && t < 4.35) status.textContent = 'publishing to 4 channels…';
      else if (t >= 8.05 && t < 8.75) status.textContent = 'checking schedule…';
      else if (t >= 11.20 && t < 11.75) status.textContent = 'texting Kai…';
      else status.textContent = 'online';

      // One calm, gentle scroll transition between Scenario 1 and Scenario 2 (zero frantic jumping)
      const scrollToS2 = smooth(7.2, 8.6, t) * 435;
      const reset = t > 14.3 ? (1 - smooth(14.3, 14.98, t)) : 1;
      thread.style.transform = \`translateY(\${-scrollToS2 * reset}px)\`;

      const setBtn = (id, label, doneLabel, pressStart, doneStart) => {
        const b = document.getElementById(id);
        if (t >= pressStart && t < doneStart) {
          b.className = 'kb-btn pressed';
          b.textContent = label;
        } else if (t >= doneStart && t < 14.4) {
          b.className = 'kb-btn done';
          b.textContent = doneLabel;
        } else {
          b.className = 'kb-btn';
          b.textContent = label;
        }
      };

      setBtn('btnPublish', 'Update All 4', '✓ Updated All 4', 3.45, 3.85);
      setBtn('btnTextKai', 'Text Kai First', '✓ Texted Kai', 10.80, 11.20);
    };
  </script>
</body>
</html>`

  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const t = (i / TOTAL_FRAMES) * 15.0
    await page.evaluate((sec) => window.setTime(sec), t)
    const frameFile = path.join(OUT_DIR, `frame_${String(i + 1).padStart(4, '0')}.png`)
    await page.screenshot({ path: frameFile, type: 'png' })
    if ((i + 1) % 90 === 0) {
      console.log(`Rendered slow Telegram frame ${i + 1}/${TOTAL_FRAMES}`)
    }
  }

  await browser.close()
  console.log('Done rendering 15s calm Telegram Business Manager frames:', OUT_DIR)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
