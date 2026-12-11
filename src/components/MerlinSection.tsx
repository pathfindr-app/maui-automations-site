import { type FormEvent, useEffect, useRef, useState } from 'react'
import { PlatformBrandLogo, type PlatformBrandId } from './RealBrandLogos'

type PreviewTab = 'today' | 'apps' | 'numbers'
type Timeframe = '7d' | '30d' | '90d'

const VIDEO_STAGES = [
  { id: 0, code: '01', label: 'Old Way', time: 1.15 },
  { id: 1, code: '02', label: 'Merlin', time: 5.2 },
  { id: 2, code: '03', label: 'Cleared', time: 7.4 },
]

type ApprovalItem = {
  id: string
  category: string
  title: string
  detail: string
  buttonLabel: string
  doneText: string
  done: boolean
}

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: 'hours',
    category: 'Website',
    title: 'Switch store hours from 5 days to 7 days',
    detail: 'Updates your website header, Google Business listing, and Instagram bio together.',
    buttonLabel: 'Publish',
    doneText: 'Live on site, Google & Instagram',
    done: false,
  },
  {
    id: 'stock',
    category: 'Inventory',
    title: 'Low stock reorder: 6" Monstera (3 left) & 10" Pots (4 left)',
    detail: 'Weekly sales hit $14,820 (+14%). Supplier order drafted for Thursday 8am delivery.',
    buttonLabel: 'Send Order',
    doneText: 'Supplier order sent for Thursday',
    done: false,
  },
  {
    id: 'shift',
    category: 'Staff',
    title: 'Cover Susan’s 10am–5pm shift today',
    detail: 'Kai is open all day and Elena is open after 11am. Text ready to go.',
    buttonLabel: 'Text Kai',
    doneText: 'Sent: Kai confirmed 10am–5pm',
    done: false,
  },
]

type AppConnection = {
  id: string
  brand: PlatformBrandId
  name: string
  shortRole: string
  connectedDetail: string
  merlinHandles: string
  live: boolean
}

const CONNECTED_APPS: AppConnection[] = [
  {
    id: 'square',
    brand: 'square',
    name: 'Square',
    shortRole: 'POS & inventory',
    connectedDetail: 'Two counter registers · 184 tracked items · $10,530 this week',
    merlinHandles: 'Rolls daily sales into your financial summary and flags items before they sell out.',
    live: true,
  },
  {
    id: 'stripe',
    brand: 'stripe',
    name: 'Stripe',
    shortRole: 'Online checkout',
    connectedDetail: 'Web store orders & custom invoices · $4,290 this week',
    merlinHandles: 'Combines online checkout and invoice deposits with Square into one clean report.',
    live: true,
  },
  {
    id: 'website',
    brand: 'website',
    name: 'Website Manager',
    shortRole: 'upcountrybotanical.com',
    connectedDetail: 'Hours, seasonal banners, fresh arrivals & contact info',
    merlinHandles: 'Pushes approved site updates in seconds without waiting on a webmaster.',
    live: true,
  },
  {
    id: 'google',
    brand: 'google',
    name: 'Google Business',
    shortRole: 'Maps & reviews',
    connectedDetail: '4.9 ★ across 184 reviews · 42 real shop photos',
    merlinHandles: 'Keeps store hours synced and drafts brand-voice replies to every new review.',
    live: true,
  },
  {
    id: 'instagram',
    brand: 'instagram',
    name: 'Instagram',
    shortRole: 'Feed & Stories',
    connectedDetail: '@upcountrybotanical · 24.8K 30-day reach',
    merlinHandles: 'Formats new photos in your exact layout and posts once you tap approve.',
    live: true,
  },
  {
    id: 'tiktok',
    brand: 'tiktok',
    name: 'TikTok',
    shortRole: 'Vertical video',
    connectedDetail: '@upcountrybotanical · 13.6K 30-day views',
    merlinHandles: 'Frames 9:16 vertical cuts cleanly with consistent titles and captions.',
    live: true,
  },
  {
    id: 'gmail',
    brand: 'gmail',
    name: 'Gmail & Calendar',
    shortRole: 'Inbox & shifts',
    connectedDetail: '41 emails sorted today · 6 staff schedules linked',
    merlinHandles: 'Flags customer leads, sorts vendor bills, and checks open staff when someone calls off.',
    live: true,
  },
  {
    id: 'quickbooks',
    brand: 'quickbooks',
    name: 'QuickBooks',
    shortRole: 'Bookkeeping',
    connectedDetail: 'Daily Square + Stripe deposit matching · 24.2% net margin',
    merlinHandles: 'Matches deposits and receipts automatically so weekly numbers stay accurate.',
    live: true,
  },
]

type MetricSet = {
  kpis: { label: string; value: string; delta: string }[]
  bars: { label: string; visits: number; orders: number }[]
  channels: { brand: PlatformBrandId; name: string; stat: string; detail: string }[]
}

const METRICS_BY_RANGE: Record<Timeframe, MetricSet> = {
  '7d': {
    kpis: [
      { label: 'Website Visits', value: '1,290', delta: '+16%' },
      { label: 'Orders & Leads', value: '46', delta: '+21%' },
      { label: 'Maps & Calls', value: '312', delta: '+18%' },
      { label: 'Social Reach', value: '11.4K', delta: '+14%' },
    ],
    bars: [
      { label: 'Mon', visits: 148, orders: 5 },
      { label: 'Tue', visits: 162, orders: 6 },
      { label: 'Wed', visits: 175, orders: 6 },
      { label: 'Thu', visits: 194, orders: 7 },
      { label: 'Fri', visits: 218, orders: 8 },
      { label: 'Sat', visits: 234, orders: 9 },
      { label: 'Sun', visits: 159, orders: 5 },
    ],
    channels: [
      { brand: 'website', name: 'Website', stat: '3.6% conv.', detail: 'Top page: /weekend-arrivals (490 views)' },
      { brand: 'google', name: 'Google Maps', stat: '198 taps', detail: '114 phone calls · 4.9 ★ rating' },
      { brand: 'instagram', name: 'IG & TikTok', stat: '118 clicks', detail: '4.9% avg engagement on real shoots' },
      { brand: 'meta', name: 'Local Ads', stat: '$105 spend', detail: '54 direction taps · $0.29 / click' },
    ],
  },
  '30d': {
    kpis: [
      { label: 'Website Visits', value: '4,820', delta: '+22%' },
      { label: 'Orders & Leads', value: '162', delta: '+26%' },
      { label: 'Maps & Calls', value: '1,140', delta: '+31%' },
      { label: 'Social Reach', value: '38.4K', delta: '+24%' },
    ],
    bars: [
      { label: 'Wk 1', visits: 980, orders: 31 },
      { label: 'Wk 2', visits: 1120, orders: 38 },
      { label: 'Wk 3', visits: 1290, orders: 44 },
      { label: 'Wk 4', visits: 1430, orders: 49 },
    ],
    channels: [
      { brand: 'website', name: 'Website', stat: '3.4% conv.', detail: '0.7s load · Top page: /weekend-arrivals' },
      { brand: 'google', name: 'Google Maps', stat: '684 taps', detail: '318 calls · 9,410 local search views' },
      { brand: 'instagram', name: 'IG & TikTok', stat: '392 clicks', detail: '24.8K IG reach · 13.6K TikTok views' },
      { brand: 'meta', name: 'Local Ads', stat: '$420 spend', detail: '214 direction taps · 4.1× return' },
    ],
  },
  '90d': {
    kpis: [
      { label: 'Website Visits', value: '13,940', delta: '+44%' },
      { label: 'Orders & Leads', value: '478', delta: '+51%' },
      { label: 'Maps & Calls', value: '3,280', delta: '+58%' },
      { label: 'Social Reach', value: '112K', delta: '+62%' },
    ],
    bars: [
      { label: 'Sep', visits: 3820, orders: 126 },
      { label: 'Oct', visits: 4590, orders: 158 },
      { label: 'Nov', visits: 5530, orders: 194 },
    ],
    channels: [
      { brand: 'website', name: 'Website', stat: '3.4% conv.', detail: '13.9K visits · 27% bounce rate' },
      { brand: 'google', name: 'Google Maps', stat: '2,010 taps', detail: '912 calls · 27.8K local search views' },
      { brand: 'instagram', name: 'IG & TikTok', stat: '1,180 clicks', detail: '74.2K IG · 37.8K TikTok views' },
      { brand: 'meta', name: 'Local Ads', stat: '$1,260 spend', detail: '628 direction taps · 4.3× return' },
    ],
  },
}

export function MerlinSection({ onNavigate }: { onNavigate: (route: string) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [stage, setStage] = useState(0)
  const [tab, setTab] = useState<PreviewTab>('today')
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS)
  const [expandedApp, setExpandedApp] = useState<string>('square')
  const [range, setRange] = useState<Timeframe>('30d')
  const [quickPrompt, setQuickPrompt] = useState('')
  const [quickReply, setQuickReply] = useState<string | null>(null)
  const [casting, setCasting] = useState(false)

  function triggerCast() {
    setCasting(true)
    window.setTimeout(() => setCasting(false), 1850)
  }

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTime = () => {
      const t = vid.currentTime
      if (t < 4.5 || t > 11.1) setStage(0)
      else if (t < 6.0) setStage(1)
      else setStage(2)
    }
    vid.addEventListener('timeupdate', onTime)
    return () => vid.removeEventListener('timeupdate', onTime)
  }, [])

  function jumpStage(sec: number, idx: number) {
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = sec
      void vid.play().catch(() => {})
    }
    setStage(idx)
  }

  function approveItem(id: string) {
    setApprovals((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)))
    triggerCast()
  }

  function resetSample() {
    setApprovals(INITIAL_APPROVALS)
    setQuickReply(null)
    setQuickPrompt('')
  }

  function askMerlin(e: FormEvent) {
    e.preventDefault()
    const clean = quickPrompt.trim()
    if (!clean) return
    setQuickPrompt('')
    triggerCast()
    if (/financ|sales|money|margin|report/i.test(clean)) {
      setQuickReply('Merlin: 7-day sales are $14,820 across Square and Stripe (+14% vs last week, 24.2% net margin).')
    } else if (/stock|inventory|low|order/i.test(clean)) {
      setQuickReply('Merlin: Two items are running low: 6" Monstera (3 left) and 10" Terracotta Pots (4 left). Reorder is ready under Today.')
    } else if (/hour|website|open/i.test(clean)) {
      setQuickReply('Merlin: Staged your 7-day hours update for your website, Google Business, and Instagram. Tap Publish under Today.')
    } else {
      setQuickReply(`Merlin: Queued "${clean}" for your approval under Today so nothing goes live without your tap.`)
    }
  }

  const pendingCount = approvals.filter((a) => !a.done).length
  const metrics = METRICS_BY_RANGE[range]
  const maxVisits = Math.max(...metrics.bars.map((b) => b.visits))
  const activeApp = CONNECTED_APPS.find((a) => a.id === expandedApp) ?? CONNECTED_APPS[0]

  return (
    <section id="merlin-live" className="sa-section">
      <div className="sa-section-head">
        <div className="sa-section-title">
          <span className="sa-index">01 · Meet Merlin</span>
          <h2>See how Merlin clears daily busywork.</h2>
        </div>
        <p className="sa-section-lede">
          We run Stay Automatic on Merlin too. Watch how it replaces scattered tabs below, then
          click through a live sample workspace to approve tasks, inspect connected tools, and check
          your numbers.
        </p>
      </div>

      {/* Part A: Merlin Wizard Robot 3D Animation */}
      <div className="sa-demo-frame sa-anim-frame">
        <div className="sa-demo-bar">
          <span className="sa-demo-label">Visual Preview</span>
          <div className="sa-stage-tabs" role="tablist" aria-label="Animation stages">
            {VIDEO_STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={stage === s.id}
                className={`sa-stage-btn ${stage === s.id ? 'is-active' : ''}`}
                onClick={() => jumpStage(s.time, s.id)}
              >
                <span>{s.code}</span> {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="sa-anim-viewport">
          <video
            ref={videoRef}
            className="sa-anim-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="./video/stay-automatic-chaos-order-poster.jpg"
            aria-label="3D Cycles animation contrasting the old manual workflow against Merlin organizing and clearing daily business tasks"
          >
            <source src="./video/stay-automatic-chaos-order.webm" type="video/webm" />
            <source src="./video/stay-automatic-chaos-order.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Part B: Compact, Mobile-First Interactive Sample Dashboard */}
      <div className="sa-demo-frame sa-app-frame">
        <div className="sa-demo-bar sa-app-bar">
          <div className="sa-app-id">
            <img
              src={casting ? './merlin-cast.gif' : './merlin-idle.gif'}
              alt=""
              aria-hidden="true"
              className="sa-merlin-cutout-mini"
              width={28}
              height={28}
            />
            <span className="sa-demo-label">Sample Dashboard</span>
            <span className="sa-app-client">Upcountry Botanical</span>
          </div>
          <button type="button" className="sa-reset-btn" onClick={resetSample}>
            Reset
          </button>
        </div>

        {/* Clean 3-Tab Segmented Bar (Works identically on 390px mobile and desktop!) */}
        <div className="sa-app-nav" role="tablist" aria-label="Merlin sample views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'today'}
            className={`sa-app-tab ${tab === 'today' ? 'is-active' : ''}`}
            onClick={() => setTab('today')}
          >
            <span>Today</span>
            <b>{pendingCount}</b>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'apps'}
            className={`sa-app-tab ${tab === 'apps' ? 'is-active' : ''}`}
            onClick={() => setTab('apps')}
          >
            <span>Apps</span>
            <b>8</b>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'numbers'}
            className={`sa-app-tab ${tab === 'numbers' ? 'is-active' : ''}`}
            onClick={() => setTab('numbers')}
          >
            <span>Numbers</span>
            <b>+22%</b>
          </button>
        </div>

        <div className="sa-app-body">
          {/* TAB 1: TODAY (Compact 2x2 KPIs + 3 Tap-to-Approve Actions) */}
          {tab === 'today' && (
            <div className="sa-today-view">
              <div className="sa-kpi-grid">
                <div className="sa-kpi-card">
                  <small>7-Day Sales</small>
                  <strong>$14,820</strong>
                  <span>Square + Stripe</span>
                </div>
                <div className="sa-kpi-card">
                  <small>Waiting on You</small>
                  <strong>{pendingCount}</strong>
                  <span>One tap to approve</span>
                </div>
                <div className="sa-kpi-card">
                  <small>Connected Apps</small>
                  <strong>8 / 8</strong>
                  <span>All syncing normally</span>
                </div>
                <div className="sa-kpi-card">
                  <small>Google Rating</small>
                  <strong>4.9 ★</strong>
                  <span>184 local reviews</span>
                </div>
              </div>

              <div className="sa-approvals">
                {approvals.map((item) => (
                  <div key={item.id} className={`sa-approval-row ${item.done ? 'is-done' : ''}`}>
                    <div className="sa-approval-copy">
                      <span className="sa-row-cat">{item.category}</span>
                      <strong>{item.title}</strong>
                      <p>{item.done ? item.doneText : item.detail}</p>
                    </div>
                    <button
                      type="button"
                      className={`sa-tap-btn ${item.done ? 'is-done' : ''}`}
                      disabled={item.done}
                      onClick={() => approveItem(item.id)}
                    >
                      {item.done ? 'Done ✓' : item.buttonLabel}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CONNECTED APPS (Compact Real-Logo Grid + Expandable Plain-English Inspector) */}
          {tab === 'apps' && (
            <div className="sa-apps-view">
              <div className="sa-apps-grid">
                {CONNECTED_APPS.map((app) => {
                  const selected = expandedApp === app.id
                  return (
                    <button
                      key={app.id}
                      type="button"
                      aria-expanded={selected}
                      className={`sa-app-tile ${selected ? 'is-selected' : ''}`}
                      onClick={() => setExpandedApp(app.id)}
                    >
                      <PlatformBrandLogo brand={app.brand} size={26} />
                      <div className="sa-app-tile-text">
                        <strong>{app.name}</strong>
                        <span>{app.shortRole}</span>
                      </div>
                      <span className="sa-live-mark">Live</span>
                    </button>
                  )
                })}
              </div>

              <div className="sa-app-detail">
                <div className="sa-app-detail-head">
                  <PlatformBrandLogo brand={activeApp.brand} size={24} />
                  <div>
                    <strong>{activeApp.name}</strong>
                    <span>{activeApp.connectedDetail}</span>
                  </div>
                </div>
                <p>
                  <strong>What Merlin handles:</strong> {activeApp.merlinHandles}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: NUMBERS (Compact Timeframe + 2x2 KPIs + Clean Bar Chart + 4 Channel Lines) */}
          {tab === 'numbers' && (
            <div className="sa-numbers-view">
              <div className="sa-range-bar">
                <span className="sa-range-title">Website &amp; Channel Performance</span>
                <div className="sa-range-tabs" role="tablist" aria-label="Timeframe">
                  {(['7d', '30d', '90d'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      role="tab"
                      aria-selected={range === tf}
                      className={`sa-range-btn ${range === tf ? 'is-active' : ''}`}
                      onClick={() => setRange(tf)}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sa-kpi-grid">
                {metrics.kpis.map((k) => (
                  <div key={k.label} className="sa-kpi-card">
                    <small>{k.label}</small>
                    <div className="sa-kpi-line">
                      <strong>{k.value}</strong>
                      <span className="sa-delta">{k.delta}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sa-chart-box" role="img" aria-label="Website visits and orders chart">
                {metrics.bars.map((b) => {
                  const pct = Math.max(20, Math.round((b.visits / maxVisits) * 100))
                  return (
                    <div key={b.label} className="sa-bar-item">
                      <span className="sa-bar-val">{b.visits.toLocaleString()}</span>
                      <div className="sa-bar-track">
                        <div className="sa-bar-fill" style={{ height: `${pct}%` }} />
                      </div>
                      <span className="sa-bar-lbl">{b.label}</span>
                    </div>
                  )
                })}
              </div>

              <div className="sa-channel-list">
                {metrics.channels.map((ch) => (
                  <div key={ch.name} className="sa-channel-row">
                    <PlatformBrandLogo brand={ch.brand} size={22} />
                    <div className="sa-channel-copy">
                      <strong>{ch.name}</strong>
                      <span>{ch.detail}</span>
                    </div>
                    <b>{ch.stat}</b>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compact 1-Line Quick Ask Merlin Bar (replaces a separate bloated Chat tab!) */}
          <form className="sa-quick-ask" onSubmit={askMerlin}>
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder='Try asking Merlin: "Check low stock" or "Weekly sales"'
              aria-label="Ask sample Merlin"
            />
            <button type="submit">Ask</button>
          </form>
          {quickReply && <div className="sa-quick-reply">{quickReply}</div>}
        </div>
      </div>

      {/* Concise 2-Column Tool Connection & SaaS Bloat Replacement Strip */}
      <div className="sa-swiss-grid cols-2 sa-callout-strip">
        <div className="sa-grid-cell">
          <span className="sa-cell-num">Connects Your Tools · Zero Forced Buy-In</span>
          <h3>Connects to your tools without breaking how your team works.</h3>
          <p>
            Merlin connects directly to your finances, scheduling, inventory, and website manager
            while leaving every existing workflow intact. Veteran team members can stay in
            spreadsheets forever with zero forced buy-in, and you keep direct access and full
            ownership of every account.
          </p>
          <button type="button" className="sa-inline-link" onClick={() => onNavigate('system')}>
            What is Stay Automatic →
          </button>
        </div>
        <div className="sa-grid-cell">
          <span className="sa-cell-num">Ditch SaaS Bloat · Custom Builds</span>
          <h3>Paying $200/month for bloated software you barely use?</h3>
          <p>
            We never force software replacements. When a bloated inventory, scheduling, or CRM
            subscription is draining your budget, we build a lean custom version tailored to your
            team and wrap it straight into Merlin.
          </p>
          <button type="button" className="sa-inline-link" onClick={() => onNavigate('pricing')}>
            See setup pricing &amp; consultation →
          </button>
        </div>
      </div>
    </section>
  )
}
