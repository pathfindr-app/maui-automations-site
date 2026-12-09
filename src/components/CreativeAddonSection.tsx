import { useState } from 'react'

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
  }
> = {
  instagram: {
    label: 'Instagram 4:5',
    ratioClass: 'fmt-ig',
    imgPosition: '56% 72%',
    kicker: 'NORTH SHORE MAUI · FRIDAY SPECIAL',
    headline: 'Garlic Shrimp & Fresh Catch',
    sub: 'Grilled to order on butcher paper · Open till 7pm',
  },
  tiktok: {
    label: 'TikTok 9:16',
    ratioClass: 'fmt-tt',
    imgPosition: '58% 76%',
    kicker: 'TODAY AT THE TRUCK',
    headline: 'Fresh Off The Grill',
    sub: 'Real Maui shrimp & tacos · Pull up till 7pm',
  },
  website: {
    label: 'Website 16:9',
    ratioClass: 'fmt-web',
    imgPosition: '56% 74%',
    kicker: 'NOW SERVING · OPEN 7 DAYS',
    headline: 'Local Garlic Shrimp & Island Fish Tacos',
    sub: '11am–7pm daily · Consistent layout across every channel',
  },
}

export function CreativeAddonSection() {
  const [format, setFormat] = useState<ChannelFormat>('instagram')
  const active = FORMATS[format]

  return (
    <section id="creative" className="sa-section">
      <div className="sa-section-head">
        <div className="sa-section-title">
          <span className="sa-index">02 · Creative &amp; Production Add-On</span>
          <h2>Real photography, motion design, and CGI.</h2>
        </div>
        <p className="sa-section-lede">
          As an optional add-on, you work directly with a photographer, motion designer, and CGI
          artist—never outsourced generic UGC or fake AI-generated products. We create real visual
          assets and lock in your typography and layouts so your brand feels genuine everywhere.
        </p>
      </div>

      <div className="sa-compare-grid">
        {/* LEFT: What generic AI gives you */}
        <div className="sa-compare-card sa-compare-bad">
          <div className="sa-compare-head">
            <span className="sa-compare-tag">What generic AI gives you</span>
            <span className="sa-compare-note">1-prompt output</span>
          </div>

          <div className="sa-slop-frame">
            <img
              src="./generated/foodtruck-ai-slop.jpg"
              alt="Generic shiny AI-generated food truck ad"
            />
            <div className="sa-slop-overlay">
              <span>NOW OPEN!</span>
              <strong>Taste the Magic of Street Food Tonight</strong>
            </div>
          </div>

          <p className="sa-compare-caption">
            Glossy stock visuals, random fonts, and generic ad copy that looks identical to every
            other local feed—and nothing like your actual food or space.
          </p>
        </div>

        {/* RIGHT: What we provide instead */}
        <div className="sa-compare-card sa-compare-good">
          <div className="sa-compare-head">
            <span className="sa-compare-tag">What we provide instead</span>
            <div className="sa-format-tabs" role="tablist" aria-label="Channel format previews">
              {(Object.keys(FORMATS) as ChannelFormat[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={format === key}
                  className={`sa-format-btn ${format === key ? 'is-active' : ''}`}
                  onClick={() => setFormat(key)}
                >
                  {FORMATS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className={`sa-brand-preview ${active.ratioClass}`}>
            <div className="sa-brand-media">
              <img
                src="./generated/foodtruck-real-shoot.jpg"
                alt="Editorial food truck visual framed consistently for social and web"
                style={{ objectPosition: active.imgPosition }}
              />
            </div>
            <div className="sa-brand-bar">
              <span>{active.kicker}</span>
              <strong>{active.headline}</strong>
              <p>{active.sub}</p>
            </div>
          </div>

          <p className="sa-compare-caption">
            Real photography, motion, and CGI directed for your actual business—automatically
            formatted in your locked fonts and layouts for Instagram, TikTok, and your website.
          </p>
        </div>
      </div>
    </section>
  )
}
