import { LayersStackIcon, SparkStarIcon, VaultKeyIcon } from './BrandIcons'

export function HermesStackSection() {
  return (
    <section id="hermes-stack" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">05 · Built on Hermes</p>
          <h2>
            AI moves fast. <em>Your system stays rock-solid.</em>
          </h2>
        </div>
        <p className="section-lede">
          We build on the Hermes stack so your tools never go obsolete—swap in better models as they
          drop, or lock critical workflows to a proven version.
        </p>
      </div>

      <div className="hermes-shell">
        <div className="hermes-diagram" aria-label="Hermes stack architecture">
          <div className="h-layer">
            <span className="h-layer-tag">01 · WHAT YOU USE</span>
            <div className="h-layer-row">
              <div className="h-node">Your Custom Website</div>
              <div className="h-node">Live Dashboard</div>
              <div className="h-node">Business Manager Chat</div>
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
                  <span className="h-layer-tag">02 · HERMES CORE</span>
                  <strong>Fixed Menus · Version Lock · Login Vault</strong>
                </div>
              </div>
              <span className="h-lock-badge">FUTURE-PROOF</span>
            </div>
          </div>

          <div className="h-connector" aria-hidden="true">
            <i />
          </div>

          <div className="h-layer">
            <span className="h-layer-tag">03 · SWAPPABLE MODELS UNDERNEATH</span>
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
                <span>Your Brand Models</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hermes-pillars">
          <article className="h-pillar">
            <div className="ops-icon-box small">
              <SparkStarIcon size={18} />
            </div>
            <h3>Swap models seamlessly</h3>
            <p>Upgrade to smarter agents underneath without rebuilding your website or retraining staff.</p>
          </article>

          <article className="h-pillar">
            <div className="ops-icon-box small">
              <LayersStackIcon size={18} />
            </div>
            <h3>Version-locked reliability</h3>
            <p>Pin proven workflows so sudden policy shifts or silent throttling never break your day.</p>
          </article>

          <article className="h-pillar">
            <div className="ops-icon-box small">
              <VaultKeyIcon size={18} />
            </div>
            <h3>You own everything</h3>
            <p>Your logins, your real photography, and your workflows stay cleanly under your roof.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
