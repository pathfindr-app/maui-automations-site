export function HermesStackSection() {
  return (
    <section id="hermes-stack" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">05 · Under the Hood · The Hermes Stack</p>
          <h2>
            AI changes every month. <em>Your business shouldn’t break when it does.</em>
          </h2>
        </div>
        <p className="section-lede">
          There is always a new lab releasing a smarter or faster model—and big providers regularly
          shift policies, deprecate versions, or quietly throttle quality. We build your central
          nervous system on the Hermes stack so you stay in control.
        </p>
      </div>

      <div className="hermes-shell">
        {/* Architecture Visual Diagram */}
        <div className="hermes-diagram" aria-label="Hermes stack architecture">
          <div className="h-layer">
            <span className="h-layer-tag">LAYER 01 · YOUR INTERFACE</span>
            <div className="h-layer-row">
              <div className="h-node">Custom Website</div>
              <div className="h-node">1-Screen Mission Control</div>
              <div className="h-node">Single Owner Chat</div>
            </div>
          </div>

          <div className="h-connector" aria-hidden="true">
            <i />
          </div>

          <div className="h-layer h-layer-core">
            <div className="h-core-header">
              <div className="h-brand-lockup">
                <img src="./logos/hermes-agent.svg" alt="Hermes stack emblem" className="h-logo" />
                <div>
                  <span className="h-layer-tag">LAYER 02 · HERMES ORCHESTRATION CORE</span>
                  <strong>Deterministic Menus · Version Pinning · Centralized Vault</strong>
                </div>
              </div>
              <span className="h-lock-badge">VERSION LOCKED</span>
            </div>
            <p>
              Separates your business workflows from whichever AI provider is underneath. Swap models
              in minutes—or freeze a proven version permanently so nothing changes without your
              sign-off.
            </p>
          </div>

          <div className="h-connector" aria-hidden="true">
            <i />
          </div>

          <div className="h-layer">
            <span className="h-layer-tag">LAYER 03 · SWAPPABLE MODELS &amp; CUSTOM WEIGHTS</span>
            <div className="h-provider-row">
              <div className="h-provider">
                <img src="./logos/anthropic.svg" alt="Anthropic" />
                <span>Claude</span>
              </div>
              <div className="h-provider">
                <img src="./logos/openai.svg" alt="OpenAI" />
                <span>OpenAI</span>
              </div>
              <div className="h-provider">
                <span className="h-spark" aria-hidden="true">✦</span>
                <span>Gemini</span>
              </div>
              <div className="h-provider h-provider-custom">
                <span className="h-spark" aria-hidden="true">◈</span>
                <span>Your Custom Brand Models</span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Executive Pillars */}
        <div className="hermes-pillars">
          <article className="h-pillar">
            <span>01 · Swap Without Rebuilding</span>
            <h3>Always adopt the best agent</h3>
            <p>
              When a faster reasoning model, better voice engine, or stronger vision model arrives,
              Hermes plugs it into your existing buttons and chat without touching your website or
              retraining your staff.
            </p>
          </article>

          <article className="h-pillar">
            <span>02 · Version-Locked Stability</span>
            <h3>No silent throttling or policy drift</h3>
            <p>
              Found a model version that nails your pricing sheets, tone, and photos? Pin it. You
              stay locked to the exact behavior you tested—insulated from sudden regulatory tweaks or
              quiet intelligence throttling.
            </p>
          </article>

          <article className="h-pillar">
            <span>03 · Real Ownership</span>
            <h3>Your models, your logins, your rules</h3>
            <p>
              No fragile third-party wrapper holding your operations hostage. Every credential,
              custom-trained photo model, and deterministic workflow lives cleanly inside your
              business infrastructure.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
