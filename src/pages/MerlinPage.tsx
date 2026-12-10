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
          One business system to run your business. We run Stay Automatic on Merlin too: it brings
          every feature you already know from ChatGPT or Claude into one connected workspace,
          personally tuned to your apps and locked to reliable, repeatable workflows instead of
          guesswork.
        </p>
      </section>

      <section className="sa-page-section">
        <div className="sa-swiss-grid cols-2">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">01</span>
            <h2>Familiar AI chat, locked to repeatable results.</h2>
            <p>
              Use the same simple chat workflow you already know from ChatGPT, Claude, or Google
              Gemini, except Merlin is tuned directly to your business rules and locked to reliable,
              repeatable steps. Works with cloud, free, or offline local models with zero vendor
              lock-in.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">02</span>
            <h2>Runs in parallel. Direct access guaranteed.</h2>
            <p>
              Stay Automatic is not a risky rip-and-replace. It connects alongside your existing
              accounts. If there is ever a bug or glitch, as long as Stripe, Square, Google, or your
              other providers are online, you can log straight into them like you always have.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">03</span>
            <h2>Build your own workflows (and we vet them).</h2>
            <p>
              We do not just build your initial automations and walk away. Merlin empowers you and
              your team to reliably navigate your apps and quickly spin up your own workflows, while
              our monthly plans audit your stack and vet everything you build so it runs cleanly.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">04</span>
            <h2>You own the entire stack.</h2>
            <p>
              Everything we build can be handed off cleanly so you own it and can run it without us
              anytime. Tiered monthly plans ($50 to $600/mo) exist for continuous stack audits,
              recommendations, and rapid troubleshooting, never because you are trapped.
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
            <h3>Build, Self-Serve Workflows &amp; Audits</h3>
            <p>
              We build your parallel setup and core automations, show you how to create your own
              workflows, and offer tiered monthly support ($50 to $600/mo) for ongoing stack audits,
              workflow vetting, and rapid fixes.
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
