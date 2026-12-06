import { useEffect, useState } from 'react'

type ChaosItem = {
  id: string
  label: string
  pain: string
  solved: string
  // Scattered chaos coordinates (% inside desktop stage) + tilt angle
  cx: number
  cy: number
  rot: number
  // Organized 3x3 grid slot
  gx: number
  gy: number
}

const ITEMS: ChaosItem[] = [
  { id: 'email', label: 'Email', pain: '47 unread threads', solved: 'Sorted & summarized', cx: 6, cy: 10, rot: -7, gx: 0, gy: 0 },
  { id: 'website', label: 'Website', pain: 'Outdated hours', solved: 'Updated from chat', cx: 38, cy: 4, rot: 5, gx: 1, gy: 0 },
  { id: 'webmaster', label: 'Webmaster', pain: '3-day wait per edit', solved: 'Instant self-control', cx: 70, cy: 9, rot: -5, gx: 2, gy: 0 },
  { id: 'payments', label: 'Square & Stripe', pain: 'Manual daily checks', solved: 'Live sales digest', cx: 3, cy: 43, rot: 6, gx: 0, gy: 1 },
  { id: 'social', label: 'Social Media', pain: 'Inconsistent posts', solved: 'Locked brand layouts', cx: 35, cy: 36, rot: -8, gx: 1, gy: 1 },
  { id: 'marketing', label: 'Marketing & Ads', pain: 'Unclear ROI', solved: 'Plain-English reports', cx: 69, cy: 42, rot: 7, gx: 2, gy: 1 },
  { id: 'taxes', label: 'Taxes & Books', pain: 'Scattered receipts', solved: 'Organized monthly log', cx: 8, cy: 74, rot: -6, gx: 0, gy: 2 },
  { id: 'scheduling', label: 'Staff Scheduling', pain: 'Call-off scramble', solved: '1-tap shift texts', cx: 40, cy: 71, rot: 4, gx: 1, gy: 2 },
  { id: 'inventory', label: 'Inventory', pain: 'Surprise stockouts', solved: 'Low-stock alerts', cx: 68, cy: 74, rot: -4, gx: 2, gy: 2 },
]

const CHAT_EXAMPLES = [
  '“Susan called off today—who can cover her shift?”',
  '“Update our website, Google & socials to 7 days a week.”',
  '“How did Square look today, and what’s running low?”',
  '“Turn this real photo into a weekend post in our brand layout.”',
]

export function ChaosToOrderSection() {
  const [organized, setOrganized] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)
  const [chatIdx, setChatIdx] = useState(0)

  useEffect(() => {
    if (!autoPlay) return
    const timer = window.setInterval(() => {
      setOrganized((prev) => {
        const next = !prev
        if (next) setChatIdx((c) => (c + 1) % CHAT_EXAMPLES.length)
        return next
      })
    }, 4200)
    return () => window.clearInterval(timer)
  }, [autoPlay])

  function setManualState(next: boolean) {
    setAutoPlay(false)
    setOrganized(next)
    if (next) setChatIdx((c) => (c + 1) % CHAT_EXAMPLES.length)
  }

  return (
    <section id="chaos-to-order" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 · From Scattered Tools to One System</p>
          <h2>
            Everything running your business, <em>finally in one organized place.</em>
          </h2>
        </div>
        <p className="section-lede">
          Most owners are duct-taping together nine separate tools, logins, and vendors just to get
          through the week. We pull every moving piece into one clean interface—with a single chat
          at the center where you say what you need and get it done.
        </p>
      </div>

      <div className="chaos-controls">
        <div className="mc-switcher" role="tablist" aria-label="Before and after business organization">
          <button
            type="button"
            role="tab"
            aria-selected={!organized}
            className={`mc-tab ${!organized ? 'active' : ''}`}
            onClick={() => setManualState(false)}
          >
            Before · Scattered Chaos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={organized}
            className={`mc-tab ${organized ? 'active' : ''}`}
            onClick={() => setManualState(true)}
          >
            After · Stay Automatic
          </button>
        </div>
        <span className="chaos-hint">
          {organized ? 'All 9 business systems organized & wired to your chat' : '9 disconnected tools competing for your attention'}
        </span>
      </div>

      <div className={`chaos-stage ${organized ? 'is-organized' : 'is-chaos'}`}>
        {/* Visual connection rails visible in organized state */}
        <div className="chaos-bus-lines" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        {/* 9 animated business module cards */}
        <div className="chaos-field">
          {ITEMS.map((item, idx) => {
            const left = organized ? 4 + item.gx * 31.5 : item.cx
            const top = organized ? 6 + item.gy * 21.5 : item.cy
            const rot = organized ? 0 : item.rot
            return (
              <div
                key={item.id}
                className="chaos-node"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `rotate(${rot}deg)`,
                  transitionDelay: `${idx * 28}ms`,
                }}
              >
                <div className="chaos-node-top">
                  <span className="chaos-node-dot" />
                  <strong>{item.label}</strong>
                </div>
                <small>{organized ? item.solved : item.pain}</small>
              </div>
            )
          })}
        </div>

        {/* Central Chat Dock at bottom that illuminates when everything snaps into place */}
        <div className={`central-chat-dock ${organized ? 'active' : ''}`}>
          <div className="central-chat-meta">
            <span className="dock-dot" />
            <span>CENTRAL BUSINESS CHAT</span>
            <b>Say what you need → Done</b>
          </div>
          <div className="central-chat-bar">
            <span className="central-chat-prompt">{CHAT_EXAMPLES[chatIdx]}</span>
            <span className="central-chat-send" aria-hidden="true">↑</span>
          </div>
        </div>
      </div>
    </section>
  )
}
