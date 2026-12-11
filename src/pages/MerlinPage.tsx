const HOW_JUMPS = [
  { id: 'how-computer', code: '01', label: 'Computer' },
  { id: 'how-connect', code: '02', label: 'Connects Tools' },
  { id: 'how-team', code: '03', label: 'Safeguards' },
  { id: 'how-ownership', code: '04', label: 'Ownership' },
  { id: 'how-steps', code: '05', label: 'Process' },
  { id: 'how-ongoing', code: '06', label: 'Ongoing' },
]

export function MerlinPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const contactEmail = 'kyle@stayautomatic.com'

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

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
            <span className="sa-index">How It Works · Me &amp; Merlin</span>
            <h1>A real computer wired around your business.</h1>
          </div>
        </div>
        <p className="sa-subhero-lede">
          Merlin runs on its own computer in the cloud or your office. I plug in your AI provider
          and connect your daily tools into one workspace built for how you actually work.
        </p>

        <nav className="sa-jump-nav" aria-label="Jump to section">
          {HOW_JUMPS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="sa-jump-btn"
              onClick={() => jumpTo(item.id)}
            >
              <span>{item.code}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </section>

      <section className="sa-page-section sa-flow-section">
        <div className="sa-how-flow">
          <article id="how-computer" className="sa-how-chapter">
            <div className="sa-how-media">
              <video
                className="sa-how-video"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="./video/how-01-computer-poster.jpg"
                aria-label="Dedicated Merlin computer workspace animation"
              >
                <source src="./video/how-01-computer.webm" type="video/webm" />
                <source src="./video/how-01-computer.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="sa-how-body">
              <span className="sa-cell-num">01 · Dedicated Computer</span>
              <h2>A full computer that runs any AI.</h2>
              <p>
                Merlin runs on a real machine just like yours: downloading files, storing records,
                running code, and finishing tasks end to end. Plug in whichever AI provider you
                prefer, and I shape it into a dedicated assistant for your operation.
              </p>
              <div className="sa-how-example">
                <strong>Real Capability</strong>
                <span>
                  Not just a chat window. Merlin operates real desktop software, including
                  scripting and rendering the 3D Blender animations on this site.
                </span>
              </div>
            </div>
          </article>

          <article id="how-connect" className="sa-how-chapter">
            <div className="sa-how-media">
              <video
                className="sa-how-video"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="./video/how-02-connect-poster.jpg"
                aria-label="Connected tools workflow animation"
              >
                <source src="./video/how-02-connect.webm" type="video/webm" />
                <source src="./video/how-02-connect.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="sa-how-body">
              <span className="sa-cell-num">02 · Connects Your Tools</span>
              <h2>One message pulls every lever.</h2>
              <p>
                Merlin links your POS, messaging, inventory, and website manager into one connected
                workflow. Choose one-tap approval on sensitive actions or let routine steps run
                automatically.
              </p>
              <div className="sa-how-example">
                <strong>Everyday Example</strong>
                <span>
                  A customer calls about a replacement order. One message to Merlin looks up the POS
                  record, texts them for their shipping address, updates stock, and queues the
                  shipment.
                </span>
              </div>
            </div>
          </article>

          <article id="how-team" className="sa-how-chapter">
            <div className="sa-how-media">
              <video
                className="sa-how-video"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="./video/how-03-team-poster.jpg"
                aria-label="Merlin helping a burnt-out office team clear work and relax"
              >
                <source src="./video/how-03-team.webm" type="video/webm" />
                <source src="./video/how-03-team.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="sa-how-body">
              <span className="sa-cell-num">03 · Built, Safeguarded &amp; Guided</span>
              <h2>Your Forward-Deployed Engineer.</h2>
              <p>
                I shape Merlin around your real workflow, lock down permissions for security and
                compliance, and coach your staff into a calmer daily rhythm. Your team gets a safe
                sandbox to test new ideas while core operations stay protected.
              </p>
              <div className="sa-how-example">
                <strong>Safe Experimentation</strong>
                <span>
                  Staff can test a new report or outreach draft inside their sandbox without ever
                  touching live customer records or billing.
                </span>
              </div>
            </div>
          </article>

          <article id="how-ownership" className="sa-how-chapter">
            <div className="sa-how-media">
              <video
                className="sa-how-video"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="./video/how-04-ownership-poster.jpg"
                aria-label="Merlin handing over server ownership keycard to a smiling business owner"
              >
                <source src="./video/how-04-ownership.webm" type="video/webm" />
                <source src="./video/how-04-ownership.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="sa-how-body">
              <span className="sa-cell-num">04 · Full Ownership</span>
              <h2>You own everything I build.</h2>
              <p>
                Every workflow, server config, and custom tool stays in your name and runs on its
                own anytime. Automated Git snapshots back up your system setup cleanly while keeping
                sensitive business data out of the repo.
              </p>
              <div className="sa-how-example">
                <strong>Clean Handoff</strong>
                <span>
                  Zero lock-in. Full credentials, clean version history, and direct control from
                  day one.
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="how-steps" className="sa-page-section sa-flow-anchor">
        <div className="sa-section-head">
          <div className="sa-section-title">
            <span className="sa-index">Step by Step · How Projects Run</span>
            <h2>Clear milestones from first call to key handoff.</h2>
          </div>
          <p className="sa-section-lede">
            Every project starts with a real conversation and moves forward one proven milestone at
            a time.
          </p>
        </div>

        <div className="sa-swiss-grid cols-3">
          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 01</span>
            <h3>Free 30-Minute Consultation</h3>
            <p>
              A relaxed, zero-pressure call directly with me to talk through your goals, get a feel
              for your operation, and confirm a genuine fit on both sides.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 02</span>
            <h3>Official Discovery (1 Hour)</h3>
            <p>
              Once both sides are ready to move forward, I run a focused 1-hour session mapping your
              exact tools, accounts, and workflows to deliver an itemized build quote and contract.
            </p>
          </article>

          <article className="sa-grid-cell">
            <span className="sa-cell-num">Step 03</span>
            <h3>Milestone Build &amp; Key Handoff</h3>
            <p>
              You only pay as working pieces go live. Milestone 1 connects your tools and accounts.
              Milestone 2 covers launch and team training. After that, each automation is demoed
              live, signed off, and handed over with full keys.
            </p>
          </article>
        </div>
      </section>

      <section id="how-ongoing" className="sa-page-section sa-flow-anchor">
        <div className="sa-ongoing-band">
          <div className="sa-ongoing-head">
            <div className="sa-ongoing-copy">
              <span className="sa-index">Ongoing</span>
              <h2>Keep a dedicated engineer in your corner after launch.</h2>
              <p>
                Optional monthly plans cover system monitoring, team training, automated Git
                backups, instant AI failovers, and new automations as your business grows.
              </p>
            </div>
            <div className="sa-ongoing-action">
              <button
                type="button"
                className="sa-btn-secondary"
                onClick={() => onNavigate('pricing')}
              >
                View ongoing plans &rarr;
              </button>
            </div>
          </div>
          <div className="sa-ongoing-specs">
            <div className="sa-ongoing-spec">Continuous Monitoring</div>
            <div className="sa-ongoing-spec">Team &amp; New-Hire Training</div>
            <div className="sa-ongoing-spec">Git System Snapshots</div>
            <div className="sa-ongoing-spec">Rapid Automation Expansion</div>
          </div>
        </div>
      </section>

      <section className="sa-page-cta">
        <div>
          <h2>Ready to see how Merlin fits your current tools?</h2>
          <p>
            Book a free 30-minute consultation directly with me to explore the fit and map your
            setup.
          </p>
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
