import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw, Zap } from 'lucide-react'
import { PRACTICE_SCENARIOS, VOCAB_LESSON } from '../data/scenarios'
import { formatNumber } from '../lib/formatting'
import { interpolateSampleNames, matchScenarioByTopic } from '../lib/scenarioMatch'
import { SectionHeading } from '../components/BrandAtoms'
import { Button, ButtonLink } from '../components/Button'
import { useStudio } from '../state/StudioProvider'
import styles from './TryPractice.module.css'

const BURST_OFFSETS = [
  { x: '-28px', y: '-18px', color: '#69CE18' },
  { x: '26px', y: '-22px', color: '#FFB54A' },
  { x: '-20px', y: '18px', color: '#5137D5' },
  { x: '30px', y: '12px', color: '#69CE18' },
] as const

export function TryPractice() {
  const { state, stats, dispatch } = useStudio()
  const inputId = useId()
  const learnerId = useId()
  const partnerId = useId()
  const [topicQuery, setTopicQuery] = useState('')
  const [topicNotice, setTopicNotice] = useState<string | null>(null)
  const [burstKey, setBurstKey] = useState(0)

  const activeScenario =
    PRACTICE_SCENARIOS.find((s) => s.id === state.scenarioId) ?? PRACTICE_SCENARIOS[0]!
  const quiz = state.quizByScenario[activeScenario.id] ?? {
    selectedOption: null,
    status: 'idle' as const,
  }
  const progressPct = Math.round(
    (stats.scenariosCompleted / stats.totalScenarios) * 100,
  )

  const handleTopicSubmit = (event: FormEvent) => {
    event.preventDefault()
    const result = matchScenarioByTopic(topicQuery)
    setTopicNotice(result.message)
    if (result.matched && result.scenario) {
      dispatch({ type: 'SELECT_SCENARIO', scenarioId: result.scenario.id })
    }
  }

  const handleNextTopic = () => {
    const idx = PRACTICE_SCENARIOS.findIndex((s) => s.id === activeScenario.id)
    const next = PRACTICE_SCENARIOS[(idx + 1) % PRACTICE_SCENARIOS.length]!
    dispatch({ type: 'SELECT_SCENARIO', scenarioId: next.id })
    setTopicNotice(null)
  }

  const handleAnswer = (optKey: 'A' | 'B' | 'C') => {
    const wasCorrect = quiz.status === 'correct'
    dispatch({
      type: 'ANSWER_SCENARIO',
      scenarioId: activeScenario.id,
      option: optKey,
    })
    if (!wasCorrect && optKey === activeScenario.correctOption) {
      setBurstKey((prev) => prev + 1)
    }
  }

  return (
    <section id="practice" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Try a lesson in under a minute"
          title="Turn today's lesson into tonight's practice."
          lead="Use the same local quiz engine that powers the app preview above. No sign-up, no network call and nothing typed here leaves your browser."
          badge={
            <span className={styles.preparedBadge}>
              Prepared examples · custom-topic AI practice: Professional and above
            </span>
          }
        />

        <div className={styles.layout}>
          <div className={styles.controls}>
            <form onSubmit={handleTopicSubmit}>
              <label htmlFor={inputId} className={styles.label}>
                What would you like to practise?
              </label>
              <div className={styles.searchRow}>
                <input
                  id={inputId}
                  type="text"
                  className={styles.input}
                  value={topicQuery}
                  onChange={(e) => setTopicQuery(e.target.value)}
                  placeholder="Try: job interview, airport, vegetarian meal"
                />
                <Button type="submit" variant="primary">
                  Try a sample
                </Button>
              </div>
            </form>

            {topicNotice && (
              <div className={styles.notice} role="status">
                <p>{topicNotice}</p>
                <button
                  type="button"
                  onClick={() => {
                    setTopicQuery('')
                    setTopicNotice(null)
                  }}
                  style={{
                    marginTop: 6,
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'inherit',
                    fontWeight: 800,
                    textDecoration: 'underline',
                  }}
                >
                  Reset to suggested chips
                </button>
              </div>
            )}

            <div>
              <span className={styles.label}>Six prepared topics</span>
              <div className={styles.chipGrid} role="group" aria-label="Prepared practice topics">
                {PRACTICE_SCENARIOS.map((sc) => {
                  const isCurrent = sc.id === activeScenario.id
                  const isDone = state.awardedScenarioIds.includes(sc.id)
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      className={`${styles.chip} ${isCurrent ? styles.chipActive : ''} ${isDone ? styles.chipDone : ''}`}
                      aria-pressed={isCurrent}
                      onClick={() => {
                        dispatch({ type: 'SELECT_SCENARIO', scenarioId: sc.id })
                        setTopicNotice(null)
                      }}
                    >
                      {sc.chipLabel}
                      {isDone ? ' ✓' : ''}
                    </button>
                  )
                })}
              </div>
            </div>

            {activeScenario.usesSampleNames && (
              <div className={styles.namePair}>
                <div>
                  <label htmlFor={learnerId} className={styles.label} style={{ fontSize: '0.8rem' }}>
                    Sample name 1
                  </label>
                  <input
                    id={learnerId}
                    type="text"
                    maxLength={24}
                    className={styles.input}
                    style={{ minHeight: 42, fontSize: '0.9rem' }}
                    value={state.sampleLearnerName}
                    onChange={(e) =>
                      dispatch({ type: 'SET_SAMPLE_NAMES', learner: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label htmlFor={partnerId} className={styles.label} style={{ fontSize: '0.8rem' }}>
                    Sample name 2
                  </label>
                  <input
                    id={partnerId}
                    type="text"
                    maxLength={24}
                    className={styles.input}
                    style={{ minHeight: 42, fontSize: '0.9rem' }}
                    value={state.samplePartnerName}
                    onChange={(e) =>
                      dispatch({ type: 'SET_SAMPLE_NAMES', partner: e.target.value })
                    }
                  />
                </div>
                <p style={{ gridColumn: '1 / -1', fontSize: '0.78rem', color: 'var(--color-muted)' }}>
                  Use made-up names only. Nothing typed here is sent anywhere.
                </p>
              </div>
            )}
          </div>

          <div>
            <div className={styles.quizCard}>
              <div className={styles.quizTop}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="eyebrow">{activeScenario.topicLabel}</span>
                  <span className={styles.levelBadge}>{activeScenario.level}</span>
                </div>
                <span className="xp-burst" style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--color-sprout-ink)' }}>
                  <Zap size={16} aria-hidden="true" style={{ marginRight: 4 }} />
                  <span className="tabular">{formatNumber(stats.totalXp)} XP</span>
                  {burstKey > 0 &&
                    BURST_OFFSETS.map((dot, idx) => (
                      <span
                        key={`${burstKey}-${idx}`}
                        className="xp-burst-dot"
                        style={
                          {
                            background: dot.color,
                            '--bx': dot.x,
                            '--by': dot.y,
                          } as React.CSSProperties
                        }
                        aria-hidden="true"
                      />
                    ))}
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-muted)', marginBottom: 6 }}>
                  <span>
                    {stats.scenariosCompleted} of {stats.totalScenarios} prepared topics
                    completed
                  </span>
                  <span className="tabular">{progressPct}%</span>
                </div>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div>
                <p style={{ color: 'var(--color-muted)', fontSize: '0.96rem', marginBottom: 6 }}>
                  {interpolateSampleNames(
                    activeScenario.situation,
                    state.sampleLearnerName,
                    state.samplePartnerName,
                  )}
                </p>
                <h3>{activeScenario.question}</h3>
              </div>

              <div className={styles.optionList}>
                {activeScenario.options.map((opt) => {
                  const text = interpolateSampleNames(
                    opt.text,
                    state.sampleLearnerName,
                    state.samplePartnerName,
                  )
                  const isSelected = quiz.selectedOption === opt.key
                  const cls =
                    isSelected && quiz.status === 'correct'
                      ? styles.correct
                      : isSelected && quiz.status === 'wrong'
                        ? styles.wrong
                        : ''
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={quiz.status === 'correct'}
                      className={`${styles.optionBtn} ${cls}`}
                      onClick={() => handleAnswer(opt.key)}
                    >
                      <span className={styles.optionKey}>{opt.key}</span>
                      <span>{text}</span>
                      {isSelected && quiz.status === 'correct' && (
                        <CheckCircle2 size={18} style={{ marginLeft: 'auto', flexShrink: 0 }} aria-hidden="true" />
                      )}
                    </button>
                  )
                })}
              </div>

              <div aria-live="polite">
                {quiz.status === 'wrong' && (
                  <div className={`${styles.feedback} ${styles.feedbackWarn}`}>
                    <p>Hint: {activeScenario.hint}</p>
                    <Button
                      variant="secondary"
                      compact
                      style={{ marginTop: 10 }}
                      onClick={() =>
                        dispatch({
                          type: 'RETRY_SCENARIO',
                          scenarioId: activeScenario.id,
                        })
                      }
                    >
                      <RotateCcw size={15} aria-hidden="true" />
                      <span>Try again</span>
                    </Button>
                  </div>
                )}
                {quiz.status === 'correct' && (
                  <div className={`${styles.feedback} ${styles.feedbackOk}`}>
                    <p>
                      {activeScenario.feedback} <strong>+10 XP</strong> added to
                      Mira&apos;s sample total (counted once per topic).
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
                      <Button variant="primary" compact onClick={handleNextTopic}>
                        <span>Try another topic</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Button>
                      <ButtonLink variant="secondary" compact href="#game">
                        Use this with a class
                      </ButtonLink>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className={styles.vocabRow}>
              <div>
                <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                  Bonus vocabulary lesson: &ldquo;{VOCAB_LESSON.word}&rdquo;
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--color-muted)' }}>
                  {state.vocab.completed
                    ? 'Completed inside the Learn screen (+1 lesson, +1 word).'
                    : 'Open Learn inside the app preview to flip the card and count one lesson.'}
                </span>
              </div>
              <ButtonLink
                variant="secondary"
                compact
                href="#studio"
                onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'learn' })}
              >
                Open Learn screen
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
