import { useState } from 'react'
import { CameraLensIcon } from './BrandIcons'

type ChannelFormat = 'instagram' | 'tiktok' | 'website'

const FORMATS: Record<
  ChannelFormat,
  {
    label: string
    ratioClass: string
    imgPosition: string
    kicker: string
    headline: string
    sub: string
    badge: string
  }
> = {
  instagram: {
    label: 'Instagram (4:5)',
    ratioClass: 'fmt-ig',
    imgPosition: '56% 72%',
    kicker: 'NORTH SHORE MAUI · FRIDAY SPECIAL',
    headline: 'Garlic Shrimp & Fresh Catch',
    sub: 'Grilled to order on butcher paper · Open till 7pm',
    badge: 'NORTH SHORE SHRIMP CO.',
  },
  tiktok: {
    label: 'TikTok / Reels (9:16)',
    ratioClass: 'fmt-tt',
    imgPosition: '58% 76%',
    kicker: 'TODAY AT THE TRUCK',
    headline: 'Fresh Off The Grill',
    sub: 'Real Maui shrimp & tacos · Pull up till 7pm',
    badge: 'AUTO-FORMATTED 9:16',
  },
  website: {
    label: 'Website Banner (16:9)',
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
          <p className="eyebrow">03 · Experienced Marketers &amp; Real Photography</p>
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

      <div className="brand-compare-grid">
        {/* LEFT: Generic 1-Prompt Food Truck AI Ad */}
        <div className="craft-panel slop-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag muted-tag">STANDARD 1-PROMPT FOOD TRUCK AD</span>
              <h3>Looks identical to every other feed</h3>
            </div>
            <span className="bad-badge">Generic</span>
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

        {/* RIGHT: 1 Good Real Picture -> Controlled Brand Model Across Every Platform */}
        <div className="craft-panel custom-brand-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag">YOUR CUSTOM-TRAINED BRAND MODEL</span>
              <h3>Send 1 real photo + your idea → formatted everywhere</h3>
            </div>
            <span className="good-badge">Controlled</span>
          </div>

          <div className="format-switcher" role="tablist" aria-label="Preview multi-channel formats">
            {(Object.keys(FORMATS) as ChannelFormat[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={format === key}
                className={`variant-chip ${format === key ? 'active' : ''}`}
                onClick={() => setFormat(key)}
              >
                {FORMATS[key].label}
              </button>
            ))}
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

          {/* Practical Quick Composition Guide for Owners (Food Trucks / Nurseries / Shops) */}
          <div className="comp-guide-strip">
            <div className="comp-guide-head">
              <CameraLensIcon size={16} />
              <strong>Quick Shoot Guide — take a clean photo &amp; your agent handles the rest</strong>
            </div>
            <div className="comp-guide-steps">
              <span><b>01</b> Use natural shade or window light</span>
              <span><b>02</b> Shoot slightly above eye-level on the dish</span>
              <span><b>03</b> Leave breathing room for headlines</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
