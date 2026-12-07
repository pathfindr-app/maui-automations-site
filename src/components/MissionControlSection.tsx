import { type FormEvent, useState } from 'react'
import {
  BrandGridIcon,
  CameraLensIcon,
  ChatPulseIcon,
  GlobeControlIcon,
  LayersStackIcon,
  SparkStarIcon,
  TeamShiftIcon,
  VaultKeyIcon,
} from './BrandIcons'

type NavView = 'today' | 'systems' | 'publishing' | 'chat'

type ActionItem = {
  id: string
  dateDay: string
  dateMon: string
  title: string
  urgency: string
  urgencyLevel: 'high' | 'warn' | 'calm'
  detail: string
  category: string
  primaryLabel: string
  doneLabel: string
  done: boolean
  snoozed: boolean
}

type ConnectedSystem = {
  id: string
  name: string
  role: string
  status: 'live' | 'paused'
  lastSync: string
  icon: 'globe' | 'spark' | 'brand' | 'team' | 'chat' | 'camera' | 'vault' | 'layers'
}

type PublishItem = {
  id: string
  channel: string
  summary: string
  currentState: string
  live: boolean
}

const INITIAL_ACTIONS: ActionItem[] = [
  {
    id: 'hours',
    dateDay: '06',
    dateMon: 'Dec',
    title: 'Website & Google hours update: 5 days → 7 days',
    urgency: 'Ready to push',
    urgencyLevel: 'high',
    detail: 'Mon–Sun 8am–5pm staged for your website header, footer, Google Business Profile, Instagram & Facebook.',
    category: 'Website',
    primaryLabel: 'Publish Everywhere',
    doneLabel: 'Published to all 4 channels',
    done: false,
    snoozed: false,
  },
  {
    id: 'susan',
    dateDay: '06',
    dateMon: 'Dec',
    title: 'Shift coverage: Susan called off (10am–5pm)',
    urgency: 'Today',
    urgencyLevel: 'high',
    detail: 'Kai (free all day) and Elena (free after 11am) marked open on today’s schedule. Text drafted and ready.',
    category: 'Staff',
    primaryLabel: 'Text Kai First',
    doneLabel: 'Text sent — Kai confirmed',
    done: false,
    snoozed: false,
  },
  {
    id: 'social',
    dateDay: '06',
    dateMon: 'Dec',
    title: 'Weekend plant shipment formatted for 4 platforms',
    urgency: 'Staged',
    urgencyLevel: 'warn',
    detail: 'Your raw greenhouse photo was framed in your brand fonts & layout for Instagram, TikTok, Facebook & Website.',
    category: 'Social',
    primaryLabel: 'Post to All 4',
    doneLabel: 'Posted across all 4 platforms',
    done: false,
    snoozed: false,
  },
  {
    id: 'review',
    dateDay: '05',
    dateMon: 'Dec',
    title: 'New 5★ Google review from Malia K.',
    urgency: 'Reply drafted',
    urgencyLevel: 'calm',
    detail: '“Healthiest monsteras on Maui—love what the new owners did.” Brand-voice thank-you reply ready to post.',
    category: 'Reviews',
    primaryLabel: 'Send Reply',
    doneLabel: 'Reply published to Google',
    done: false,
    snoozed: false,
  },
]

const INITIAL_SYSTEMS: ConnectedSystem[] = [
  { id: 'site', name: 'Custom Website', role: 'upcountrybotanical.com — hours, banners, arrivals & pages', status: 'live', lastSync: '2m ago', icon: 'globe' },
  { id: 'gbp', name: 'Google Business Profile', role: 'Hours, map pin, real photos & customer reviews', status: 'live', lastSync: '2m ago', icon: 'spark' },
  { id: 'social', name: 'Instagram, TikTok & Facebook', role: 'Locked brand templates & 1-tap multi-channel publishing', status: 'live', lastSync: '4m ago', icon: 'brand' },
  { id: 'team', name: 'Team Schedule & SMS', role: 'Staff availability roster & call-off coverage texts', status: 'live', lastSync: 'Just now', icon: 'team' },
  { id: 'inbox', name: 'Business Email & Inquiries', role: 'Lead triage, daily summary & customer replies', status: 'live', lastSync: '5m ago', icon: 'chat' },
  { id: 'media', name: 'Brand Photo & Video Library', role: 'Real on-site shoot assets + custom brand layout model', status: 'live', lastSync: '42 assets', icon: 'camera' },
  { id: 'payments', name: 'Payments & Bookkeeping Feed', role: 'Daily Square / Stripe summary & clean receipt log', status: 'live', lastSync: '8m ago', icon: 'layers' },
  { id: 'vault', name: 'Central Login & Account Vault', role: '11 domains, socials, ads & vendor logins in one place', status: 'live', lastSync: 'Encrypted', icon: 'vault' },
]

const INITIAL_PUBLISHING: PublishItem[] = [
  { id: 'p1', channel: 'Website · Homepage & Hours', summary: 'Open Daily 8:00 AM – 5:00 PM (7 days/week)', currentState: 'Synced with Google & IG', live: true },
  { id: 'p2', channel: 'Instagram & TikTok', summary: 'Monstera & Terracotta Weekend Drop (4:5 + 9:16)', currentState: 'Locked brand fonts & layout', live: true },
  { id: 'p3', channel: 'Google Business Profile', summary: 'Holiday hours, directions & 6 real greenhouse photos', currentState: 'Verified live on Maps', live: true },
  { id: 'p4', channel: 'Local Meta Ad Set', summary: '5-mile Upcountry Maui awareness campaign ($15/day)', currentState: 'Active · 48 direction taps', live: true },
]

function SystemIcon({ kind }: { kind: ConnectedSystem['icon'] }) {
  switch (kind) {
    case 'globe': return <GlobeControlIcon size={18} />
    case 'spark': return <SparkStarIcon size={18} />
    case 'brand': return <BrandGridIcon size={18} />
    case 'team': return <TeamShiftIcon size={18} />
    case 'chat': return <ChatPulseIcon size={18} />
    case 'camera': return <CameraLensIcon size={18} />
    case 'layers': return <LayersStackIcon size={18} />
    case 'vault': return <VaultKeyIcon size={18} />
  }
}

export function MissionControlSection() {
  const [view, setView] = useState<NavView>('today')
  const [actions, setActions] = useState<ActionItem[]>(INITIAL_ACTIONS)
  const [systems, setSystems] = useState<ConnectedSystem[]>(INITIAL_SYSTEMS)
  const [publishing, setPublishing] = useState<PublishItem[]>(INITIAL_PUBLISHING)
  const [syncing, setSyncing] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState<{ role: 'owner' | 'manager'; text: string }[]>([
    {
      role: 'manager',
      text: 'Good afternoon. 8 of 8 systems are live. You have 4 quick items ready for approval on Today—or tell me what you need right here.',
    },
  ])

  const activeItems = actions.filter((a) => !a.done && !a.snoozed)
  const completedCount = actions.filter((a) => a.done).length
  const liveSystemsCount = systems.filter((s) => s.status === 'live').length

  function flashToast(msg: string) {
    setToast(msg)
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200)
  }

  function completeAction(id: string) {
    const target = actions.find((a) => a.id === id)
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, done: true } : a)))
    if (target) flashToast(`✓ ${target.doneLabel}`)
  }

  function snoozeAction(id: string) {
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, snoozed: true } : a)))
    flashToast('Snoozed until tomorrow morning.')
  }

  function resetDemo() {
    setActions(INITIAL_ACTIONS)
    setSystems(INITIAL_SYSTEMS)
    setPublishing(INITIAL_PUBLISHING)
    flashToast('Sample dashboard reset.')
  }

  function toggleSystem(id: string) {
    setSystems((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'live' ? 'paused' : 'live', lastSync: s.status === 'live' ? 'Paused' : 'Just now' }
          : s,
      ),
    )
  }

  function syncAllSystems() {
    setSyncing(true)
    window.setTimeout(() => {
      setSystems((prev) => prev.map((s) => ({ ...s, status: 'live', lastSync: 'Just now' })))
      setSyncing(false)
      flashToast('All 8 connected systems verified live.')
    }, 550)
  }

  function togglePublishItem(id: string) {
    setPublishing((prev) => prev.map((p) => (p.id === id ? { ...p, live: !p.live } : p)))
  }

  function sendChat(e: FormEvent) {
    e.preventDefault()
    const clean = chatInput.trim()
    if (!clean) return
    setChatInput('')
    const reply = /hour|7 day|open|website/i.test(clean)
      ? 'Staged that website & Google hours update in Today → Needs attention. Tap Publish Everywhere whenever you’re ready.'
      : /susan|shift|staff|cover/i.test(clean)
        ? 'Checked today’s availability—Kai is free all day and Elena is free after 11am. Coverage text is queued on Today.'
        : `Got it—prepared “${clean}” and added it to your Today approval queue so nothing publishes without your say-so.`
    setMessages((prev) => [...prev, { role: 'owner', text: clean }, { role: 'manager', text: reply }])
  }

  return (
    <section id="mission-control" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 · Your Command Center</p>
          <h2>
            One clear summary of today—<em>with every detail one click away.</em>
          </h2>
        </div>
        <p className="section-lede">
          Built to be effortless to read at a glance. See what needs your approval right now, what
          already got handled automatically, and drill into any connected system from the sidebar.
        </p>
      </div>

      {/* High-Readability Warm Editorial Paper Command Center */}
      <div className="cc-shell">
        {/* Left Charcoal Sidebar */}
        <aside className="cc-sidebar" aria-label="Command Center views">
          <div className="cc-brand">
            <strong>Business Command Center</strong>
            <small>Upcountry Botanical · Sample build</small>
          </div>

          <div className="cc-nav-group">
            <span className="cc-nav-heading">DAILY</span>
            <button
              type="button"
              className={`cc-nav-item ${view === 'today' ? 'active' : ''}`}
              onClick={() => setView('today')}
            >
              <span>Today</span>
              {activeItems.length > 0 && <b className="cc-badge warn">{activeItems.length}</b>}
            </button>
            <button
              type="button"
              className={`cc-nav-item ${view === 'chat' ? 'active' : ''}`}
              onClick={() => setView('chat')}
            >
              <span>Business Chat</span>
              <b className="cc-badge ok">Live</b>
            </button>
          </div>

          <div className="cc-nav-group">
            <span className="cc-nav-heading">OPERATIONS</span>
            <button
              type="button"
              className={`cc-nav-item ${view === 'systems' ? 'active' : ''}`}
              onClick={() => setView('systems')}
            >
              <span>Connected Systems</span>
              <b className="cc-badge">{liveSystemsCount}/{systems.length}</b>
            </button>
            <button
              type="button"
              className={`cc-nav-item ${view === 'publishing' ? 'active' : ''}`}
              onClick={() => setView('publishing')}
            >
              <span>Website &amp; Channels</span>
              <b className="cc-badge">{publishing.filter((p) => p.live).length}</b>
            </button>
          </div>

          <div className="cc-sidebar-foot">
            <span>Built by Stay Automatic</span>
            <button type="button" onClick={resetDemo}>
              Reset demo
            </button>
          </div>
        </aside>

        {/* Main Warm-Paper Canvas */}
        <div className="cc-canvas">
          {toast && (
            <div className="cc-toast" role="status">
              {toast}
            </div>
          )}

          {view === 'today' && (
            <div className="cc-today">
              <div className="cc-greeting">
                <div>
                  <h3>Good afternoon.</h3>
                  <p>
                    {activeItems.length > 0
                      ? `${activeItems.length} items ready for your tap · ${liveSystemsCount} of ${systems.length} systems live.`
                      : `All caught up — ${completedCount} actions completed and all ${liveSystemsCount} systems running smoothly.`}
                  </p>
                </div>
                <button type="button" className="cc-primary-btn" onClick={() => setView('chat')}>
                  Message Manager →
                </button>
              </div>

              {/* 4 High-Contrast KPI Summary Cards */}
              <div className="cc-kpi-row">
                <div className="cc-kpi accent-sage">
                  <strong>{liveSystemsCount} of {systems.length}</strong>
                  <span>Connected systems live</span>
                  <small>Website, Google, Socials, SMS</small>
                </div>
                <div className="cc-kpi accent-terra">
                  <strong>{activeItems.length}</strong>
                  <span>Needs your approval</span>
                  <small>One tap to publish or send</small>
                </div>
                <div className="cc-kpi accent-brass">
                  <strong>{completedCount + 6}</strong>
                  <span>Handled today</span>
                  <small>Reviews, hours, leads &amp; posts</small>
                </div>
                <div className="cc-kpi accent-ink">
                  <strong>4.9 ★</strong>
                  <span>Google Business score</span>
                  <small>100% of reviews answered</small>
                </div>
              </div>

              {/* Two-Column Actionable Split */}
              <div className="cc-split">
                {/* Left: Needs Attention Queue */}
                <div className="cc-panel">
                  <div className="cc-panel-head">
                    <h4>
                      Needs attention <span>{activeItems.length} active</span>
                    </h4>
                    <button type="button" className="cc-link-btn" onClick={() => setView('publishing')}>
                      View channels →
                    </button>
                  </div>

                  {activeItems.length === 0 ? (
                    <div className="cc-empty">
                      <strong>Nothing waiting on you.</strong>
                      <p>Everything approved is live across your website, socials, and team.</p>
                    </div>
                  ) : (
                    <div className="cc-action-list">
                      {activeItems.map((item) => (
                        <div key={item.id} className="cc-action-row">
                          <div className="cc-date-col">
                            <b>{item.dateDay}</b>
                            <span>{item.dateMon}</span>
                          </div>
                          <div className="cc-action-body">
                            <div className="cc-action-title">
                              <strong>{item.title}</strong>
                              <em className={`urg-${item.urgencyLevel}`}>{item.urgency}</em>
                            </div>
                            <p>
                              {item.detail} <span className="cc-cat-pill">{item.category}</span>
                            </p>
                            <div className="cc-action-btns">
                              <button
                                type="button"
                                className="cc-btn-solid"
                                onClick={() => completeAction(item.id)}
                              >
                                {item.primaryLabel}
                              </button>
                              <button
                                type="button"
                                className="cc-btn-ghost"
                                onClick={() => snoozeAction(item.id)}
                              >
                                Snooze
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Recent Completed & Upcoming */}
                <div className="cc-side-stack">
                  <div className="cc-panel">
                    <div className="cc-panel-head">
                      <h4>Handled automatically</h4>
                    </div>
                    <ul className="cc-done-list">
                      {actions
                        .filter((a) => a.done)
                        .map((a) => (
                          <li key={a.id}>
                            <span className="cc-check">✓</span>
                            <div>
                              <strong>{a.doneLabel}</strong>
                              <small>Just now</small>
                            </div>
                          </li>
                        ))}
                      <li>
                        <span className="cc-check">✓</span>
                        <div>
                          <strong>Synced 6 real greenhouse photos to Google Maps</strong>
                          <small>Today · 8:15 AM</small>
                        </div>
                      </li>
                      <li>
                        <span className="cc-check">✓</span>
                        <div>
                          <strong>Organized 14 supplier &amp; customer emails into summary</strong>
                          <small>Today · 7:30 AM</small>
                        </div>
                      </li>
                      <li>
                        <span className="cc-check">✓</span>
                        <div>
                          <strong>Verified website SSL, uptime &amp; contact form</strong>
                          <small>Today · 6:00 AM</small>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="cc-panel">
                    <div className="cc-panel-head">
                      <h4>On the horizon</h4>
                    </div>
                    <ul className="cc-horizon-list">
                      <li><i className="dot-sage" /><span>Dec 12</span><strong>Saturday potting workshop reminder post</strong></li>
                      <li><i className="dot-brass" /><span>Dec 18</span><strong>Monthly local ad spend &amp; ROI check</strong></li>
                      <li><i className="dot-terra" /><span>Dec 24</span><strong>Holiday hours auto-sync across 4 channels</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'systems' && (
            <div className="cc-detail-view">
              <div className="cc-greeting">
                <div>
                  <h3>Connected Systems</h3>
                  <p>Every tool powering your business—cleanly listed with live status and one-click sync.</p>
                </div>
                <button type="button" className="cc-primary-btn" onClick={syncAllSystems}>
                  {syncing ? 'Syncing…' : 'Sync All Systems'}
                </button>
              </div>

              <div className="cc-panel">
                <div className="cc-sys-list">
                  {systems.map((sys) => (
                    <div key={sys.id} className="cc-sys-row">
                      <span className="cc-sys-icon">
                        <SystemIcon kind={sys.icon} />
                      </span>
                      <div className="cc-sys-copy">
                        <strong>{sys.name}</strong>
                        <p>{sys.role}</p>
                      </div>
                      <span className="cc-sys-time">Synced {sys.lastSync}</span>
                      <button
                        type="button"
                        className={`cc-sys-pill ${sys.status}`}
                        onClick={() => toggleSystem(sys.id)}
                      >
                        <i />
                        {sys.status === 'live' ? 'Live' : 'Paused'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {view === 'publishing' && (
            <div className="cc-detail-view">
              <div className="cc-greeting">
                <div>
                  <h3>Website &amp; Channels</h3>
                  <p>What is currently live across your website, Google listing, socials, and local ads.</p>
                </div>
              </div>

              <div className="cc-panel">
                <div className="cc-sys-list">
                  {publishing.map((item) => (
                    <div key={item.id} className="cc-sys-row">
                      <span className="cc-sys-icon">
                        <GlobeControlIcon size={18} />
                      </span>
                      <div className="cc-sys-copy">
                        <strong>{item.channel}</strong>
                        <p>{item.summary} · <em>{item.currentState}</em></p>
                      </div>
                      <button
                        type="button"
                        className={`cc-sys-pill ${item.live ? 'live' : 'paused'}`}
                        onClick={() => togglePublishItem(item.id)}
                      >
                        <i />
                        {item.live ? 'Live' : 'Draft'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {view === 'chat' && (
            <div className="cc-detail-view cc-chat-view">
              <div className="cc-greeting">
                <div>
                  <h3>Business Manager Chat</h3>
                  <p>Type a real request—updates appear right in your Today queue for approval.</p>
                </div>
              </div>

              <div className="cc-panel cc-chat-box">
                <div className="cc-chat-feed">
                  {messages.map((m, idx) => (
                    <div key={idx} className={`cc-bubble ${m.role}`}>
                      <small>{m.role === 'owner' ? 'You' : 'Business Manager'}</small>
                      <p>{m.text}</p>
                    </div>
                  ))}
                </div>
                <form className="cc-chat-form" onSubmit={sendChat}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Try: Update our website hours to 7 days a week…"
                    aria-label="Message your Business Manager"
                  />
                  <button type="submit">Send →</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
