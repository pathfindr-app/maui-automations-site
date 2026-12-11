export function PricingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">Pricing &amp; Packages · Free 30-Min Consultations Open Now</span>
        <h1>Scoped to your business, built to last, and zero bloat.</h1>
        <p className="sa-subhero-lede">
          Every setup connects directly to your existing tools with zero forced buy-in, keeping
          direct access and full ownership in your hands. Book a free 30-minute consultation to get
          an exact quote.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">01 · Core Setup</span>
              <strong className="sa-price-fig">Free Quote</strong>
              <span className="sa-price-term">
                One-time build · Based on scope, team size &amp; users
              </span>
            </div>
            <h2>Top-to-bottom tool connection &amp; custom workflows</h2>
            <p>
              Inquire for a free quote tailored to your business. We connect your existing tools
              without breaking how your team works, so veteran staff can keep their spreadsheets
              without being forced to switch. We build, safeguard, and monitor your Merlin system
              while empowering you to navigate and expand it yourself.
            </p>
            <ul className="sa-price-list">
              <li>Free 30-minute consultation followed by official discovery</li>
              <li>Direct connection to your existing tools (zero forced buy-in, full account access)</li>
              <li>Initial repeatable workflows built, tested, and ready to run</li>
              <li>Full stack ownership with cloud, free, or offline local options</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">02 · Ongoing Support &amp; Stack Audits</span>
              <strong className="sa-price-fig">$50 - $600</strong>
              <span className="sa-price-term">Per month · Tiered plans based on support level</span>
            </div>
            <h2>Continuous auditing, vetted workflows &amp; rapid support</h2>
            <p>
              We build, safeguard, and monitor your system as your business grows. Every plan
              audits your stack, vets new workflows you create yourself, recommends what works, and
              delivers direct hands-on tuning whenever operations shift.
            </p>
            <div className="sa-tier-list">
              <div className="sa-tier-row">
                <strong>Essentials · $50/mo</strong>
                <span>System health checks, updates, and vetting workflows you build.</span>
              </div>
              <div className="sa-tier-row">
                <strong>Growth · $200/mo</strong>
                <span>Ongoing stack audits, tool recommendations, and priority troubleshooting.</span>
              </div>
              <div className="sa-tier-row">
                <strong>Priority · $600/mo</strong>
                <span>Direct rapid troubleshooting with a 2-hour target fix time and hands-on tuning.</span>
              </div>
            </div>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">03 · Marketing &amp; Brand Wing</span>
              <strong className="sa-price-fig">$750</strong>
              <span className="sa-price-term">Full business media shoot</span>
            </div>
            <h2>Top-to-bottom photography &amp; videography package</h2>
            <p>
              Built for trades, local operators, and physical product businesses. I come out and
              shoot your job sites, crew, space, and physical products, giving you a real visual
              library for your website, Google listing, and branded content workflows for months.
            </p>
            <ul className="sa-price-list">
              <li>Full on-location photography and video shoot across job sites, crew, space, and products</li>
              <li>Locked brand kits covering your exact colors, fonts, layouts, and gradients</li>
              <li>Trained custom product models so every physical item renders accurately from every angle</li>
              <li>You own 100% of the finished assets, with motion design and CGI add-ons available</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell sa-price-consult">
            <div className="sa-price-top">
              <span className="sa-cell-num">04 · Software Replacement Consulting</span>
              <strong className="sa-price-fig">Custom Quote</strong>
              <span className="sa-price-term">Scoped to what you need</span>
            </div>
            <h2>Replace expensive software you barely use</h2>
            <p>
              We never force software replacements. Yet when bloated $200/month+ scheduling,
              inventory, or CRM subscriptions are draining cash, we build a lean custom version you
              own and wrap it straight into Merlin.
            </p>
            <ul className="sa-price-list">
              <li>Line-by-line review of your current monthly software spend</li>
              <li>Lean custom CRMs, scheduling apps, inventory tools, or internal portals wrapped into Merlin</li>
              <li>Zero forced buy-in: keep what works and replace only the bloated subscriptions</li>
              <li>Start with a free 30-minute consultation to see what you can cut</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Book a free 30-minute consultation right now.</h2>
          <p>
            Reach out directly for a free quote and software review. No sales scripts, no pressure.
          </p>
        </div>
        <div className="sa-page-cta-actions">
          <button type="button" className="sa-btn-secondary" onClick={() => onNavigate('system')}>
            What is Stay Automatic
          </button>
          <a
            href={`mailto:${contactEmail}?subject=Free%2030-Minute%20Consultation`}
            className="sa-btn-primary"
          >
            Book Free 30-Min Consult
          </a>
        </div>
      </section>
    </div>
  )
}
