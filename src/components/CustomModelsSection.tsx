import { useState } from 'react'

export function CustomModelsSection() {
  const [split, setSplit] = useState(52)

  return (
    <section id="custom-models" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 · Custom Models &amp; Deterministic Control</p>
          <h2>
            Not a ChatGPT tutorial. <em>Trained on your real business.</em>
          </h2>
        </div>
        <p className="section-lede">
          Generic AI looks like generic AI—and your customers can spot it instantly. We train
          dedicated visual models on your actual photography and pair them with deterministic menus
          so every post, menu update, and listing matches your exact standard.
        </p>
      </div>

      <div className="craft-grid">
        {/* Left: Interactive Before/After Custom Brand Image Model */}
        <div className="craft-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag">CUSTOM VISUAL MODELS</span>
              <h3>Your real photos. Same lighting &amp; brand look—every time.</h3>
            </div>
            <div className="compare-quick-btns">
              <button
                type="button"
                className={split <= 15 ? 'active' : ''}
                onClick={() => setSplit(8)}
              >
                Styled
              </button>
              <button
                type="button"
                className={split > 15 && split < 85 ? 'active' : ''}
                onClick={() => setSplit(50)}
              >
                Split
              </button>
              <button
                type="button"
                className={split >= 85 ? 'active' : ''}
                onClick={() => setSplit(92)}
              >
                Raw
              </button>
            </div>
          </div>

          <div className="compare-stage">
            <img
              src="./generated/nursery-brand-styled.jpg"
              alt="Custom brand-trained model output of nursery plants in warm golden light"
              className="compare-img"
            />
            <div
              className="compare-overlay"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <img
                src="./generated/nursery-raw-snap.jpg"
                alt="Raw handheld greenhouse smartphone photo"
                className="compare-img"
              />
            </div>

            <div className="compare-divider" style={{ left: `${split}%` }} aria-hidden="true">
              <span className="compare-handle">↔</span>
            </div>

            <span className="compare-pill left">Raw phone snap</span>
            <span className="compare-pill right">Custom brand model</span>

            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="compare-range"
              aria-label="Compare raw phone photo with custom brand-trained model output"
            />
          </div>

          <p className="panel-copy">
            Whether you shoot fresh plants in the greenhouse, tonight’s special at the kitchen pass,
            or a finished roof install, our custom-trained models preserve <strong>your actual
            products</strong> while locking in one cohesive filter, lighting signature, and aesthetic
            across your website, Instagram, Google Business Profile, and ads.
          </p>
        </div>

        {/* Right: Deterministic Menus vs. Prompt Roulette */}
        <div className="craft-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag">DETERMINISTIC MENUS</span>
              <h3>Consistent product you can rely on—not prompt roulette.</h3>
            </div>
          </div>

          <div className="det-compare-stack">
            <div className="det-box muted">
              <div className="det-box-head">
                <span>Typical DIY AI</span>
                <small>Inconsistent</small>
              </div>
              <ul>
                <li>Re-typing long prompts in ChatGPT every time you need a post or update</li>
                <li>Hallucinated stock photos that don’t look like what you actually sell</li>
                <li>Different tone, layout, and quality depending on who on your team asks</li>
              </ul>
            </div>

            <div className="det-box sharp">
              <div className="det-box-head">
                <span>Stay Automatic Deterministic System</span>
                <small>Repeatable · Audited</small>
              </div>
              <div className="det-menu-preview">
                <div className="det-menu-item">
                  <span>01</span>
                  <div>
                    <strong>Structured Action Menus</strong>
                    <small>Tap “New Arrival Drop”, “Weekend Promo”, or “Review Digest”—exact inputs, exact output format.</small>
                  </div>
                </div>
                <div className="det-menu-item">
                  <span>02</span>
                  <div>
                    <strong>Human Approval Before Publish</strong>
                    <small>Every website edit, social post, review reply, and ad spend change waits for your single tap.</small>
                  </div>
                </div>
                <div className="det-menu-item">
                  <span>03</span>
                  <div>
                    <strong>Zero Guesswork for Staff</strong>
                    <small>New hires and managers get the same brand-grade result on day one without needing to “know AI.”</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
