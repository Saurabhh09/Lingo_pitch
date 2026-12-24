import {
  BookOpen,
  ChevronRight,
  Gamepad2,
  Headphones,
  Trophy,
} from 'lucide-react'
import { MascotAvatar } from '../../components/BrandAtoms'
import { INITIAL_LEARNER } from '../../data/scenarios'
import { displayInstituteName } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

export function HomeScreen() {
  const { state, stats, dispatch } = useStudio()
  const instituteName = displayInstituteName(state.brand.institute)
  const pct = Math.min(100, Math.round((stats.completedLessons / INITIAL_LEARNER.totalLessons) * 100))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={styles.card} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div className={styles.screenSub}>Good evening, Mira!</div>
          <h3 className={styles.screenHeading} style={{ marginTop: 2 }}>
            Ready to learn today?
          </h3>
          <div className={styles.screenSub} style={{ marginTop: 4, fontSize: '0.72rem' }}>
            {instituteName}
          </div>
        </div>
        <MascotAvatar size={62} />
      </div>

      <button
        type="button"
        className={`${styles.card} ${styles.cardButton}`}
        onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              background: 'var(--pv-primary-soft)',
              color: 'var(--pv-primary-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <BookOpen size={18} aria-hidden="true" />
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span className={styles.eyebrowSmall}>Your journey</span>
            <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>
              Everyday Conversations
            </div>
            <div className={styles.progressTrack} style={{ marginTop: 6 }}>
              <div className={styles.progressFill} style={{ width: `${pct}%` }} />
            </div>
            <div className={styles.screenSub} style={{ marginTop: 4, fontSize: '0.72rem' }}>
              {stats.completedLessons} / {INITIAL_LEARNER.totalLessons} lessons · {pct}%
            </div>
          </div>
          <ChevronRight size={18} color="var(--pv-muted)" aria-hidden="true" />
        </div>
      </button>

      <div className={styles.metricGrid2}>
        <button
          type="button"
          className={styles.metricTile}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
        >
          <BookOpen size={18} color="var(--pv-primary-text)" aria-hidden="true" />
          <span className={styles.metricValue}>{stats.wordsLearned}</span>
          <span className={styles.metricLabel}>Words learned</span>
        </button>

        <button
          type="button"
          className={styles.metricTile}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
        >
          <Trophy size={18} color="#C67414" aria-hidden="true" />
          <span className={styles.metricValue}>{stats.gamesWon}</span>
          <span className={styles.metricLabel}>Games won</span>
        </button>
      </div>

      <div className={styles.quickRow}>
        <button
          type="button"
          className={styles.actionBtn}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'learn' })}
        >
          <BookOpen size={16} aria-hidden="true" />
          <span>Continue learning</span>
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'practice' })}
        >
          <Headphones size={16} aria-hidden="true" />
          <span>Practise a topic</span>
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
          onClick={() => {
            dispatch({ type: 'SET_GAME_MODE', mode: 'friends' })
            dispatch({ type: 'SET_SCREEN', screen: 'play' })
          }}
        >
          <Gamepad2 size={16} aria-hidden="true" />
          <span>Challenge a friend</span>
        </button>
      </div>
    </div>
  )
}
