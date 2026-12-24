import { Award, BookOpen, CheckCircle2, Flame, Zap } from 'lucide-react'
import { MascotAvatar } from '../../components/BrandAtoms'
import { INITIAL_LEARNER } from '../../data/scenarios'
import { formatNumber } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

export function ProgressScreen() {
  const { stats, dispatch } = useStudio()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6 }}>
        <MascotAvatar size={64} />
        <span className={styles.eyebrowSmall}>Your learning progress</span>
        <h3 className={styles.screenHeading}>{stats.streakDays} Day Streak!</h3>
        <p className={styles.screenSub}>
          {stats.xpGained > 0
            ? `You gained +${stats.xpGained} XP in this visit (from ${formatNumber(INITIAL_LEARNER.xp)} to ${formatNumber(stats.totalXp)}).`
            : 'Complete a practice scenario or lesson to see totals update live.'}
        </p>
      </div>

      <div className={styles.metricGrid2}>
        <div className={styles.card} style={{ borderColor: '#f3c478', textAlign: 'center' }}>
          <Flame size={18} color="#D97B0E" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <div className={styles.metricValue}>{stats.streakDays}</div>
          <div className={styles.metricLabel}>Day streak</div>
        </div>
        <div className={styles.card} style={{ borderColor: '#8dd667', textAlign: 'center' }}>
          <Zap size={18} color="#287643" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <div className={styles.metricValue}>{formatNumber(stats.totalXp)}</div>
          <div className={styles.metricLabel}>
            Total XP {stats.xpGained > 0 ? `(+${stats.xpGained})` : ''}
          </div>
        </div>
        <div className={styles.card} style={{ borderColor: '#90c8f6', textAlign: 'center' }}>
          <BookOpen size={18} color="#1B6FB8" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <div className={styles.metricValue}>{stats.wordsLearned}</div>
          <div className={styles.metricLabel}>
            Words {stats.wordsGained > 0 ? `(+${stats.wordsGained})` : ''}
          </div>
        </div>
        <div className={styles.card} style={{ borderColor: '#e7cf75', textAlign: 'center' }}>
          <CheckCircle2 size={18} color="#9E7400" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <div className={styles.metricValue}>
            {stats.completedLessons} / {INITIAL_LEARNER.totalLessons}
          </div>
          <div className={styles.metricLabel}>Lessons done</div>
        </div>
      </div>

      <div className={styles.heroBanner} style={{ alignItems: 'flex-start' }}>
        <Award size={26} color="var(--pv-primary-text)" style={{ flexShrink: 0 }} aria-hidden="true" />
        <div>
          <span className={styles.eyebrowSmall}>Latest achievement</span>
          <div style={{ fontWeight: 800, fontSize: '0.92rem', marginTop: 2 }}>
            First Flame
          </div>
          <div className={styles.screenSub}>
            Maintain a 3-day streak. Sample milestone badge.
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
        onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'home' })}
      >
        Back home
      </button>
    </div>
  )
}
