import { useEffect, useRef, useState } from 'react'

const PHASES = [
  { id: 0, code: '01', label: 'Busywork Hits', time: 1.15 },
  { id: 1, code: '02', label: 'Bot Steps In', time: 5.2 },
  { id: 2, code: '03', label: 'Tasks Knocked Out', time: 7.4 },
]

export function ChaosToOrderSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTime = () => {
      const t = vid.currentTime
      if (t < 4.5 || t > 11.1) setPhase(0)
      else if (t < 6.0) setPhase(1)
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
          <p className="eyebrow">01 · From Disrupted to Done</p>
          <h2>
            Stop getting hit by busywork. <em>Let your system knock it out.</em>
          </h2>
        </div>
        <p className="section-lede">
          Every ping—hours updates, social posts, staff call-offs, reviews, ads, and logins—pulls
          you out of real work. Your Stay Automatic companion steps in, organizes the noise, and
          actually clears the tasks for you.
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
            aria-label="3D Blender Cycles animation of floating glass tasks bouncing off a business owner's head, then a helper bot stepping in to knock each task out"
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
