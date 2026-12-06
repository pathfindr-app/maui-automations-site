import { useState } from 'react'

type MediaTier = 'brand' | 'photo' | 'photo-video'

const TIERS: {
  id: MediaTier
  label: string
  sub: string
  setupAdd: number
  monthlyAdd: number
}[] = [
  {
    id: 'brand',
    label: 'Brand System Only',
    sub: 'Custom layouts & automation using your existing photos',
    setupAdd: 0,
    monthlyAdd: 0,
  },
  {
    id: 'photo',
    label: 'Pro Photo Shoot + System',
    sub: 'On-location real photography + automated multi-channel branding',
    setupAdd: 900,
    monthlyAdd: 100,
  },
  {
    id: 'photo-video',
    label: 'Full Photo + Video Production',
    sub: 'On-location photography + Reels/TikTok video shoots + full pipeline',
    setupAdd: 1800,
    monthlyAdd: 250,
  },
]

const ADDONS = [
  { id: 'ads', label: 'Paid Ads & Plain-English ROI Tracking', setup: 350, monthly: 150 },
  { id: 'reviews', label: 'Review Monitoring & Brand-Voice Replies', setup: 250, monthly: 75 },
  { id: 'ops', label: 'Staff Scheduling SMS & POS / Inventory Sync', setup: 450, monthly: 100 },
]

export function PricingEstimatorSection() {
  const [tier, setTier] = useState<MediaTier>('photo')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['reviews'])

  const activeTier = TIERS.find((t) => t.id === tier) ?? TIERS[1]
  const addonSetup = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.setup, 0)
  const addonMonthly = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.monthly, 0)

  const baseSetup = 1800
  const baseMonthly = 250

  const setupLow = baseSetup + activeTier.setupAdd + addonSetup
  const setupHigh = setupLow + 600
  const monthlyLow = baseMonthly + activeTier.monthlyAdd + addonMonthly
  const monthlyHigh = monthlyLow + 100

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <section id="predicted-costs" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">06 · Predicted Costs</p>
          <h2>
            Agency-level craft, <em>without agency retainers.</em>
          </h2>
        </div>
        <p className="section-lede">
          Because we automate the busywork behind the scenes, we keep pricing transparent and far
          below traditional agencies. Pick what fits your business to see a realistic ballpark.
        </p>
      </div>

      <div className="pricing-grid">
        <div className="pricing-config">
          <div className="pricing-group">
            <span className="pricing-label">INCLUDED FOUNDATION</span>
            <div className="foundation-pill">
              <strong>Custom Website + Business Manager Chat + Centralized Logins</strong>
              <span>Core build</span>
            </div>
          </div>

          <div className="pricing-group">
            <span className="pricing-label">PHOTO &amp; VIDEO PRODUCTION</span>
            <div className="tier-grid">
              {TIERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tier-card ${tier === item.id ? 'active' : ''}`}
                  onClick={() => setTier(item.id)}
                >
                  <strong>{item.label}</strong>
                  <small>{item.sub}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="pricing-group">
            <span className="pricing-label">OPTIONAL AUTOMATIONS</span>
            <div className="addon-list">
              {ADDONS.map((addon) => {
                const on = selectedAddons.includes(addon.id)
                return (
                  <button
                    key={addon.id}
                    type="button"
                    className={`addon-pill ${on ? 'active' : ''}`}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <span>{on ? '✓' : '+'}</span>
                    {addon.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="pricing-summary">
          <span className="pricing-label">ESTIMATED RANGE</span>
          <div className="estimate-row">
            <small>Initial Build &amp; Production</small>
            <strong>
              ${setupLow.toLocaleString()} – ${setupHigh.toLocaleString()}
            </strong>
          </div>
          <div className="estimate-row">
            <small>Direct Support, Hosting &amp; Updates</small>
            <strong>
              ${monthlyLow.toLocaleString()} – ${monthlyHigh.toLocaleString()}
              <em>/mo</em>
            </strong>
          </div>
          <p className="estimate-note">
            Final pricing depends on photo/video shoot scope and how many systems we connect. No
            long-term lock-in contracts.
          </p>
          <a
            href={`mailto:kylericketts@protonmail.com?subject=${encodeURIComponent(
              `Stay Automatic Walkthrough (${activeTier.label})`,
            )}`}
            className="btn-primary estimate-cta"
          >
            Get your exact quote <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
