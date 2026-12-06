import { useState } from 'react'

type VerticalKey = 'nursery' | 'restaurant' | 'trades'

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
  siteUpdate: string
  gmbStatus: string
  adMetrics: { spend: string; roas: string; conversions: string; summary: string }
  review: { author: string; text: string; draftReply: string }
  commands: QuickCommand[]
}

const PROFILES: Record<VerticalKey, VerticalProfile> = {
  nursery: {
    label: 'Plant Nursery',
    businessName: 'Upcountry Botanical Nursery',
    domain: 'upcountrynursery.com',
    vaultCount: 11,
    siteUpdate: '18 new Monstera, Plumeria & terracotta arrivals synced',
    gmbStatus: 'Hours, weekend workshop & 6 new photos verified live',
    adMetrics: {
      spend: '$310',
      roas: '4.1×',
      conversions: '94 store visits',
      summary: 'Weekend citrus & tropical plant ads beat last month’s cost-per-visit by 31%.',
    },
    review: {
      author: 'Malia K. · Google (5★)',
      text: 'So glad the new owners took over—everything is healthy, labeled, and the new website actually shows what is in stock.',
      draftReply:
        'Mahalo Malia! We just unloaded fresh monstera and dwarf citrus this morning—see you next weekend.',
    },
    commands: [
      {
        id: 'drop',
        label: 'Publish New Shipment',
        prompt: 'Turn these 3 greenhouse bench photos into our brand look and push to Website + Instagram + Google.',
        reply: 'Matched to your store’s lighting and photo look. Website arrivals grid updated, Instagram carousel queued, Google Business post live.',
        statusBadge: '3 channels synced',
        affectedChannel: 'Website · IG · Google Business',
      },
      {
        id: 'hours',
        label: 'Update Holiday Hours',
        prompt: 'Set Saturday hours to 8am–3pm everywhere and add a banner for the potting workshop.',
        reply: 'Updated website header banner, Google Business Profile special hours, and pinned Facebook note.',
        statusBadge: 'Hours synced',
        affectedChannel: 'Website · Google · Meta',
      },
      {
        id: 'ads',
        label: 'Analyze Local Ads',
        prompt: 'Which ad creative drove the most weekend foot traffic, and should we shift budget?',
        reply: 'Terracotta Monstera carousel drove 68% of direction taps at $2.80/visit. Ready to shift +$40/wk from generic brand ad.',
        statusBadge: 'Budget brief ready',
        affectedChannel: 'Meta Ads · Google Ads',
      },
    ],
  },
  restaurant: {
    label: 'Restaurant & Food',
    businessName: 'North Shore Provisions',
    domain: 'northshoreprovisions.com',
    vaultCount: 14,
    siteUpdate: 'Tonight’s fresh catch & seasonal menu live on site',
    gmbStatus: 'Menu photos & Friday patio hours synced',
    adMetrics: {
      spend: '$420',
      roas: '5.2×',
      conversions: '138 table clicks',
      summary: 'Sunset plate photography trained on your real dishes outperformed stock creatives 3.4×.',
    },
    review: {
      author: 'Devon R. · Google (5★)',
      text: 'The ono special looked exactly like the photo on Instagram. Best dinner we had on the island.',
      draftReply:
        'Thanks Devon! Chef runs the fresh catch nightly based on the morning boats—glad you caught the ono.',
    },
    commands: [
      {
        id: 'special',
        label: 'Post Nightly Special',
        prompt: 'Grade this kitchen pass photo of the seared ahi and update the site specials + Instagram story.',
        reply: 'Applied your house photo look. Live on website specials and ready for 4pm Instagram post.',
        statusBadge: 'Menu + Social live',
        affectedChannel: 'Website · IG · Google Business',
      },
      {
        id: 'reviews',
        label: 'Triage Reviews',
        prompt: 'Summarize this week’s Google and Yelp reviews and draft responses in our tone.',
        reply: '6 new 5★ reviews, 1 mention of patio wait time. Brand-voice replies drafted and queued for 1-tap approval.',
        statusBadge: '7 drafts ready',
        affectedChannel: 'Google · Yelp',
      },
      {
        id: 'ads',
        label: 'Ad ROI Check',
        prompt: 'How are our tourist geo-fenced ads converting this week?',
        reply: 'Airport-to-Paia radius ads averaged $1.90 per menu view and 138 reservation taps. No wasted spend detected.',
        statusBadge: 'Campaign healthy',
        affectedChannel: 'Meta Ads · Google Local',
      },
    ],
  },
  trades: {
    label: 'Local Trades',
    businessName: 'Pacific Ridge Roofing',
    domain: 'pacificridgeroofing.com',
    vaultCount: 9,
    siteUpdate: '4 completed Kihei & Haiku project galleries published',
    gmbStatus: 'Service areas & before/after project shots synced',
    adMetrics: {
      spend: '$680',
      roas: '6.4×',
      conversions: '19 quote leads',
      summary: 'Real job-site photo sets beat generic contractor ads by 47% on qualified quote requests.',
    },
    review: {
      author: 'Greg T. · Google (5★)',
      text: 'Fastest estimate process we dealt with. Clear photos, exact schedule, zero runaround.',
      draftReply:
        'Appreciate the trust Greg! Reach out anytime you need a seasonal inspection.',
    },
    commands: [
      {
        id: 'gallery',
        label: 'Publish Job Gallery',
        prompt: 'Clean up today’s standing-seam roof photos and post a case study to our website and Google Business.',
        reply: 'Consistent framing and daylight balance applied. Published to /projects and Google Business updates.',
        statusBadge: 'Gallery live',
        affectedChannel: 'Website · Google Business',
      },
      {
        id: 'leads',
        label: 'Morning Lead Queue',
        prompt: 'Show all overnight quote inquiries from the website, texts, and email in one list.',
        reply: '4 new inquiries consolidated with address, roof type, and draft callback SMS ready for approval.',
        statusBadge: '4 leads organized',
        affectedChannel: 'Website · SMS · Gmail',
      },
      {
        id: 'ads',
        label: 'Search Ads Audit',
        prompt: 'Check Google Local Services spend and flag any out-of-area clicks.',
        reply: 'Blocked 11 off-island search terms automatically. Cost per qualified quote dropped from $51 to $35.',
        statusBadge: 'Spend optimized',
        affectedChannel: 'Google Ads',
      },
    ],
  },
}

export function MissionControlSection() {
  const [vertical, setVertical] = useState<VerticalKey>('nursery')
  const [activeCommandId, setActiveCommandId] = useState<string>('drop')
  const [reviewApproved, setReviewApproved] = useState<Record<VerticalKey, boolean>>({
    nursery: false,
    restaurant: false,
    trades: false,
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
          <p className="eyebrow">01 · Mission Control &amp; Single Chat</p>
          <h2>
            Everything that runs the business, <em>on one screen.</em>
          </h2>
        </div>
        <p className="section-lede">
          Instead of bouncing between twelve tabs, scattered logins, and sticky notes, your team gets
          one calm command desk—a single chat interface backed by deterministic action menus and a
          centralized account vault.
        </p>
      </div>

      {/* Industry Switcher */}
      <div className="mc-switcher" role="tablist" aria-label="Preview Mission Control by business type">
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

      {/* Realistic Mission Control Workspace Frame */}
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
            <span>{profile.vaultCount} business accounts connected</span>
            <span className="mc-stack-pill">All Systems Live</span>
          </div>
        </div>

        <div className="mc-body">
          {/* Left Pane: Single Chat + Deterministic Menus */}
          <div className="mc-chat-pane">
            <div className="mc-pane-label">
              <span>SINGLE CHAT &amp; DETERMINISTIC MENUS</span>
              <b>Owner Control</b>
            </div>

            <div className="mc-quick-menu" aria-label="Deterministic actions">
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
                <small>Owner</small>
                <p>{activeCommand.prompt}</p>
              </div>
              <div className="mc-bubble operator">
                <div className="mc-op-head">
                  <small>Stay Automatic Operator</small>
                  <span>{activeCommand.statusBadge}</span>
                </div>
                <p>{activeCommand.reply}</p>
                <div className="mc-affected">{activeCommand.affectedChannel}</div>
              </div>
            </div>
          </div>

          {/* Right Pane: Live Operations Tiles */}
          <div className="mc-ops-pane">
            <div className="mc-ops-grid">
              <div className="mc-card">
                <div className="mc-card-top">
                  <span>Website &amp; Google Business</span>
                  <b className="status-ok">Synced</b>
                </div>
                <p className="mc-card-main">{profile.siteUpdate}</p>
                <small className="mc-card-sub">{profile.gmbStatus}</small>
              </div>

              <div className="mc-card">
                <div className="mc-card-top">
                  <span>Paid Ads &amp; Analysis (7d)</span>
                  <b className="status-accent">{profile.adMetrics.roas} ROAS</b>
                </div>
                <div className="mc-stat-row">
                  <div>
                    <strong>{profile.adMetrics.spend}</strong>
                    <small>Spend</small>
                  </div>
                  <div>
                    <strong>{profile.adMetrics.conversions}</strong>
                    <small>Tracked results</small>
                  </div>
                </div>
                <small className="mc-card-sub">{profile.adMetrics.summary}</small>
              </div>

              <div className="mc-card mc-card-wide">
                <div className="mc-card-top">
                  <span>Review Radar · {profile.review.author}</span>
                  <button
                    type="button"
                    className={`mc-approve-btn ${reviewApproved[vertical] ? 'approved' : ''}`}
                    onClick={() =>
                      setReviewApproved((prev) => ({ ...prev, [vertical]: !prev[vertical] }))
                    }
                  >
                    {reviewApproved[vertical] ? '✓ Reply Published' : 'Approve Draft Reply'}
                  </button>
                </div>
                <p className="mc-review-text">“{profile.review.text}”</p>
                <div className="mc-draft-box">
                  <small>Drafted in your voice:</small>
                  <p>{profile.review.draftReply}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
