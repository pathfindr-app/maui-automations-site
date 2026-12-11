import { TeHardwareIcon } from '../components/TeHardwareIcons'

export function PricingPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">Pricing &amp; Packages · Free 30-Min Consultations</span>
        <h1>Scoped to your business, built to last.</h1>
        <p className="sa-subhero-lede">
          Every setup plugs into your existing tools, keeps every account in your hands, and gives
          you full ownership of what I build. Start with a free 30-minute consultation.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <div className="sa-price-head-row">
                <div className="sa-price-head-copy">
                  <span className="sa-cell-num">01 · Core Build</span>
                  <strong className="sa-price-fig">Free Quote</strong>
                  <span className="sa-price-term">
                    Milestone-based · Scoped after 1-hour discovery
                  </span>
                </div>
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="build" size={36} />
                </div>
              </div>
            </div>
            <h2>Full tool connection &amp; custom automations</h2>
            <p>
              You only pay as working pieces go live. Milestone 1 connects your tools and accounts.
              Milestone 2 covers launch and team training. Each contracted automation is billed
              after a live demo and sign-off.
            </p>
            <ul className="sa-price-list">
              <li>Free 30-minute fit call followed by 1-hour discovery</li>
              <li>Direct connection to your AI provider and existing tools</li>
              <li>Per-automation live demo, sign-off, and clean key handoff</li>
              <li>Full ownership with cloud or office machine options</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <div className="sa-price-head-row">
                <div className="sa-price-head-copy">
                  <span className="sa-cell-num">
                    02 · Ongoing Support &amp; Forward-Deployed Engineering
                  </span>
                  <strong className="sa-price-fig">$50 - $750+/mo</strong>
                  <span className="sa-price-term">
                    Per month · Tiered support &amp; embedded engineering
                  </span>
                </div>
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="support" size={36} />
                </div>
              </div>
            </div>
            <h2>Monitoring, team training &amp; embedded engineering</h2>
            <p>
              Keep your system sharp as your business grows, from automated assistant support up to
              having me embedded directly as your Forward-Deployed Engineer.
            </p>
            <div className="sa-tier-list">
              <div className="sa-tier-row">
                <strong>Essentials · $50/mo</strong>
                <span>
                  Direct access to my backend Merlin assistant for automated, system-specific
                  guidance.
                </span>
              </div>
              <div className="sa-tier-row">
                <strong>Growth · $200/mo</strong>
                <span>
                  Ongoing stack audits, tool recommendations, priority troubleshooting, and
                  automated Git system backups (no sensitive client data stored).
                </span>
              </div>
              <div className="sa-tier-row">
                <strong>Forward-Deployed Engineer · $750+/mo</strong>
                <span>
                  Officially add me as your Forward-Deployed Engineer: weekly standup calls, direct
                  troubleshooting with a 2-hour response target, instant AI provider failovers, and
                  ongoing automation expansion.
                </span>
              </div>
            </div>
            <p className="sa-tier-note">
              Focused on keeping your automations and ops humming; standalone custom software builds
              are quoted separately.
            </p>
          </article>

          <article className="sa-grid-cell sa-price-cell">
            <div className="sa-price-top">
              <div className="sa-price-head-row">
                <div className="sa-price-head-copy">
                  <span className="sa-cell-num">03 · Marketing &amp; Brand Wing</span>
                  <strong className="sa-price-fig">$750</strong>
                  <span className="sa-price-term">Full business media shoot</span>
                </div>
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="media" size={36} />
                </div>
              </div>
            </div>
            <h2>On-location photography &amp; video library</h2>
            <p>
              I shoot your business on location: your space, job sites, products, and team. You get
              a real visual library built for your website, Google listing, and locked brand
              templates.
            </p>
            <ul className="sa-price-list">
              <li>Full on-location photography and video shoot</li>
              <li>You own 100% of the finished assets</li>
              <li>Pairs directly with my quick shoot guides and locked brand kit</li>
              <li>Motion design and CGI add-ons scoped per project</li>
            </ul>
          </article>

          <article className="sa-grid-cell sa-price-cell sa-price-consult">
            <div className="sa-price-top">
              <div className="sa-price-head-row">
                <div className="sa-price-head-copy">
                  <span className="sa-cell-num">04 · Custom Tools &amp; Software Replacement</span>
                  <strong className="sa-price-fig">Custom Quote</strong>
                  <span className="sa-price-term">
                    Scoped separately · Standalone tools you own
                  </span>
                </div>
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="custom" size={36} />
                </div>
              </div>
            </div>
            <h2>Streamline your stack with custom tools</h2>
            <p>
              Looking to build a standalone CRM, inventory tracker, quoting app, or custom internal
              portal? I scope and build focused tools tailored to your operation and owned outright
              by you.
            </p>
            <ul className="sa-price-list">
              <li>Line-by-line review of your current monthly software stack</li>
              <li>Custom CRMs, inventory trackers, quoting apps, or internal portals</li>
              <li>Clean integration straight into your Merlin workspace</li>
              <li>Scoped independently from monthly automation support</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="sa-page-section">
        <div className="sa-infra-strip">
          <div className="sa-infra-grid">
            <div className="sa-infra-cell">
              <div className="sa-infra-head">
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="server" size={34} />
                </div>
                <span className="sa-cell-num">Built-In Operating Costs</span>
              </div>
              <h2>Cloud Computer (VPS) + Your AI Provider</h2>
              <p>
                I handle the full server setup and plug in your existing AI subscription (like
                ChatGPT or Claude). You hold those accounts directly, so your system runs 24/7
                whether I am on retainer or not.
              </p>
            </div>

            <div className="sa-infra-cell">
              <div className="sa-infra-head">
                <div className="sa-te-icon-box" aria-hidden="true">
                  <TeHardwareIcon kind="key" size={34} />
                </div>
                <span className="sa-cell-num">Typical Monthly Run Cost</span>
              </div>
              <strong className="sa-infra-fig">$40 - $250+/mo</strong>
              <p>
                Depends on company size and daily workload. Even paired with ongoing engineering
                support, a 24/7 system with a dedicated engineer still costs a fraction of a
                part-time hire.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Book a free 30-minute consultation.</h2>
          <p>
            Reach out directly for a relaxed fit call and software review. No sales scripts, no
            pressure.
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
