import { useState } from 'react'

type ChannelFormat = 'instagram' | 'tiktok' | 'website'

const FORMATS: Record<
  ChannelFormat,
  {
    code: string
    label: string
    shortLabel: string
    ratioClass: string
    imgPosition: string
    kicker: string
    headline: string
    sub: string
    badge: string
  }
> = {
  instagram: {
    code: '01',
    label: 'Instagram 4:5',
    shortLabel: 'IG 4:5',
    ratioClass: 'fmt-ig',
    imgPosition: '56% 72%',
    kicker: 'NORTH SHORE MAUI · FRIDAY SPECIAL',
    headline: 'Garlic Shrimp & Fresh Catch',
    sub: 'Grilled to order on butcher paper · Open till 7pm',
    badge: 'NORTH SHORE SHRIMP CO.',
  },
  tiktok: {
    code: '02',
    label: 'TikTok 9:16',
    shortLabel: 'TikTok 9:16',
    ratioClass: 'fmt-tt',
    imgPosition: '58% 76%',
    kicker: 'TODAY AT THE TRUCK',
    headline: 'Fresh Off The Grill',
    sub: 'Real Maui shrimp & tacos · Pull up till 7pm',
    badge: 'AUTO-FRAMED 9:16',
  },
  website: {
    code: '03',
    label: 'Website 16:9',
    shortLabel: 'Web 16:9',
    ratioClass: 'fmt-web',
    imgPosition: '56% 74%',
    kicker: 'NOW SERVING · OPEN 7 DAYS',
    headline: 'Local Garlic Shrimp & Island Fish Tacos',
    sub: 'Formatted from one photo & one sentence · 11am–7pm daily',
    badge: 'LIVE ON SITE',
  },
}

export function CustomModelsSection() {
  const [format, setFormat] = useState<ChannelFormat>('instagram')
  const active = FORMATS[format]

  return (
    <section id="custom-models" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">03 // EXPERIENCED MARKETERS &amp; REAL PHOTOGRAPHY</p>
          <h2>
            Real photography meets <em>a model trained on your brand.</em>
          </h2>
        </div>
        <p className="section-lede">
          We’re experienced marketers with a real background in professional photography and
          videography—that’s what I actually do, ensuring customers get an accurate look at your
          real business and products. Then we train a controlled brand model on your existing
          language, fonts, aesthetics, and real photos so every post looks unmistakably yours.
        </p>
      </div>

      {/* Clearly Framed Interactive Comparison Demo */}
      <div className="demo-stage-frame">
        <div className="demo-stage-bar">
          <span className="demo-stage-id">
            <i className="demo-live-dot" aria-hidden="true" />
            INTERACTIVE DEMO // SAMPLE BRAND: NORTH SHORE SHRIMP CO.
          </span>
          <span className="demo-stage-hint">Tap IG · TikTok · Web below ↓</span>
        </div>

        <div className="demo-stage-inner">
          <div className="brand-compare-grid">
            {/* LEFT: Generic 1-Prompt Food Truck AI Ad — Editorial Proof Sheet */}
            <div className="proof-folder slop-panel">
              <div className="proof-folder-ear muted-ear">
                <span>EXHIBIT A // STANDARD 1-PROMPT AI</span>
              </div>
              <div className="proof-body">
                <div className="panel-top">
                  <div>
                    <h3>Looks identical to every other feed</h3>
                  </div>
                  <span className="stamp-mark stamp-bad">GENERIC</span>
                </div>

                <div className="slop-photo-card">
                  <img
                    src="./generated/foodtruck-ai-slop.jpg"
                    alt="Generic over-glossy neon AI food truck image"
                  />
                  <div className="slop-photo-overlay">
                    <span className="slop-badge">✨ NOW OPEN! ✨</span>
                    <p className="slop-headline">
                      <em>Taste the Magic of Street Food Tonight!</em>
                    </p>
                  </div>
                </div>

                <ul className="compare-bullets bad">
                  <li>Ask any generic AI for a food truck ad and it spits out the exact same glossy look</li>
                  <li>Random fonts, cheesy italics, and zero connection to what your actual food looks like</li>
                </ul>
              </div>
            </div>

            {/* RIGHT: 1 Good Real Picture -> Controlled Brand Model Across Every Platform */}
            <div className="proof-folder custom-brand-panel">
              <div className="proof-folder-tabs-row" role="tablist" aria-label="Preview multi-channel formats">
                {(Object.keys(FORMATS) as ChannelFormat[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={format === key}
                    className={`folder-ear-tab ${format === key ? 'active' : ''}`}
                    onClick={() => setFormat(key)}
                  >
                    <span className="ear-code">{FORMATS[key].code}</span>
                    <span className="lbl-desktop">{FORMATS[key].label}</span>
                    <span className="lbl-mobile">{FORMATS[key].shortLabel}</span>
                  </button>
                ))}
              </div>

              <div className="proof-body">
                <div className="panel-top">
                  <div>
                    <h3>Send 1 real photo + your idea → formatted everywhere</h3>
                  </div>
                  <span className="stamp-mark stamp-good">LOCKED BRAND</span>
                </div>

                <div className={`branded-post-frame ${active.ratioClass}`}>
                  <div className="branded-post-media">
                    <img
                      src="./generated/foodtruck-real-shoot.jpg"
                      alt="Real editorial Maui food truck photo of grilled garlic shrimp and fish tacos"
                      style={{ objectPosition: active.imgPosition }}
                    />
                    <span className="bp-corner-mark">{active.badge}</span>
                  </div>
                  <div className="branded-post-bar">
                    <div>
                      <span className="bp-kicker">{active.kicker}</span>
                      <h4>{active.headline}</h4>
                      <p>{active.sub}</p>
                    </div>
                    <span className="bp-index">LOCKED</span>
                  </div>
                </div>

                {/* Photographer's Viewfinder Reference Card */}
                <div className="shoot-field-card">
                  <div className="shoot-field-head">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                      <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <strong>QUICK SHOOT FIELD CARD — snap a clean shot &amp; Merlin does the rest</strong>
                  </div>
                  <div className="shoot-field-grid">
                    <div>
                      <b>01.</b>
                      <span>Use open shade or window light</span>
                    </div>
                    <div>
                      <b>02.</b>
                      <span>Shoot 30° above the dish or product</span>
                    </div>
                    <div>
                      <b>03.</b>
                      <span>Leave breathing room for headlines</span>
                    </div>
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
