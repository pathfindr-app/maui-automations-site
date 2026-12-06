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

type VerticalKey = 'nursery' | 'foodtruck' | 'charter'
type DashTab = 'systems' | 'chat' | 'website'

type SystemItem = {
  id: string
  name: string
  detail: string
  lastSync: string
  live: boolean
  icon: 'globe' | 'camera' | 'brand' | 'chat' | 'team' | 'vault' | 'layers' | 'spark'
}

type ChatEntry = {
  role: 'owner' | 'manager'
  text: string
  badge?: string
  actionLabel?: string
  actionDone?: boolean
  actionType?: 'hours7' | 'coverShift' | 'publishSpecial'
}

const VERTICALS: Record<
  VerticalKey,
  {
    label: string
    name: string
    domain: string
    defaultHours: string
    updatedHours: string
    defaultBanner: string
    updatedBanner: string
    initialSystems: SystemItem[]
    quickPrompts: { label: string; prompt: string; reply: string; badge: string; actionLabel: string; actionType: 'hours7' | 'coverShift' | 'publishSpecial' }[]
  }
> = {
  nursery: {
    label: 'Plant Nursery',
    name: 'Upcountry Botanical',
    domain: 'upcountrybotanical.com',
    defaultHours: 'Open 5 Days · Wed–Sun 8am–5pm',
    updatedHours: 'Open 7 Days · Mon–Sun 8am–5pm',
    defaultBanner: 'Fresh Monstera & Terracotta Pots In Stock',
    updatedBanner: 'Now Open 7 Days a Week · Fresh Tropical Arrivals',
    initialSystems: [
      { id: 'site', name: 'Custom Website', detail: 'Hours, inventory & pages editable from chat', lastSync: 'Live · 1m ago', live: true, icon: 'globe' },
      { id: 'gbp', name: 'Google Business Profile', detail: 'Hours, directions, photos & Q&A synced', lastSync: 'Live · 2m ago', live: true, icon: 'spark' },
      { id: 'social', name: 'Instagram & TikTok', detail: 'Locked brand templates & auto-formatting', lastSync: 'Live · 4m ago', live: true, icon: 'brand' },
      { id: 'schedule', name: 'Staff Schedule & SMS', detail: 'Shift roster & 1-tap call-off coverage', lastSync: 'Live · 30s ago', live: true, icon: 'team' },
      { id: 'reviews', name: 'Review Monitor', detail: 'Instant alerts + brand-voice reply drafts', lastSync: 'Live · 5m ago', live: true, icon: 'chat' },
      { id: 'pos', name: 'Square / Stripe Feed', detail: 'Daily sales summaries & low-stock alerts', lastSync: 'Live · 1m ago', live: true, icon: 'layers' },
      { id: 'media', name: 'Real Photo Library', detail: 'On-location nursery photography assets', lastSync: 'Live · 42 shots', live: true, icon: 'camera' },
      { id: 'vault', name: 'Central Login Vault', detail: '11 domains, socials & vendor accounts', lastSync: 'Encrypted · Active', live: true, icon: 'vault' },
    ],
    quickPrompts: [
      {
        label: '5 Days → 7 Days Open',
        prompt: 'Update our website, Google listing, and socials—we are open 7 days a week now.',
        reply: 'Ready to push Open 7 Days (Mon–Sun 8am–5pm) to your Website, Google Business, Instagram, and Facebook.',
        badge: '4 channels ready',
        actionLabel: 'Push Live Everywhere',
        actionType: 'hours7',
      },
      {
        label: 'Susan Calling Off',
        prompt: 'Susan’s calling off today. We need somebody for 10am–5pm.',
        reply: 'Kai (free all day) and Elena (free after 11am) marked themselves available today. Want me to text Kai?',
        badge: '2 available',
        actionLabel: 'Text Kai Now',
        actionType: 'coverShift',
      },
      {
        label: 'Publish Weekend Banner',
        prompt: 'Put a weekend tropical shipment banner on our homepage and social stories.',
        reply: 'Formatted your real greenhouse photo into your brand banner and staged the homepage update.',
        badge: 'Banner staged',
        actionLabel: 'Update Website Banner',
        actionType: 'publishSpecial',
      },
    ],
  },
  foodtruck: {
    label: 'Maui Food Truck',
    name: 'North Shore Shrimp Co.',
    domain: 'northshoreshrimp.com',
    defaultHours: 'Open 5 Days · Tue–Sat 11am–6pm',
    updatedHours: 'Open 7 Days · Daily 11am–7pm',
    defaultBanner: 'Fresh Local Garlic Shrimp & Fish Tacos',
    updatedBanner: 'Friday Garlic Shrimp Special · Open Till 7pm',
    initialSystems: [
      { id: 'site', name: 'Custom Website & Menu', detail: 'Daily menu, location pin & hours', lastSync: 'Live · 1m ago', live: true, icon: 'globe' },
      { id: 'gbp', name: 'Google Maps & Listing', detail: 'Truck hours, photos & real menu shots', lastSync: 'Live · 3m ago', live: true, icon: 'spark' },
      { id: 'social', name: 'Instagram & TikTok', detail: '1 photo → IG Post, Story & Reel', lastSync: 'Live · 2m ago', live: true, icon: 'brand' },
      { id: 'schedule', name: 'Kitchen Roster & SMS', detail: 'Line cook & window coverage texts', lastSync: 'Live · 1m ago', live: true, icon: 'team' },
      { id: 'reviews', name: 'Google & Yelp Radar', detail: 'Live review watch + drafted replies', lastSync: 'Live · 6m ago', live: true, icon: 'chat' },
      { id: 'pos', name: 'Square POS Digest', detail: 'Ticket volume & sell-out alerts', lastSync: 'Live · 1m ago', live: true, icon: 'layers' },
      { id: 'media', name: 'Pro Food Photography', detail: 'Real Maui shoot—zero fake AI tacos', lastSync: 'Live · 68 shots', live: true, icon: 'camera' },
      { id: 'vault', name: 'Central Login Vault', detail: 'All ordering, domain & ad logins', lastSync: 'Encrypted · Active', live: true, icon: 'vault' },
    ],
    quickPrompts: [
      {
        label: 'Update to 7 Days',
        prompt: 'We are open 7 days a week till 7pm starting today—update the website and Google.',
        reply: 'Prepared Open Daily 11am–7pm across your Website, Google Maps, Instagram, and Facebook.',
        badge: '4 channels ready',
        actionLabel: 'Push Live Everywhere',
        actionType: 'hours7',
      },
      {
        label: 'Cover Prep Shift',
        prompt: 'Susan’s calling off today. Who can cover the lunch rush?',
        reply: 'Kai is open all day and Elena is free after 11:30am. Send Kai a coverage text?',
        badge: '2 available',
        actionLabel: 'Text Kai Now',
        actionType: 'coverShift',
      },
      {
        label: 'Post Friday Special',
        prompt: 'Feature the Friday garlic shrimp special on our website and Instagram.',
        reply: 'Laid out your real garlic shrimp shoot in your house typography for Website, IG, and TikTok.',
        badge: 'Ready to drop',
        actionLabel: 'Publish Special',
        actionType: 'publishSpecial',
      },
    ],
  },
  charter: {
    label: 'Snorkel & Dive Boat',
    name: 'South Maui Reef Charters',
    domain: 'southmauicharters.com',
    defaultHours: 'Trips 5 Days · Mon–Fri 7am & 1pm',
    updatedHours: 'Trips 7 Days · Daily 7am & 1pm',
    defaultBanner: 'Molokini Crater & Turtle Reef · Real Maui Crew',
    updatedBanner: 'Daily Departures Now Open · 4 Afternoon Seats Left',
    initialSystems: [
      { id: 'site', name: 'Custom Charter Website', detail: 'Live schedule, real Maui gallery & FAQ', lastSync: 'Live · 1m ago', live: true, icon: 'globe' },
      { id: 'gbp', name: 'Google Business Profile', detail: 'Harbor check-in pin & verified boat photos', lastSync: 'Live · 4m ago', live: true, icon: 'spark' },
      { id: 'social', name: 'Instagram & TikTok', detail: 'Real dive clips & branded trip recaps', lastSync: 'Live · 2m ago', live: true, icon: 'brand' },
      { id: 'schedule', name: 'USCG Crew Roster', detail: 'Captain & deckhand call-off coverage', lastSync: 'Live · 1m ago', live: true, icon: 'team' },
      { id: 'reviews', name: 'TripAdvisor & Google', detail: 'New guest reviews with drafted replies', lastSync: 'Live · 3m ago', live: true, icon: 'chat' },
      { id: 'pos', name: 'Stripe & Seat Manifest', detail: 'Daily bookings & open-seat alerts', lastSync: 'Live · 2m ago', live: true, icon: 'layers' },
      { id: 'media', name: 'Real Underwater Shoot', detail: 'Genuine Maui boat & reef photography', lastSync: 'Live · 90 assets', live: true, icon: 'camera' },
      { id: 'vault', name: 'Central Login Vault', detail: 'Booking engine, ads & domain logins', lastSync: 'Encrypted · Active', live: true, icon: 'vault' },
    ],
    quickPrompts: [
      {
        label: 'Expand to 7 Days',
        prompt: 'Update our website and Google listing—we added weekend sails and run 7 days a week now.',
        reply: 'Staged Daily 7am & 1pm departures across Website, Google Business, Instagram, and Facebook.',
        badge: '4 channels ready',
        actionLabel: 'Push Live Everywhere',
        actionType: 'hours7',
      },
      {
        label: 'Deckhand Call-Off',
        prompt: 'Susan’s calling off for tomorrow’s morning boat. Who is certified and free?',
        reply: 'Kai (USCG-current, open tomorrow) is available on the crew roster. Text him now?',
        badge: 'Crew match',
        actionLabel: 'Text Kai Now',
        actionType: 'coverShift',
      },
      {
        label: 'Fill 4 Open Seats',
        prompt: 'Post our 4 afternoon seats using this morning’s real reef photo.',
        reply: 'Branded your real reef photo in your house template for Website banner, Instagram & TikTok.',
        badge: 'Staged',
        actionLabel: 'Publish Seat Alert',
        actionType: 'publishSpecial',
      },
    ],
  },
}

function renderSystemIcon(kind: SystemItem['icon']) {
  switch (kind) {
    case 'globe': return <GlobeControlIcon size={18} />
    case 'camera': return <CameraLensIcon size={18} />
    case 'brand': return <BrandGridIcon size={18} />
    case 'chat': return <ChatPulseIcon size={18} />
    case 'team': return <TeamShiftIcon size={18} />
    case 'vault': return <VaultKeyIcon size={18} />
    case 'layers': return <LayersStackIcon size={18} />
    case 'spark': return <SparkStarIcon size={18} />
  }
}

export function MissionControlSection() {
  const [vertical, setVertical] = useState<VerticalKey>('nursery')
  const [tab, setTab] = useState<DashTab>('systems')
  const [systemsByVert, setSystemsByVert] = useState<Record<VerticalKey, SystemItem[]>>({
    nursery: VERTICALS.nursery.initialSystems,
    foodtruck: VERTICALS.foodtruck.initialSystems,
    charter: VERTICALS.charter.initialSystems,
  })
  const [syncing, setSyncing] = useState(false)
  const [hoursUpdated, setHoursUpdated] = useState<Record<VerticalKey, boolean>>({
    nursery: false,
    foodtruck: false,
    charter: false,
  })
  const [bannerUpdated, setBannerUpdated] = useState<Record<VerticalKey, boolean>>({
    nursery: false,
    foodtruck: false,
    charter: false,
  })
  const [chatHistory, setChatHistory] = useState<ChatEntry[]>([
    {
      role: 'manager',
      text: 'All 8 systems are live. Ask me to update your website, cover a shift, or format a new post—or tap a quick command below.',
      badge: 'Online',
    },
  ])
  const [draftInput, setDraftInput] = useState('')

  const v = VERTICALS[vertical]
  const systems = systemsByVert[vertical]
  const liveCount = systems.filter((s) => s.live).length

  function toggleSystem(id: string) {
    setSystemsByVert((prev) => ({
      ...prev,
      [vertical]: prev[vertical].map((s) =>
        s.id === id ? { ...s, live: !s.live, lastSync: !s.live ? 'Live · just now' : 'Paused' } : s,
      ),
    }))
  }

  function triggerSyncAll() {
    setSyncing(true)
    window.setTimeout(() => {
      setSystemsByVert((prev) => ({
        ...prev,
        [vertical]: prev[vertical].map((s) => ({
          ...s,
          live: true,
          lastSync: 'Synced · just now',
        })),
      }))
      setSyncing(false)
    }, 650)
  }

  function runQuickPrompt(q: (typeof v.quickPrompts)[number]) {
    setTab('chat')
    setChatHistory((prev) => [
      ...prev,
      { role: 'owner', text: q.prompt },
      {
        role: 'manager',
        text: q.reply,
        badge: q.badge,
        actionLabel: q.actionLabel,
        actionDone: false,
        actionType: q.actionType,
      },
    ])
  }

  function executeChatAction(index: number, actionType?: 'hours7' | 'coverShift' | 'publishSpecial') {
    setChatHistory((prev) =>
      prev.map((msg, idx) => (idx === index ? { ...msg, actionDone: true } : msg)),
    )
    if (actionType === 'hours7') {
      setHoursUpdated((p) => ({ ...p, [vertical]: true }))
    } else if (actionType === 'publishSpecial') {
      setBannerUpdated((p) => ({ ...p, [vertical]: true }))
    }
  }

  function handleCustomChatSubmit(e: FormEvent) {
    e.preventDefault()
    const clean = draftInput.trim()
    if (!clean) return
    setDraftInput('')
    const isHours = /hour|7 day|open|website/i.test(clean)
    const isStaff = /call|shift|staff|susan|cover/i.test(clean)
    const reply = isHours
      ? 'Drafted that update across your website, Google Business Profile, Instagram, and Facebook. Tap below to push live.'
      : isStaff
        ? 'Checked this week’s roster—Kai and Elena have open availability today. Tap below to text Kai.'
        : `Got it. Staged “${clean}” across your connected website & channels—ready for your one-tap approval.`
    setChatHistory((prev) => [
      ...prev,
      { role: 'owner', text: clean },
      {
        role: 'manager',
        text: reply,
        badge: 'Ready to approve',
        actionLabel: isHours ? 'Push Live Everywhere' : isStaff ? 'Text Kai Now' : 'Approve & Run',
        actionDone: false,
        actionType: isHours ? 'hours7' : isStaff ? 'coverShift' : 'publishSpecial',
      },
    ])
  }

  return (
    <section id="mission-control" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 · Live Business Dashboard</p>
          <h2>
            See every system live—<em>and control your website in seconds.</em>
          </h2>
        </div>
        <p className="section-lede">
          Click around the live preview below. Check which systems are connected, test the
          Business Manager chat, and watch your website update automatically without waiting on a
          webmaster.
        </p>
      </div>

      {/* Industry Switcher */}
      <div className="mc-switcher" role="tablist" aria-label="Switch demo business">
        {(Object.keys(VERTICALS) as VerticalKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={vertical === key}
            className={`mc-tab ${vertical === key ? 'active' : ''}`}
            onClick={() => setVertical(key)}
          >
            {VERTICALS[key].label}
          </button>
        ))}
      </div>

      {/* Full Interactive Multi-Tab Dashboard Frame */}
      <div className="dash-app">
        {/* Top Chrome */}
        <div className="dash-topbar">
          <div className="dash-id">
            <span className="mc-live-dot" />
            <strong>{v.name}</strong>
            <span className="mc-domain">{v.domain}</span>
          </div>
          <div className="dash-top-right">
            <span className="dash-health-pill">
              {liveCount}/{systems.length} Systems Live
            </span>
            <button type="button" className="dash-sync-btn" onClick={triggerSyncAll}>
              {syncing ? 'Syncing…' : 'Sync All Now'}
            </button>
          </div>
        </div>

        <div className="dash-workspace">
          {/* Sidebar Navigation */}
          <aside className="dash-sidebar" aria-label="Dashboard sections">
            <button
              type="button"
              className={`dash-nav-btn ${tab === 'systems' ? 'active' : ''}`}
              onClick={() => setTab('systems')}
            >
              <LayersStackIcon size={17} />
              <span>Connected Systems</span>
              <b>{liveCount}</b>
            </button>
            <button
              type="button"
              className={`dash-nav-btn ${tab === 'chat' ? 'active' : ''}`}
              onClick={() => setTab('chat')}
            >
              <ChatPulseIcon size={17} />
              <span>Business Chat</span>
              <b>Live</b>
            </button>
            <button
              type="button"
              className={`dash-nav-btn ${tab === 'website' ? 'active' : ''}`}
              onClick={() => setTab('website')}
            >
              <GlobeControlIcon size={17} />
              <span>Website Control</span>
              <b>{hoursUpdated[vertical] ? '7d' : '5d'}</b>
            </button>

            <div className="dash-sidebar-quick">
              <small>TRY A 1-TAP ACTION</small>
              {v.quickPrompts.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  className="dash-quick-link"
                  onClick={() => runQuickPrompt(q)}
                >
                  <span>▸</span> {q.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="dash-main">
            {tab === 'systems' && (
              <div className="systems-panel">
                <div className="dash-panel-head">
                  <div>
                    <h3>Connected Systems &amp; Live Status</h3>
                    <p>Toggle any integration or run an instant health sync across your business.</p>
                  </div>
                </div>
                <div className="systems-grid">
                  {systems.map((sys) => (
                    <div key={sys.id} className={`sys-card ${sys.live ? 'is-live' : 'is-paused'}`}>
                      <div className="sys-card-top">
                        <span className="sys-icon">{renderSystemIcon(sys.icon)}</span>
                        <button
                          type="button"
                          className={`sys-status-toggle ${sys.live ? 'live' : 'paused'}`}
                          onClick={() => toggleSystem(sys.id)}
                          aria-label={`Toggle ${sys.name} status`}
                        >
                          <i />
                          {sys.live ? 'Live' : 'Paused'}
                        </button>
                      </div>
                      <strong>{sys.name}</strong>
                      <p>{sys.detail}</p>
                      <small>{sys.lastSync}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'chat' && (
              <div className="live-chat-panel">
                <div className="dash-panel-head">
                  <div>
                    <h3>Business Manager Chat</h3>
                    <p>Type a real command below or tap a quick action on the left to test it live.</p>
                  </div>
                </div>

                <div className="live-chat-feed">
                  {chatHistory.map((msg, idx) => (
                    <div key={idx} className={`live-msg ${msg.role}`}>
                      <div className="live-msg-top">
                        <small>{msg.role === 'owner' ? 'You' : 'Business Manager'}</small>
                        {msg.badge && <span>{msg.badge}</span>}
                      </div>
                      <p>{msg.text}</p>
                      {msg.actionLabel && (
                        <button
                          type="button"
                          className={`live-msg-action ${msg.actionDone ? 'done' : ''}`}
                          onClick={() => executeChatAction(idx, msg.actionType)}
                        >
                          {msg.actionDone ? `✓ ${msg.actionLabel} — Completed` : msg.actionLabel}
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <form className="live-chat-form" onSubmit={handleCustomChatSubmit}>
                  <input
                    type="text"
                    value={draftInput}
                    onChange={(e) => setDraftInput(e.target.value)}
                    placeholder="Try typing: Update our hours to 7 days a week…"
                    aria-label="Message Business Manager"
                  />
                  <button type="submit">Send →</button>
                </form>
              </div>
            )}

            {tab === 'website' && (
              <div className="site-preview-panel">
                <div className="dash-panel-head">
                  <div>
                    <h3>Live Website Control</h3>
                    <p>Update hours or banners directly—no webmaster tickets or waiting days.</p>
                  </div>
                  <div className="site-quick-toggles">
                    <button
                      type="button"
                      className={`site-toggle-pill ${hoursUpdated[vertical] ? 'active' : ''}`}
                      onClick={() =>
                        setHoursUpdated((p) => ({ ...p, [vertical]: !p[vertical] }))
                      }
                    >
                      {hoursUpdated[vertical] ? '✓ Open 7 Days Live' : 'Switch 5 → 7 Days'}
                    </button>
                    <button
                      type="button"
                      className={`site-toggle-pill ${bannerUpdated[vertical] ? 'active' : ''}`}
                      onClick={() =>
                        setBannerUpdated((p) => ({ ...p, [vertical]: !p[vertical] }))
                      }
                    >
                      {bannerUpdated[vertical] ? '✓ New Banner Live' : 'Push Featured Banner'}
                    </button>
                  </div>
                </div>

                {/* Live Mini Website Preview */}
                <div className="mini-site-browser">
                  <div className="mini-site-bar">
                    <span>https://{v.domain}</span>
                    <b>Synced with Google &amp; Socials</b>
                  </div>
                  <div className="mini-site-body">
                    <div className="mini-site-banner">
                      {bannerUpdated[vertical] ? v.updatedBanner : v.defaultBanner}
                    </div>
                    <div className="mini-site-hero">
                      <span className="mini-hours-chip">
                        {hoursUpdated[vertical] ? v.updatedHours : v.defaultHours}
                      </span>
                      <h4>{v.name}</h4>
                      <p>
                        Every edit you approve in chat—hours, specials, real photography, or new
                        arrivals—publishes straight to your live site in seconds.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
