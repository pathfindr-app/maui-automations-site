export function PricingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">Pricing &amp; Packages · Free 30-Min Consultations</span>
        <h1>Scoped to your business, built to last.</h1>
        <p className="sa-subhero-lede">
          Every setup plugs into your existing tools, keeps every account in your hands, and gives
          you full ownership of what we build. Book a free 30-minute consultation for an exact
          quote.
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
              Scoped to your business and team size. We connect your tools, safeguard your Merlin
              workspace, launch your core automations, and train your team to build new workflows on
              your own.
            </p>
            <ul className="sa-price-list">
              <li>Free 30-minute consultation followed by official discovery</li>
              <li>Direct connection to your existing tools (full account access)</li>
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
              Keep your system sharp as your business grows. We review your stack, vet workflows
              your team builds, guide new tool decisions, and step in whenever anything needs
              tuning.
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
              Kyle shoots your business on location: your space, job sites, products, and team. You
              get a real visual library built for your website, Google listing, and locked brand
              templates.
            </p>
            <ul className="sa-price-list">
              <li>Full on-location photography and video shoot</li>
              <li>You own 100% of the finished assets</li>
              <li>Pairs directly with our composition guides and locked brand templates</li>
              <li>Motion design and CGI add-ons available per project</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell sa-price-consult">
            <div className="sa-price-top">
              <span className="sa-cell-num">04 · Software Replacement Consulting</span>
              <strong className="sa-price-fig">Custom Quote</strong>
              <span className="sa-price-term">Scoped to what you need</span>
            </div>
            <h2>Streamline your stack with custom tools</h2>
            <p>
              We review your monthly software stack and build focused tools directly inside Merlin,
              tailored to how your team actually works.
            </p>
            <ul className="sa-price-list">
              <li>Line-by-line review of your current monthly software stack</li>
              <li>Custom-built CRMs, inventory tools, quoting apps, or internal portals</li>
              <li>Faster, cleaner, and built around how your team works</li>
              <li>Start with a free 30-minute consultation to map what you can simplify</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Book a free 30-minute consultation.</h2>
          <p>
            Reach out directly for a free quote and software review. No sales scripts, no pressure.
          </p>
        </div>
        <div className="sa-page-cta-actions">
          <button type="button" className="sa-btn-secondary" onClick={() => onNavigate('system')}>
            How It Works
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
