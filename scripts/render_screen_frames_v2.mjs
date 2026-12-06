import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'scratch_blender', 'screen_frames_v2')
const TOTAL_FRAMES = 240 // 10.0 seconds @ 24fps (stately, readable cinema pace)

async function dataUri(relPath) {
  const buf = await fs.readFile(path.join(ROOT, relPath))
  return `data:image/jpeg;base64,${buf.toString('base64')}`
}

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true })
  await fs.mkdir(OUT_DIR, { recursive: true })
  const rawImg = await dataUri('public/generated/nursery-raw-snap.jpg')
  const styledImg = await dataUri('public/generated/nursery-brand-styled.jpg')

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

  /* Authentic Dark-Mode Telegram Chat Shell */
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

  /* iOS Status Bar (clean center clearance for physical Dynamic Island) */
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

  /* Telegram Navigation Header */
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
    font-weight: 400;
    line-height: 1;
    padding-left: 2px;
  }
  .tg-title {
    text-align: center;
  }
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
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
  }

  /* Scrollable Thread Viewport */
  .tg-viewport {
    position: relative;
    overflow: hidden;
    padding: 12px 12px 0;
  }
  .tg-thread {
    display: flex;
    flex-direction: column;
    gap: 10px;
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
    margin-bottom: 2px;
  }

  /* Message Bubbles */
  .msg-group {
    display: flex;
    flex-direction: column;
    width: 304px;
    max-width: 86%;
    opacity: 0;
    transform: translateY(14px);
  }
  .msg-group.out {
    align-self: flex-end;
  }
  .msg-group.in {
    align-self: flex-start;
  }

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

  .bubble-photo {
    position: relative;
    width: 100%;
    height: 204px;
    overflow: hidden;
    background: #0a1017;
  }
  .bubble-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .photo-tag {
    position: absolute;
    left: 8px;
    top: 8px;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(10, 16, 23, 0.72);
    font-size: 10px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
  }

  .bubble-text {
    padding: 9px 12px 8px;
    font-size: 14px;
    line-height: 1.38;
    color: #f5f7fa;
  }
  .bubble-text b {
    font-weight: 650;
    color: #ffffff;
  }
  .meta {
    float: right;
    margin-left: 10px;
    margin-top: 5px;
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.54);
  }
  .out .meta {
    color: rgba(190, 224, 255, 0.72);
  }

  /* Authentic Telegram Inline Reply Keyboard Buttons */
  .inline-kb {
    margin-top: 5px;
    display: grid;
    gap: 5px;
    width: 100%;
  }
  .kb-row {
    display: grid;
    gap: 5px;
  }
  .kb-row.cols-2 {
    grid-template-columns: 1fr 1fr;
  }
  .kb-btn {
    height: 36px;
    padding: 0 10px;
    border-radius: 10px;
    background: rgba(34, 49, 66, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    font-size: 12.5px;
    font-weight: 550;
    color: #e9f1f8;
    position: relative;
  }
  .kb-btn.pressed {
    background: #316ea5;
    border-color: rgba(132, 198, 255, 0.55);
    color: #ffffff;
    transform: scale(0.97);
  }
  .kb-btn.done {
    background: rgba(46, 125, 92, 0.34);
    border-color: rgba(74, 222, 128, 0.45);
    color: #a7f3d0;
  }

  /* Subtle Review Quote inside Chat Bubble */
  .review-quote-box {
    margin: 7px 0 4px;
    padding: 7px 10px;
    border-left: 2.5px solid #6ab2f2;
    border-radius: 4px;
    background: rgba(106, 178, 242, 0.09);
    font-size: 12.8px;
    line-height: 1.38;
    color: rgba(245, 247, 250, 0.9);
  }
  .review-stars {
    display: block;
    font-size: 11px;
    color: #f6c453;
    margin-bottom: 2px;
    letter-spacing: 0.04em;
  }

  /* Bottom Telegram Composer Bar */
  .tg-composer {
    padding: 10px 12px 26px;
    background: rgba(23, 33, 43, 0.96);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    display: grid;
    grid-template-columns: 30px 1fr 30px;
    align-items: center;
    gap: 10px;
  }
  .tg-icon {
    display: grid;
    place-items: center;
    color: #7c8d9e;
  }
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

        <!-- 1. Owner sends raw greenhouse photo -->
        <div class="msg-group out" id="m1">
          <div class="bubble">
            <div class="bubble-photo">
              <img src="${rawImg}" alt="Raw phone photo" />
            </div>
            <div class="bubble-text">
              Just got these monsteras in. Put them on the website and Instagram?
              <span class="meta">9:41 ✓✓</span>
            </div>
          </div>
        </div>

        <!-- 2. Business Manager returns finished brand photo + Telegram inline buttons -->
        <div class="msg-group in" id="m2">
          <div class="bubble">
            <div class="bubble-photo">
              <img src="${styledImg}" alt="Styled brand photo" />
              <span class="photo-tag">Matched to your look</span>
            </div>
            <div class="bubble-text">
              Cleaned up the lighting to match your store’s look and drafted the update. Where should I publish?
              <span class="meta">9:41</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnWeb">Website + IG</div>
              <div class="kb-btn" id="btnGmb">Google Listing</div>
            </div>
            <div class="kb-row">
              <div class="kb-btn" id="btnAd">+ Run Local Ad ($15/day)</div>
            </div>
          </div>
        </div>

        <!-- 3. Confirmation + New Google Review with inline reply buttons -->
        <div class="msg-group in" id="m3">
          <div class="bubble">
            <div class="bubble-text">
              <b>Done</b> — live on your website, Instagram, and Google.
              <br/><br/>
              You also got a new Google review from Malia K.:
              <div class="review-quote-box">
                <span class="review-stars">★★★★★</span>
                “Healthiest monsteras on the island—love what the new owners did with the place.”
              </div>
              Post this reply? <i>“Mahalo Malia! Fresh shipment just arrived—see you soon.”</i>
              <span class="meta">9:42</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnReply">Send Reply</div>
              <div class="kb-btn" id="btnEdit">Edit Draft</div>
            </div>
          </div>
        </div>

        <!-- 4. Final confirmation -->
        <div class="msg-group in" id="m4">
          <div class="bubble">
            <div class="bubble-text">
              Reply posted ✓ &nbsp;Weekly ad check: <b>48 direction clicks</b> at $2.95/visit.
              <span class="meta">9:42</span>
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
      const m1 = document.getElementById('m1');
      const m2 = document.getElementById('m2');
      const m3 = document.getElementById('m3');
      const m4 = document.getElementById('m4');

      // Seamless loop fade at very end (9.45..10.0)
      const loopFade = t > 9.45 ? 1 - smooth(9.45, 9.95, t) : 1;

      const a1 = smooth(0.0, 0.35, t) * loopFade;
      const a2 = smooth(1.35, 1.85, t) * loopFade;
      const a3 = smooth(4.55, 5.05, t) * loopFade;
      const a4 = smooth(7.25, 7.70, t) * loopFade;

      m1.style.opacity = a1;
      m1.style.transform = \`translateY(\${(1 - a1) * 14}px)\`;

      m2.style.opacity = a2;
      m2.style.transform = \`translateY(\${(1 - a2) * 16}px)\`;

      m3.style.opacity = a3;
      m3.style.transform = \`translateY(\${(1 - a3) * 16}px)\`;

      m4.style.opacity = a4;
      m4.style.transform = \`translateY(\${(1 - a4) * 14}px)\`;

      // Typing status indicator right before bot messages arrive
      if (t >= 0.55 && t < 1.35) status.textContent = 'preparing photo…';
      else if (t >= 3.95 && t < 4.55) status.textContent = 'publishing…';
      else if (t >= 6.75 && t < 7.25) status.textContent = 'posting reply…';
      else status.textContent = 'online';

      // Smooth upward scroll of the thread as new messages arrive
      const scroll1 = smooth(1.4, 2.1, t) * 135;
      const scroll2 = smooth(4.5, 5.3, t) * 285;
      const scroll3 = smooth(7.15, 7.8, t) * 105;
      const resetScroll = t > 9.45 ? (1 - smooth(9.45, 9.98, t)) : 1;
      const yOffset = (scroll1 + scroll2 + scroll3) * resetScroll;
      thread.style.transform = \`translateY(\${-yOffset}px)\`;

      // Interactive inline Telegram button tap states
      const btnWeb = document.getElementById('btnWeb');
      const btnGmb = document.getElementById('btnGmb');
      const btnReply = document.getElementById('btnReply');

      if (t >= 3.15 && t < 3.45) {
        btnWeb.className = 'kb-btn pressed';
        btnWeb.textContent = 'Website + IG';
      } else if (t >= 3.45 && t < 9.5) {
        btnWeb.className = 'kb-btn done';
        btnWeb.textContent = '✓ Website + IG';
      } else {
        btnWeb.className = 'kb-btn';
        btnWeb.textContent = 'Website + IG';
      }

      if (t >= 3.60 && t < 3.90) {
        btnGmb.className = 'kb-btn pressed';
        btnGmb.textContent = 'Google Listing';
      } else if (t >= 3.90 && t < 9.5) {
        btnGmb.className = 'kb-btn done';
        btnGmb.textContent = '✓ Google Listing';
      } else {
        btnGmb.className = 'kb-btn';
        btnGmb.textContent = 'Google Listing';
      }

      if (t >= 6.40 && t < 6.70) {
        btnReply.className = 'kb-btn pressed';
        btnReply.textContent = 'Send Reply';
      } else if (t >= 6.70 && t < 9.5) {
        btnReply.className = 'kb-btn done';
        btnReply.textContent = '✓ Reply Sent';
      } else {
        btnReply.className = 'kb-btn';
        btnReply.textContent = 'Send Reply';
      }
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
      console.log(`Rendered Telegram screen frame ${i + 1}/${TOTAL_FRAMES}`)
    }
  }

  await browser.close()
  console.log('Done rendering 3x Retina Telegram Business Manager frames:', OUT_DIR)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
