import { useEffect, useState } from 'react'
import { CreativeAddonSection } from './components/CreativeAddonSection'
import { MerlinSection } from './components/MerlinSection'
import { PhoneStage } from './components/PhoneStage'
import { MerlinEmblem } from './components/RealBrandLogos'

export type DesignDirection = 'editorial' | 'swiss' | 'studio'

const DIRECTIONS: { id: DesignDirection; code: string; name: string; shortName: string; ref: string }[] = [
  { id: 'editorial', code: 'A', name: 'Warm Editorial', shortName: 'Editorial', ref: 'Daylight × Pentagram' },
  { id: 'swiss', code: 'B', name: 'Swiss Industrial', shortName: 'Swiss', ref: 'Teenage Engineering × Panic' },
  { id: 'studio', code: 'C', name: 'Stark Studio', shortName: 'Studio', ref: 'Basement × Metalab' },
]

function parseInitialState(): {
  direction: DesignDirection
  compareMode: boolean
  isEmbed: boolean
} {
  if (typeof window === 'undefined') {
    return { direction: 'editorial', compareMode: false, isEmbed: false }
  }
  const params = new URLSearchParams(window.location.search)
  const v = params.get('v')
  const direction: DesignDirection =
    v === 'swiss' || v === 'studio' || v === 'editorial' ? v : 'editorial'
  const compareMode = params.get('compare') === '1'
  const isEmbed = params.get('embed') === '1'
  return { direction, compareMode, isEmbed }
}

function CompareAllThree({
  onSelectFull,
}: {
  onSelectFull: (dir: DesignDirection) => void
}) {
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'mobile'>('mobile')
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : './'

  return (
    <div className="sa-compare-deck">
      <header className="sa-deck-header">
        <div className="sa-deck-title">
          <strong>Stay Automatic — Direction Compare</strong>
          <span>All 3 live interactive builds side by side</span>
        </div>
        <div className="sa-deck-controls">
          <div className="sa-deck-toggle" role="tablist" aria-label="Compare viewport size">
            <button
              type="button"
              role="tab"
              aria-selected={previewWidth === 'mobile'}
              className={previewWidth === 'mobile' ? 'is-active' : ''}
              onClick={() => setPreviewWidth('mobile')}
            >
              Mobile 390px
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={previewWidth === 'desktop'}
              className={previewWidth === 'desktop' ? 'is-active' : ''}
              onClick={() => setPreviewWidth('desktop')}
            >
              Desktop
            </button>
          </div>
          <button
            type="button"
            className="sa-deck-exit"
            onClick={() => onSelectFull('editorial')}
          >
            Exit Compare
          </button>
        </div>
      </header>

      <div className={`sa-deck-grid mode-${previewWidth}`}>
        {DIRECTIONS.map((dir) => (
          <div key={dir.id} className="sa-deck-col">
            <div className="sa-deck-col-bar">
              <div>
                <b>Direction {dir.code} · {dir.name}</b>
                <small>{dir.ref}</small>
              </div>
              <button
                type="button"
                className="sa-deck-open"
                onClick={() => onSelectFull(dir.id)}
              >
                Open Full ↗
              </button>
            </div>
            <div className="sa-deck-frame-wrap">
              <iframe
                title={`Stay Automatic Direction ${dir.code} — ${dir.name}`}
                src={`${baseUrl}?v=${dir.id}&embed=1`}
                className={`sa-deck-iframe ${previewWidth === 'mobile' ? 'is-mobile' : 'is-desktop'}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const initial = parseInitialState()
  const [direction, setDirection] = useState<DesignDirection>(initial.direction)
  const [compareMode, setCompareMode] = useState<boolean>(initial.compareMode)
  const isEmbed = initial.isEmbed

  const contactEmail = 'kylericketts@protonmail.com'
  const contactPhone = '808.250.7337'

  useEffect(() => {
    if (isEmbed || typeof window === 'undefined') return
    const url = new URL(window.location.href)
    if (compareMode) {
      url.searchParams.set('compare', '1')
      url.searchParams.delete('v')
    } else {
      url.searchParams.delete('compare')
      url.searchParams.set('v', direction)
    }
    window.history.replaceState({}, '', url.toString())
  }, [direction, compareMode, isEmbed])

  useEffect(() => {
    document.documentElement.dataset.theme = direction
    const themeColor =
      direction === 'swiss' ? '#e8e9e6' : direction === 'studio' ? '#0a0a0b' : '#f5f3ee'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', themeColor)
  }, [direction])

  if (compareMode && !isEmbed) {
    return (
      <CompareAllThree
        onSelectFull={(dir) => {
          setDirection(dir)
          setCompareMode(false)
        }}
      />
    )
  }

  return (
    <div className={`sa-root theme-${direction}`}>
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

      {/* Floating Direction Switcher & Side-by-Side Compare Bar (hidden inside compare iframes) */}
      {!isEmbed && (
        <nav className="sa-switcher" aria-label="Compare visual directions">
          {DIRECTIONS.map((dir) => (
            <button
              key={dir.id}
              type="button"
              className={`sa-sw-btn ${direction === dir.id ? 'is-active' : ''}`}
              onClick={() => setDirection(dir.id)}
            >
              <span>{dir.code}</span>
              <b className="sa-sw-long">{dir.name}</b>
              <b className="sa-sw-short">{dir.shortName}</b>
            </button>
          ))}
          <button
            type="button"
            className="sa-sw-btn sa-sw-compare"
            onClick={() => setCompareMode(true)}
          >
            <b className="sa-sw-long">Compare All 3</b>
            <b className="sa-sw-short">3-Up</b>
          </button>
        </nav>
      )}
    </div>
  )
}

export default App
