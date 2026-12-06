const CAPABILITIES = [
  {
    code: '01',
    title: 'Custom Website, Wired to Ops',
    copy: 'We design and build a fast, distinctive website for your business—then connect it straight to your Mission Control so inventory, menus, photos, and hours update in seconds.',
  },
  {
    code: '02',
    title: 'Social Media on Brand',
    copy: 'Drop a quick phone photo in chat. Your custom visual model grades it to match your brand and stages ready-to-approve posts across Instagram and Facebook.',
  },
  {
    code: '03',
    title: 'Google Business Profile Sync',
    copy: 'Keep local search fresh automatically—hours, seasonal arrivals, offers, and real site photography stay synchronized where local customers look first.',
  },
  {
    code: '04',
    title: 'Review Monitoring & Replies',
    copy: 'Get alerted the moment a new Google or Yelp review lands, with a thoughtful reply drafted in your exact voice waiting for one-tap approval.',
  },
  {
    code: '05',
    title: 'Paid Ads & Plain-English Analysis',
    copy: 'Launch and manage local Meta and Google campaigns, track real spend against visits or leads, and ask in plain English what is actually working.',
  },
  {
    code: '06',
    title: 'Centralized Logins & Access',
    copy: 'Bring scattered domains, ad managers, socials, and vendor accounts into one clean operational nervous system—ideal for new owners and growing teams.',
  },
]

export function OperationsGridSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">03 · What We Build &amp; Automate</p>
          <h2>
            Your website, marketing, and daily ops <em>wired together.</em>
          </h2>
        </div>
        <p className="section-lede">
          Every local business has the same hidden tax: keeping the website current, posting real
          photos, watching reviews, and running ads without losing half the week. We build the whole
          loop once so it stays effortless.
        </p>
      </div>

      <div className="ops-six-grid">
        {CAPABILITIES.map((item) => (
          <article key={item.code} className="ops-tile">
            <span className="ops-code">{item.code}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
