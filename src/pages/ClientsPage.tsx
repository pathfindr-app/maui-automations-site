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

export function ClientsPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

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

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          {TESTIMONIALS.map((item, idx) => {
            const isFullWidthTail =
              idx === TESTIMONIALS.length - 1 && TESTIMONIALS.length % 2 === 1
            return (
              <article
                key={item.id}
                className="sa-grid-cell sa-quote-cell"
                style={isFullWidthTail ? { gridColumn: '1 / -1' } : undefined}
              >
                <div className="sa-quote-meta">
                  <span className="sa-cell-num">0{idx + 1}</span>
                  <span className="sa-quote-focus">{item.focus}</span>
                </div>
                <blockquote className="sa-quote-body">“{item.quote}”</blockquote>
                <div className="sa-quote-author">
                  <strong>{item.client}</strong>
                  <span>{item.location}</span>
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
