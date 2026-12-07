import {
  BrandGridIcon,
  CameraLensIcon,
  GlobeControlIcon,
  HandshakeHeartIcon,
} from './BrandIcons'

export function OperationsGridSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">04 · Real Craft Meets Automation</p>
          <h2>
            Everything behind a standout local brand—<em>built to run itself.</em>
          </h2>
        </div>
        <p className="section-lede">
          Because we pair genuine photography, design, and marketing craft with automation behind
          the scenes, we handle your digital pain points at a better cost than traditional agencies.
        </p>
      </div>

      {/* Editorial Bento Storyboard (visual storytelling instead of 6 uniform text boxes) */}
      <div className="story-bento">
        <article className="story-card story-wide">
          <div className="story-top">
            <div className="ops-icon-box">
              <CameraLensIcon size={22} />
            </div>
            <span className="story-kicker">ON-LOCATION SHOOTS + CUSTOM MODEL</span>
          </div>
          <h3>An accurate look at your real business—turned into a repeatable visual engine.</h3>
          <p>
            I shoot real photography and video of your space, products, and team—then train a
            controlled brand model on your real imagery, copy, fonts, and tone so every future
            graphic design and layout stays 100% consistent.
          </p>
          <div className="story-pills">
            <span>Real Photo &amp; Video</span>
            <span>Locked Fonts &amp; Grids</span>
            <span>Instagram · TikTok · Web</span>
          </div>
        </article>

        <article className="story-card story-accent">
          <div className="story-top">
            <div className="ops-icon-box">
              <GlobeControlIcon size={22} />
            </div>
            <span className="story-kicker">INSTANT WEBSITE CONTROL</span>
          </div>
          <h3>Your website updates in ten seconds—not three webmaster emails.</h3>
          <div className="story-visual-diff" aria-hidden="true">
            <span className="diff-old">Open 5 Days</span>
            <span className="diff-arrow">→</span>
            <span className="diff-new">Open 7 Days · Live</span>
          </div>
          <p>Hours, specials, arrivals, and Google Business stay synchronized from one text.</p>
        </article>

        <article className="story-card">
          <div className="story-top">
            <div className="ops-icon-box">
              <BrandGridIcon size={22} />
            </div>
            <span className="story-kicker">DAILY OPERATIONS</span>
          </div>
          <h3>Shifts covered. Reviews answered. Logins organized.</h3>
          <p>
            One calm place for staff call-offs, Google review replies, local ad checks, and every
            scattered password your business depends on.
          </p>
        </article>

        <article className="story-card story-warm">
          <div className="story-top">
            <div className="ops-icon-box">
              <HandshakeHeartIcon size={22} />
            </div>
            <span className="story-kicker">SMALL ROSTER · DIRECT SUPPORT</span>
          </div>
          <h3>Built for owners we genuinely align with.</h3>
          <p>
            We aren’t scaling to thousands of accounts. You get direct personal support from someone
            who actually knows your business—higher productivity, lower stress, zero ticket queues.
          </p>
        </article>
      </div>
    </section>
  )
}
