import { useEffect, useState } from 'react'
import { CreativeAddonSection } from './components/CreativeAddonSection'
import { MerlinSection } from './components/MerlinSection'
import { PhoneStage } from './components/PhoneStage'
import { MerlinEmblem } from './components/RealBrandLogos'
import { AboutPage } from './pages/AboutPage'
import { ClientsPage } from './pages/ClientsPage'
import { MerlinPage } from './pages/MerlinPage'
import { PricingPage } from './pages/PricingPage'

type PageRoute = 'home' | 'merlin' | 'clients' | 'pricing' | 'about'

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'merlin', label: 'Merlin' },
  { id: 'clients', label: 'Clients' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
]

function getRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home'
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  if (raw === 'merlin' || raw === 'clients' || raw === 'pricing' || raw === 'about') {
    return raw
  }
  return 'home'
}

function App() {
  const [route, setRoute] = useState<PageRoute>(getRouteFromHash)
  const contactEmail = 'kyle@stayautomatic.com'
  const contactPhone = '808.250.7337'

  useEffect(() => {
    const onHash = () => setRoute(getRouteFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function navigate(next: string) {
    const target: PageRoute =
      next === 'merlin' || next === 'clients' || next === 'pricing' || next === 'about'
        ? next
        : 'home'
    setRoute(target)
    window.location.hash = target === 'home' ? '#/' : `#/${target}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="sa-root theme-swiss">
      {/* Swiss Industrial Header + Clean Page Navigation */}
      <header className="sa-header">
        <div className="sa-container sa-header-inner">
          <a
            href="#/"
            className="sa-wordmark"
            aria-label="Stay Automatic home"
            onClick={(e) => {
              e.preventDefault()
              navigate('home')
            }}
          >
            <span className="sa-mark" aria-hidden="true">
              <MerlinEmblem size={17} />
            </span>
            <span>Stay Automatic</span>
          </a>

          <nav className="sa-nav-desktop" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#/${item.id}`}
                className={`sa-nav-link ${route === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
            className="sa-header-cta"
          >
            Book a Walkthrough
          </a>
        </div>

        {/* Strict 4-Column Swiss Grid Mobile Navigation */}
        <nav className="sa-nav-mobile" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              className={`sa-nav-mob-link ${route === item.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                navigate(item.id)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        {route === 'merlin' && <MerlinPage onNavigate={navigate} />}
        {route === 'clients' && <ClientsPage onNavigate={navigate} />}
        {route === 'pricing' && <PricingPage onNavigate={navigate} />}
        {route === 'about' && <AboutPage onNavigate={navigate} />}

        {route === 'home' && (
          <>
            {/* SECTION 0: HERO + CUTOUT MERLIN + CUTOUT PHONE CHAT EXAMPLE */}
            <section className="sa-hero" aria-label="Stay Automatic overview">
              <div className="sa-container sa-hero-grid">
                <div className="sa-hero-copy">
                  <div className="sa-hero-merlin-lockup">
                    <img
                      src="./merlin-idle.gif"
                      alt="Merlin animated pixel mascot"
                      className="sa-merlin-cutout"
                      width={54}
                      height={54}
                    />
                    <p className="sa-eyebrow">Stay Automatic · Built around Merlin</p>
                  </div>

                  <h1>One place to run every part of your business.</h1>

                  <p className="sa-hero-lede">
                    We connect every part of your business—your website manager, finances,
                    marketing, inventory, and team schedule—into <strong>Merlin</strong>: one clean
                    dashboard and simple chat interface you rarely ever have to leave.
                  </p>

                  <div className="sa-hero-actions">
                    <a
                      href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                      className="sa-btn-primary"
                    >
                      Book a Walkthrough
                    </a>
                    <a
                      href="#merlin-live"
                      className="sa-btn-secondary"
                      onClick={(e) => {
                        e.preventDefault()
                        document.getElementById('merlin-live')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                    >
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
              <MerlinSection onNavigate={navigate} />
              <CreativeAddonSection onNavigate={navigate} />
            </div>

            {/* SECTION 03: REAL CLIENTS STRIP + DIRECT PARTNERSHIP CLOSE */}
            <section id="walkthrough" className="sa-close-section">
              <div className="sa-container">
                <div className="sa-client-strip">
                  <div className="sa-client-strip-head">
                    <span className="sa-index">03 · Trusted by Real Operators</span>
                    <button
                      type="button"
                      className="sa-inline-link"
                      onClick={() => navigate('clients')}
                    >
                      Read client stories →
                    </button>
                  </div>
                  <div className="sa-client-names">
                    <span>South Pacific Kayaks</span>
                    <span>Outrigger Pizza Co.</span>
                    <span>Property Claims Consulting</span>
                    <span>Lava Roofing</span>
                    <span>Maui Excellence Charters</span>
                  </div>
                </div>

                <div className="sa-close-card">
                  <div className="sa-close-copy">
                    <span className="sa-index">Direct Support · $1,750 Setup · $200/mo 6-Hr Fix Target</span>
                    <h2>Small roster. Direct access to who built it.</h2>
                    <p>
                      We aren’t scaling to thousands of generic accounts. You work directly with
                      Kyle—building your Merlin setup in parallel, cutting bloated software costs,
                      and handling real media production under one roof.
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
          </>
        )}
      </main>

      <footer className="sa-footer">
        <div className="sa-container sa-footer-inner">
          <span>© {new Date().getFullYear()} Stay Automatic</span>
          <div className="sa-footer-links">
            <a
              href="#/merlin"
              onClick={(e) => {
                e.preventDefault()
                navigate('merlin')
              }}
            >
              What is Merlin
            </a>
            <a
              href="#/clients"
              onClick={(e) => {
                e.preventDefault()
                navigate('clients')
              }}
            >
              Clients
            </a>
            <a
              href="#/pricing"
              onClick={(e) => {
                e.preventDefault()
                navigate('pricing')
              }}
            >
              Pricing
            </a>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault()
                navigate('about')
              }}
            >
              About
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
