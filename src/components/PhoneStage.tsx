import { useEffect, useRef, useState } from 'react'

const CHAPTERS = [
  { id: 0, code: '01', label: 'Website & Hours', start: 0.4, end: 6.0 },
  { id: 1, code: '02', label: 'Plant Photo → All Socials', start: 6.3, end: 12.0 },
  { id: 2, code: '03', label: 'Staff Coverage', start: 12.3, end: 18.0 },
]

export function PhoneStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [activeChapter, setActiveChapter] = useState(0)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTimeUpdate = () => {
      const t = vid.currentTime
      if (t < 6.0 || t > 17.55) setActiveChapter(0)
      else if (t < 12.0) setActiveChapter(1)
      else setActiveChapter(2)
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
    <div className="phone-stage">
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
          aria-label="3D Cycles animated smartphone showing Business Manager controlling website hours, formatting a plant photo across all social platforms, and covering a staff shift"
        >
          <source src="./video/stay-automatic-phone-hero.webm" type="video/webm" />
          <source src="./video/stay-automatic-phone-hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="phone-controls" role="tablist" aria-label="Business Manager demo chapters">
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.id
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`scene-pill ${active ? 'active' : ''}`}
              onClick={() => jumpToChapter(ch.start, ch.id)}
            >
              <span>{ch.code}</span>
              {ch.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
