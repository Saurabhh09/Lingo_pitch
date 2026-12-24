import { ArrowRight, UserCheck } from 'lucide-react'
import { displayInstituteName } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import { BrandBadge } from '../BrandBadge'
import styles from '../Preview.module.css'

export function LoginScreen() {
  const { state, dispatch } = useStudio()
  const instituteName = displayInstituteName(state.brand.institute)
  const appName = state.brand.appName.trim() || 'Your App'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10 }}>
        <BrandBadge brand={state.brand} size={56} radius={16} />
        <span className={styles.eyebrowSmall}>{instituteName}</span>
        <h3 className={styles.screenHeading}>Welcome to {appName}</h3>
        <p className={styles.screenSub}>
          Preview how learners return to their daily practice. No password or sign-up
          is needed in this demo.
        </p>
      </div>

      <div className={styles.card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'var(--pv-primary-soft)',
              color: 'var(--pv-primary-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            M
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Mira</div>
            <div className={styles.screenSub}>Sample learner · {instituteName}</div>
          </div>
          <UserCheck size={18} style={{ marginLeft: 'auto', color: 'var(--pv-primary-text)' }} aria-hidden="true" />
        </div>
      </div>

      <button
        type="button"
        className={styles.actionBtn}
        onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'home' })}
      >
        <span>Continue as Mira</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
        onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'splash' })}
      >
        Back to welcome
      </button>
    </div>
  )
}
