import { Headphones, Mic, Sparkles, Volume2 } from 'lucide-react'
import { MascotAvatar } from '../../components/BrandAtoms'
import { PRACTICE_SCENARIOS } from '../../data/scenarios'
import { interpolateSampleNames } from '../../lib/scenarioMatch'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

export function PracticeScreen() {
  const { state, dispatch } = useStudio()
  const activeScenario =
    PRACTICE_SCENARIOS.find((s) => s.id === state.scenarioId) ?? PRACTICE_SCENARIOS[0]!
  const quiz = state.quizByScenario[activeScenario.id] ?? {
    selectedOption: null,
    status: 'idle' as const,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={styles.heroBanner}>
        <div style={{ minWidth: 0 }}>
          <span className={styles.eyebrowSmall}>Practice Studio</span>
          <h3 className={styles.screenHeading} style={{ fontSize: '1.12rem', marginTop: 2 }}>
            Listen, Speak & Converse
          </h3>
          <div className={styles.chipRow} style={{ marginTop: 8 }}>
            <span className={styles.chip} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Headphones size={11} aria-hidden="true" /> Listening
            </span>
            <span className={styles.chip} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Mic size={11} aria-hidden="true" /> Speaking
            </span>
            <span className={styles.chip} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Volume2 size={11} aria-hidden="true" /> Pronunciation
            </span>
            <span className={styles.chip} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Sparkles size={11} aria-hidden="true" /> AI Topics
            </span>
          </div>
        </div>
        <MascotAvatar size={48} />
      </div>

      <p className={styles.screenSub} style={{ fontSize: '0.72rem' }}>
        Informative mode examples — no microphone permissions requested. Custom-topic AI practice: Professional and above.
      </p>

      <div className={styles.chipRow} role="group" aria-label="Sample practice topics">
        {PRACTICE_SCENARIOS.map((sc) => {
          const isCurrent = sc.id === activeScenario.id
          const done = state.awardedScenarioIds.includes(sc.id)
          return (
            <button
              key={sc.id}
              type="button"
              className={`${styles.chip} ${isCurrent ? styles.chipActive : ''}`}
              aria-pressed={isCurrent}
              onClick={() => dispatch({ type: 'SELECT_SCENARIO', scenarioId: sc.id })}
            >
              {sc.topicLabel}
              {done ? ' ✓' : ''}
            </button>
          )
        })}
      </div>

      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span className={styles.eyebrowSmall}>{activeScenario.topicLabel}</span>
          <span className={styles.chip} style={{ minHeight: 24, fontSize: '0.68rem' }}>
            {activeScenario.level}
          </span>
        </div>
        <p className={styles.screenSub}>
          {interpolateSampleNames(
            activeScenario.situation,
            state.sampleLearnerName,
            state.samplePartnerName,
          )}
        </p>
        <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
          {activeScenario.question}
        </div>
        <div className={styles.optionList}>
          {activeScenario.options.map((opt) => {
            const label = interpolateSampleNames(
              opt.text,
              state.sampleLearnerName,
              state.samplePartnerName,
            )
            const selected = quiz.selectedOption === opt.key
            const cls =
              selected && quiz.status === 'correct'
                ? styles.optionSelectedCorrect
                : selected && quiz.status === 'wrong'
                  ? styles.optionSelectedWrong
                  : ''
            return (
              <button
                key={opt.key}
                type="button"
                disabled={quiz.status === 'correct'}
                className={`${styles.optionBtn} ${cls}`}
                onClick={() =>
                  dispatch({
                    type: 'ANSWER_SCENARIO',
                    scenarioId: activeScenario.id,
                    option: opt.key,
                  })
                }
              >
                <span className={styles.optionKey}>{opt.key}</span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {quiz.status === 'wrong' && (
            <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
              Hint: {activeScenario.hint}{' '}
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'RETRY_SCENARIO', scenarioId: activeScenario.id })
                }
                style={{
                  background: 'none',
                  border: 0,
                  padding: 0,
                  fontWeight: 800,
                  color: 'inherit',
                  textDecoration: 'underline',
                }}
              >
                Try again
              </button>
            </div>
          )}
          {quiz.status === 'correct' && (
            <div className={`${styles.feedbackBox} ${styles.feedbackOk}`}>
              {activeScenario.feedback} (+10 XP counted once.)
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
