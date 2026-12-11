export function MerlinPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  return (
    <div className="sa-container sa-subpage">
      <section className="sa-subhero">
        <div className="sa-subhero-top">
          <img
            src="./merlin-idle.gif"
            alt="Merlin pixel mascot"
            className="sa-merlin-cutout"
            width={56}
            height={56}
          />
          <div>
            <span className="sa-index">What is Stay Automatic</span>
            <h1>Merlin is not a chatbot. It is its own computer.</h1>
          </div>
        </div>
        <p className="sa-subhero-lede">
          Running in the cloud or on a machine in your office, Merlin can do anything that happens
          on a computer. We run Stay Automatic on Merlin too: it ends desktop alt-tabbing and mobile
          app-switching by connecting your tools into one workspace backed by reliable, repeatable
          workflows.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">01</span>
            <h2>Its own computer, with hands on the keyboard.</h2>
            <p>
              Eliminates alt-tabbing through desktop windows and app-switching on your phone. You
              get the same familiar AI intelligence as ChatGPT or Claude, now executing reliable,
              repeatable workflows directly on its own cloud or office computer, compatible with
              cloud, free, or offline local models.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">02</span>
            <h2>Connects your tools. Zero forced buy-in.</h2>
            <p>
              Merlin connects directly to your finances, scheduling, inventory, and website manager
              without disrupting anyone’s daily habits. Veteran staff can stay in spreadsheets
              forever, nobody is forced onto a new app, and direct access to every account stays
              yours.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">03</span>
            <h2>We build, safeguard, and monitor your system.</h2>
            <p>
              We directly empower you and your team to navigate your connected tools and expand your
              own workflows over time, backed by ongoing system audits, monitoring, and workflow
              vetting so every automation runs cleanly.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">04</span>
            <h2>Ditch SaaS bloat. Own the entire stack.</h2>
            <p>
              You are never forced into replacing software that works, yet bloated $200/month
              scheduling, CRM, or inventory subscriptions can be swapped for a lean custom tool
              wrapped straight into Merlin. Everything transfers cleanly so you own the stack
              anytime.
            </p>
          </article>
        </div>
      </section>

      <section className="sa-page-section">
        <div className="sa-section-head">
          <div className="sa-section-title">
            <span className="sa-index">How It Works</span>
            <h2>Guided by experts from discovery to daily operations.</h2>
          </div>
          <p className="sa-section-lede">
            You can try wiring AI tools together on your own, but it is easy to miss a critical
            piece or rebuild something an existing tool already does better. We listen first and
            guide every decision.
          </p>
        </div>

        <div className="sa-swiss-grid cols-3">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 01</span>
            <h3>Free 30-Minute Consultation</h3>
            <p>
              A quick, zero-pressure call directly with Kyle to look at how your week runs, what
              software you are paying for, and whether Stay Automatic makes sense for your team.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 02</span>
            <h3>Official Discovery &amp; Stack Map</h3>
            <p>
              We gather every tool you use, listen closely to your goals and pain points, and map
              out what to connect, what to keep, and what to replace so nothing critical gets
              missed.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 03</span>
            <h3>Build, Safeguard &amp; Monitor</h3>
            <p>
              We build your connected setup and core automations, directly empower you to navigate
              and expand your own workflows, and offer tiered monthly support ($50 to $600/mo) to
              safeguard, monitor, and audit your system over time.
            </p>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Ready to see how Stay Automatic fits your current tools?</h2>
          <p>Book a free 30-minute consultation directly with Kyle and get a custom quote.</p>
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
