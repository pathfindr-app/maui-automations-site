import { useState } from 'react'

const BRAND_POSTS = [
  {
    id: 'arrivals',
    tag: 'FRESH SHIPMENT',
    headline: 'Monstera & Terracotta',
    sub: 'Just unloaded in Haiku · Open 7 days, 8am–5pm',
    badge: 'UPCOUNTRY BOTANICAL',
  },
  {
    id: 'hours',
    tag: 'NEW SCHEDULE',
    headline: 'Now Open 7 Days',
    sub: 'Monday through Sunday · 8:00 AM – 5:00 PM',
    badge: 'UPCOUNTRY BOTANICAL',
  },
  {
    id: 'workshop',
    tag: 'SATURDAY WORKSHOP',
    headline: 'Tropical Potting Bar',
    sub: 'Bring your own pot or pick terracotta on-site · 10am',
    badge: 'UPCOUNTRY BOTANICAL',
  },
]

export function CustomModelsSection() {
  const [activePost, setActivePost] = useState(0)
  const post = BRAND_POSTS[activePost]

  return (
    <section id="custom-models" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">03 · Real Photography &amp; Custom Brand Systems</p>
          <h2>
            No fake AI stock. <em>Your real photos, consistently branded every time.</em>
          </h2>
        </div>
        <p className="section-lede">
          Everyone can spot a one-prompt ChatGPT ad—cheesy italics, fake Maui beaches, and a
          different font every week. We shoot real on-location photography for your business and
          build custom-trained models and layout rules so every photo you text in comes back looking
          unmistakably yours.
        </p>
      </div>

      <div className="brand-compare-grid">
        {/* LEFT: Generic 1-Prompt AI Ad (what everyone else puts out) */}
        <div className="craft-panel slop-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag muted-tag">STANDARD 1-PROMPT AI AD</span>
              <h3>Looks like everybody else’s feed</h3>
            </div>
            <span className="bad-badge">Generic</span>
          </div>

          <div className="slop-ad-card" aria-label="Example of a generic one-prompt AI advertisement">
            <div className="slop-badge">✨ LIMITED TIME OFFER ✨</div>
            <p className="slop-headline">
              <em>Transform Your Space Into a Lush Tropical Oasis Today!</em>
            </p>
            <p className="slop-sub">
              Discover the ultimate curated botanical experience — elevate your home with vibrant
              greenery that sparks joy! 🌿✨
            </p>
            <span className="slop-cta">Shop Now →</span>
          </div>

          <ul className="compare-bullets bad">
            <li>Generic buzzwords and over-italicized copy that screams “AI template”</li>
            <li>Synthetic stock imagery that doesn’t match your real store, boat, or food</li>
            <li>Random fonts, mismatched colors, and different layouts every time you prompt</li>
          </ul>
        </div>

        {/* RIGHT: Stay Automatic Custom-Trained Brand Layout */}
        <div className="craft-panel custom-brand-panel">
          <div className="panel-top">
            <div>
              <span className="panel-tag">YOUR CUSTOM-TRAINED BRAND SYSTEM</span>
              <h3>Same fonts, same layout, real photos—every single post</h3>
            </div>
            <span className="good-badge">Consistent</span>
          </div>

          {/* Crisp branded layout frame using real photography */}
          <div className="branded-post-frame">
            <div className="branded-post-media">
              <img
                src="./generated/nursery-brand-styled.jpg"
                alt="Real nursery photography formatted in a locked custom brand layout"
              />
              <span className="bp-corner-mark">{post.badge}</span>
            </div>
            <div className="branded-post-bar">
              <div>
                <span className="bp-kicker">{post.tag}</span>
                <h4>{post.headline}</h4>
                <p>{post.sub}</p>
              </div>
              <span className="bp-index">0{activePost + 1}</span>
            </div>
          </div>

          {/* Switch between 3 different posts to show identical fonts & grid consistency */}
          <div className="post-variant-row" role="tablist" aria-label="Preview consistent brand layouts">
            {BRAND_POSTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activePost === idx}
                className={`variant-chip ${activePost === idx ? 'active' : ''}`}
                onClick={() => setActivePost(idx)}
              >
                {item.tag}
              </button>
            ))}
          </div>

          <ul className="compare-bullets good">
            <li>Text a quick photo—it automatically arranges, frames, and brands it in your exact fonts</li>
            <li>Need real photography first? We come shoot your actual space, crew, or products on-site</li>
            <li>Every Instagram post, website card, and local ad looks like it came from one cohesive studio</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
