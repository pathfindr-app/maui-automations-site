import { useEffect, useRef, useState } from 'react'

const PHASES = [
  { id: 0, code: '01', label: 'Daily Disruptions', time: 1.5 },
  { id: 1, code: '02', label: 'Snapping Into Order', time: 4.5 },
  { id: 2, code: '03', label: 'One Calm Chat', time: 6.8 },
]

export function ChaosToOrderSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTime = () => {
      const t = vid.currentTime
      if (t < 3.6 || t > 9.3) setPhase(0)
      else if (t < 5.6) setPhase(1)
      else setPhase(2)
    }
    vid.addEventListener('timeupdate', onTime)
    return () => vid.removeEventListener('timeupdate', onTime)
  }, [])

  function jumpPhase(sec: number, idx: number) {
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = sec
      void vid.play().catch(() => {})
    }
    setPhase(idx)
  }

  return (
    <section id="chaos-to-order" className="section-block">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 · Scattered Chaos → One Calm System</p>
          <h2>
            Every ping disrupting your day, <em>organized behind one chat.</em>
          </h2>
        </div>
        <p className="section-lede">
          Email, website edits, webmasters, payments, socials, ads, taxes, staff scheduling, and
          inventory shouldn’t pull you away from your actual work every ten minutes. We pull them
          all into one quiet place—say what you need, and it’s done.
        </p>
      </div>

      <div className="chaos-video-shell">
        <div className="chaos-video-frame">
          <video
            ref={videoRef}
            className="chaos-blender-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="./video/stay-automatic-chaos-order-poster.jpg"
            aria-label="3D Blender animation showing scattered business tasks disrupting a business owner, then organizing cleanly into one central chat system"
          >
            <source src="./video/stay-automatic-chaos-order.webm" type="video/webm" />
            <source src="./video/stay-automatic-chaos-order.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="chaos-phase-bar" role="tablist" aria-label="Animation phases">
          {PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={phase === p.id}
              className={`scene-pill ${phase === p.id ? 'active' : ''}`}
              onClick={() => jumpPhase(p.time, p.id)}
            >
              <span>{p.code}</span>
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
