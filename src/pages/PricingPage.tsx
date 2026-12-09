export function PricingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">Pricing &amp; Packages · Free 30-Min Consultations Open Now</span>
        <h1>Straightforward setup, rapid human support, and zero bloat.</h1>
        <p className="sa-subhero-lede">
          Every setup runs in parallel with your existing tools so you never lose direct access, and
          you own everything we build. Book a free 30-minute consultation to scope your exact setup.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">01 · Core Setup</span>
              <strong className="sa-price-fig">Starts at $1,750</strong>
              <span className="sa-price-term">One-time build · Based on scope, team size &amp; users</span>
            </div>
            <h2>Top-to-bottom tool connection + 3 workflows</h2>
            <p>
              We connect your existing accounts in parallel, set up your Merlin dashboard and chat
              interface, and build your first three core automations (including recommended
              workflows like turning a single phone photo and note into consistently branded posts
              across all your social channels and website). Final quote depends on scope, company
              size, and number of users.
            </p>
            <ul className="sa-price-list">
              <li>Parallel connection to your existing tools (direct access guaranteed)</li>
              <li>3 custom automated workflows built and tested</li>
              <li>No vendor lock-in (cloud, free, or offline local options)</li>
              <li>Full stack ownership so you can run it independently anytime</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">02 · Ongoing Support</span>
              <strong className="sa-price-fig">$200</strong>
              <span className="sa-price-term">Per month · 2-hour target fix time</span>
            </div>
            <h2>Rapid troubleshooting: 2-hour target fix time</h2>
            <p>
              Direct human access to Kyle whenever something breaks, changes, or needs tuning. Our
              target is not just getting you a reply within two hours. Our target is getting you an
              actual fix or working solution back within two hours.
            </p>
            <ul className="sa-price-list">
              <li>Direct support from Kyle with no ticket queues or outsourced helpdesks</li>
              <li>2-hour target response and resolution time</li>
              <li>Keeps us attached to your project as your tools evolve</li>
              <li>Additional custom automations scoped and priced transparently as needed</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <span className="sa-cell-num">03 · Marketing &amp; Brand Wing</span>
              <strong className="sa-price-fig">$750</strong>
              <span className="sa-price-term">Full business media shoot</span>
            </div>
            <h2>Top-to-bottom photography &amp; videography package</h2>
            <p>
              I come out and shoot your business inside and out (your space, products, food, and
              team), giving you a real visual library that covers your website, Google listing, and
              Merlin marketing workflows for months.
            </p>
            <ul className="sa-price-list">
              <li>Full on-location photography and video shoot, inside and out</li>
              <li>You own 100% of the finished assets</li>
              <li>Pairs directly with our composition guides and Merlin brand formatting</li>
              <li>Motion design and CGI add-ons available per project</li>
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
              Paying hundreds or thousands every month for a bloated CRM, inventory manager, or
              specialty tool when you only use one feature? We audit what you are spending on
              software and build leaner, custom-fitted replacements you actually own.
            </p>
            <ul className="sa-price-list">
              <li>Line-by-line review of your current monthly software spend</li>
              <li>Custom-built CRMs, inventory tools, quoting apps, or internal portals</li>
              <li>Cheaper, faster, and tailored strictly to how your team works</li>
              <li>Start with a free 30-minute consultation to see what you can cut</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Book a free 30-minute consultation right now.</h2>
          <p>Reach out directly to review your current software spend and workflows. No sales scripts, no pressure.</p>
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
