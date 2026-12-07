import { ChaosToOrderSection } from './components/ChaosToOrderSection'
import { CustomModelsSection } from './components/CustomModelsSection'
import { HermesStackSection } from './components/HermesStackSection'
import { MissionControlSection } from './components/MissionControlSection'
import { OperationsGridSection } from './components/OperationsGridSection'
import { PhoneStage } from './components/PhoneStage'

function App() {
  const contactEmail = 'kylericketts@protonmail.com'
  const contactPhone = '808.250.7337'

  return (
    <div className="site-root">
      {/* Ultra-Minimal Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-wordmark" aria-label="Stay Automatic home">
            <span className="brand-mark" aria-hidden="true" />
            <span>Stay</span> Automatic
          </a>

          <div className="header-actions">
            <a
              href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
              className="nav-cta"
            >
              Book a Walkthrough
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="hero-section" aria-label="Stay Automatic overview">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="kicker-dot" aria-hidden="true" />
                Websites · Real Photography · Business Operations
              </div>

              <h1>
                One place to run <em>every part</em> of your business.
              </h1>

              <p className="hero-lede">
                We build your website and give you one simple Business Manager with full control
                over it—connecting your hours, real photography, social media, staff scheduling,
                reviews, and logins into a single calm interface with direct local support.
              </p>

              <div className="hero-buttons">
                <a
                  href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                  className="btn-primary"
                >
                  Book a Walkthrough <span>→</span>
                </a>
                <a href="#mission-control" className="btn-secondary">
                  Explore Live Dashboard
                </a>
              </div>

              <div className="hero-proof-strip">
                <div>
                  <strong>One central home</strong>
                  <span>Website, socials, staff, reviews &amp; logins organized together</span>
                </div>
                <div>
                  <strong>Real photo &amp; brand</strong>
                  <span>Professional shoots + custom-trained brand layouts</span>
                </div>
                <div>
                  <strong>Direct support</strong>
                  <span>Small client roster—work directly with who built it</span>
                </div>
              </div>
            </div>

            <div className="hero-device-col">
              <PhoneStage />
            </div>
          </div>
        </section>

        {/* MAIN SECTIONS (01 - 05) */}
        <div className="container">
          <ChaosToOrderSection />
          <MissionControlSection />
          <CustomModelsSection />
          <OperationsGridSection />
          <HermesStackSection />
        </div>

        {/* CLOSING CTA */}
        <section className="closing-section">
          <div className="container closing-card">
            <div>
              <p className="eyebrow">Small Roster · Built on Maui</p>
              <h2>
                Less busywork. Lower stress. <em>Everything organized in one place.</em>
              </h2>
              <p className="closing-sub">
                We partner directly with a small roster of business owners we align with—handling
                your website, real photography, branding, and custom AI harness with direct personal
                support from day one.
              </p>
            </div>
            <div className="closing-actions">
              <a
                href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                className="btn-primary"
              >
                Book a 20-minute Walkthrough <span>→</span>
              </a>
              <div className="closing-direct">
                <a href="tel:8082507337">{contactPhone}</a>
                <span>·</span>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Stay Automatic</span>
          <span>Websites · Real Photography · Custom Hermes Harness</span>
        </div>
      </footer>
    </div>
  )
}

export default App
