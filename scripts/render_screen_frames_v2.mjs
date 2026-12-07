import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'scratch_blender', 'screen_frames_v2')
const TOTAL_FRAMES = 576 // 24.0 seconds @ 24fps (6.0s per scenario x 4 scenarios)

async function dataUri(relPath) {
  const buf = await fs.readFile(path.join(ROOT, relPath))
  return `data:image/jpeg;base64,${buf.toString('base64')}`
}

async function main() {
  await fs.rm(OUT_DIR, { recursive: true, force: true })
  await fs.mkdir(OUT_DIR, { recursive: true })
  const rawPlant = await dataUri('public/generated/nursery-raw-snap.jpg')
  const styledPlant = await dataUri('public/generated/nursery-brand-styled.jpg')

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
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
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
    top: 16px; left: 26px; right: 26px; height: 22px; z-index: 10;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 14px; font-weight: 600; color: #ffffff;
  }
  .signals { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 700; }
  .battery { width: 23px; height: 11px; border: 1.3px solid rgba(255,255,255,0.72); border-radius: 3.5px; padding: 1.5px; display: flex; }
  .battery i { width: 86%; height: 100%; border-radius: 1.5px; background: #ffffff; }

  .tg-header {
    padding: 50px 14px 10px;
    background: rgba(23, 33, 43, 0.95);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    display: grid; grid-template-columns: 34px 1fr 36px; align-items: center; gap: 8px;
  }
  .tg-back { color: #6ab2f2; font-size: 26px; line-height: 1; padding-left: 2px; }
  .tg-title { text-align: center; }
  .tg-title strong { display: block; font-size: 16px; font-weight: 650; letter-spacing: -0.02em; color: #ffffff; }
  .tg-title small { display: block; margin-top: 1px; font-size: 11.5px; color: #6ab2f2; }
  .tg-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: linear-gradient(145deg, #2b4c7e, #1a243b);
    border: 1px solid rgba(214, 178, 114, 0.55);
    display: grid; place-items: center; color: #e8c78a;
  }

  /* Clean 4-scene stage so each scenario is 100% centered with zero top clipping */
  .tg-stage {
    position: relative;
    overflow: hidden;
    padding: 12px;
  }
  .scene {
    position: absolute;
    inset: 12px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    opacity: 0;
    transform: translateY(16px);
  }

  .date-pill {
    align-self: center;
    padding: 4px 11px; border-radius: 6px;
    background: rgba(23, 33, 43, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
    color: rgba(255, 255, 255, 0.72);
  }

  .msg-group {
    display: flex; flex-direction: column;
    width: 324px; max-width: 91%;
    opacity: 0; transform: translateY(12px);
  }
  .msg-group.out { align-self: flex-end; width: 294px; }
  .msg-group.in { align-self: flex-start; }

  .bubble {
    width: 100%; border-radius: 15px; overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.24);
  }
  .out .bubble { background: #2b5278; border-bottom-right-radius: 4px; }
  .in .bubble { background: #182533; border-bottom-left-radius: 4px; }

  .bubble-photo { width: 100%; height: 148px; overflow: hidden; background: #0a1017; }
  .bubble-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* Branded preview card inside Merlin reply for Scenario 2 */
  .branded-preview {
    background: #f5f1e8;
    color: #161412;
  }
  .branded-preview-img {
    position: relative; width: 100%; height: 134px; overflow: hidden;
  }
  .branded-preview-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .bp-chip {
    position: absolute; top: 8px; left: 8px;
    padding: 3px 8px; background: rgba(16, 14, 12, 0.85);
    color: #f5f1e8; font-size: 9px; font-weight: 600; letter-spacing: 0.1em;
  }
  .branded-preview-bar {
    padding: 8px 11px;
    display: flex; align-items: flex-end; justify-content: space-between; gap: 8px;
  }
  .branded-preview-bar span {
    display: block; font-size: 8.5px; letter-spacing: 0.1em; color: #8c6a43; font-weight: 600;
  }
  .branded-preview-bar strong {
    display: block; font-family: "Instrument Serif", Georgia, serif; font-size: 19px; font-weight: 400; line-height: 1.05; color: #161412;
  }
  .platform-tags {
    display: flex; gap: 4px; flex-wrap: wrap; margin-top: 6px;
  }
  .platform-tags i {
    font-style: normal; padding: 3px 7px; border-radius: 4px;
    background: rgba(106, 178, 242, 0.14); color: #9cd0ff;
    font-size: 10.5px; font-weight: 600;
  }

  /* Financial & Inventory digest widget inside Scenario 3 */
  .fin-strip {
    margin: 7px 0 6px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
  }
  .fin-box {
    padding: 8px 9px; border-radius: 8px;
    background: rgba(14, 22, 33, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .fin-box small {
    display: block; font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em;
    color: rgba(255, 255, 255, 0.56); font-weight: 600;
  }
  .fin-box strong {
    display: block; margin-top: 2px; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; color: #ffffff;
  }
  .fin-box em {
    display: block; margin-top: 1px; font-style: normal; font-size: 10.5px; font-weight: 600; color: #4ade80;
  }
  .fin-box em.muted { color: #9cd0ff; }

  .inv-header {
    margin-top: 6px; margin-bottom: 4px;
    font-size: 10.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
    color: #f4b183;
  }
  .info-list { margin: 6px 0 5px; display: grid; gap: 5px; }
  .info-row {
    padding: 6.5px 9px; border-radius: 7px;
    background: rgba(106, 178, 242, 0.09); border-left: 2.5px solid #6ab2f2;
    font-size: 12.2px; line-height: 1.34;
    display: flex; justify-content: space-between; align-items: center; gap: 8px;
  }
  .info-row.ok { background: rgba(52, 211, 153, 0.1); border-left-color: #34d399; display: block; }
  .info-row.warn { background: rgba(245, 158, 11, 0.12); border-left-color: #f59e0b; }
  .info-row.plain { display: block; }
  .stock-tag {
    flex-shrink: 0; font-size: 10.5px; font-weight: 700;
    padding: 2px 6px; border-radius: 4px;
    background: rgba(245, 158, 11, 0.22); color: #fcd34d;
  }

  .bubble-text {
    padding: 9px 12px 9px;
    font-size: 13.4px; line-height: 1.38; color: #f5f7fa;
  }
  .bubble-text b { font-weight: 650; color: #ffffff; }
  .meta {
    float: right; margin-left: 10px; margin-top: 4px;
    font-size: 10.5px; color: rgba(255, 255, 255, 0.52);
  }
  .out .meta { color: rgba(190, 224, 255, 0.76); }

  .inline-kb { margin-top: 5px; display: grid; gap: 5px; width: 100%; }
  .kb-row { display: grid; gap: 5px; }
  .kb-row.cols-2 { grid-template-columns: 1fr 1fr; }
  .kb-btn {
    height: 35px; padding: 0 9px; border-radius: 9px;
    background: rgba(34, 49, 66, 0.94); border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex; align-items: center; justify-content: center;
    font-size: 12.2px; font-weight: 600; color: #e9f1f8;
  }
  .kb-btn.pressed { background: #316ea5; border-color: rgba(132, 198, 255, 0.55); color: #fff; transform: scale(0.97); }
  .kb-btn.done { background: rgba(46, 125, 92, 0.38); border-color: rgba(74, 222, 128, 0.45); color: #a7f3d0; }

  .tg-composer {
    padding: 10px 12px 26px;
    background: rgba(23, 33, 43, 0.96);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    display: grid; grid-template-columns: 30px 1fr 30px; align-items: center; gap: 10px;
  }
  .tg-icon { display: grid; place-items: center; color: #7c8d9e; }
  .tg-input {
    height: 36px; padding: 0 14px; border-radius: 18px;
    background: #0e1621; border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex; align-items: center; font-size: 14px; color: #6c7c8c;
  }
  .home-bar {
    position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
    width: 128px; height: 4.5px; border-radius: 99px; background: rgba(255, 255, 255, 0.36);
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
        <strong>Merlin</strong>
        <small id="botStatus">online</small>
      </div>
      <div class="tg-avatar" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19h16"/>
          <path d="M6.5 19L12 4l5.5 15"/>
          <path d="M12 4l3-1.5"/>
          <circle cx="12" cy="12.5" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
      </div>
    </header>

    <div class="tg-stage">
      <!-- SCENE 1 (0s - 6.0s): Full Website + Channel Control -->
      <div class="scene" id="scene1">
        <div class="date-pill">Website Control</div>
        <div class="msg-group out" id="s1m1">
          <div class="bubble">
            <div class="bubble-text">
              We’re open 7 days a week now instead of 5. Update our website, Google listing, and socials?
              <span class="meta">9:41 ✓✓</span>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s1m2">
          <div class="bubble">
            <div class="bubble-text">
              Ready to push <b>Open Daily · 8am–5pm</b> everywhere:
              <div class="info-list">
                <div class="info-row ok"><b>Website</b> — Header, footer &amp; hours page</div>
                <div class="info-row plain"><b>Google + Socials</b> — Listing, IG &amp; Facebook</div>
              </div>
              Publish all 4 now?
              <span class="meta">9:41</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnWeb">Update All 4</div>
              <div class="kb-btn">Preview Site</div>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s1m3">
          <div class="bubble">
            <div class="bubble-text">
              <b>Done ✓</b> — Your website, Google listing, Instagram &amp; Facebook are live.
              <span class="meta">9:41</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SCENE 2 (6.0s - 12.0s): Send Plant Photo -> Formatted For Every Platform -->
      <div class="scene" id="scene2">
        <div class="date-pill">Social Media &amp; Brand</div>
        <div class="msg-group out" id="s2m1">
          <div class="bubble">
            <div class="bubble-photo">
              <img src="${rawPlant}" alt="Plant photo sent from phone" />
            </div>
            <div class="bubble-text">
              Fresh monsteras just rolled in. Prep posts for the weekend?
              <span class="meta">9:42 ✓✓</span>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s2m2">
          <div class="bubble">
            <div class="branded-preview">
              <div class="branded-preview-img">
                <img src="${styledPlant}" alt="Branded plant layout" />
                <span class="bp-chip">UPCOUNTRY BOTANICAL</span>
              </div>
              <div class="branded-preview-bar">
                <div>
                  <span>FRESH ARRIVALS · OPEN 7 DAYS</span>
                  <strong>Monstera &amp; Terracotta</strong>
                </div>
              </div>
            </div>
            <div class="bubble-text">
              Formatted in your fonts &amp; brand layout for every platform:
              <div class="platform-tags">
                <i>Instagram</i><i>TikTok</i><i>Facebook</i><i>Website</i>
              </div>
              Want me to post on all of them?
              <span class="meta">9:42</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnSocial">Yes, Post All</div>
              <div class="kb-btn">Edit Copy</div>
            </div>
          </div>
        </div>
      </div>

      <!-- SCENE 3 (12.0s - 18.0s): Weekly Financial Report + Live Inventory Check -->
      <div class="scene" id="scene3">
        <div class="date-pill">Finances &amp; Inventory</div>
        <div class="msg-group out" id="s3m1">
          <div class="bubble">
            <div class="bubble-text">
              Send me this week’s financial report and check what’s running low in inventory.
              <span class="meta">9:43 ✓✓</span>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s3m2">
          <div class="bubble">
            <div class="bubble-text">
              <b>Weekly Financial Summary</b> (Square + Stripe):
              <div class="fin-strip">
                <div class="fin-box">
                  <small>Gross Sales</small>
                  <strong>$14,820</strong>
                  <em>+18.4% vs last wk</em>
                </div>
                <div class="fin-box">
                  <small>Net Settled</small>
                  <strong>$13,940</strong>
                  <em class="muted">312 orders · 94% margin</em>
                </div>
              </div>
              <div class="inv-header">Low Inventory Alert (2 SKUs)</div>
              <div class="info-list">
                <div class="info-row warn">
                  <span><b>Monstera 6"</b> · Avg 11/wk</span>
                  <span class="stock-tag">3 left</span>
                </div>
                <div class="info-row warn">
                  <span><b>10" Terracotta Pot</b> · Avg 14/wk</span>
                  <span class="stock-tag">4 left</span>
                </div>
              </div>
              Reorder both from your usual suppliers?
              <span class="meta">9:43</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnFin">Reorder Low Stock</div>
              <div class="kb-btn">Full P&amp;L PDF</div>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s3m3">
          <div class="bubble">
            <div class="bubble-text">
              <b>PO #418 Sent ✓</b> — 24 Monsteras + 30 Terracotta Pots confirmed for Thursday 8am.
              <span class="meta">9:43</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SCENE 4 (18.0s - 24.0s): Susan Calling Off -> Text Available Staff -->
      <div class="scene" id="scene4">
        <div class="date-pill">Team &amp; Scheduling</div>
        <div class="msg-group out" id="s4m1">
          <div class="bubble">
            <div class="bubble-text">
              Susan’s calling off today. We need to get somebody in.
              <span class="meta">9:44 ✓✓</span>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s4m2">
          <div class="bubble">
            <div class="bubble-text">
              Checked availability for today’s 10am–5pm shift:
              <div class="info-list">
                <div class="info-row plain"><b>Kai</b> — marked free all day</div>
                <div class="info-row plain"><b>Elena</b> — marked free after 11am</div>
              </div>
              Would you like me to send them a text?
              <span class="meta">9:44</span>
            </div>
          </div>
          <div class="inline-kb">
            <div class="kb-row cols-2">
              <div class="kb-btn" id="btnKai">Text Kai First</div>
              <div class="kb-btn">Text Both</div>
            </div>
          </div>
        </div>
        <div class="msg-group in" id="s4m3">
          <div class="bubble">
            <div class="bubble-text">
              <b>Sent ✓</b> — Kai replied: “On my way, I’ve got 10–5 covered.”
              <span class="meta">9:45</span>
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
      <div class="tg-input">Message Merlin</div>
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

    function showMsg(id, start, end, localT) {
      const el = document.getElementById(id);
      const a = smooth(start, end, localT);
      el.style.opacity = a;
      el.style.transform = \`translateY(\${(1 - a) * 12}px)\`;
    }

    function setBtn(id, label, doneLabel, pressStart, doneStart, localT) {
      const b = document.getElementById(id);
      if (localT >= pressStart && localT < doneStart) {
        b.className = 'kb-btn pressed';
        b.textContent = label;
      } else if (localT >= doneStart) {
        b.className = 'kb-btn done';
        b.textContent = doneLabel;
      } else {
        b.className = 'kb-btn';
        b.textContent = label;
      }
    }

    window.setTime = (t) => {
      // 24.0s loop: Scene 1 (0..6s), Scene 2 (6..12s), Scene 3 (12..18s), Scene 4 (18..24s)
      const status = document.getElementById('botStatus');
      const scenes = [
        ['scene1', 0.0, 6.0],
        ['scene2', 6.0, 12.0],
        ['scene3', 12.0, 18.0],
        ['scene4', 18.0, 24.0],
      ];

      scenes.forEach(([id, s, e]) => {
        const el = document.getElementById(id);
        const fadeIn = s === 0 ? smooth(0.0, 0.35, t) : smooth(s, s + 0.45, t);
        const fadeOut = 1 - smooth(e - 0.45, e, t);
        const a = (t >= s && t < e) ? Math.min(fadeIn, fadeOut) : 0;
        el.style.opacity = a;
        el.style.transform = \`translateY(\${(1 - a) * 10}px)\`;
      });

      // Scene 1: Website & Hours (0..6s)
      const t1 = clamp(t, 0, 6);
      showMsg('s1m1', 0.0, 0.4, t1);
      showMsg('s1m2', 1.0, 1.45, t1);
      showMsg('s1m3', 3.45, 3.9, t1);
      setBtn('btnWeb', 'Update All 4', '✓ Updated All 4', 2.75, 3.15, t1);

      // Scene 2: Social Media Plant Photo -> All Platforms (6..12s)
      const t2 = clamp(t - 6.0, 0, 6);
      showMsg('s2m1', 0.1, 0.5, t2);
      showMsg('s2m2', 1.15, 1.65, t2);
      setBtn('btnSocial', 'Yes, Post All', '✓ Posted to All 4', 3.55, 3.95, t2);

      // Scene 3: Financial Report & Inventory Check (12..18s)
      const t3 = clamp(t - 12.0, 0, 6);
      showMsg('s3m1', 0.1, 0.5, t3);
      showMsg('s3m2', 1.05, 1.55, t3);
      showMsg('s3m3', 3.75, 4.2, t3);
      setBtn('btnFin', 'Reorder Low Stock', '✓ PO Sent', 3.05, 3.45, t3);

      // Scene 4: Susan Call-Off -> Staff Coverage (18..24s)
      const t4 = clamp(t - 18.0, 0, 6);
      showMsg('s4m1', 0.1, 0.5, t4);
      showMsg('s4m2', 1.05, 1.5, t4);
      showMsg('s4m3', 3.55, 4.0, t4);
      setBtn('btnKai', 'Text Kai First', '✓ Texted Kai', 2.85, 3.25, t4);

      // Dynamic typing status
      if (t >= 0.45 && t < 1.0) status.textContent = 'updating website…';
      else if (t >= 3.1 && t < 3.5) status.textContent = 'publishing…';
      else if (t >= 6.55 && t < 7.15) status.textContent = 'formatting for 4 platforms…';
      else if (t >= 12.55 && t < 13.05) status.textContent = 'pulling Square & Stripe…';
      else if (t >= 15.3 && t < 15.8) status.textContent = 'sending purchase order…';
      else if (t >= 18.55 && t < 19.05) status.textContent = 'checking schedule…';
      else if (t >= 21.2 && t < 21.6) status.textContent = 'texting Kai…';
      else status.textContent = 'Business Manager · online';
    };
  </script>
</body>
</html>`

  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const t = (i / TOTAL_FRAMES) * 24.0
    await page.evaluate((sec) => window.setTime(sec), t)
    const frameFile = path.join(OUT_DIR, `frame_${String(i + 1).padStart(4, '0')}.png`)
    await page.screenshot({ path: frameFile, type: 'png' })
    if ((i + 1) % 144 === 0) {
      console.log(`Rendered 24s Merlin frame ${i + 1}/${TOTAL_FRAMES}`)
    }
  }

  await browser.close()
  console.log('Done rendering 24s Merlin Business Manager frames:', OUT_DIR)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
