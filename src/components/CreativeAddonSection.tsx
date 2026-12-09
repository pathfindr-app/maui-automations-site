import { useState } from 'react'

type ChannelFormat = 'instagram' | 'tiktok' | 'website'

const SPECIAL = {
  brand: 'PAIA TACO CO.',
  tag: "TODAY'S SPECIAL",
  titleLine1: 'CRISPY MAHI',
  titleLine2: 'FISH TACOS',
  price: '$18',
  hours: '11AM - 7PM',
  location: 'PAIA LOT',
  photo: './generated/fish-tacos-topdown.jpg',
  promptText:
    'New special today: Crispy Mahi Fish Tacos, $18, 11am to 7pm at Paia Lot. Post it to Instagram, TikTok, and the website.',
}

const FORMAT_TABS: { key: ChannelFormat; label: string; spec: string }[] = [
  { key: 'instagram', label: 'Instagram 4:5', spec: '1080 x 1350 PX · FEED POSTER' },
  { key: 'tiktok', label: 'TikTok 9:16', spec: '1080 x 1920 PX · VERTICAL SAFE ZONE' },
  { key: 'website', label: 'Website 16:9', spec: '1920 x 1080 PX · MENU HERO BANNER' },
]

export function CreativeAddonSection({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [format, setFormat] = useState<ChannelFormat>('instagram')
  const activeTab = FORMAT_TABS.find((t) => t.key === format) ?? FORMAT_TABS[0]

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
              {FORMAT_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={format === tab.key}
                  className={`sa-format-btn ${format === tab.key ? 'is-active' : ''}`}
                  onClick={() => setFormat(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Concrete Owner-to-Merlin Input: 1 Raw Top-Down Photo + Text */}
          <div className="sa-chat-prompt-example">
            <div className="sa-chat-photo-thumb">
              <img
                src={SPECIAL.photo}
                alt="Raw top-down photo of crispy mahi fish tacos sent to Merlin"
              />
              <span>1 PHOTO</span>
            </div>
            <div className="sa-chat-prompt-copy">
              <span className="sa-chat-prompt-who">Sent to Merlin with 1 photo</span>
              <p>&ldquo;{SPECIAL.promptText}&rdquo;</p>
            </div>
          </div>

          {/* Studio Output Stage: Text & Info Formatted Directly ON the Photo per Channel */}
          <div className="sa-brand-stage">
            <div className="sa-brand-stage-meta">
              <span>MERLIN AUTO-LAYOUT</span>
              <span>{activeTab.spec}</span>
            </div>

            {format === 'instagram' && (
              <div className="sa-poster sa-poster-ig">
                <img
                  src={SPECIAL.photo}
                  alt="Instagram 4:5 branded poster for Crispy Mahi Fish Tacos"
                  className="sa-poster-photo"
                />
                <div className="sa-poster-scrim-ig" aria-hidden="true" />
                <div className="sa-poster-frame-ig">
                  <div className="sa-poster-top-ig">
                    <span className="sa-poster-brand">{SPECIAL.brand}</span>
                    <span className="sa-poster-stamp">{SPECIAL.tag}</span>
                  </div>

                  <div className="sa-poster-bottom-ig">
                    <div className="sa-poster-title-ig">
                      <span>{SPECIAL.titleLine1}</span>
                      <span>{SPECIAL.titleLine2}</span>
                    </div>
                    <div className="sa-poster-specs-ig">
                      <div>
                        <small>PRICE</small>
                        <strong>{SPECIAL.price}</strong>
                      </div>
                      <div>
                        <small>TODAY</small>
                        <strong>{SPECIAL.hours}</strong>
                      </div>
                      <div>
                        <small>LOCATION</small>
                        <strong>{SPECIAL.location}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {format === 'tiktok' && (
              <div className="sa-poster sa-poster-tt">
                <img
                  src={SPECIAL.photo}
                  alt="TikTok 9:16 vertical graphic for Crispy Mahi Fish Tacos"
                  className="sa-poster-photo"
                />
                <div className="sa-poster-scrim-tt" aria-hidden="true" />
                <div className="sa-poster-frame-tt">
                  <div className="sa-poster-top-tt">
                    <div className="sa-poster-tt-meta">
                      <span className="sa-poster-brand">{SPECIAL.brand}</span>
                      <span className="sa-poster-tt-dot" aria-hidden="true" />
                      <span className="sa-poster-brand">MAUI</span>
                    </div>
                    <span className="sa-poster-stamp">{SPECIAL.tag}</span>
                    <div className="sa-poster-title-tt">
                      <span>{SPECIAL.titleLine1}</span>
                      <span>{SPECIAL.titleLine2}</span>
                    </div>
                  </div>

                  <div className="sa-poster-bottom-tt">
                    <div className="sa-poster-price-box">{SPECIAL.price}</div>
                    <div className="sa-poster-tt-info">
                      <strong>{SPECIAL.hours} TODAY</strong>
                      <span>{SPECIAL.location} · ORDER NOW</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {format === 'website' && (
              <div className="sa-poster sa-poster-web">
                <img
                  src={SPECIAL.photo}
                  alt="Website 16:9 hero banner for Crispy Mahi Fish Tacos"
                  className="sa-poster-photo-web"
                />
                <div className="sa-poster-scrim-web" aria-hidden="true" />
                <div className="sa-poster-frame-web">
                  <div className="sa-poster-web-head">
                    <span className="sa-poster-stamp">{SPECIAL.tag}</span>
                    <span className="sa-poster-brand">{SPECIAL.brand}</span>
                  </div>

                  <div className="sa-poster-title-web">
                    <span>{SPECIAL.titleLine1}</span>
                    <span>{SPECIAL.titleLine2}</span>
                  </div>

                  <p className="sa-poster-web-sub">
                    Today {SPECIAL.hours.toLowerCase()} · Paia Lot
                  </p>

                  <div className="sa-poster-web-foot">
                    <span className="sa-poster-web-price">{SPECIAL.price}</span>
                    <span className="sa-poster-web-cta">ORDER AT WINDOW</span>
                  </div>
                </div>
              </div>
            )}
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
