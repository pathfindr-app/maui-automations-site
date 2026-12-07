export function OperationsGridSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">04 // STUDIO DOSSIERS · CRAFT MEETS MERLIN</p>
          <h2>
            Everything behind a standout local brand—<em>built to run itself.</em>
          </h2>
        </div>
        <p className="section-lede">
          Because we combine real photography, graphic design, and marketing craft with Merlin
          running automation behind the scenes, we solve your digital pain points at a better cost
          than bloated agencies.
        </p>
      </div>

      {/* Bespoke Tactile Studio File Folders with Custom Editorial Ink Art (Zero Pillboxes!) */}
      <div className="dossier-grid">
        {/* FOLDER 01: On-Location Shoots + Brand Model */}
        <article className="studio-folder folder-wide">
          <div className="folder-tab-ear">
            <span>FILE 01</span>
            <b>PHOTO &amp; BRAND ENGINE</b>
          </div>
          <div className="folder-sheet">
            <div className="folder-art" aria-hidden="true">
              {/* Custom Editorial Ink Art: Rangefinder Viewfinder & Golden Ratio Crop */}
              <svg viewBox="0 0 180 110" fill="none" className="ink-art">
                <rect x="8" y="8" width="164" height="94" stroke="rgba(232,216,190,0.28)" strokeWidth="1" />
                <path d="M8 22V8h14M172 22V8h-14M8 88v14h14M172 88v14h-14" stroke="#d4b078" strokeWidth="1.6" />
                <line x1="63" y1="8" x2="63" y2="102" stroke="rgba(232,216,190,0.12)" strokeDasharray="3 3" />
                <line x1="117" y1="8" x2="117" y2="102" stroke="rgba(232,216,190,0.12)" strokeDasharray="3 3" />
                <line x1="8" y1="40" x2="172" y2="40" stroke="rgba(232,216,190,0.12)" strokeDasharray="3 3" />
                <line x1="8" y1="70" x2="172" y2="70" stroke="rgba(232,216,190,0.12)" strokeDasharray="3 3" />
                <circle cx="90" cy="55" r="22" stroke="#d4b078" strokeWidth="1.3" />
                <circle cx="90" cy="55" r="4" fill="#d97757" />
                <path d="M90 27v8M90 75v8M62 55h8M110 55h8" stroke="#d4b078" strokeWidth="1.2" />
                <text x="16" y="94" fill="rgba(232,216,190,0.6)" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  f/2.0 · 50mm · BRAND LOCKED
                </text>
              </svg>
            </div>
            <div className="folder-copy">
              <h3>An accurate look at your real business—turned into a repeatable visual system.</h3>
              <p>
                I shoot real photography and video of your space, products, and team—then train a
                controlled brand model on your real imagery, copy, fonts, and tone so every graphic
                and layout across Instagram, TikTok, and your website stays unmistakably yours.
              </p>
              <div className="folder-ledger-strip">
                <span>Real Photo &amp; Video</span>
                <span>Locked Fonts &amp; Grids</span>
                <span>4:5 · 9:16 · 16:9</span>
              </div>
            </div>
          </div>
        </article>

        {/* FOLDER 02: Instant Website Control */}
        <article className="studio-folder folder-accent">
          <div className="folder-tab-ear">
            <span>FILE 02</span>
            <b>LIVE WEBSITE</b>
          </div>
          <div className="folder-sheet">
            <div className="folder-diff-plate" aria-hidden="true">
              <div className="diff-row">
                <small>BEFORE</small>
                <span className="diff-old">Open 5 Days · Wait 4 days for webmaster</span>
              </div>
              <div className="diff-row is-after">
                <small>MERLIN</small>
                <span className="diff-new">Open 7 Days · Live everywhere in 10s</span>
              </div>
            </div>
            <h3>Your website updates in ten seconds—not three webmaster emails.</h3>
            <p>
              Hours, seasonal specials, fresh arrivals, and Google Business stay synchronized from a
              single message.
            </p>
          </div>
        </article>

        {/* FOLDER 03: Finances, Inventory & Daily Ops */}
        <article className="studio-folder">
          <div className="folder-tab-ear">
            <span>FILE 03</span>
            <b>POS &amp; DAILY OPS</b>
          </div>
          <div className="folder-sheet">
            <div className="folder-art compact" aria-hidden="true">
              {/* Custom Editorial Ink Art: Thermal Receipt & Stock Ledger */}
              <svg viewBox="0 0 180 78" fill="none" className="ink-art">
                <path
                  d="M14 10h152v58l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5V10Z"
                  stroke="rgba(232,216,190,0.34)"
                  strokeWidth="1.2"
                  fill="rgba(255,255,255,0.02)"
                />
                <line x1="26" y1="26" x2="112" y2="26" stroke="#d4b078" strokeWidth="1.4" />
                <text x="122" y="29" fill="#4ade80" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  $14,820
                </text>
                <line x1="26" y1="42" x2="96" y2="42" stroke="rgba(232,216,190,0.32)" strokeWidth="1.2" />
                <text x="114" y="45" fill="#f4b183" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  2 LOW SKU
                </text>
                <line x1="26" y1="56" x2="154" y2="56" stroke="rgba(232,216,190,0.16)" strokeDasharray="3 3" />
              </svg>
            </div>
            <h3>Sales checked. Low stock reordered. Shifts covered.</h3>
            <p>
              Square &amp; Stripe reports, inventory alerts, staff call-offs, Google reviews, and
              every scattered login organized under one roof.
            </p>
          </div>
        </article>

        {/* FOLDER 04: Direct Partnership */}
        <article className="studio-folder folder-warm">
          <div className="folder-tab-ear warm-ear">
            <span>FILE 04</span>
            <b>DIRECT SUPPORT</b>
          </div>
          <div className="folder-sheet">
            <div className="folder-quote-mark" aria-hidden="true">
              “
            </div>
            <h3>Built for a small roster of owners we genuinely align with.</h3>
            <p>
              We aren’t scaling to thousands of anonymous accounts. You work directly with the
              person who shot your photos and built your Merlin system—higher productivity, lower
              stress, zero ticket queues.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
