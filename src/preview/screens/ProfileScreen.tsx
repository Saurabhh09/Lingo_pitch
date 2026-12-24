import { Bell, Target, User } from 'lucide-react'
import { displayInstituteName } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import styles from '../Preview.module.css'

const GOAL_OPTIONS = [5, 10, 15] as const

export function ProfileScreen() {
  const { state, stats, dispatch } = useStudio()
  const instituteName = displayInstituteName(state.brand.institute)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={styles.card} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'var(--pv-primary-fill)',
            color: 'var(--pv-primary-fill-ink)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <User size={24} aria-hidden="true" />
        </span>
        <div style={{ minWidth: 0 }}>
          <h3 className={styles.screenHeading} style={{ fontSize: '1.12rem' }}>
            Mira
          </h3>
          <div className={styles.screenSub}>{instituteName}</div>
          <div className={styles.screenSub} style={{ fontSize: '0.72rem', marginTop: 2 }}>
            Fictional sample learner · {stats.streakDays}-day streak
          </div>
        </div>
      </div>

      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Target size={16} color="var(--pv-primary-text)" aria-hidden="true" />
          <span style={{ fontWeight: 800, fontSize: '0.88rem' }}>Daily practice goal</span>
        </div>
        <div className={styles.chipRow}>
          {GOAL_OPTIONS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              className={`${styles.chip} ${state.profile.dailyGoalMinutes === minutes ? styles.chipActive : ''}`}
              aria-pressed={state.profile.dailyGoalMinutes === minutes}
              onClick={() => dispatch({ type: 'SET_DAILY_GOAL', minutes })}
            >
              {minutes} min / day
            </button>
          ))}
        </div>
      </div>

      <div className={styles.card} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bell size={16} color="var(--pv-primary-text)" aria-hidden="true" />
            <span style={{ fontWeight: 800, fontSize: '0.88rem' }}>
              Evening reminder
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.profile.reminderEnabled}
            onClick={() => dispatch({ type: 'TOGGLE_REMINDER' })}
            style={{
              minWidth: 52,
              minHeight: 30,
              borderRadius: 999,
              border: '1px solid var(--pv-border)',
              background: state.profile.reminderEnabled ? 'var(--pv-primary-fill)' : 'var(--pv-surface-soft)',
              padding: 3,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: state.profile.reminderEnabled ? 'flex-end' : 'flex-start',
            }}
            aria-label="Toggle simulated daily reminder"
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: state.profile.reminderEnabled ? 'var(--pv-primary-fill-ink)' : 'var(--pv-muted)',
              }}
            />
          </button>
        </div>
        <p className={styles.screenSub} style={{ fontSize: '0.74rem' }}>
          Simulated only — toggling this never requests browser notification
          permissions or schedules real alerts.
        </p>
      </div>
    </div>
  )
}
