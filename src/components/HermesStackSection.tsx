import { useState } from 'react'
import { MerlinEmblem } from './RealBrandLogos'

type HarnessKey = 'skills' | 'models' | 'agents' | 'lock'

const HARNESS_FEATURES: {
  id: HarnessKey
  tabCode: string
  label: string
  dossierId: string
  headline: string
  copy: string
  highlights: string[]
  diagramCaption: string
}[] = [
  {
    id: 'skills',
    tabCode: '01',
    label: 'Automatic Skills',
    dossierId: 'MERLIN // DOSSIER 01 — REUSABLE SKILLS',
    headline: 'Your routines become reusable skills Merlin never forgets.',
    copy: 'Every time you approve a website update, a weekly financial & inventory check, a brand layout, or a shift coverage text, Merlin encodes your exact rules, voice, and guardrails—turning repeat work into one-tap skills.',
    highlights: [
      'Remembers your exact brand copy, fonts & approval rules',
      'Human-in-the-loop tap before anything publishes or orders',
      'Zero prompt re-typing for you or your managers',
    ],
    diagramCaption: 'APPROVAL → SKILL FILE → 1-TAP REPEAT EXECUTION',
  },
  {
    id: 'models',
    tabCode: '02',
    label: 'Any Model (Even Local)',
    dossierId: 'MERLIN // DOSSIER 02 — MODEL FREEDOM',
    headline: 'Swap frontier models anytime—or run private local models on your own gear.',
    copy: 'AI improves every month. Because Merlin runs on your own custom Hermes harness, you are never trapped inside one company’s app. Route tasks to Claude, Gemini, OpenAI, or private local open-weight models seamlessly.',
    highlights: [
      'Upgrade to better models without rebuilding a single workflow',
      'Optional local models for private financials & customer data',
      'Zero single-vendor lock-in or surprise subscription traps',
    ],
    diagramCaption: 'MERLIN HARNESS → CLAUDE / GEMINI / OPENAI / LOCAL GPU',
  },
  {
    id: 'agents',
    tabCode: '03',
    label: 'Agent Teamwork',
    dossierId: 'MERLIN // DOSSIER 03 — MULTI-AGENT COORDINATION',
    headline: 'One calm chat for you—specialized agents coordinating underneath.',
    copy: 'You only ever message Merlin. Behind the scenes, your harness coordinates specialized sub-agents for website deploys, Square & Stripe financial digests, multi-platform social framing, reviews, and staff scheduling.',
    highlights: [
      'Brand agent formats real photos for IG, TikTok & Website',
      'Finance & inventory agent watches Square, Stripe & stock levels',
      'Ops agent handles shift call-offs and reports back in one thread',
    ],
    diagramCaption: 'ONE MERLIN THREAD ↔ WEB · BRAND · FINANCE · STAFF AGENTS',
  },
  {
    id: 'lock',
    tabCode: '04',
    label: 'Version-Locked',
    dossierId: 'MERLIN // DOSSIER 04 — ZERO SILENT BREAKAGE',
    headline: 'Pin what works so overnight provider tweaks never break your week.',
    copy: 'Big AI platforms silently tweak behavior, tighten rules, or throttle quality overnight. Your Merlin harness pins mission-critical workflows to an exact tested version so Tuesday morning works identically to last month.',
    highlights: [
      'Pinned model & tool versions for production operations',
      'Insulated from surprise provider updates or throttling',
      'Full readable audit log of every action Merlin takes',
    ],
    diagramCaption: 'PRODUCTION WORKFLOWS PINNED · FULL AUDIT LEDGER',
  },
]

export function HermesStackSection() {
  const [selected, setSelected] = useState<HarnessKey>('skills')
  const active = HARNESS_FEATURES.find((f) => f.id === selected) ?? HARNESS_FEATURES[0]

  return (
    <section id="hermes-stack" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">05 // INSIDE MERLIN · YOUR CUSTOM AI HARNESS</p>
          <h2>
            Built for how AI actually evolves—<em>not taped to one chatbot.</em>
          </h2>
        </div>
        <p className="section-lede">
          Under the hood, Merlin runs on your own custom Hermes harness: automatic skills, swappable
          cloud or local models, and agents that work together behind one calm interface.
        </p>
      </div>

      {/* Physical Studio Filing Cabinet — Real Protruding Folder Tabs */}
      <div className="merlin-cabinet">
        <div className="cabinet-tabs" role="tablist" aria-label="Merlin harness architecture dossiers">
          {HARNESS_FEATURES.map((item) => {
            const isSelected = selected === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`cabinet-folder-tab ${isSelected ? 'active' : ''}`}
                onClick={() => setSelected(item.id)}
              >
                <span className="cab-num">TAB {item.tabCode}</span>
                <strong>{item.label}</strong>
              </button>
            )
          })}
        </div>

        <div className="cabinet-sheet" key={active.id}>
          <div className="cabinet-sheet-head">
            <div className="cabinet-id-block">
              <MerlinEmblem size={20} />
              <span>{active.dossierId}</span>
            </div>
            <div className="cabinet-logos">
              <img src="./logos/hermes-agent.svg" alt="Hermes" title="Hermes Harness" />
              <img src="./logos/anthropic.svg" alt="Claude" title="Claude" />
              <img src="./logos/openai.svg" alt="OpenAI" title="OpenAI" />
              <span className="cabinet-local-stamp">LOCAL MODELS</span>
            </div>
          </div>

          <div className="cabinet-sheet-body">
            <div className="cabinet-main-copy">
              <h3>{active.headline}</h3>
              <p>{active.copy}</p>
            </div>

            <div className="cabinet-checklist">
              <span className="cabinet-list-label">SPECIFICATION NOTES</span>
              <ul>
                {active.highlights.map((h, i) => (
                  <li key={h}>
                    <b>0{i + 1}</b>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cabinet-sheet-foot">
            <span className="cabinet-diagram-line">{active.diagramCaption}</span>
            <span className="cabinet-rev">MERLIN // REV 2.4 · OWNED BY CLIENT</span>
          </div>
        </div>
      </div>
    </section>
  )
}
