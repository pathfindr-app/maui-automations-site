import { useState } from 'react'

type ChannelFormat = 'meta' | 'story' | 'website'

const CAMPAIGN = {
  brand: 'KULA RIDGE LANDSCAPING',
  region: 'MAUI',
  stamp: 'WINTER PRE-SIGNUP',
  titleLine1: 'SPRING',
  titleLine2: 'LANDSCAPING',
  offer: '15% EARLY BOOKING',
  offerRate: '15%',
  offerLabel: 'EARLY',
  areas: 'UPCOUNTRY & WAILEA',
  cta: 'RESERVE SPRING SLOT',
  budget: '$300',
  photo: './generated/landscaping-field-photo.jpg',
  ownerBrief:
    'We need a winter pre-signup deal for spring landscaping. Target Upcountry and Wailea. $300 budget.',
}

const FORMAT_TABS: { key: ChannelFormat; label: string; spec: string }[] = [
  { key: 'meta', label: 'Meta Ad 4:5', spec: '1080 x 1350 PX · LOCKED BRAND KIT' },
  { key: 'story', label: 'IG Story 9:16', spec: '1080 x 1920 PX · VERTICAL SAFE ZONE' },
  { key: 'website', label: 'Website 16:9', spec: '1920 x 1080 PX · HERO BANNER' },
]

const SLOP_ISSUES = [
  {
    code: '01',
    label: 'Fake property',
    detail: 'Shows generic mansions and lawns your crew never built.',
  },
  {
    code: '02',
    label: 'Plastic HDR polish',
    detail: 'Over-saturated mainland house, artificial wet concrete, and stock-ad template copy.',
  },
  {
    code: '03',
    label: 'Off-brand every post',
    detail: 'Random colors, layouts, and stock phrasing that erode local trust.',
  },
]

export function CreativeAddonSection({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [format, setFormat] = useState<ChannelFormat>('meta')
  const [approved, setApproved] = useState(false)
  const activeTab = FORMAT_TABS.find((t) => t.key === format) ?? FORMAT_TABS[0]

  return (
    <section id="creative" className="sa-section">
      <div className="sa-section-head">
        <div className="sa-section-title">
          <span className="sa-index">02 · Creative &amp; Production Add-On</span>
          <h2>Real photography, motion design, and CGI.</h2>
        </div>
        <p className="sa-section-lede">
          We lock your brand identity across colors, fonts, layouts, and gradients, and train custom
          models for your physical products so every angle renders accurately. Snap field shots with
          our simple composition guides or bring us in directly for photography, motion design, and
          CGI. Never outsourced UGC or fake AI imagery.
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
              src="./generated/landscaping-ai-slop.jpg"
              alt="Generic one-prompt AI landscaping ad showing an artificial glossy suburban house and lawn"
            />
            <div className="sa-slop-overlay">
              <span>SPRING SPECIAL!</span>
              <strong>Transform Your Dream Oasis Today</strong>
            </div>
          </div>

          <div className="sa-slop-audit" aria-label="Common one-prompt AI issues">
            {SLOP_ISSUES.map((issue) => (
              <div key={issue.code} className="sa-slop-row">
                <span className="sa-slop-code">{issue.code}</span>
                <div className="sa-slop-row-copy">
                  <strong>{issue.label}</strong>
                  <span>{issue.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="sa-compare-caption">
            One-prompt AI ads look fake, with janky windows, warped text, and houses your crew never
            built. Customers spot it immediately and trust drops.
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

          {/* 3-Step Field Workflow */}
          <ol className="sa-field-workflow" aria-label="Three-step field creative workflow">
            <li className="sa-workflow-step sa-workflow-step-photo">
              <div className="sa-chat-photo-thumb">
                <img
                  src={CAMPAIGN.photo}
                  alt="Real field photo of fresh mulch and plantings sent from a Maui job site"
                />
                <span>1 PHOTO</span>
              </div>
              <div className="sa-workflow-copy">
                <span className="sa-workflow-label">01 · Field Photo</span>
                <p>
                  Crew texts Merlin 1 real photo from the job site (fresh mulch, sunrise on site,
                  new plantings).
                </p>
              </div>
            </li>

            <li className="sa-workflow-step">
              <div className="sa-workflow-copy">
                <span className="sa-workflow-label">02 · Owner Brief</span>
                <p className="sa-workflow-quote">&ldquo;{CAMPAIGN.ownerBrief}&rdquo;</p>
              </div>
            </li>

            <li className="sa-workflow-step">
              <div className="sa-workflow-copy">
                <span className="sa-workflow-label">03 · Locked Brand Output</span>
                <p>
                  Merlin applies the locked brand kit (colors, fonts, layouts, gradients) to the
                  real photo, builds Meta ads and social posts, and asks for final approval before
                  publishing.
                </p>
              </div>
            </li>
          </ol>

          {/* Studio Output Stage: Channel-Native Locked Brand Posters */}
          <div className="sa-brand-stage">
            <div className="sa-brand-stage-meta">
              <span className="sa-brand-kit-swatches">
                <span className="sa-kit-chip sa-kit-pine" aria-hidden="true" />
                <span className="sa-kit-chip sa-kit-ochre" aria-hidden="true" />
                <span className="sa-kit-chip sa-kit-stone" aria-hidden="true" />
                KULA RIDGE KIT
              </span>
              <span>{activeTab.spec}</span>
            </div>

            {format === 'meta' && (
              <div className="sa-poster sa-poster-meta">
                <img
                  src={CAMPAIGN.photo}
                  alt="Meta Ad 4:5 locked brand creative for Kula Ridge Landscaping spring campaign"
                  className="sa-poster-photo"
                />
                <div className="sa-poster-scrim-meta" aria-hidden="true" />
                <div className="sa-poster-frame-meta">
                  <div className="sa-poster-top-meta">
                    <span className="sa-poster-brand">{CAMPAIGN.brand}</span>
                    <span className="sa-poster-stamp">{CAMPAIGN.stamp}</span>
                  </div>

                  <div className="sa-poster-bottom-meta">
                    <div className="sa-poster-title-meta">
                      <span>{CAMPAIGN.titleLine1}</span>
                      <span>{CAMPAIGN.titleLine2}</span>
                    </div>

                    <div className="sa-poster-specs-meta">
                      <div>
                        <small>OFFER</small>
                        <strong>{CAMPAIGN.offer}</strong>
                      </div>
                      <div>
                        <small>SERVICE AREAS</small>
                        <strong>{CAMPAIGN.areas}</strong>
                      </div>
                    </div>

                    <div className="sa-poster-cta-bar">
                      <span>{CAMPAIGN.cta}</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {format === 'story' && (
              <div className="sa-poster sa-poster-story">
                <img
                  src={CAMPAIGN.photo}
                  alt="IG Story 9:16 vertical creative for Kula Ridge Landscaping spring campaign"
                  className="sa-poster-photo"
                />
                <div className="sa-poster-scrim-story" aria-hidden="true" />
                <div className="sa-poster-frame-story">
                  <div className="sa-poster-top-story">
                    <div className="sa-poster-story-meta">
                      <span className="sa-poster-brand">{CAMPAIGN.brand}</span>
                      <span className="sa-poster-story-dot" aria-hidden="true" />
                      <span className="sa-poster-brand">{CAMPAIGN.region}</span>
                    </div>
                    <span className="sa-poster-stamp">{CAMPAIGN.stamp}</span>
                    <div className="sa-poster-title-story">
                      <span>{CAMPAIGN.titleLine1}</span>
                      <span>{CAMPAIGN.titleLine2}</span>
                    </div>
                  </div>

                  <div className="sa-poster-bottom-story">
                    <div className="sa-poster-offer-box">
                      <strong>{CAMPAIGN.offerRate}</strong>
                      <small>{CAMPAIGN.offerLabel}</small>
                    </div>
                    <div className="sa-poster-story-info">
                      <strong>{CAMPAIGN.areas}</strong>
                      <span>{CAMPAIGN.cta}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {format === 'website' && (
              <div className="sa-poster sa-poster-web">
                <img
                  src={CAMPAIGN.photo}
                  alt="Website 16:9 hero banner for Kula Ridge Landscaping spring campaign"
                  className="sa-poster-photo-web"
                />
                <div className="sa-poster-scrim-web" aria-hidden="true" />
                <div className="sa-poster-frame-web">
                  <div className="sa-poster-web-head">
                    <span className="sa-poster-stamp">{CAMPAIGN.stamp}</span>
                    <span className="sa-poster-brand">{CAMPAIGN.brand}</span>
                  </div>

                  <div className="sa-poster-title-web">
                    <span>{CAMPAIGN.titleLine1}</span>
                    <span>{CAMPAIGN.titleLine2}</span>
                  </div>

                  <p className="sa-poster-web-sub">
                    {CAMPAIGN.offer} · {CAMPAIGN.areas}
                  </p>

                  <div className="sa-poster-web-foot">
                    <span className="sa-poster-web-cta">{CAMPAIGN.cta}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Approval Gate Footer Strip */}
            <div className={`sa-approval-strip ${approved ? 'is-approved' : ''}`}>
              <div className="sa-approval-status">
                <span className="sa-approval-led" aria-hidden="true" />
                <p>
                  {approved
                    ? `Approved · Meta Ad, IG Story, and Website queued (${CAMPAIGN.budget} budget)`
                    : `Waiting for your approval · Meta Ad campaign staged (${CAMPAIGN.budget} budget)`}
                </p>
              </div>
              <button
                type="button"
                className={`sa-approval-btn ${approved ? 'is-approved' : ''}`}
                aria-pressed={approved}
                onClick={() => setApproved((prev) => !prev)}
              >
                {approved ? 'Approved ✓' : 'Approve & Publish'}
              </button>
            </div>
          </div>

          <p className="sa-compare-caption">
            Snap field shots with our composition guide or book our $750 top-to-bottom business
            media shoot, then publish every campaign inside your locked brand kit with one approval.{' '}
            <button type="button" className="sa-inline-link" onClick={() => onNavigate('pricing')}>
              Media package details →
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
