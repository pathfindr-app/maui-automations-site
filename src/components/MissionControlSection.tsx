import { useState } from 'react'

type VerticalKey = 'nursery' | 'charter' | 'restaurant'

type QuickCommand = {
  id: string
  label: string
  prompt: string
  reply: string
  statusBadge: string
  affectedChannel: string
}

type VerticalProfile = {
  label: string
  businessName: string
  domain: string
  vaultCount: number
  squareSummary: { sales: string; orders: string; alert: string }
  hoursStatus: string
  staffNote: { title: string; detail: string; actionLabel: string; doneLabel: string }
  commands: QuickCommand[]
}

const PROFILES: Record<VerticalKey, VerticalProfile> = {
  nursery: {
    label: 'Plant Nursery',
    businessName: 'Upcountry Botanical Nursery',
    domain: 'upcountrynursery.com',
    vaultCount: 11,
    squareSummary: {
      sales: '$2,840',
      orders: '64 Square orders today',
      alert: 'Low stock: 4" Terracotta Pots (6 left) · Monstera 3gal (2 left)',
    },
    hoursStatus: 'Mon–Sun 8am–5pm (7 days) live on Website, Google, IG & FB',
    staffNote: {
      title: 'Shift Coverage · Susan called off (10am–5pm)',
      detail: 'Kai (available all day) and Elena (available after 11am) marked open on the roster.',
      actionLabel: 'Text Kai to Cover',
      doneLabel: '✓ Text Sent to Kai',
    },
    commands: [
      {
        id: 'hours',
        label: '5 Days → 7 Days Open',
        prompt: 'Update our website, Google listing, and all social channels—we are open 7 days a week now instead of 5.',
        reply: 'Updated Mon–Sun 8am–5pm across your website header/footer, Google Business Profile, Instagram bio, and Facebook page.',
        statusBadge: '4 channels synced',
        affectedChannel: 'Website · Google · Instagram · Facebook',
      },
      {
        id: 'staff',
        label: 'Cover Staff Call-Off',
        prompt: 'Susan’s calling off today. We need to get somebody in.',
        reply: 'Checked team availability: Kai is free all day and Elena is free after 11am. Ready to text Kai first—just tap approve.',
        statusBadge: '2 staff available',
        affectedChannel: 'Scheduling · Team SMS',
      },
      {
        id: 'square',
        label: 'Square & Inventory',
        prompt: 'How did Square look today, and is anything running low?',
        reply: '$2,840 across 64 orders (+18% vs last Saturday). Low stock flagged on 4" Terracotta Pots (6 left) and Monstera 3gal (2 left).',
        statusBadge: '2 items low',
        affectedChannel: 'Square POS · Inventory',
      },
    ],
  },
  charter: {
    label: 'Snorkel & Dive Charter',
    businessName: 'South Maui Reef Charters',
    domain: 'southmauicharters.com',
    vaultCount: 13,
    squareSummary: {
      sales: '$6,420',
      orders: '38 Stripe bookings today',
      alert: 'Morning Molokini trip full · 4 seats open on 1pm Turtle Reef charter',
    },
    hoursStatus: 'Check-in times, swell notes & real Maui photos synced everywhere',
    staffNote: {
      title: 'Crew Coverage · Deckhand Mike called off (6:30am boat)',
      detail: 'Keoni (USCG certified, available tomorrow morning) is open on the crew calendar.',
      actionLabel: 'Text Keoni to Cover',
      doneLabel: '✓ Text Sent to Keoni',
    },
    commands: [
      {
        id: 'photo',
        label: 'Real Photo Branded Post',
        prompt: 'Turn this real photo from this morning’s Molokini run into a branded post for the 4 afternoon seats.',
        reply: 'Framed your real boat photo in your exact house typography & layout—no fake AI Maui stock. Ready for IG, Facebook & website banner.',
        statusBadge: 'Brand layout ready',
        affectedChannel: 'Website · Instagram · Facebook',
      },
      {
        id: 'staff',
        label: 'Cover Crew Call-Off',
        prompt: 'Mike’s calling off for tomorrow’s early boat. Who’s certified and available?',
        reply: 'Keoni is USCG-current and marked open for tomorrow 6am–2pm. Want me to send him a text to confirm?',
        statusBadge: '1 crew match',
        affectedChannel: 'Crew Roster · SMS',
      },
      {
        id: 'stripe',
        label: 'Stripe & Seat Report',
        prompt: 'Give me today’s Stripe bookings and tomorrow’s open seats.',
        reply: '$6,420 collected across 38 bookings. Tomorrow: 7am Molokini is sold out; 4 seats left on the 1pm Turtle Reef sail.',
        statusBadge: '92% booked',
        affectedChannel: 'Stripe · Booking Manifest',
      },
    ],
  },
  restaurant: {
    label: 'Restaurant & Cafe',
    businessName: 'North Shore Provisions',
    domain: 'northshoreprovisions.com',
    vaultCount: 14,
    squareSummary: {
      sales: '$4,190',
      orders: '112 Square tickets today',
      alert: 'Fresh ono down to 5 portions · Cold brew keg low for morning rush',
    },
    hoursStatus: '7-day summer hours & nightly catch live on Website, Google & Yelp',
    staffNote: {
      title: 'Shift Coverage · Server Hannah called off (4pm–10pm)',
      detail: 'Noah and Maya both marked Friday evening available on this week’s schedule.',
      actionLabel: 'Text Noah & Maya',
      doneLabel: '✓ Coverage Texts Sent',
    },
    commands: [
      {
        id: 'hours',
        label: 'Update Weekly Hours',
        prompt: 'We’re opening Mondays now—update the website, Google, Instagram, and Facebook to 7 days a week.',
        reply: 'All four channels updated to Open Daily 11am–9pm with a fresh “Now Open Mondays” site banner.',
        statusBadge: '4 channels synced',
        affectedChannel: 'Website · Google · IG · FB',
      },
      {
        id: 'staff',
        label: 'Cover Dinner Shift',
        prompt: 'Hannah’s calling off tonight’s dinner shift. Who can come in?',
        reply: 'Noah and Maya both listed Friday evening availability. Tap to text Noah first or message both.',
        statusBadge: '2 staff available',
        affectedChannel: 'Scheduling · Team SMS',
      },
      {
        id: 'square',
        label: 'Square & 86 Check',
        prompt: 'How’s Square looking tonight and what’s running low?',
        reply: '$4,190 across 112 tickets (+14% vs last Friday). Fresh ono has 5 portions remaining; cold brew keg flagged for morning prep.',
        statusBadge: 'Inventory updated',
        affectedChannel: 'Square POS · Kitchen Prep',
      },
    ],
  },
}

export function MissionControlSection() {
  const [vertical, setVertical] = useState<VerticalKey>('nursery')
  const [activeCommandId, setActiveCommandId] = useState<string>('hours')
  const [staffSent, setStaffSent] = useState<Record<VerticalKey, boolean>>({
    nursery: false,
    charter: false,
    restaurant: false,
  })

  const profile = PROFILES[vertical]
  const activeCommand =
    profile.commands.find((c) => c.id === activeCommandId) ?? profile.commands[0]

  function switchVertical(next: VerticalKey) {
    setVertical(next)
    setActiveCommandId(PROFILES[next].commands[0].id)
  }

  return (
    <section id="mission-control" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">02 · Your Central Dashboard</p>
          <h2>
            Sales, inventory, staff, and website <em>on one calm screen.</em>
          </h2>
        </div>
        <p className="section-lede">
          Check your Square or Stripe numbers, catch low inventory before you run out, cover a
          last-minute shift call-off, or change your hours everywhere at once—from the same screen
          or chat thread.
        </p>
      </div>

      <div className="mc-switcher" role="tablist" aria-label="Preview dashboard by business type">
        {(Object.keys(PROFILES) as VerticalKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={vertical === key}
            className={`mc-tab ${vertical === key ? 'active' : ''}`}
            onClick={() => switchVertical(key)}
          >
            {PROFILES[key].label}
          </button>
        ))}
      </div>

      <div className="mc-frame">
        <div className="mc-chrome">
          <div className="mc-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="mc-titlebar">
            <span className="mc-live-dot" />
            <strong>{profile.businessName}</strong>
            <span className="mc-sep">/</span>
            <span className="mc-domain">{profile.domain}</span>
          </div>
          <div className="mc-chrome-meta">
            <span>{profile.vaultCount} logins &amp; accounts organized</span>
            <span className="mc-stack-pill">All Systems Live</span>
          </div>
        </div>

        <div className="mc-body">
          {/* Left Pane: Single Chat + One-Tap Actions */}
          <div className="mc-chat-pane">
            <div className="mc-pane-label">
              <span>SINGLE CHAT &amp; ONE-TAP MENUS</span>
              <b>Owner Control</b>
            </div>

            <div className="mc-quick-menu" aria-label="Common actions">
              {profile.commands.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  className={`mc-cmd-btn ${activeCommand.id === cmd.id ? 'active' : ''}`}
                  onClick={() => setActiveCommandId(cmd.id)}
                >
                  <span>▸</span>
                  {cmd.label}
                </button>
              ))}
            </div>

            <div className="mc-transcript">
              <div className="mc-bubble owner">
                <small>You</small>
                <p>{activeCommand.prompt}</p>
              </div>
              <div className="mc-bubble operator">
                <div className="mc-op-head">
                  <small>Business Manager</small>
                  <span>{activeCommand.statusBadge}</span>
                </div>
                <p>{activeCommand.reply}</p>
                <div className="mc-affected">{activeCommand.affectedChannel}</div>
              </div>
            </div>
          </div>

          {/* Right Pane: Live Business Tiles */}
          <div className="mc-ops-pane">
            <div className="mc-ops-grid">
              <div className="mc-card">
                <div className="mc-card-top">
                  <span>Square / Stripe &amp; Inventory</span>
                  <b className="status-ok">Live</b>
                </div>
                <div className="mc-stat-row">
                  <div>
                    <strong>{profile.squareSummary.sales}</strong>
                    <small>{profile.squareSummary.orders}</small>
                  </div>
                </div>
                <small className="mc-card-sub">{profile.squareSummary.alert}</small>
              </div>

              <div className="mc-card">
                <div className="mc-card-top">
                  <span>Website, Google &amp; Socials</span>
                  <b className="status-accent">Synced</b>
                </div>
                <p className="mc-card-main">{profile.hoursStatus}</p>
                <small className="mc-card-sub">
                  Change hours, specials, or announcements once—every channel updates together.
                </small>
              </div>

              <div className="mc-card mc-card-wide">
                <div className="mc-card-top">
                  <span>{profile.staffNote.title}</span>
                  <button
                    type="button"
                    className={`mc-approve-btn ${staffSent[vertical] ? 'approved' : ''}`}
                    onClick={() =>
                      setStaffSent((prev) => ({ ...prev, [vertical]: !prev[vertical] }))
                    }
                  >
                    {staffSent[vertical] ? profile.staffNote.doneLabel : profile.staffNote.actionLabel}
                  </button>
                </div>
                <p className="mc-review-text">{profile.staffNote.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
