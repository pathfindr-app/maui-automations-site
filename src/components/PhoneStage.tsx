import { useEffect, useRef, useState } from 'react'

const CHAPTERS = [
  { id: 0, code: '01', label: 'Website', start: 0.4 },
  { id: 1, code: '02', label: 'Socials', start: 6.3 },
  { id: 2, code: '03', label: 'Finances', start: 12.3 },
  { id: 3, code: '04', label: 'Staff', start: 18.3 },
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
    <div className="sa-demo-frame sa-phone-frame">
      <div className="sa-demo-bar">
        <span className="sa-demo-label">Live Phone Demo</span>
        <span className="sa-demo-hint">Merlin on mobile · Tap 01–04</span>
      </div>

      <div className="sa-phone-viewport">
        <video
          ref={videoRef}
          className="sa-phone-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="./video/stay-automatic-phone-hero-poster.jpg"
          aria-label="3D Cycles phone demo showing Merlin managing website hours, formatting a plant photo across socials, delivering a weekly financial and inventory report, and covering a staff shift"
        >
          <source src="./video/stay-automatic-phone-hero.webm" type="video/webm" />
          <source src="./video/stay-automatic-phone-hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="sa-chapter-rail" role="tablist" aria-label="Merlin phone chapters">
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`sa-chapter-btn ${active ? 'is-active' : ''}`}
              onClick={() => jumpToChapter(ch.start, ch.id)}
            >
              <span className="sa-ch-code">{ch.code}</span>
              <span className="sa-ch-name">{ch.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
