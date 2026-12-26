import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  CheckCircle2,
  Flame,
  Gamepad2,
  PackageOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { BetaLink } from '../components/BetaLink'
import { MascotAvatar } from '../components/BrandAtoms'
import { ButtonLink } from '../components/Button'
import { BrandBadge } from '../preview/BrandBadge'
import { DeviceShell } from '../preview/DeviceShell'
import pvStyles from '../preview/Preview.module.css'
import { displayInstituteName } from '../lib/formatting'
import { useStudio } from '../state/StudioProvider'
import styles from './Hero.module.css'

const BEAT_COUNT = 6
const BEAT_MS = 2100

const BEAT_LABELS = [
  'Mira opens home',
  'Chooses Job interview',
  'Reads the question',
  'Right answer · +10 XP',
  'Classmate challenge',
  'Opens reward box',
] as const

export function Hero({
  onJumpToStudio,
  config = SITE_CONFIG,
}: {
  onJumpToStudio: () => void
  config?: SiteConfig
}) {
  const { state } = useStudio()
  const reduceMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const [beat, setBeat] = useState<number>(reduceMotion ? 3 : 0)
  const [isPlaying, setIsPlaying] = useState<boolean>(!reduceMotion)
  const [inView, setInView] = useState<boolean>(true)
  const [pageVisible, setPageVisible] = useState<boolean>(true)

  useEffect(() => {
    if (reduceMotion) {
      setIsPlaying(false)
    }
  }, [reduceMotion])

  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setInView(entry.isIntersecting)
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!isPlaying || !inView || !pageVisible || reduceMotion) return
    if (beat >= BEAT_COUNT - 1) {
      setIsPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setBeat((prev) => Math.min(prev + 1, BEAT_COUNT - 1))
    }, BEAT_MS)
    return () => window.clearTimeout(timer)
  }, [beat, isPlaying, inView, pageVisible, reduceMotion])

  const takeOver = (nextBeat: number) => {
    setIsPlaying(false)
    setBeat(nextBeat)
  }

  const replay = () => {
    setBeat(0)
    setIsPlaying(!reduceMotion)
  }

  const instituteName = displayInstituteName(state.brand.institute)
  const appName = state.brand.appName.trim() || 'Your App'
  const sampleXp = beat >= 3 ? '1,250' : '1,240'

  return (
    <section id="top" className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.copy}>
            <span className="eyebrow">For English training institutes</span>
            <h1>Your class ends. Their English practice keeps going.</h1>
            <p className="lead" style={{ maxWidth: 560 }}>
              Give your learners an English practice app with your academy&apos;s
              name, logo and colours. They can practise real conversations,
              challenge classmates and pick up where they left off.
            </p>
            <div className={styles.ctas}>
              <ButtonLink
                variant="primary"
                href="#studio"
                onClick={(event) => {
                  event.preventDefault()
                  onJumpToStudio()
                }}
              >
                Preview your own app
              </ButtonLink>
              <ButtonLink
                variant="secondary"
                className={styles.mobileBetaBtn}
                href={config.betaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Test beta app</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </ButtonLink>
              <BetaLink variant="secondary" config={config} />
            </div>
            <p className={styles.micro}>
              No sign-up needed for the preview. The separate beta may require an
              account.
            </p>
          </div>

          <div
            ref={stageRef}
            className={styles.stage}
            onFocusCapture={() => setIsPlaying(false)}
            onPointerDown={() => setIsPlaying(false)}
          >
            {/* Pale abstract lesson path drawn in SVG */}
            <svg
              className={styles.pathBackdrop}
              viewBox="0 0 540 620"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M28 530 C18 390, 490 420, 502 250 C512 110, 40 160, 58 46"
                stroke="#DDF7C6"
                strokeWidth="36"
                strokeLinecap="round"
              />
              <path
                d="M28 530 C18 390, 490 420, 502 250 C512 110, 40 160, 58 46"
                stroke="#69CE18"
                strokeWidth="3"
                strokeDasharray="8 12"
                strokeLinecap="round"
                opacity="0.45"
              />
              <circle cx="34" cy="496" r="10" fill="#69CE18" opacity="0.65" />
              <circle cx="502" cy="250" r="12" fill="#FFB54A" opacity="0.7" />
              <circle cx="58" cy="46" r="9" fill="#5137D5" opacity="0.42" />
            </svg>

            <div className={styles.phoneWrap}>
              <span className={styles.noteBadge}>
                <Sparkles size={13} color="#5137D5" aria-hidden="true" />
                <span>Interactive sample · Your logo goes here</span>
              </span>

              <DeviceShell brand={state.brand} device="mobile" compact>
                {/* Isolated Hero Demo Header */}
                <div className={pvStyles.appHeader}>
                  <div className={pvStyles.appBrandGroup}>
                    <BrandBadge brand={state.brand} size={32} radius={9} />
                    <div className={pvStyles.appBrandText}>
                      <span className={pvStyles.appName}>{appName}</span>
                      <span className={pvStyles.academySub}>{instituteName}</span>
                    </div>
                  </div>
                  <div className={pvStyles.statPills}>
                    <span className={`${pvStyles.statPill} ${pvStyles.pillStreak}`}>
                      <Flame size={12} color="#D97B0E" aria-hidden="true" />
                      <span>7</span>
                    </span>
                    <span className={`${pvStyles.statPill} ${pvStyles.pillXp}`}>
                      <Zap size={12} color="#287643" aria-hidden="true" />
                      <span>{sampleXp}</span>
                    </span>
                  </div>
                </div>

                <div className={pvStyles.scrollArea} style={{ justifyContent: 'space-between' }}>
                  <motion.div
                    key={beat}
                    initial={reduceMotion ? false : { opacity: 0.2, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                  >
                    {beat === 0 && (
                      <>
                        <div className={pvStyles.card} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                          <div>
                            <div className={pvStyles.screenSub}>Good evening, Mira!</div>
                            <div className={pvStyles.screenHeading} style={{ fontSize: '1.15rem', marginTop: 2 }}>
                              Ready to learn today?
                            </div>
                          </div>
                          <MascotAvatar size={56} />
                        </div>
                        <div className={pvStyles.heroBanner}>
                          <div>
                            <span className={pvStyles.eyebrowSmall}>After class · 8 pm</span>
                            <div style={{ fontWeight: 800, fontSize: '0.94rem', marginTop: 2 }}>
                              Your evening practice is ready
                            </div>
                            <div className={pvStyles.screenSub}>
                              Pick a real conversation in under a minute.
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          className={pvStyles.actionBtn}
                          onClick={() => takeOver(1)}
                        >
                          Open Job interview
                        </button>
                      </>
                    )}

                    {beat === 1 && (
                      <>
                        <div className={pvStyles.heroBanner}>
                          <div>
                            <span className={pvStyles.eyebrowSmall}>Practice Studio</span>
                            <div className={pvStyles.screenHeading} style={{ fontSize: '1.1rem', marginTop: 2 }}>
                              Choose a topic
                            </div>
                          </div>
                          <MascotAvatar size={46} />
                        </div>
                        <div className={pvStyles.chipRow}>
                          <span className={pvStyles.chip}>Old friends</span>
                          <span className={`${pvStyles.chip} ${pvStyles.chipActive}`}>
                            Job interview
                          </span>
                          <span className={pvStyles.chip}>Restaurant</span>
                          <span className={pvStyles.chip}>Travel</span>
                        </div>
                        <button
                          type="button"
                          className={pvStyles.actionBtn}
                          onClick={() => takeOver(2)}
                        >
                          Start sample question
                        </button>
                      </>
                    )}

                    {(beat === 2 || beat === 3) && (
                      <div className={pvStyles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <span className={pvStyles.eyebrowSmall}>Job interview · B1</span>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>
                          “Tell me about yourself.” Which opener gives relevant experience?
                        </div>
                        <div className={pvStyles.optionList}>
                          <div className={pvStyles.optionBtn}>
                            <span className={pvStyles.optionKey}>A</span>
                            <span>It&apos;s all in my CV.</span>
                          </div>
                          <div className={pvStyles.optionBtn}>
                            <span className={pvStyles.optionKey}>B</span>
                            <span>What time does this end?</span>
                          </div>
                          <div
                            className={`${pvStyles.optionBtn} ${beat === 3 ? pvStyles.optionSelectedCorrect : ''}`}
                          >
                            <span className={pvStyles.optionKey}>C</span>
                            <span>I spent two years helping customers resolve billing issues.</span>
                          </div>
                        </div>
                        {beat === 3 && (
                          <div className={`${pvStyles.feedbackBox} ${pvStyles.feedbackOk}`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span>+10 XP! Specific examples invite follow-up questions.</span>
                          </div>
                        )}
                      </div>
                    )}

                    {beat === 4 && (
                      <div className={pvStyles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <Gamepad2 size={18} color="var(--pv-primary-text)" aria-hidden="true" />
                          <span className={pvStyles.eyebrowSmall}>Friday class challenge</span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                          Friends room · Simulated standings
                        </div>
                        {[
                          { name: 'Mira', pts: '10 pts' },
                          { name: 'Kabir', pts: '8 pts' },
                          { name: 'Riya', pts: '6 pts' },
                        ].map((row, idx) => (
                          <div
                            key={row.name}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '9px 12px',
                              borderRadius: 12,
                              background: idx === 0 ? 'var(--pv-primary-soft)' : 'var(--pv-surface-soft)',
                              fontWeight: 700,
                              fontSize: '0.84rem',
                            }}
                          >
                            <span>{idx + 1}. {row.name}</span>
                            <span>{row.pts}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {beat === 5 && (
                      <div className={pvStyles.hackerCard} style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'center', padding: 18 }}>
                        <span style={{ fontSize: '0.7rem', color: '#66f2c2', fontWeight: 800 }}>
                          &gt; HACKER THEME PREVIEW
                        </span>
                        <PackageOpen size={36} color="#66f2c2" style={{ marginInline: 'auto' }} aria-hidden="true" />
                        <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                          Reward box unlocked!
                        </div>
                        <div style={{ fontSize: '0.84rem', color: '#b7f5de' }}>
                          +40 fictional credits · Play again with your class
                        </div>
                        <button
                          type="button"
                          className={pvStyles.actionBtn}
                          onClick={onJumpToStudio}
                        >
                          Customise with your name
                        </button>
                      </div>
                    )}
                  </motion.div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--pv-muted)', paddingTop: 8, borderTop: '1px solid var(--pv-border)' }}>
                    <span>Step {beat + 1} of {BEAT_COUNT}</span>
                    <span>{BEAT_LABELS[beat]}</span>
                  </div>
                </div>
              </DeviceShell>

              <div className={styles.demoControls} aria-label="Hero preview playback controls">
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause hero preview' : 'Play hero preview'}
                >
                  {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={replay}
                  aria-label="Replay hero preview"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>Replay</span>
                </button>
                <div style={{ display: 'flex', gap: 4 }} role="group" aria-label="Choose preview step">
                  {BEAT_LABELS.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      className={`${styles.stepDot} ${beat === idx ? styles.stepDotActive : ''}`}
                      onClick={() => takeOver(idx)}
                      aria-label={`Show step ${idx + 1}: ${label}`}
                      aria-pressed={beat === idx}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
