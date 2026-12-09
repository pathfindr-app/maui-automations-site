import { CreativeAddonSection } from './components/CreativeAddonSection'
import { MerlinSection } from './components/MerlinSection'
import { PhoneStage } from './components/PhoneStage'
import { MerlinEmblem } from './components/RealBrandLogos'

function App() {
  const contactEmail = 'kylericketts@protonmail.com'
  const contactPhone = '808.250.7337'

  return (
    <div className="sa-root theme-swiss">
      {/* Minimal Mobile-First Header */}
      <header className="sa-header">
        <div className="sa-container sa-header-inner">
          <a href="#top" className="sa-wordmark" aria-label="Stay Automatic home">
            <span className="sa-mark" aria-hidden="true">
              <MerlinEmblem size={17} />
            </span>
            <span>Stay Automatic</span>
          </a>

          <a
            href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
            className="sa-header-cta"
          >
            Book a Walkthrough
          </a>
        </div>
      </header>

      <main id="top">
        {/* SECTION 0: HERO + LIVE PHONE DEMO */}
        <section className="sa-hero" aria-label="Stay Automatic overview">
          <div className="sa-container sa-hero-grid">
            <div className="sa-hero-copy">
              <p className="sa-eyebrow">Stay Automatic · Built around Merlin</p>

              <h1>One place to run every part of your business.</h1>

              <p className="sa-hero-lede">
                We build your business one central home around <strong>Merlin</strong>—our system
                that connects your website manager, financial infrastructure, marketing, inventory,
                and staff scheduling. Any part of your business we can create or automate, connected
                together in one calm place.
              </p>

              <div className="sa-hero-actions">
                <a
                  href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                  className="sa-btn-primary"
                >
                  Book a Walkthrough
                </a>
                <a href="#merlin" className="sa-btn-secondary">
                  See Merlin Live
                </a>
              </div>
            </div>

            <div className="sa-hero-media">
              <PhoneStage />
            </div>
          </div>
        </section>

        {/* CONDENSED CORE SECTIONS (01 - 02) */}
        <div className="sa-container">
          <MerlinSection />
          <CreativeAddonSection />
        </div>

        {/* SECTION 03: DIRECT PARTNERSHIP CLOSE */}
        <section id="walkthrough" className="sa-close-section">
          <div className="sa-container">
            <div className="sa-close-card">
              <div className="sa-close-copy">
                <span className="sa-index">03 · Direct Support</span>
                <h2>Small roster. Direct access to who built it.</h2>
                <p>
                  We aren’t scaling to thousands of generic accounts. You work directly with the
                  person building your website, setting up Merlin, and shooting your creative
                  assets.
                </p>
              </div>
              <div className="sa-close-actions">
                <a
                  href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                  className="sa-btn-primary"
                >
                  Book a Walkthrough
                </a>
                <div className="sa-close-direct">
                  <a href="tel:8082507337">{contactPhone}</a>
                  <span aria-hidden="true">·</span>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sa-footer">
        <div className="sa-container sa-footer-inner">
          <span>© {new Date().getFullYear()} Stay Automatic</span>
          <span>Merlin Operations · Photography · Motion · CGI</span>
        </div>
      </footer>
    </div>
  )
}

export default App
