const CAPABILITIES = [
  {
    code: '01',
    title: 'Custom Websites—Zero Webmaster Wait',
    copy: 'We design and build a fast, authentic website for your business and wire it straight into your chat—so changing hours from 5 days to 7 days or posting new arrivals takes ten seconds.',
  },
  {
    code: '02',
    title: 'Real On-Location Photography',
    copy: 'Stop relying on fake AI Maui stock photos your customers see right through. We actually come shoot your real shop, boat, dishes, or crew so your website and ads look unmistakably real.',
  },
  {
    code: '03',
    title: 'Consistent Branded Social & Ads',
    copy: 'Custom-trained brand models and locked layout templates ensure every photo you send gets arranged in your exact fonts, colors, and style across Instagram, Facebook, and paid ads.',
  },
  {
    code: '04',
    title: 'Square, Stripe & Inventory Tracking',
    copy: 'Get daily sales summaries, spot what is selling fastest, and receive automatic low-stock alerts before you run out—all readable in plain English without digging through spreadsheets.',
  },
  {
    code: '05',
    title: 'Staff Scheduling & Shift Coverage',
    copy: 'Someone calls off last minute? Text your Business Manager. It checks who is available and drafts coverage texts to your team so you are not scrambling while running the floor.',
  },
  {
    code: '06',
    title: 'Google Business, Reviews & All Logins',
    copy: 'Keep Google hours, photos, and review replies constantly up to date—and bring every scattered password, domain, email, and vendor account into one organized home.',
  },
]

export function OperationsGridSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">04 · Everything We Handle For You</p>
          <h2>
            All your digital pain points handled—<em>without traditional agency prices.</em>
          </h2>
        </div>
        <p className="section-lede">
          Because we combine real craft with smart automation behind the scenes, we take websites,
          photography, branding, marketing, and day-to-day digital operations off your plate at a
          cost that beats traditional retainers.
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
