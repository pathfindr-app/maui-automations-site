import {
  BrandGridIcon,
  CameraLensIcon,
  ChatPulseIcon,
  GlobeControlIcon,
  TeamShiftIcon,
  VaultKeyIcon,
} from './BrandIcons'

const CAPABILITIES = [
  {
    icon: GlobeControlIcon,
    title: 'Websites You Actually Control',
    copy: 'Custom-built and wired straight to your chat—change hours, menus, or arrivals in seconds.',
  },
  {
    icon: CameraLensIcon,
    title: 'Real On-Location Photo & Video',
    copy: 'Working photographers & videographers shooting your real business—never fake AI stock.',
  },
  {
    icon: BrandGridIcon,
    title: 'Consistent Multi-Channel Branding',
    copy: 'Send one photo and one idea—auto-formatted for Instagram, TikTok, Google, and your site.',
  },
  {
    icon: ChatPulseIcon,
    title: 'Reviews, Google & Local Ads',
    copy: 'Stay visible locally with live review drafts, Google Business sync, and clear ad tracking.',
  },
  {
    icon: TeamShiftIcon,
    title: 'Staff Coverage & Daily Ops',
    copy: 'Someone calls off? Check who’s available and text coverage without stopping your day.',
  },
  {
    icon: VaultKeyIcon,
    title: 'Every Login Organized in One Home',
    copy: 'Domains, socials, payments, email, and vendor accounts brought under one clean roof.',
  },
]

export function OperationsGridSection() {
  return (
    <section id="capabilities" className="section-block">
      <div className="section-head compact-head">
        <div>
          <p className="eyebrow">04 · Everything We Handle</p>
          <h2>
            Real craft + smart automation, <em>all in one place.</em>
          </h2>
        </div>
        <p className="section-lede">
          We take the digital pain points off your plate at a better cost than traditional agencies
          because automation handles the repetitive work behind the scenes.
        </p>
      </div>

      <div className="ops-six-grid">
        {CAPABILITIES.map((item) => {
          const Icon = item.icon
          return (
            <article key={item.title} className="ops-tile">
              <div className="ops-icon-box">
                <Icon size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
