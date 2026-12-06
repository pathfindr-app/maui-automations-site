import { ChatPulseIcon, HandshakeHeartIcon, SparkStarIcon } from './BrandIcons'

export function PartnershipSection() {
  return (
    <section id="partnership" className="section-block">
      <div className="partnership-grid">
        <div className="partnership-lead">
          <p className="eyebrow">07 · Small Roster, Direct Support</p>
          <h2>
            Not a 1,000-client agency. <em>A real local partner.</em>
          </h2>
          <p className="partnership-copy">
            We keep our roster small on purpose—working with owners we genuinely align with so you
            always have direct support from the person who actually built your system and knows your
            business.
          </p>
        </div>

        <div className="partnership-cards">
          <div className="p-card">
            <div className="ops-icon-box small">
              <SparkStarIcon size={18} />
            </div>
            <div>
              <strong>Higher productivity</strong>
              <p>Zero time wasted chasing webmasters, re-typing hours, or juggling nine apps.</p>
            </div>
          </div>
          <div className="p-card">
            <div className="ops-icon-box small">
              <HandshakeHeartIcon size={18} />
            </div>
            <div>
              <strong>Lower daily stress</strong>
              <p>Total organization across logins, shifts, reviews, and marketing—nothing dropped.</p>
            </div>
          </div>
          <div className="p-card">
            <div className="ops-icon-box small">
              <ChatPulseIcon size={18} />
            </div>
            <div>
              <strong>Direct human line</strong>
              <p>No ticket queues. Talk directly to someone who listens and evolves your tools with you.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
