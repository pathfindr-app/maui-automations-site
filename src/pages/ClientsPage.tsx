import { useEffect, useRef, useState } from 'react'

type Testimonial = {
  id: string
  client: string
  location: string
  focus: string
  quote: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'lava',
    client: 'Lava Roofing',
    location: 'Maui, HI · Roofing & Exteriors',
    focus: 'Field inspection reports & first-quote presentation',
    quote:
      'Putting together a roof inspection report used to be such a long process that a lot of our reps just skipped it. Stay Automatic set us up so all our reps have to do is take photos on the roof and send a quick voice note. Merlin automatically creates a branded, consistent inspection report for the homeowner.',
  },
  {
    id: 'pcc',
    client: 'Property Claims Consulting',
    location: 'Texas · Claims Consulting',
    focus: 'Google, Smartsheet & stakeholder updates',
    quote:
      'I used to spend hours every day bouncing between tabs, Smartsheet, and email, getting lost trying to keep everyone current. Now I get all of my updates in one place and send updates out to every pertinent party with a single message and total confidence.',
  },
  {
    id: 'mec',
    client: 'Maui Excellence Charters',
    location: 'Maui, HI · Ocean Charters & Snorkel Tours',
    focus: 'Media packages, social growth & evening admin',
    quote:
      'Since Kyle came on board, our social media actually drives real engagement and bookings through his media packages. The automation and admin workflows have been just as big, handing us our evenings back when free time is already at a premium.',
  },
  {
    id: 'spk',
    client: 'South Pacific Kayaks',
    location: 'Maui, HI · Ocean Charters',
    focus: 'Weather cancellations & guest outreach',
    quote:
      'When the weather turns bad and we have to cancel or reschedule trips, I used to log into separate accounts, copy and paste info, and send emails one by one. Now I just tell Merlin we are canceling tomorrow for conditions and need to reach everyone. Every guest gets contacted automatically by email, text, WhatsApp, or phone call.',
  },
  {
    id: 'outrigger',
    client: 'Outrigger Pizza Company',
    location: 'Maui, HI · Food & Beverage',
    focus: 'Daily social media & staff photo workflow',
    quote:
      'I always had trouble getting my employees to send me pictures of our pizzas for daily social media marketing. Now they just snap a picture and send it straight to Merlin, and it automatically captions, schedules, posts, and follows up.',
  },
]

const MANUAL_SCROLL_RELEASE_PX = 80
const READING_SWEET_SPOT_RATIO = 0.42

export function ClientsPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'
  const [activeId, setActiveId] = useState<string | null>(TESTIMONIALS[0].id)
  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const manualLockScrollY = useRef<number | null>(null)

  useEffect(() => {
    let rafId = 0

    const updateActiveFromScroll = () => {
      rafId = 0

      if (manualLockScrollY.current !== null) {
        if (Math.abs(window.scrollY - manualLockScrollY.current) < MANUAL_SCROLL_RELEASE_PX) {
          return
        }
        manualLockScrollY.current = null
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY <= 12) {
        setActiveId((prev) => (prev === TESTIMONIALS[0].id ? prev : TESTIMONIALS[0].id))
        return
      }
      if (maxScroll > 0 && window.scrollY >= maxScroll - 24) {
        const lastId = TESTIMONIALS[TESTIMONIALS.length - 1].id
        setActiveId((prev) => (prev === lastId ? prev : lastId))
        return
      }

      const sweetSpot = window.innerHeight * READING_SWEET_SPOT_RATIO
      let closestId: string | null = null
      let closestDist = Number.POSITIVE_INFINITY

      TESTIMONIALS.forEach((item, idx) => {
        const el = itemRefs.current[idx]
        if (!el) return
        const rect = el.getBoundingClientRect()
        const centerY = rect.top + rect.height / 2
        const dist = Math.abs(centerY - sweetSpot)
        if (dist < closestDist) {
          closestDist = dist
          closestId = item.id
        }
      })

      if (closestId !== null) {
        setActiveId((prev) => (prev === closestId ? prev : closestId))
      }
    }

    const scheduleUpdate = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(updateActiveFromScroll)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  function handleToggle(id: string) {
    manualLockScrollY.current = window.scrollY
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">Clients &amp; Partners</span>
        <h1>Who I work with.</h1>
        <p className="sa-subhero-lede">
          Real businesses using Stay Automatic to clear daily friction and build systems tailored to
          how they actually run.
        </p>
      </section>

      <section className="sa-page-section sa-client-section" aria-label="Client testimonials">
        <p className="sa-client-hint">Scroll or tap a client to read their story</p>

        <div className="sa-client-accordion">
          {TESTIMONIALS.map((item, idx) => {
            const isOpen = activeId === item.id
            const num = `0${idx + 1}`
            const triggerId = `client-trigger-${item.id}`
            const panelId = `client-panel-${item.id}`

            return (
              <article
                key={item.id}
                ref={(node) => {
                  itemRefs.current[idx] = node
                }}
                className={`sa-client-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  id={triggerId}
                  className="sa-client-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                >
                  <span className="sa-client-num">{num}</span>
                  <span className="sa-client-identity">
                    <strong className="sa-client-name">{item.client}</strong>
                    <span className="sa-client-loc">{item.location}</span>
                  </span>
                  <span className="sa-client-focus">{item.focus}</span>
                  <span className="sa-client-toggle" aria-hidden="true">
                    {isOpen ? '\u2212' : '+'}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className="sa-client-panel"
                >
                  <div className="sa-client-panel-inner">
                    <blockquote className="sa-client-quote">“{item.quote}”</blockquote>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Want to see what Merlin and I can take off your plate?</h2>
          <p>Book a free 30-minute consultation to walk through your workflow.</p>
        </div>
        <div className="sa-page-cta-actions">
          <button type="button" className="sa-btn-secondary" onClick={() => onNavigate('pricing')}>
            View Pricing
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
