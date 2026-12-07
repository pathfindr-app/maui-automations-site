import { type FormEvent, useState } from 'react'
import { MerlinEmblem, PlatformBrandLogo, type PlatformBrandId } from './RealBrandLogos'

type NavView = 'today' | 'systems' | 'publishing' | 'chat'
type Timeframe = '7d' | '30d' | '90d'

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
  brand: PlatformBrandId
  name: string
  account: string
  role: string
  status: 'live' | 'paused'
  lastSync: string
  latency: string
  pluggedIn: string[]
  liveMetrics: { label: string; value: string }[]
  merlinActions: string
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
    id: 'inventory',
    dateDay: '06',
    dateMon: 'Dec',
    title: 'Low inventory PO: Monstera 6" (3 left) & 10" Pots (4 left)',
    urgency: 'Square POS',
    urgencyLevel: 'high',
    detail: 'Weekly gross sales hit $14,820 (+18.4%). Merlin drafted PO #418 for Maui Plant Co. & Clayworks for Thursday 8am.',
    category: 'Inventory',
    primaryLabel: 'Approve & Send PO',
    doneLabel: 'PO #418 sent to suppliers',
    done: false,
    snoozed: false,
  },
  {
    id: 'susan',
    dateDay: '06',
    dateMon: 'Dec',
    title: 'Shift coverage: Susan called off (10am–5pm)',
    urgency: 'Today',
    urgencyLevel: 'warn',
    detail: 'Kai (free all day) and Elena (free after 11am) marked open on today’s schedule. Text drafted via Twilio.',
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
    urgencyLevel: 'calm',
    detail: 'Your raw greenhouse photo was framed in your locked brand fonts & layout for Instagram, TikTok, Facebook & Website.',
    category: 'Social',
    primaryLabel: 'Post to All 4',
    doneLabel: 'Posted across all 4 platforms',
    done: false,
    snoozed: false,
  },
]

const INITIAL_SYSTEMS: ConnectedSystem[] = [
  {
    id: 'square',
    brand: 'square',
    name: 'Square POS & Inventory',
    account: 'Kula Greenhouse Register #1 & #2',
    role: 'In-store checkout, live SKU counts & low-stock triggers',
    status: 'live',
    lastSync: '1m ago',
    latency: '118ms',
    pluggedIn: ['Catalog & Inventory API v2', 'Orders & Refunds Webhook', 'Low-Stock Threshold (< 5 units)'],
    liveMetrics: [
      { label: '7-Day Gross', value: '$10,530' },
      { label: 'SKUs Tracked', value: '184 items' },
      { label: 'Low-Stock Alerts', value: '2 active' },
    ],
    merlinActions: 'Pulls daily sales into your financial summary, tracks SKU burn rate, and drafts supplier POs when stock dips below 5 units.',
  },
  {
    id: 'stripe',
    brand: 'stripe',
    name: 'Stripe Payments',
    account: 'acct_upcountry_botanical',
    role: 'Online store orders, custom invoices & bank payouts',
    status: 'live',
    lastSync: '2m ago',
    latency: '94ms',
    pluggedIn: ['Checkout Sessions Webhook', 'Payout Settlement Ledger', 'Invoice Auto-Followup'],
    liveMetrics: [
      { label: '7-Day Online', value: '$4,290' },
      { label: 'Next Payout', value: 'Tomorrow · $2,810' },
      { label: 'Disputes', value: '0 open' },
    ],
    merlinActions: 'Combines online checkout revenue with Square into one unified weekly P&L digest inside Merlin.',
  },
  {
    id: 'website',
    brand: 'website',
    name: 'Custom Website',
    account: 'upcountrybotanical.com',
    role: 'Live hours, hero banners, weekend arrivals & menu updates',
    status: 'live',
    lastSync: '2m ago',
    latency: '68ms',
    pluggedIn: ['Git-Backed Deploy Pipeline', 'Hours & Banner JSON Store', 'Real-Time Analytics Feed'],
    liveMetrics: [
      { label: 'Load Speed', value: '0.68s' },
      { label: 'Uptime (90d)', value: '99.98%' },
      { label: 'SSL / DNS', value: 'Verified' },
    ],
    merlinActions: 'Publishes hours changes, seasonal specials, and freshly shot gallery photos within 10 seconds of your tap.',
  },
  {
    id: 'google',
    brand: 'google',
    name: 'Google Business Profile',
    account: 'Upcountry Botanical · Kula, HI',
    role: 'Maps pin, store hours, real photos & 5★ review replies',
    status: 'live',
    lastSync: '3m ago',
    latency: '142ms',
    pluggedIn: ['Locations & Hours API', 'Review Listener + Brand Drafts', 'Media Upload Sync'],
    liveMetrics: [
      { label: 'Rating', value: '4.9 ★ (184)' },
      { label: 'Direction Taps', value: '684 / 30d' },
      { label: 'Photos Synced', value: '42 real' },
    ],
    merlinActions: 'Keeps holiday and 7-day hours matched to your website and drafts on-brand replies to every new Google review.',
  },
  {
    id: 'instagram',
    brand: 'instagram',
    name: 'Instagram Business',
    account: '@upcountrybotanical',
    role: '4:5 feed posts, Reels, Stories & DM inquiry capture',
    status: 'live',
    lastSync: '4m ago',
    latency: '164ms',
    pluggedIn: ['Meta Graph Content Publish', 'Custom Brand Grid Renderer', 'DM Lead Alerting'],
    liveMetrics: [
      { label: '30-Day Reach', value: '24,800' },
      { label: 'Engagement', value: '5.2%' },
      { label: 'Queued Posts', value: '3 ready' },
    ],
    merlinActions: 'Turns one phone photo into your locked brand layout and publishes across Feed & Stories once you confirm.',
  },
  {
    id: 'tiktok',
    brand: 'tiktok',
    name: 'TikTok Business',
    account: '@upcountrybotanical',
    role: '9:16 vertical auto-framing & short-form video scheduling',
    status: 'live',
    lastSync: '5m ago',
    latency: '178ms',
    pluggedIn: ['Content Posting API', '9:16 Safe-Zone Framing', 'View & Click Telemetry'],
    liveMetrics: [
      { label: '30-Day Views', value: '13,600' },
      { label: 'Profile Visits', value: '890' },
      { label: 'Avg Watch', value: '81%' },
    ],
    merlinActions: 'Centers your subject cleanly inside 9:16 vertical framing with consistent typography and brand tone.',
  },
  {
    id: 'gmail',
    brand: 'gmail',
    name: 'Gmail, Calendar & Twilio SMS',
    account: 'hello@upcountrybotanical.com',
    role: 'Customer inbox triage, staff roster & shift call-off texts',
    status: 'live',
    lastSync: 'Just now',
    latency: '89ms',
    pluggedIn: ['Gmail Label & Draft Engine', 'Google Calendar Team Shifts', 'Twilio Two-Way SMS'],
    liveMetrics: [
      { label: 'Triaged Today', value: '41 emails' },
      { label: 'Team Roster', value: '6 staff' },
      { label: 'Avg SMS Fill', value: '4 mins' },
    ],
    merlinActions: 'Sorts vendor invoices from customer leads and texts open staff members whenever someone calls off.',
  },
  {
    id: 'quickbooks',
    brand: 'quickbooks',
    name: 'QuickBooks Online',
    account: 'Upcountry Botanical LLC',
    role: 'Auto-categorized Square + Stripe deposits & weekly P&L',
    status: 'live',
    lastSync: '8m ago',
    latency: '205ms',
    pluggedIn: ['Daily Deposit Reconciliation', 'Receipt & PO Archiver', 'Monday 7am P&L Summary'],
    liveMetrics: [
      { label: 'Reconciled', value: '100% Nov' },
      { label: 'Net Margin', value: '94.1%' },
      { label: 'Uncategorized', value: '0 items' },
    ],
    merlinActions: 'Matches Square & Stripe payouts automatically so tax time and weekly cash-flow checks take zero spreadsheet work.',
  },
]

type MetricsSnapshot = {
  label: string
  kpis: { title: string; value: string; delta: string; sub: string; accent: string }[]
  series: { label: string; visits: number; conversions: number }[]
  website: {
    loadTime: string
    bounceRate: string
    convRate: string
    topPages: { path: string; views: string; share: number }[]
  }
  google: { impressions: string; directions: string; calls: string; clicks: string }
  social: { igReach: string; ttReach: string; linkTaps: string; engagement: string; topPost: string }
  ads: { spend: string; cpc: string; roas: string; dirTaps: string }
}

const CHANNEL_METRICS: Record<Timeframe, MetricsSnapshot> = {
  '7d': {
    label: 'Last 7 Days',
    kpis: [
      { title: 'Website Visits', value: '1,290', delta: '+21.4%', sub: 'Avg session 2m 18s', accent: 'ink' },
      { title: 'Direct Orders & Leads', value: '46', delta: '+27.8%', sub: '3.6% site conversion', accent: 'sage' },
      { title: 'Google Maps & Calls', value: '312', delta: '+34.0%', sub: '198 directions · 114 calls', accent: 'brass' },
      { title: 'Social Reach (IG + TT)', value: '11.4K', delta: '+19.2%', sub: '5.1% avg engagement', accent: 'terra' },
    ],
    series: [
      { label: 'Mon', visits: 148, conversions: 5 },
      { label: 'Tue', visits: 162, conversions: 6 },
      { label: 'Wed', visits: 175, conversions: 6 },
      { label: 'Thu', visits: 194, conversions: 7 },
      { label: 'Fri', visits: 218, conversions: 8 },
      { label: 'Sat', visits: 234, conversions: 9 },
      { label: 'Sun', visits: 159, conversions: 5 },
    ],
    website: {
      loadTime: '0.68s',
      bounceRate: '26%',
      convRate: '3.6%',
      topPages: [
        { path: '/weekend-arrivals', views: '490', share: 82 },
        { path: '/hours-directions', views: '364', share: 64 },
        { path: '/custom-orders', views: '218', share: 42 },
      ],
    },
    google: { impressions: '2,640', directions: '198', calls: '114', clicks: '142' },
    social: {
      igReach: '7,200',
      ttReach: '4,200',
      linkTaps: '118',
      engagement: '5.1%',
      topPost: 'Real greenhouse monstera drop (4:5 + 9:16)',
    },
    ads: { spend: '$105', cpc: '$0.29', roas: '6.8×', dirTaps: '54' },
  },
  '30d': {
    label: 'Last 30 Days',
    kpis: [
      { title: 'Website Visits', value: '4,820', delta: '+24.6%', sub: 'Avg session 2m 24s', accent: 'ink' },
      { title: 'Direct Orders & Leads', value: '162', delta: '+31.2%', sub: '3.4% site conversion', accent: 'sage' },
      { title: 'Google Maps & Calls', value: '1,140', delta: '+42.0%', sub: '684 directions · 456 clicks', accent: 'brass' },
      { title: 'Social Reach (IG + TT)', value: '38.4K', delta: '+28.5%', sub: '4.8% avg engagement', accent: 'terra' },
    ],
    series: [
      { label: 'Wk 1', visits: 980, conversions: 31 },
      { label: 'Wk 2', visits: 1120, conversions: 38 },
      { label: 'Wk 3', visits: 1290, conversions: 44 },
      { label: 'Wk 4', visits: 1430, conversions: 49 },
    ],
    website: {
      loadTime: '0.68s',
      bounceRate: '27%',
      convRate: '3.4%',
      topPages: [
        { path: '/weekend-arrivals', views: '1,840', share: 88 },
        { path: '/hours-directions', views: '1,390', share: 68 },
        { path: '/custom-orders', views: '812', share: 46 },
      ],
    },
    google: { impressions: '9,410', directions: '684', calls: '318', clicks: '456' },
    social: {
      igReach: '24.8K',
      ttReach: '13.6K',
      linkTaps: '392',
      engagement: '4.8%',
      topPost: 'Fresh terracotta + monstera shoot (4.9% save rate)',
    },
    ads: { spend: '$420', cpc: '$0.31', roas: '6.4×', dirTaps: '214' },
  },
  '90d': {
    label: 'Last 90 Days',
    kpis: [
      { title: 'Website Visits', value: '13,940', delta: '+58.2%', sub: 'Avg session 2m 19s', accent: 'ink' },
      { title: 'Direct Orders & Leads', value: '478', delta: '+64.0%', sub: '3.4% site conversion', accent: 'sage' },
      { title: 'Google Maps & Calls', value: '3,280', delta: '+71.5%', sub: '2,010 directions · 1,270 clicks', accent: 'brass' },
      { title: 'Social Reach (IG + TT)', value: '112K', delta: '+84.0%', sub: '4.9% avg engagement', accent: 'terra' },
    ],
    series: [
      { label: 'Sep', visits: 3820, conversions: 126 },
      { label: 'Oct', visits: 4590, conversions: 158 },
      { label: 'Nov', visits: 5530, conversions: 194 },
    ],
    website: {
      loadTime: '0.69s',
      bounceRate: '28%',
      convRate: '3.4%',
      topPages: [
        { path: '/weekend-arrivals', views: '5,210', share: 90 },
        { path: '/hours-directions', views: '4,120', share: 72 },
        { path: '/custom-orders', views: '2,490', share: 48 },
      ],
    },
    google: { impressions: '27.8K', directions: '2,010', calls: '912', clicks: '1,270' },
    social: {
      igReach: '74.2K',
      ttReach: '37.8K',
      linkTaps: '1,180',
      engagement: '4.9%',
      topPost: 'On-location nursery morning light reel (18.4K plays)',
    },
    ads: { spend: '$1,260', cpc: '$0.30', roas: '6.7×', dirTaps: '628' },
  },
}

export function MissionControlSection() {
  const [view, setView] = useState<NavView>('today')
  const [actions, setActions] = useState<ActionItem[]>(INITIAL_ACTIONS)
  const [systems, setSystems] = useState<ConnectedSystem[]>(INITIAL_SYSTEMS)
  const [expandedSystemId, setExpandedSystemId] = useState<string | null>('square')
  const [timeframe, setTimeframe] = useState<Timeframe>('30d')
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const [syncing, setSyncing] = useState(false)
  const [testingId, setTestingId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState<{ role: 'owner' | 'manager'; text: string }[]>([
    {
      role: 'manager',
      text: 'Good afternoon — Merlin here. 8 of 8 integrations are live (Square, Stripe, Website, Google, IG, TikTok, Gmail & QuickBooks). Weekly gross is $14,820 (+18.4%) and 2 items are low in inventory.',
    },
  ])

  const activeItems = actions.filter((a) => !a.done && !a.snoozed)
  const completedCount = actions.filter((a) => a.done).length
  const liveSystemsCount = systems.filter((s) => s.status === 'live').length
  const metrics = CHANNEL_METRICS[timeframe]
  const maxVisits = Math.max(...metrics.series.map((d) => d.visits))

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
    setExpandedSystemId('square')
    flashToast('Sample dashboard reset.')
  }

  function toggleSystem(id: string) {
    setSystems((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: s.status === 'live' ? 'paused' : 'live',
              lastSync: s.status === 'live' ? 'Paused' : 'Just now',
            }
          : s,
      ),
    )
  }

  function runSingleSync(id: string, name: string) {
    setTestingId(id)
    window.setTimeout(() => {
      setSystems((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'live', lastSync: 'Just now' } : s)),
      )
      setTestingId(null)
      flashToast(`✓ ${name} verified live`)
    }, 420)
  }

  function syncAllSystems() {
    setSyncing(true)
    window.setTimeout(() => {
      setSystems((prev) => prev.map((s) => ({ ...s, status: 'live', lastSync: 'Just now' })))
      setSyncing(false)
      flashToast('All 8 connected systems verified live.')
    }, 520)
  }

  function sendChat(e: FormEvent) {
    e.preventDefault()
    const clean = chatInput.trim()
    if (!clean) return
    setChatInput('')
    const reply = /hour|7 day|open|website/i.test(clean)
      ? 'Staged that website & Google hours update in Today → Needs attention. Tap Publish Everywhere whenever you’re ready.'
      : /financ|sales|square|stripe|inventory|stock|money|report/i.test(clean)
        ? 'Pulled Square + Stripe: $14,820 gross (+18.4% vs last week) and $13,940 net settled. Monstera 6" (3 left) and 10" Terracotta Pots (4 left) have PO #418 ready on Today.'
        : /susan|shift|staff|cover/i.test(clean)
          ? 'Checked today’s availability—Kai is free all day and Elena is free after 11am. Coverage text is queued on Today.'
          : `Got it—Merlin prepared “${clean}” and added it to your Today approval queue so nothing publishes without your say-so.`
    setMessages((prev) => [...prev, { role: 'owner', text: clean }, { role: 'manager', text: reply }])
  }

  return (
    <section id="mission-control" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 // MERLIN COMMAND CENTER</p>
          <h2>
            One clear summary of today—<em>with every system &amp; metric underneath.</em>
          </h2>
        </div>
        <p className="section-lede">
          Built for effortless reading at a glance. Approve daily actions in one tap, expand any
          connected platform to inspect exactly what’s plugged in, and track real website, Google,
          and social performance without digging through ten logins.
        </p>
      </div>

      {/* Clearly Framed Interactive Demo Stage */}
      <div className="demo-stage-frame">
        <div className="demo-stage-bar">
          <span className="demo-stage-id">
            <i className="demo-live-dot" aria-hidden="true" />
            INTERACTIVE DEMO // SAMPLE CLIENT: UPCOUNTRY BOTANICAL
          </span>
          <span className="demo-stage-hint">Tap tabs, systems &amp; actions ↓</span>
        </div>

        <div className="demo-stage-inner cc-demo-inner">
          {/* High-Readability Warm Editorial Paper Command Center */}
          <div className="cc-shell">
            {/* Compact Native Mobile App Header + 4-Tab Nav (shows on <= 860px) */}
            <div className="cc-mobile-bar" aria-label="Mobile Command Center navigation">
              <div className="cc-mobile-top">
                <div className="cc-brand-title">
                  <MerlinEmblem size={17} />
                  <strong>Merlin Command</strong>
                  <span className="cc-mobile-client">· Upcountry Botanical</span>
                </div>
                <button type="button" className="cc-mobile-reset" onClick={resetDemo}>
                  Reset
                </button>
              </div>
              <div className="cc-mobile-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'today'}
                  className={`cc-mob-tab ${view === 'today' ? 'active' : ''}`}
                  onClick={() => setView('today')}
                >
                  <span>Today</span>
                  {activeItems.length > 0 && <b className="cc-count warn">{activeItems.length}</b>}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'systems'}
                  className={`cc-mob-tab ${view === 'systems' ? 'active' : ''}`}
                  onClick={() => setView('systems')}
                >
                  <span>Systems</span>
                  <b className="cc-count">{liveSystemsCount}</b>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'publishing'}
                  className={`cc-mob-tab ${view === 'publishing' ? 'active' : ''}`}
                  onClick={() => setView('publishing')}
                >
                  <span>Metrics</span>
                  <b className="cc-count ok">+24%</b>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === 'chat'}
                  className={`cc-mob-tab ${view === 'chat' ? 'active' : ''}`}
                  onClick={() => setView('chat')}
                >
                  <span>Chat</span>
                  <b className="cc-count ok">Live</b>
                </button>
              </div>
            </div>

            {/* Left Charcoal Sidebar (Desktop) */}
            <aside className="cc-sidebar" aria-label="Merlin Command Center views">
          <div className="cc-brand">
            <div className="cc-brand-title">
              <MerlinEmblem size={20} />
              <strong>Merlin Command</strong>
            </div>
            <small>Upcountry Botanical · Sample build</small>
          </div>

          <div className="cc-nav-group">
            <span className="cc-nav-heading">DAILY BRIEF</span>
            <button
              type="button"
              className={`cc-nav-item ${view === 'today' ? 'active' : ''}`}
              onClick={() => setView('today')}
            >
              <span>Today</span>
              {activeItems.length > 0 && <b className="cc-count warn">{activeItems.length}</b>}
            </button>
            <button
              type="button"
              className={`cc-nav-item ${view === 'chat' ? 'active' : ''}`}
              onClick={() => setView('chat')}
            >
              <span>Chat with Merlin</span>
              <b className="cc-count ok">Live</b>
            </button>
          </div>

          <div className="cc-nav-group">
            <span className="cc-nav-heading">SYSTEMS &amp; METRICS</span>
            <button
              type="button"
              className={`cc-nav-item ${view === 'systems' ? 'active' : ''}`}
              onClick={() => setView('systems')}
            >
              <span>Connected Systems</span>
              <b className="cc-count">{liveSystemsCount}/{systems.length}</b>
            </button>
            <button
              type="button"
              className={`cc-nav-item ${view === 'publishing' ? 'active' : ''}`}
              onClick={() => setView('publishing')}
            >
              <span>Website &amp; Channels</span>
              <b className="cc-count ok">+24%</b>
            </button>
          </div>

          <div className="cc-sidebar-foot">
            <span>Powered by Merlin</span>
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

          {/* VIEW 1: TODAY */}
          {view === 'today' && (
            <div className="cc-today">
              <div className="cc-greeting">
                <div>
                  <h3>Good afternoon.</h3>
                  <p>
                    {activeItems.length > 0
                      ? `${activeItems.length} items ready for your tap · ${liveSystemsCount} of ${systems.length} integrations live.`
                      : `All caught up — ${completedCount} actions completed and all ${liveSystemsCount} integrations running smoothly.`}
                  </p>
                </div>
                <button type="button" className="cc-primary-btn" onClick={() => setView('chat')}>
                  Message Merlin →
                </button>
              </div>

              <div className="cc-kpi-row">
                <div className="cc-kpi accent-sage">
                  <strong>$14,820</strong>
                  <span>7-day gross sales</span>
                  <small>Square + Stripe · +18.4%</small>
                </div>
                <div className="cc-kpi accent-terra">
                  <strong>{activeItems.length}</strong>
                  <span>Needs your approval</span>
                  <small>Hours, PO #418, shift &amp; post</small>
                </div>
                <div className="cc-kpi accent-brass">
                  <strong>{liveSystemsCount} of {systems.length}</strong>
                  <span>Connected systems live</span>
                  <small>Zero sync errors today</small>
                </div>
                <div className="cc-kpi accent-ink">
                  <strong>4.9 ★</strong>
                  <span>Google Business score</span>
                  <small>184 reviews · 100% answered</small>
                </div>
              </div>

              <div className="cc-split">
                <div className="cc-panel">
                  <div className="cc-panel-head">
                    <h4>
                      Needs attention <span>{activeItems.length} active</span>
                    </h4>
                    <button type="button" className="cc-link-btn" onClick={() => setView('publishing')}>
                      Channel metrics →
                    </button>
                  </div>

                  {activeItems.length === 0 ? (
                    <div className="cc-empty">
                      <strong>Nothing waiting on you.</strong>
                      <p>Everything approved is live across your website, suppliers, socials, and team.</p>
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
                              {item.detail} <span className="cc-cat-tag">[{item.category}]</span>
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

                <div className="cc-side-stack">
                  <div className="cc-panel">
                    <div className="cc-panel-head">
                      <h4>Handled by Merlin</h4>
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
                          <strong>Reconciled 48 Square &amp; Stripe payouts to QuickBooks</strong>
                          <small>Today · 8:15 AM</small>
                        </div>
                      </li>
                      <li>
                        <span className="cc-check">✓</span>
                        <div>
                          <strong>Flagged 2 low-stock SKUs &amp; drafted supplier PO #418</strong>
                          <small>Today · 8:02 AM</small>
                        </div>
                      </li>
                      <li>
                        <span className="cc-check">✓</span>
                        <div>
                          <strong>Synced 6 real greenhouse photos to Google Maps</strong>
                          <small>Yesterday · 4:30 PM</small>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="cc-panel">
                    <div className="cc-panel-head">
                      <h4>On the horizon</h4>
                    </div>
                    <ul className="cc-upcoming-list">
                      <li>
                        <b>Thu</b>
                        <span>Maui Plant Co. restock delivery (24 Monsteras + 30 Pots)</span>
                      </li>
                      <li>
                        <b>Fri</b>
                        <span>Weekend arrivals post scheduled for IG &amp; TikTok</span>
                      </li>
                      <li>
                        <b>Mon</b>
                        <span>Weekly P&amp;L &amp; cash-flow brief delivered at 7:00 AM</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: EXPANDABLE CONNECTED SYSTEMS WITH REAL BRAND ICONS */}
          {view === 'systems' && (
            <div className="cc-subview">
              <div className="cc-greeting">
                <div>
                  <h3>Connected Systems</h3>
                  <p>
                    Click any platform below to expand its live API endpoints, real-time data flow,
                    and what Merlin automates on your behalf.
                  </p>
                </div>
                <button
                  type="button"
                  className="cc-primary-btn"
                  onClick={syncAllSystems}
                  disabled={syncing}
                >
                  {syncing ? 'Checking 8 APIs…' : 'Verify All 8 Connections'}
                </button>
              </div>

              <div className="cc-systems-accordion">
                {systems.map((sys) => {
                  const isOpen = expandedSystemId === sys.id
                  return (
                    <div
                      key={sys.id}
                      className={`cc-sys-card ${sys.status === 'paused' ? 'is-paused' : ''} ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="cc-sys-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedSystemId(isOpen ? null : sys.id)}
                      >
                        <div className="cc-sys-logo">
                          <PlatformBrandLogo brand={sys.brand} size={30} />
                        </div>
                        <div className="cc-sys-main">
                          <div className="cc-sys-title-line">
                            <strong>{sys.name}</strong>
                            <span className="cc-sys-account">{sys.account}</span>
                          </div>
                          <span>{sys.role}</span>
                        </div>
                        <div className="cc-sys-right">
                          <span className="cc-sys-sync">{sys.lastSync}</span>
                          <span className={`cc-live-tag ${sys.status}`}>
                            <i />
                            {sys.status === 'live' ? 'Live' : 'Paused'}
                          </span>
                          <span className="cc-chevron" aria-hidden="true">
                            {isOpen ? '−' : '+'}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="cc-sys-drawer">
                          <div className="cc-sys-drawer-grid">
                            <div className="cc-sys-col">
                              <span className="cc-drawer-label">PLUGGED-IN ENDPOINTS</span>
                              <ul className="cc-endpoint-list">
                                {sys.pluggedIn.map((ep) => (
                                  <li key={ep}>
                                    <span className="ep-dot" />
                                    {ep}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="cc-sys-col">
                              <span className="cc-drawer-label">LIVE DATA FLOWING NOW</span>
                              <div className="cc-live-metrics-grid">
                                {sys.liveMetrics.map((m) => (
                                  <div key={m.label} className="cc-lm-cell">
                                    <small>{m.label}</small>
                                    <b>{m.value}</b>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="cc-sys-drawer-foot">
                            <p>
                              <strong>Merlin skill:</strong> {sys.merlinActions}
                            </p>
                            <div className="cc-drawer-actions">
                              <span className="cc-latency">{sys.latency} ping</span>
                              <button
                                type="button"
                                className="cc-btn-ghost"
                                disabled={testingId === sys.id}
                                onClick={() => runSingleSync(sys.id, sys.name)}
                              >
                                {testingId === sys.id ? 'Pinging…' : 'Test Sync'}
                              </button>
                              <button
                                type="button"
                                className="cc-btn-ghost"
                                onClick={() => toggleSystem(sys.id)}
                              >
                                {sys.status === 'live' ? 'Pause' : 'Reconnect'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* VIEW 3: WEBSITE & CHANNELS METRICS DASHBOARD */}
          {view === 'publishing' && (
            <div className="cc-subview cc-metrics-view">
              <div className="cc-greeting">
                <div>
                  <h3>Website &amp; Channel Metrics</h3>
                  <p>
                    Real traffic, conversions, Google Maps taps, and social reach across every
                    channel Merlin keeps synchronized.
                  </p>
                </div>
                <div className="cc-tf-tabs" role="tablist" aria-label="Metrics timeframe">
                  {(['7d', '30d', '90d'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      role="tab"
                      aria-selected={timeframe === tf}
                      className={`cc-tf-tab ${timeframe === tf ? 'active' : ''}`}
                      onClick={() => {
                        setTimeframe(tf)
                        setHoveredBar(null)
                      }}
                    >
                      {tf === '7d' ? '7 Days' : tf === '30d' ? '30 Days' : '90 Days'}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4-Column Metric Strip */}
              <div className="cc-kpi-row">
                {metrics.kpis.map((k) => (
                  <div key={k.title} className={`cc-kpi accent-${k.accent}`}>
                    <div className="cc-kpi-top">
                      <strong>{k.value}</strong>
                      <em className="cc-delta-up">{k.delta}</em>
                    </div>
                    <span>{k.title}</span>
                    <small>{k.sub}</small>
                  </div>
                ))}
              </div>

              {/* Interactive Traffic & Conversions Chart */}
              <div className="cc-chart-panel">
                <div className="cc-panel-head">
                  <h4>
                    Website Visits &amp; Direct Conversions <span>{metrics.label}</span>
                  </h4>
                  <div className="cc-chart-legend">
                    <span><i className="leg-visits" /> Visits</span>
                    <span><i className="leg-conv" /> Orders / Leads</span>
                  </div>
                </div>

                <div className="cc-bar-chart" role="img" aria-label={`Website traffic and conversions for ${metrics.label}`}>
                  {metrics.series.map((pt, idx) => {
                    const heightPct = Math.max(18, Math.round((pt.visits / maxVisits) * 100))
                    const isHover = hoveredBar === idx
                    return (
                      <button
                        key={pt.label}
                        type="button"
                        className={`cc-bar-col ${isHover ? 'active' : ''}`}
                        onMouseEnter={() => setHoveredBar(idx)}
                        onFocus={() => setHoveredBar(idx)}
                        onClick={() => setHoveredBar(idx)}
                      >
                        <div className="cc-bar-readout">
                          <b>{pt.visits.toLocaleString()}</b>
                          <small>{pt.conversions} orders</small>
                        </div>
                        <div className="cc-bar-track">
                          <div className="cc-bar-fill" style={{ height: `${heightPct}%` }}>
                            <span
                              className="cc-bar-conv-cap"
                              style={{ height: `${Math.min(42, Math.max(16, Math.round((pt.conversions / pt.visits) * 650)))}%` }}
                            />
                          </div>
                        </div>
                        <span className="cc-bar-label">{pt.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 4 Detailed Channel Metric Cards with Real Brand Logos */}
              <div className="cc-channel-metrics-grid">
                <div className="cc-ch-card">
                  <div className="cc-ch-head">
                    <PlatformBrandLogo brand="website" size={26} />
                    <div>
                      <strong>Custom Website</strong>
                      <small>upcountrybotanical.com</small>
                    </div>
                    <span className="cc-live-tag live"><i /> {metrics.website.loadTime}</span>
                  </div>
                  <div className="cc-ch-mini-stats">
                    <div><small>Conversion</small><b>{metrics.website.convRate}</b></div>
                    <div><small>Bounce Rate</small><b>{metrics.website.bounceRate}</b></div>
                    <div><small>Hours Sync</small><b>Open 7 Days</b></div>
                  </div>
                  <div className="cc-top-pages">
                    <span className="cc-drawer-label">TOP CONVERTING PAGES</span>
                    {metrics.website.topPages.map((pg) => (
                      <div key={pg.path} className="cc-page-row">
                        <span className="cc-page-path">{pg.path}</span>
                        <div className="cc-page-bar">
                          <i style={{ width: `${pg.share}%` }} />
                        </div>
                        <b>{pg.views}</b>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cc-ch-card">
                  <div className="cc-ch-head">
                    <PlatformBrandLogo brand="google" size={26} />
                    <div>
                      <strong>Google Business Profile</strong>
                      <small>Maps &amp; Local Search</small>
                    </div>
                    <span className="cc-live-tag live"><i /> 4.9 ★</span>
                  </div>
                  <div className="cc-ch-stat-grid">
                    <div><small>Search Views</small><b>{metrics.google.impressions}</b></div>
                    <div><small>Direction Taps</small><b>{metrics.google.directions}</b></div>
                    <div><small>Website Clicks</small><b>{metrics.google.clicks}</b></div>
                    <div><small>Phone Calls</small><b>{metrics.google.calls}</b></div>
                  </div>
                  <p className="cc-ch-note">
                    Hours, holiday notices, and 42 real photos kept matched automatically by Merlin.
                  </p>
                </div>

                <div className="cc-ch-card">
                  <div className="cc-ch-head">
                    <div className="cc-dual-logo">
                      <PlatformBrandLogo brand="instagram" size={24} />
                      <PlatformBrandLogo brand="tiktok" size={24} />
                    </div>
                    <div>
                      <strong>Instagram &amp; TikTok</strong>
                      <small>Locked Brand Layouts</small>
                    </div>
                    <span className="cc-live-tag live"><i /> {metrics.social.engagement}</span>
                  </div>
                  <div className="cc-ch-stat-grid">
                    <div><small>IG Reach</small><b>{metrics.social.igReach}</b></div>
                    <div><small>TikTok Views</small><b>{metrics.social.ttReach}</b></div>
                    <div><small>Link-in-Bio Taps</small><b>{metrics.social.linkTaps}</b></div>
                    <div><small>Engagement</small><b>{metrics.social.engagement}</b></div>
                  </div>
                  <p className="cc-ch-note">
                    <strong>Top post:</strong> {metrics.social.topPost}
                  </p>
                </div>

                <div className="cc-ch-card">
                  <div className="cc-ch-head">
                    <PlatformBrandLogo brand="meta" size={26} />
                    <div>
                      <strong>Local Meta Ads</strong>
                      <small>5-Mile Radius · Real Photos</small>
                    </div>
                    <span className="cc-live-tag live"><i /> {metrics.ads.roas} ROAS</span>
                  </div>
                  <div className="cc-ch-stat-grid">
                    <div><small>Ad Spend</small><b>{metrics.ads.spend}</b></div>
                    <div><small>Cost / Click</small><b>{metrics.ads.cpc}</b></div>
                    <div><small>Direction Taps</small><b>{metrics.ads.dirTaps}</b></div>
                    <div><small>Return</small><b>{metrics.ads.roas}</b></div>
                  </div>
                  <p className="cc-ch-note">
                    Real shoot photography consistently beats stock creatives on local click cost.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 4: CHAT WITH MERLIN */}
          {view === 'chat' && (
            <div className="cc-subview cc-chat-view">
              <div className="cc-greeting">
                <div>
                  <h3>Chat with Merlin</h3>
                  <p>
                    Ask for sales &amp; inventory checks, push website updates, format photos, or
                    cover a shift from one calm thread.
                  </p>
                </div>
                <button type="button" className="cc-btn-ghost" onClick={() => setView('today')}>
                  ← Back to Today
                </button>
              </div>

              <div className="cc-chat-feed">
                {messages.map((m, idx) => (
                  <div key={idx} className={`cc-msg ${m.role}`}>
                    <span className="cc-msg-role">{m.role === 'owner' ? 'You' : 'Merlin'}</span>
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>

              <form className="cc-chat-form" onSubmit={sendChat}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Try: “Send this week’s financial report and check low inventory”"
                  aria-label="Message Merlin"
                />
                <button type="submit" className="cc-primary-btn">
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
        </div>

        <div className="demo-stage-foot">
          <span>SAMPLE CLIENT BUILD</span>
          <span>Every Stay Automatic client gets their own private Merlin dashboard wired to their real tools.</span>
        </div>
      </div>
    </section>
  )
}
