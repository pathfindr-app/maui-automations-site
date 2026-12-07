import { useState } from 'react'
import {
  ChatPulseIcon,
  LayersStackIcon,
  SparkStarIcon,
  VaultKeyIcon,
} from './BrandIcons'

type HarnessKey = 'skills' | 'models' | 'agents' | 'lock'

const HARNESS_FEATURES: {
  id: HarnessKey
  label: string
  tagline: string
  headline: string
  copy: string
  highlights: string[]
  icon: 'spark' | 'layers' | 'chat' | 'vault'
}[] = [
  {
    id: 'skills',
    label: 'Automatic Skills',
    tagline: 'HERMES CUSTOM HARNESS',
    headline: 'Your routines become reusable skills your system never forgets.',
    copy: 'Every time you approve a website update, a weekend promo layout, or a shift coverage text, your custom harness remembers your exact rules, tone, and formatting—turning repeat work into one-tap skills.',
    highlights: ['Learns your brand copy & voice', 'Exact approval gates before anything publishes', 'Zero prompt re-typing for you or staff'],
    icon: 'spark',
  },
  {
    id: 'models',
    label: 'Any Model — Even Local',
    tagline: 'MODEL FREEDOM & PRIVACY',
    headline: 'Swap frontier models anytime—or run private local models on your own gear.',
    copy: 'AI changes every month. Because we build your own custom harness on the Hermes stack, you are never trapped inside one company’s app. Plug in Claude, Gemini, OpenAI, or local open-weight models seamlessly.',
    highlights: ['Swap in better models without rebuilding tools', 'Optional local models for total data privacy', 'No single-vendor lock-in'],
    icon: 'layers',
  },
  {
    id: 'agents',
    label: 'Agent-to-Agent Teamwork',
    tagline: 'MULTI-AGENT COORDINATION',
    headline: 'One chat for you—specialized agents working together behind it.',
    copy: 'You talk to one Business Manager. Underneath, your custom harness coordinates specialized agents for website edits, multi-platform social formatting, review monitoring, ads, and team scheduling.',
    highlights: ['Marketing agent formats IG, TikTok & Web', 'Ops agent tracks schedule & coverage', 'Everything reports back to one thread'],
    icon: 'chat',
  },
  {
    id: 'lock',
    label: 'Version-Locked Stability',
    tagline: 'ZERO SILENT BREAKAGE',
    headline: 'Lock what works so provider tweaks or throttling never disrupt your week.',
    copy: 'Big AI platforms silently tweak behavior, tighten rules, or throttle intelligence overnight. Your harness lets us pin critical workflows to an exact tested version so Tuesday morning works just like last month.',
    highlights: ['Pinned model versions for production flows', 'Insulated from surprise provider changes', 'Full audit trail of every action taken'],
    icon: 'vault',
  },
]

function HarnessIcon({ kind }: { kind: 'spark' | 'layers' | 'chat' | 'vault' }) {
  switch (kind) {
    case 'spark': return <SparkStarIcon size={18} />
    case 'layers': return <LayersStackIcon size={18} />
    case 'chat': return <ChatPulseIcon size={18} />
    case 'vault': return <VaultKeyIcon size={18} />
  }
}

export function HermesStackSection() {
  const [selected, setSelected] = useState<HarnessKey>('skills')
  const active = HARNESS_FEATURES.find((f) => f.id === selected) ?? HARNESS_FEATURES[0]

  return (
    <section id="hermes-stack" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">05 · Your Own Custom AI Harness</p>
          <h2>
            Built for how AI actually evolves—<em>not taped to one chatbot.</em>
          </h2>
        </div>
        <p className="section-lede">
          Under the hood, we build every client their own custom Hermes harness: automatic skills,
          swappable cloud or local models, and agents that talk to each other behind one simple
          chat.
        </p>
      </div>

      {/* Warm Claude-Inspired Editorial Feature Explorer (zero boxy flowcharts!) */}
      <div className="harness-editorial">
        <div className="harness-tabs" role="tablist" aria-label="Custom AI harness capabilities">
          {HARNESS_FEATURES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected === item.id}
              className={`harness-tab ${selected === item.id ? 'active' : ''}`}
              onClick={() => setSelected(item.id)}
            >
              <span className="harness-tab-icon">
                <HarnessIcon kind={item.icon} />
              </span>
              <strong>{item.label}</strong>
            </button>
          ))}
        </div>

        <div className="harness-stage" key={active.id}>
          <div className="harness-stage-top">
            <span className="harness-kicker">{active.tagline}</span>
            <div className="harness-logos">
              <img src="./logos/hermes-agent.svg" alt="Hermes" title="Hermes Harness" />
              <img src="./logos/anthropic.svg" alt="Claude" title="Claude" />
              <img src="./logos/openai.svg" alt="OpenAI" title="OpenAI" />
              <span className="harness-local-pill">Local Models</span>
            </div>
          </div>

          <h3>{active.headline}</h3>
          <p>{active.copy}</p>

          <div className="harness-highlights">
            {active.highlights.map((h) => (
              <div key={h} className="harness-hl-chip">
                <span>✓</span> {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
