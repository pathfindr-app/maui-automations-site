import { useEffect, useRef, useState } from 'react'

const CHAPTERS = [
  { id: 0, code: '01', label: 'Website & Hours', start: 0.4, end: 6.0 },
  { id: 1, code: '02', label: 'Photo → Socials', start: 6.3, end: 12.0 },
  { id: 2, code: '03', label: 'Finances & Stock', start: 12.3, end: 18.0 },
  { id: 3, code: '04', label: 'Staff Coverage', start: 18.3, end: 24.0 },
]

export function PhoneStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [activeChapter, setActiveChapter] = useState(0)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTimeUpdate = () => {
      const t = vid.currentTime
      if (t < 6.0 || t > 23.55) setActiveChapter(0)
      else if (t < 12.0) setActiveChapter(1)
      else if (t < 18.0) setActiveChapter(2)
      else setActiveChapter(3)
    }
    vid.addEventListener('timeupdate', onTimeUpdate)
    return () => vid.removeEventListener('timeupdate', onTimeUpdate)
  }, [])

  function jumpToChapter(startSec: number, idx: number) {
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = startSec
      void vid.play().catch(() => {})
    }
    setActiveChapter(idx)
  }

  return (
    <div className="phone-stage demo-stage-frame phone-demo-frame">
      <div className="demo-stage-bar">
        <span className="demo-stage-id">
          <i className="demo-live-dot" aria-hidden="true" />
          LIVE DEMO // MERLIN ON YOUR PHONE
        </span>
        <span className="demo-stage-hint">Tap 01–04 to jump</span>
      </div>

      <div className="blender-cinema-wrap">
        <video
          ref={videoRef}
          className="blender-cinema-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="./video/stay-automatic-phone-hero-poster.jpg"
          aria-label="3D Cycles animated smartphone showing Merlin managing website hours, formatting a plant photo across all social platforms, delivering a weekly Square and Stripe financial report with low-stock inventory alerts, and covering a staff shift"
        >
          <source src="./video/stay-automatic-phone-hero.webm" type="video/webm" />
          <source src="./video/stay-automatic-phone-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Architectural Index Rail — Zero Pillboxes */}
      <div className="index-rail" role="tablist" aria-label="Merlin demo chapters">
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`index-tab ${active ? 'active' : ''}`}
              onClick={() => jumpToChapter(ch.start, ch.id)}
            >
              <span className="index-num">{ch.code}</span>
              <span className="index-lbl">{ch.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
