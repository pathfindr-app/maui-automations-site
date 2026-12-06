import { useEffect, useMemo, useRef, useState } from 'react'
import { buildBlueprint, type Blueprint, type BlueprintInput } from './blueprint.mjs'
import { ChaosToOrderSection } from './components/ChaosToOrderSection'
import { CustomModelsSection } from './components/CustomModelsSection'
import { HermesStackSection } from './components/HermesStackSection'
import { MissionControlSection } from './components/MissionControlSection'
import { OperationsGridSection } from './components/OperationsGridSection'
import { PartnershipSection } from './components/PartnershipSection'
import { PhoneStage, type PhoneMode, type Question } from './components/PhoneStage'

type SpeechRecognitionLike = {
  continuous: boolean
  interimResults: boolean
  lang: string
  start: () => void
  stop: () => void
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((event: { error?: string }) => void) | null
}

const emptyAnswers: BlueprintInput = {
  business: '',
  teamSize: '',
  goal: '',
  workflow: '',
  tools: [],
  access: '',
  risk: '',
  channel: '',
  priority: '',
}

const questions: Question[] = [
  {
    key: 'business',
    kicker: 'Your business',
    title: 'What kind of business do you run?',
    hint: 'We tailor your website, custom models, and Mission Control to your operation.',
    options: [
      'Plant nursery / retail',
      'Restaurant / hospitality',
      'Roofing / local trades',
      'Tours / photo services',
      'Professional services',
    ],
  },
  {
    key: 'teamSize',
    kicker: 'Your team',
    title: 'How many people touch daily ops?',
    hint: 'Sets how we structure centralized logins, permissions, and approvals.',
    options: ['Just me', '2–10 people', '11–50 people', 'More than 50'],
  },
  {
    key: 'goal',
    kicker: 'The real bottleneck',
    title: 'What do you want off your plate first?',
    hint: 'Speak or type naturally—website updates, photos, reviews, ads, or scattered logins.',
    open: true,
  },
  {
    key: 'workflow',
    kicker: 'First build',
    title: 'Which lane matters most first?',
    hint: 'Pick one primary lane to prove first.',
    options: [
      'Website & inventory sync',
      'Custom photo & social pipeline',
      'Google Business & reviews',
      'Paid ads & reporting',
      'Inbound leads & follow-up',
      'One fixed handoff',
    ],
    multiple: true,
  },
  {
    key: 'tools',
    kicker: 'Current accounts',
    title: 'What does your business use today?',
    hint: 'Select everything involved. Never enter passwords here.',
    options: [
      'Google Workspace',
      'Meta / Instagram',
      'Google Business',
      'Forms / website',
      'QuickBooks',
      'Jobber / CRM',
      'Dropbox',
      'Google Sheets',
    ],
    multiple: true,
  },
  {
    key: 'access',
    kicker: 'Account ownership',
    title: 'Who controls these logins today?',
    hint: 'Helps us plan a clean centralization into your vault.',
    options: [
      'I own or administer most accounts',
      'Previous owner / vendor still holds some',
      'Not sure yet—need help auditing',
    ],
  },
  {
    key: 'risk',
    kicker: 'Approval boundary',
    title: 'Where should human approval sit?',
    hint: 'Defines deterministic gates before anything publishes.',
    options: [
      'Internal preparation only',
      'Customer communication with approval',
      'External system action with approval',
      'Money, insurance, legal, or regulated decisions',
    ],
  },
  {
    key: 'channel',
    kicker: 'Daily interface',
    title: 'How do you want to command it?',
    hint: 'One screen or single chat—wherever you already pay attention.',
    options: [
      'Web Mission Control + single chat',
      'Telegram or text-style chat',
      'Email',
      'Scheduled background checks',
    ],
  },
  {
    key: 'priority',
    kicker: 'Week-one win',
    title: 'What makes this an immediate win?',
    hint: 'Sets the exact benchmark for your first build.',
    options: [
      'Consistent brand look & website',
      'Save owner hours every week',
      'Faster replies & zero dropped leads',
      'Centralize every login in one place',
    ],
  },
]

function App() {
  const [phoneMode, setPhoneMode] = useState<PhoneMode>('demo')
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<BlueprintInput>(emptyAnswers)
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [voiceState, setVoiceState] = useState<'idle' | 'listening' | 'unsupported' | 'error'>('idle')
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const heroRef = useRef<HTMLElement | null>(null)

  const contactEmail = 'kylericketts@protonmail.com'
  const contactPhone = '808.250.7337'
  const activeQuestion = questions[step]
  const progress =
    phoneMode === 'blueprint' ? 100 : Math.round(((step + 1) / questions.length) * 100)

  useEffect(() => {
    if (phoneMode === 'demo') return
    localStorage.setItem(
      'stayautomatic-blueprint-draft',
      JSON.stringify({ mode: phoneMode, step, answers }),
    )
  }, [phoneMode, step, answers])

  const emailHref = useMemo(() => {
    if (!blueprint) return `mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`
    const subject = `Stay Automatic System Blueprint — ${answers.business || 'Business'}`
    const body = [
      `Business: ${answers.business}`,
      `Team size: ${answers.teamSize}`,
      `Primary goal: ${answers.goal}`,
      `Recommended first lane: ${blueprint.recommendation.title}`,
      `Implementation class: ${blueprint.recommendation.kind}`,
      `Tools involved: ${answers.tools.join(', ') || 'Not listed'}`,
      `Account ownership: ${answers.access}`,
      `Approval boundary: ${blueprint.boundary.humanApproval}`,
      '',
      'Let’s walk through building our website + Mission Control on the Hermes stack.',
    ].join('\n')
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [answers, blueprint])

  function startSetup() {
    setPhoneMode('intake')
    setStep(0)
    setAnswers(emptyAnswers)
    setBlueprint(null)
    setVoiceState('idle')
    heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function exitSetup() {
    setPhoneMode('demo')
    setVoiceState('idle')
  }

  function updateAnswer(key: keyof BlueprintInput, value: string | string[]) {
    setAnswers((current) => ({ ...current, [key]: value }))
  }

  function chooseOption(value: string) {
    if (!activeQuestion) return
    const key = activeQuestion.key
    if (activeQuestion.multiple) {
      if (key === 'tools') {
        const selected = answers.tools.includes(value)
          ? answers.tools.filter((item) => item !== value)
          : [...answers.tools, value]
        updateAnswer('tools', selected)
      } else {
        updateAnswer(key, value)
      }
      return
    }
    const nextAnswers = { ...answers, [key]: value }
    setAnswers(nextAnswers)
    if (step === questions.length - 1) {
      completeBlueprint(nextAnswers)
    } else {
      window.setTimeout(() => setStep((current) => current + 1), 110)
    }
  }

  function canContinue() {
    if (!activeQuestion) return false
    const answer = answers[activeQuestion.key]
    return Array.isArray(answer) ? answer.length > 0 : Boolean(answer.trim())
  }

  function continueStep() {
    if (!canContinue()) return
    if (step === questions.length - 1) completeBlueprint(answers)
    else setStep((current) => current + 1)
  }

  function completeBlueprint(finalAnswers: BlueprintInput) {
    const result = buildBlueprint(finalAnswers)
    setAnswers(finalAnswers)
    setBlueprint(result)
    setPhoneMode('blueprint')
    localStorage.setItem(
      'stayautomatic-blueprint',
      JSON.stringify({ answers: finalAnswers, blueprint: result }),
    )
  }

  function goBack() {
    if (step === 0) setPhoneMode('demo')
    else setStep((current) => current - 1)
  }

  function startVoice() {
    const SpeechRecognition =
      (
        window as unknown as {
          SpeechRecognition?: new () => SpeechRecognitionLike
          webkitSpeechRecognition?: new () => SpeechRecognitionLike
        }
      ).SpeechRecognition ??
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => SpeechRecognitionLike
        }
      ).webkitSpeechRecognition

    if (!SpeechRecognition) {
      setVoiceState('unsupported')
      return
    }
    const recognition = new SpeechRecognition()
    recognitionRef.current = recognition
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() ?? ''
      if (transcript) updateAnswer('goal', transcript)
      setVoiceState('idle')
    }
    recognition.onerror = () => setVoiceState('error')
    recognition.onend = () =>
      setVoiceState((current) => (current === 'listening' ? 'idle' : current))
    setVoiceState('listening')
    recognition.start()
  }

  function downloadManifest() {
    if (!blueprint) return
    const blob = new Blob([JSON.stringify(blueprint.manifest, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'stay-automatic-system-blueprint.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="site-root">
      {/* Ultra-Minimal Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-wordmark" aria-label="Stay Automatic home">
            <span className="brand-mark" aria-hidden="true" />
            <span>Stay</span> Automatic
          </a>

          <div className="header-actions">
            <a href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`} className="nav-cta">
              Book a Walkthrough
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section ref={heroRef} className="hero-section" aria-label="Stay Automatic overview">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="kicker-dot" aria-hidden="true" />
                Websites · Real Photography · Business Operations
              </div>

              <h1>
                One place to run <em>every part</em> of your business.
              </h1>

              <p className="hero-lede">
                We build your website and bring every moving piece of your business—Square &amp;
                Stripe, inventory, staff scheduling, email, social media, Google Business, reviews,
                and logins—into one organized interface powered by a single chat. Less stress,
                cleaner operations, and direct support from someone who actually knows your
                business.
              </p>

              <div className="hero-buttons">
                <button
                  type="button"
                  className="btn-primary"
                  data-action="start-blueprint"
                  onClick={startSetup}
                >
                  Map your system <span>→</span>
                </button>
                <a
                  href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                  className="btn-secondary"
                >
                  Book a Walkthrough
                </a>
              </div>

              <div className="hero-proof-strip">
                <div>
                  <strong>One central home</strong>
                  <span>Website, sales, staff, socials &amp; logins organized together</span>
                </div>
                <div>
                  <strong>Real photos &amp; brand</strong>
                  <span>On-site photography + consistent layouts every time</span>
                </div>
                <div>
                  <strong>Direct support</strong>
                  <span>Small client roster—work directly with who built it</span>
                </div>
              </div>
            </div>

            <div className="hero-device-col">
              <PhoneStage
                mode={phoneMode}
                step={step}
                questions={questions}
                answers={answers}
                blueprint={blueprint}
                progress={progress}
                voiceState={voiceState}
                emailHref={emailHref}
                onStartSetup={startSetup}
                onExitSetup={exitSetup}
                onGoBack={goBack}
                onChooseOption={chooseOption}
                onUpdateGoal={(val) => updateAnswer('goal', val)}
                onContinue={continueStep}
                canContinue={canContinue()}
                onStartVoice={startVoice}
                onDownloadManifest={downloadManifest}
              />
            </div>
          </div>
        </section>

        {/* MAIN SECTIONS */}
        <div className="container">
          <ChaosToOrderSection />
          <MissionControlSection />
          <CustomModelsSection />
          <OperationsGridSection />
          <HermesStackSection />
          <PartnershipSection />
        </div>

        {/* FINAL CTA */}
        <section className="closing-section">
          <div className="container closing-card">
            <div>
              <p className="eyebrow">Built on Maui · Works Everywhere</p>
              <h2>
                Stop managing twelve apps. <em>Run your whole business from one.</em>
              </h2>
              <p className="closing-sub">
                We sit down with you, audit every account and workflow, build your new website,
                train your custom visual models on real photos, and hand you a clean Mission Control
                your team can actually use on day one.
              </p>
            </div>
            <div className="closing-actions">
              <a
                href={`mailto:${contactEmail}?subject=Stay%20Automatic%20Walkthrough`}
                className="btn-primary"
              >
                Schedule a 20-minute walkthrough <span>→</span>
              </a>
              <div className="closing-direct">
                <a href="tel:8082507337">{contactPhone}</a>
                <span>·</span>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Stay Automatic</span>
          <span>Websites · Custom Models · Hermes Operations Stack</span>
        </div>
      </footer>
    </div>
  )
}

export default App
