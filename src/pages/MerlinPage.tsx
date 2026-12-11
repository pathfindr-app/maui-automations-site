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
            <span className="sa-index">How It Works · Merlin</span>
            <h1>One business system with full ownership.</h1>
          </div>
        </div>
        <p className="sa-subhero-lede">
          At its core, Merlin is its own computer in the cloud or your office. We run Stay Automatic
          on it ourselves. It connects your tools into one workspace built around your daily
          workflows.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">01</span>
            <h2>A dedicated computer that feels familiar.</h2>
            <p>
              Talk to Merlin like ChatGPT, Claude, or Google Gemini while it handles real work
              across your connected tools. Runs on cloud, free, or offline local setups you can move
              anytime.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">02</span>
            <h2>Connects your tools. Every account stays yours.</h2>
            <p>
              Merlin plugs into your finances, scheduling, inventory, and website manager while your
              team keeps using the tools they already know. Every login and account stays in your
              name.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">03</span>
            <h2>Built and safeguarded. Yours to expand.</h2>
            <p>
              We set up and protect your core system, then show your team how to build new workflows
              on your own. Optional monthly plans keep everything reviewed and tuned as you grow.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">04</span>
            <h2>You own the entire stack.</h2>
            <p>
              You own everything we build and can run it independently anytime. Optional monthly
              plans ($50 to $600/mo) cover ongoing stack audits, guidance, and direct support.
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
            Good automation starts with listening. We map your actual tools and goals first, then
            build only what makes your week faster.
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
              We audit every tool you use, review your goals, and map out what to connect, keep, and
              simplify.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 03</span>
            <h3>Build, Training &amp; Ongoing Support</h3>
            <p>
              We build your connected workspace and core automations, train your team to create new
              workflows, and stay available on monthly plans for stack reviews and rapid help.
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
