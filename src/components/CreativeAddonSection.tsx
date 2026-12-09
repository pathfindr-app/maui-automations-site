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
    kicker: 'TODAY’S SPECIAL · $18 · 11AM–7PM',
    headline: 'Garlic Shrimp & Fish Tacos',
    sub: 'Grilled to order on butcher paper · North Shore Maui',
  },
  tiktok: {
    label: 'TikTok 9:16',
    ratioClass: 'fmt-tt',
    imgPosition: '58% 76%',
    kicker: 'NEW SPECIAL · $18 TODAY',
    headline: 'Fresh Off The Grill',
    sub: 'Garlic shrimp & island fish tacos · Open 11am–7pm',
  },
  website: {
    label: 'Website 16:9',
    ratioClass: 'fmt-web',
    imgPosition: '56% 74%',
    kicker: 'TODAY’S SPECIAL · $18 · 11AM–7PM',
    headline: 'Local Garlic Shrimp & Island Fish Tacos',
    sub: 'Published across Instagram, TikTok & your website from one message',
  },
}

export function CreativeAddonSection({ onNavigate }: { onNavigate: (route: string) => void }) {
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
          We build you a system where you can either snap a photo yourself (backed by simple
          composition guides so every shot turns out sharp) or have us come shoot your photography,
          video, motion design, and CGI directly. Never generic outsourced UGC or fake AI product
          images.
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
            other local feed and nothing like your actual food or space.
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

          {/* Concrete Owner-to-Merlin Chat Example */}
          <div className="sa-chat-prompt-example">
            <span className="sa-chat-prompt-who">Sent to Merlin with 1 photo</span>
            <p>
              “New special today: Garlic Shrimp &amp; Fish Tacos, $18, available 11am–7pm. Push it
              to all of our socials and website.”
            </p>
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
            Snap a shot with our composition guide, or book our $750 top-to-bottom business media
            shoot, then send one message to publish in your locked brand layout everywhere.{' '}
            <button type="button" className="sa-inline-link" onClick={() => onNavigate('pricing')}>
              Media package details →
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
