import { ChaosToOrderSection } from './components/ChaosToOrderSection'
import { CustomModelsSection } from './components/CustomModelsSection'
import { HermesStackSection } from './components/HermesStackSection'
import { MissionControlSection } from './components/MissionControlSection'
import { OperationsGridSection } from './components/OperationsGridSection'
import { PhoneStage } from './components/PhoneStage'
import { MerlinEmblem } from './components/RealBrandLogos'

function App() {
  const contactEmail = 'kylericketts@protonmail.com'
  const contactPhone = '808.250.7337'

  return (
    <div className="site-root">
      {/* Ultra-Minimal Architectural Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-wordmark" aria-label="Stay Automatic home">
            <span className="brand-mark-emblem" aria-hidden="true">
              <MerlinEmblem size={18} />
            </span>
            <span>Stay</span> Automatic
          </a>

          <div className="header-actions">
            <a
              href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
              className="nav-cta"
            >
              Book a Walkthrough <span aria-hidden="true">↗</span>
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
                <span className="kicker-rule" aria-hidden="true" />
                <span>00 // WEBSITES · REAL PHOTOGRAPHY · MERLIN AI</span>
              </div>

              <h1>
                One place to run <em>every part</em> of your business.
              </h1>

              <p className="hero-lede">
                We build your website and pair it with <strong>Merlin</strong>—your single Business
                Manager connecting website updates, Square &amp; Stripe finances, inventory alerts,
                real photography, social media, and staff scheduling into one calm interface with
                direct local support.
              </p>

              <div className="hero-buttons">
                <a
                  href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                  className="btn-primary"
                >
                  Book a Walkthrough <span>→</span>
                </a>
                <a href="#mission-control" className="btn-secondary">
                  Explore Merlin Dashboard
                </a>
              </div>

              <div className="hero-proof-strip">
                <div>
                  <small>01</small>
                  <strong>One central home</strong>
                  <span>Website, finances, inventory, socials &amp; staff together</span>
                </div>
                <div>
                  <small>02</small>
                  <strong>Real photo &amp; brand</strong>
                  <span>On-site shoots + custom-trained brand layout model</span>
                </div>
                <div>
                  <small>03</small>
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

        {/* CLOSING CTA — Studio Dossier Card */}
        <section className="closing-section">
          <div className="container closing-card">
            <div className="closing-tab" aria-hidden="true">
              FILE // NEW PARTNER INQUIRY
            </div>
            <div className="closing-grid">
              <div>
                <p className="eyebrow">Small Roster · Built on Maui</p>
                <h2>
                  Less busywork. Lower stress. <em>Everything organized under Merlin.</em>
                </h2>
                <p className="closing-sub">
                  We partner directly with a small roster of business owners we align with—handling
                  your website, real photography, branding, and custom Merlin setup with personal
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
                  <span>/</span>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Stay Automatic</span>
          <span>Websites · Real Photography · Merlin Business Operations</span>
        </div>
      </footer>
    </div>
  )
}

export default App
