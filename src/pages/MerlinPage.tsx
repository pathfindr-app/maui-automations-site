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
            <h1>One business system with no lock-in.</h1>
          </div>
        </div>
        <p className="sa-subhero-lede">
          One business system to run your business. Stay Automatic connects on top of the tools you
          already rely on through Merlin, keeping your website, finances, marketing, and daily
          operations organized in one place without moving your data or locking you to a single
          provider.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">01</span>
            <h2>Zero vendor lock-in (cloud, free, or offline local).</h2>
            <p>
              Prefer Google Gemini? Plug in your Google account. Prefer ChatGPT or Claude? Plug it
              in. Want a mix of cloud and free models, or a completely offline local system running
              privately on your own hardware? Stay Automatic works with all of them without forcing
              you to move your data or rebuild your workflows.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">02</span>
            <h2>Runs in parallel. Direct access guaranteed.</h2>
            <p>
              Stay Automatic is not a risky rip-and-replace. It connects alongside your existing
              accounts. If there is ever a bug or glitch, as long as Stripe, Square, Google, or your
              other providers are online, you can log straight into them like you always have. You
              always keep direct access to every account and every piece of data.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">03</span>
            <h2>Builds skills automatically and remembers context.</h2>
            <p>
              As you work with Merlin, it remembers your brand voice, rules, vendors, and routines.
              Repeated tasks automatically turn into reliable skills so your setup stays ready for
              wherever technology goes next.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">04</span>
            <h2>You own the entire stack.</h2>
            <p>
              Everything we build can be handed off cleanly so you own it and can run it without us
              whenever you choose. Most partners stay on our monthly rapid-support plan for 2-hour
              target fixes and new workflows, never because they are trapped.
            </p>
          </article>
        </div>
      </section>

      <section className="sa-page-section">
        <div className="sa-section-head">
          <div className="sa-section-title">
            <span className="sa-index">How Setup Works</span>
            <h2>Connected in parallel without slowing down your week.</h2>
          </div>
          <p className="sa-section-lede">
            We do the heavy lifting, wire everything alongside your existing accounts, and stay
            reachable directly when you need a change.
          </p>
        </div>

        <div className="sa-swiss-grid cols-3">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 01</span>
            <h3>Free 30-Minute Consultation</h3>
            <p>
              We review every app, login, and monthly software bill you currently pay, identifying
              what to connect right away and where bloated subscriptions can be replaced.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 02</span>
            <h3>Parallel Build + 3 Core Workflows</h3>
            <p>
              We connect your tools in parallel and launch your first three automated workflows,
              such as photo-to-branded social posting, customer outreach, or daily reporting.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 03</span>
            <h3>2-Hour Target Support &amp; Ownership</h3>
            <p>
              You own the stack from day one. Stay on our monthly plan for direct 2-hour target
              fixes from Kyle and add custom automations whenever your business grows.
            </p>
          </article>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Ready to see how Stay Automatic fits your current tools?</h2>
          <p>We are offering free 30-minute consultations right now directly with Kyle.</p>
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
