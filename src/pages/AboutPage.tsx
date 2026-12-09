export function AboutPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'
  const contactPhone = '808.250.7337'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <span className="sa-index">About Me · Kyle</span>
        <h1>Engineering, marketing, and creative craft under one roof.</h1>
        <p className="sa-subhero-lede">
          I personally reach out to businesses I genuinely align with. Stay Automatic isn’t an
          agency trying to juggle hundreds of anonymous accounts. It is direct, hands-on work with
          owners doing real things I want to help grow.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">Background</span>
            <h2>A true multidisciplinary builder.</h2>
            <p>
              My path has never fit inside a single job title. Along the way I had opportunities to
              work with Northrop Grumman, was invited to intern in a mass spectrometry lab, worked
              hands-on in custom shipping, and consulted across all kinds of brands spanning
              engineering, operations, marketing, photography, motion design, and CGI.
            </p>
            <p className="sa-p-gap">
              That range is why Stay Automatic works differently: instead of hiring one company for
              a website, another for photography, another for software, and nobody to connect them,
              you work with one person who understands how the technical systems and the visual
              brand fit together.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Why a Small Roster</span>
            <h2>Built around real alignment, not volume.</h2>
            <p>
              I have built a great lifestyle and work-life balance here on Maui, with room to bring
              on a few more partners. I am not trying to scale to a thousand clients or hand you off
              to an account manager.
            </p>
            <p className="sa-p-gap">
              I want to work with companies (ideally local) who are doing cool, genuine work where I
              can become an essential, trusted part of what you are building and genuinely care
              about seeing your day get calmer and more organized.
            </p>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Think we’d be a good fit?</h2>
          <p>
            Book a free 30-minute consultation directly: {contactPhone} · {contactEmail}
          </p>
        </div>
        <div className="sa-page-cta-actions">
          <button type="button" className="sa-btn-secondary" onClick={() => onNavigate('clients')}>
            See Past Clients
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
