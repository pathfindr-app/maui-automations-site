import { useState } from 'react'

type ChannelFormat = 'instagram' | 'tiktok' | 'website'

const FORMATS: Record<
  ChannelFormat,
  {
    label: string
    ratioClass: string
    kicker: string
    headline: string
    sub: string
    badge: string
  }
> = {
  instagram: {
    label: 'Instagram (4:5)',
    ratioClass: 'fmt-ig',
    kicker: 'NORTH SHORE MAUI · FRIDAY SPECIAL',
    headline: 'Garlic Shrimp & Fresh Catch',
    sub: 'Grilled to order on butcher paper · Open till 7pm',
    badge: 'NORTH SHORE SHRIMP CO.',
  },
  tiktok: {
    label: 'TikTok / Reels (9:16)',
    ratioClass: 'fmt-tt',
    kicker: 'TODAY AT THE TRUCK',
    headline: 'Fresh Off The Grill',
    sub: 'Real Maui shrimp & tacos · Pull up till 7pm',
    badge: 'AUTO-FORMATTED REEL',
  },
  website: {
    label: 'Website Banner (16:9)',
    ratioClass: 'fmt-web',
    kicker: 'NOW SERVING · OPEN 7 DAYS',
    headline: 'Local Garlic Shrimp & Island Fish Tacos',
    sub: 'Updated straight from one photo & message · 11am–7pm daily',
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
          <p className="eyebrow">03 · Real Photo, Video &amp; Brand Systems</p>
          <h2>
            Professional photographers &amp; marketers—<em>automated for your feed.</em>
          </h2>
        </div>
        <p className="section-lede">
          We bring a real background in professional photography, videography, and marketing—not
          generic prompt templates. We shoot authentic content for your business, then lock your
          fonts and layout into a system where <strong>one real photo + one sentence</strong>{' '}
          outputs ready-to-post assets for Instagram, TikTok, and your website.
        </p>
      </div>

      <div className="brand-compare-grid">
        {/* LEFT: Generic 1-Prompt Food Truck AI Ad */}
        <div className="craft-panel slop-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag muted-tag">1-PROMPT “MAKE ME A FOOD TRUCK AD”</span>
              <h3>Same generic AI slop everyone posts</h3>
            </div>
            <span className="bad-badge">Forgettable</span>
          </div>

          <div className="slop-photo-card">
            <img
              src="./generated/foodtruck-ai-slop.jpg"
              alt="Overly glossy generic neon AI food truck image"
            />
            <div className="slop-photo-overlay">
              <span className="slop-badge">✨ NOW OPEN! ✨</span>
              <p className="slop-headline">
                <em>Taste the Magic of Street Food Tonight!</em>
              </p>
            </div>
          </div>

          <ul className="compare-bullets bad">
            <li>Plastic-looking AI food &amp; fake neon trucks customers immediately distrust</li>
            <li>Same cheesy italicized headlines and random fonts as every competitor</li>
          </ul>
        </div>

        {/* RIGHT: Stay Automatic 1 Photo + 1 Idea -> Instagram, TikTok & Website */}
        <div className="craft-panel custom-brand-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag">1 REAL PHOTO + 1 IDEA → EVERY CHANNEL</span>
              <h3>Your real shoot. Same fonts &amp; layout—every time.</h3>
            </div>
            <span className="good-badge">Photo + Video</span>
          </div>

          <div className="format-switcher" role="tablist" aria-label="Preview multi-channel output formats">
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
                alt="Authentic editorial Maui food truck photography of grilled garlic shrimp and fish tacos"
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

          <ul className="compare-bullets good">
            <li>We shoot real photo &amp; video on-site—or brand the quick snaps you text us</li>
            <li>Auto-formats consistently for Instagram, TikTok/Reels, Google &amp; your website</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
