import { CheckCircle2, Lock, RotateCw, Star } from 'lucide-react'
import { MascotAvatar } from '../../components/BrandAtoms'
import { VOCAB_LESSON } from '../../data/scenarios'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

export function LearnScreen() {
  const { state, dispatch } = useStudio()
  const { vocab } = state

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={styles.heroBanner}>
        <div style={{ minWidth: 0 }}>
          <span className={styles.eyebrowSmall}>Keep going</span>
          <h3 className={styles.screenHeading} style={{ fontSize: '1.12rem', marginTop: 2 }}>
            Continue your English journey
          </h3>
          <p className={styles.screenSub} style={{ marginTop: 4 }}>
            {VOCAB_LESSON.level} · {VOCAB_LESSON.unitTitle}
          </p>
        </div>
        <MascotAvatar size={52} />
      </div>

      {/* Section path */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div className={styles.pathItem}>
          <div className={styles.pathRail}>
            <span className={styles.pathNode}>
              {vocab.completed ? <CheckCircle2 size={18} aria-hidden="true" /> : <Star size={18} aria-hidden="true" />}
            </span>
            <span className={styles.pathDash} />
          </div>
          <div>
            <span className={styles.eyebrowSmall}>Unit 1 · Active</span>
            <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
              Polite Scheduling
            </div>
            <div className={styles.screenSub}>
              {vocab.completed ? '1 / 1 sample lesson complete' : '0 / 1 sample lesson complete'}
            </div>
          </div>
        </div>

        <div className={styles.pathItem}>
          <div className={styles.pathRail}>
            <span className={`${styles.pathNode} ${styles.pathNodeLocked}`}>
              <Lock size={15} aria-hidden="true" />
            </span>
          </div>
          <div>
            <span className={styles.screenSub}>Unit 2 · Next up</span>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--pv-muted)' }}>
              Client Follow-ups
            </div>
          </div>
        </div>
      </div>

      {/* Flippable vocabulary card */}
      <button
        type="button"
        className={`${styles.card} ${styles.cardButton}`}
        onClick={() => dispatch({ type: 'TOGGLE_VOCAB_CARD' })}
        aria-pressed={vocab.cardFlipped}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span className={styles.eyebrowSmall}>
            {vocab.cardFlipped ? 'Meaning' : 'Vocabulary card · Tap to flip'}
          </span>
          <RotateCw size={14} color="var(--pv-primary-text)" aria-hidden="true" />
        </div>
        {vocab.cardFlipped ? (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
              {VOCAB_LESSON.meaning}
            </div>
            <p className={styles.screenSub} style={{ marginTop: 4 }}>
              Example: “{VOCAB_LESSON.exampleSentence}”
            </p>
          </div>
        ) : (
          <div style={{ marginTop: 8 }}>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>
              {VOCAB_LESSON.word}
            </div>
            <div className={styles.screenSub}>
              /{VOCAB_LESSON.pronunciation}/ · {VOCAB_LESSON.partOfSpeech}
            </div>
          </div>
        )}
      </button>

      {/* Sample lesson question */}
      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className={styles.eyebrowSmall}>Quick check · +10 XP · +1 word</span>
        <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>
          {VOCAB_LESSON.question}
        </div>
        <div className={styles.optionList}>
          {VOCAB_LESSON.options.map((opt) => {
            const selected = vocab.selectedOption === opt.key
            const cls =
              selected && vocab.status === 'correct'
                ? styles.optionSelectedCorrect
                : selected && vocab.status === 'wrong'
                  ? styles.optionSelectedWrong
                  : ''
            return (
              <button
                key={opt.key}
                type="button"
                disabled={vocab.completed}
                className={`${styles.optionBtn} ${cls}`}
                onClick={() => dispatch({ type: 'ANSWER_VOCAB', option: opt.key })}
              >
                <span className={styles.optionKey}>{opt.key}</span>
                <span>{opt.text}</span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {vocab.status === 'wrong' && (
            <div className={`${styles.feedbackBox} ${styles.feedbackWarn}`}>
              Hint: {VOCAB_LESSON.hint}{' '}
              <button
                type="button"
                onClick={() => dispatch({ type: 'RETRY_VOCAB' })}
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
          {vocab.status === 'correct' && (
            <div className={`${styles.feedbackBox} ${styles.feedbackOk}`}>
              {VOCAB_LESSON.feedback} Lesson and word counted once (+10 XP).
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
