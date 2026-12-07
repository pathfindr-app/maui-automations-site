import { useEffect, useRef, useState } from 'react'

const PHASES = [
  { id: 0, code: '01', label: 'Traditional Workflow', shortLabel: 'Old Way', time: 1.15 },
  { id: 1, code: '02', label: 'Merlin Arrives', shortLabel: 'Merlin', time: 5.2 },
  { id: 2, code: '03', label: 'Busywork Cleared', shortLabel: 'Cleared', time: 7.4 },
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
          <p className="eyebrow">01 // HOW IT WORKS · MEET MERLIN</p>
          <h2>
            Leave the traditional workflow behind. <em>Let Merlin knock it out.</em>
          </h2>
        </div>
        <p className="section-lede">
          Running a business the old way means juggling websites, socials, finances, inventory,
          schedules, and email yourself while getting pinged all day. <strong>Merlin</strong> steps
          in, organizes the noise, and clears the work automatically.
        </p>
      </div>

      <div className="demo-stage-frame">
        <div className="demo-stage-bar">
          <span className="demo-stage-id">
            <i className="demo-live-dot" aria-hidden="true" />
            VISUAL DEMO // TRADITIONAL WORKFLOW → MERLIN
          </span>
          <span className="demo-stage-hint">Tap stage to scrub</span>
        </div>

        <div className="demo-stage-inner">
          <div className="chaos-dossier">
            {/* Single-Row Notched Folder Top Bar (stays 1 row on mobile!) */}
            <div className="chaos-folder-bar" role="tablist" aria-label="Merlin animation stages">
              {PHASES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={phase === p.id}
                  className={`folder-ear-tab ${phase === p.id ? 'active' : ''}`}
                  onClick={() => jumpPhase(p.time, p.id)}
                >
                  <span className="ear-code">{p.code}</span>
                  <span className="lbl-desktop">{p.label}</span>
                  <span className="lbl-mobile">{p.shortLabel}</span>
                </button>
              ))}
            </div>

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
                aria-label="3D Blender Cycles animation showing the traditional workflow with tasks bouncing off a business owner's head at a laptop, followed by Merlin the wizard robot stepping in to organize and clear every task"
              >
                <source src="./video/stay-automatic-chaos-order.webm" type="video/webm" />
                <source src="./video/stay-automatic-chaos-order.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
