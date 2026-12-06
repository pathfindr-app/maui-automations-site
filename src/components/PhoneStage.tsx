import { useEffect, useRef, useState } from 'react'
import { type Blueprint, type BlueprintInput } from '../blueprint.mjs'

export type PhoneMode = 'demo' | 'intake' | 'blueprint'

export type Question = {
  key: keyof BlueprintInput
  kicker: string
  title: string
  hint: string
  options?: string[]
  multiple?: boolean
  open?: boolean
}

type PhoneStageProps = {
  mode: PhoneMode
  step: number
  questions: Question[]
  answers: BlueprintInput
  blueprint: Blueprint | null
  progress: number
  voiceState: 'idle' | 'listening' | 'unsupported' | 'error'
  emailHref: string
  onStartSetup: () => void
  onExitSetup: () => void
  onGoBack: () => void
  onChooseOption: (value: string) => void
  onUpdateGoal: (value: string) => void
  onContinue: () => void
  canContinue: boolean
  onStartVoice: () => void
  onDownloadManifest: () => void
}

const CHAPTERS = [
  { id: 0, code: '01', label: 'Square & Stock', start: 0.4, end: 3.3 },
  { id: 1, code: '02', label: 'Staff Coverage', start: 3.45, end: 6.5 },
  { id: 2, code: '03', label: '5 → 7 Day Hours', start: 6.65, end: 10.0 },
]

export function PhoneStage({
  mode,
  step,
  questions,
  answers,
  blueprint,
  progress,
  voiceState,
  emailHref,
  onStartSetup,
  onExitSetup,
  onGoBack,
  onChooseOption,
  onUpdateGoal,
  onContinue,
  canContinue,
  onStartVoice,
  onDownloadManifest,
}: PhoneStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [activeChapter, setActiveChapter] = useState(0)

  // Track active Blender video chapter in real time
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    const onTimeUpdate = () => {
      const t = vid.currentTime
      if (t < 3.3 || t > 9.45) setActiveChapter(0)
      else if (t < 6.5) setActiveChapter(1)
      else setActiveChapter(2)
    }
    vid.addEventListener('timeupdate', onTimeUpdate)
    return () => vid.removeEventListener('timeupdate', onTimeUpdate)
  }, [])

  // Close interactive modal on Escape
  useEffect(() => {
    if (mode === 'demo') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExitSetup()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, onExitSetup])

  function jumpToChapter(startSec: number, idx: number) {
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = startSec
      void vid.play().catch(() => {})
    }
    setActiveChapter(idx)
  }

  const activeQuestion = questions[step]
  const selectedValues =
    activeQuestion?.key === 'tools'
      ? answers.tools
      : [String(answers[activeQuestion?.key] ?? '')]

  return (
    <div className="phone-stage">
      {/* Real 3D Blender Cycles/EEVEE Cinema Render with Depth of Field & Optical Bloom */}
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
          aria-label="3D animated titanium smartphone showing Stay Automatic custom brand photo grading, deterministic publishing, and owner chat"
        >
          <source src="./video/stay-automatic-phone-hero.webm" type="video/webm" />
          <source src="./video/stay-automatic-phone-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Interactive Chapter Scrub Pills + Launch Interactive Setup */}
      <div className="phone-controls" role="tablist" aria-label="Animation chapters">
        {CHAPTERS.map((ch) => {
          const active = mode === 'demo' && activeChapter === ch.id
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
        <button
          type="button"
          className={`scene-pill setup-pill ${mode !== 'demo' ? 'active' : ''}`}
          onClick={onStartSetup}
        >
          <span>04</span>
          Map Your System
        </button>
      </div>

      {/* Crisp Interactive Setup Modal (opens cleanly on "Map your system" / "04 Interactive Setup") */}
      {mode !== 'demo' && (
        <div
          className="setup-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Stay Automatic interactive system blueprint"
          onClick={(e) => {
            if (e.target === e.currentTarget) onExitSetup()
          }}
        >
          <div className="setup-modal-card">
            {mode === 'intake' && activeQuestion && (
              <div className="modal-intake">
                <div className="modal-head">
                  <button type="button" className="modal-icon-btn" onClick={onGoBack} aria-label="Go back">
                    ‹
                  </button>
                  <div className="modal-title-group">
                    <strong>Map your Stay Automatic system</strong>
                    <small>
                      Step {String(step + 1).padStart(2, '0')} of {questions.length} · {progress}%
                    </small>
                  </div>
                  <button type="button" className="modal-close-btn" onClick={onExitSetup}>
                    Close
                  </button>
                </div>

                <div className="progress-track">
                  <i style={{ width: `${progress}%` }} />
                </div>

                <div className="modal-stage" key={String(activeQuestion.key)}>
                  <p className="question-kicker">{activeQuestion.kicker}</p>
                  <h2>{activeQuestion.title}</h2>
                  <p className="question-hint">{activeQuestion.hint}</p>

                  {activeQuestion.open && (
                    <div className="open-answer">
                      <textarea
                        data-question="goal"
                        value={answers.goal}
                        onChange={(e) => onUpdateGoal(e.target.value)}
                        placeholder="Example: we need a new website, consistent product photos, Google Business updates, and one screen to manage leads and reviews…"
                        maxLength={700}
                      />
                      <button
                        type="button"
                        className={`voice-entry ${voiceState === 'listening' ? 'listening' : ''}`}
                        onClick={onStartVoice}
                      >
                        <span className="mic-dot" aria-hidden="true" />
                        {voiceState === 'listening' ? 'Listening…' : 'Speak instead'}
                      </button>
                      {voiceState === 'unsupported' && (
                        <small role="status">Voice isn’t supported in this browser. Type above.</small>
                      )}
                      {voiceState === 'error' && (
                        <small role="status">Microphone blocked. Type your answer above.</small>
                      )}
                    </div>
                  )}

                  {activeQuestion.options && (
                    <div className={`option-list ${activeQuestion.multiple ? 'multi' : ''}`}>
                      {activeQuestion.options.map((option) => {
                        const selected = selectedValues.includes(option)
                        return (
                          <button
                            type="button"
                            key={option}
                            className={`option-button ${selected ? 'selected' : ''}`}
                            onClick={() => onChooseOption(option)}
                          >
                            <span className="opt-check">{selected ? '✓' : ''}</span>
                            <span>{option}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="modal-footer">
                  {(activeQuestion.open || activeQuestion.multiple) && (
                    <button
                      type="button"
                      className="continue-button"
                      onClick={onContinue}
                      disabled={!canContinue}
                    >
                      Continue →
                    </button>
                  )}
                  <p className="privacy-note">No passwords, API keys, or credentials required here.</p>
                </div>
              </div>
            )}

            {mode === 'blueprint' && blueprint && (
              <div className="modal-blueprint">
                <div className="modal-head">
                  <div className="modal-title-group">
                    <span className="bp-ready-tag">Architecture Ready</span>
                    <strong>Your Stay Automatic System Blueprint</strong>
                  </div>
                  <div className="bp-top-actions">
                    <button type="button" className="modal-close-btn" onClick={onStartSetup}>
                      Start over
                    </button>
                    <button type="button" className="modal-close-btn" onClick={onExitSetup}>
                      Close
                    </button>
                  </div>
                </div>

                <div className="modal-bp-scroll">
                  <div className="blueprint-hero">
                    <small>Recommended first build</small>
                    <h2>{blueprint.recommendation.title}</h2>
                    <span className="bp-pill">{blueprint.recommendation.kind}</span>
                    <p>{blueprint.recommendation.outcome}</p>
                  </div>

                  <section>
                    <h3>Why this fits</h3>
                    <p>{blueprint.recommendation.reason}</p>
                  </section>

                  <section>
                    <h3>Human approval boundary</h3>
                    <p>{blueprint.boundary.humanApproval}</p>
                  </section>

                  <section>
                    <h3>Hermes Stack &amp; Integrations</h3>
                    {blueprint.stack.map((item) => (
                      <div className="stack-row" key={item.name}>
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.role}</p>
                        </div>
                        <span className={item.requirementStatus}>
                          {item.requirementStatus === 'verify' ? 'Verify' : 'Core'}
                        </span>
                        <small>{item.requirement}</small>
                      </div>
                    ))}
                  </section>

                  <section>
                    <h3>Build sequence</h3>
                    <ol>
                      {blueprint.nextSteps.map((stepText) => (
                        <li key={stepText}>{stepText}</li>
                      ))}
                    </ol>
                  </section>
                </div>

                <div className="blueprint-actions modal-bp-actions">
                  <a href={emailHref}>Send blueprint to Stay Automatic →</a>
                  <button type="button" onClick={onDownloadManifest}>
                    Download JSON Spec
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
