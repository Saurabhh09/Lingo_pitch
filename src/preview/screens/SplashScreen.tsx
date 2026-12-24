import { ArrowRight } from 'lucide-react'
import mascotUrl from '../../assets/mascot.webp'
import { displayInstituteName } from '../../lib/formatting'
import { useStudio } from '../../state/StudioProvider'
import { BrandBadge } from '../BrandBadge'
import styles from '../Preview.module.css'

export function SplashScreen() {
  const { state, dispatch } = useStudio()
  const instituteName = displayInstituteName(state.brand.institute)
  const appName = state.brand.appName.trim() || 'Your App'
  const tagline = state.brand.tagline.trim() || 'Speak a little every day.'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div className={styles.appBrandGroup}>
          <BrandBadge brand={state.brand} size={36} radius={10} />
          <div className={styles.appBrandText}>
            <span className={styles.appName}>{appName}</span>
            <span className={styles.academySub}>{instituteName}</span>
          </div>
        </div>
        <button
          type="button"
          className={styles.chip}
          onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'home' })}
        >
          Skip
        </button>
      </div>

      <div>
        <h3
          style={{
            fontSize: '1.55rem',
            lineHeight: 1.08,
            fontWeight: 800,
            color: 'var(--pv-ink)',
            letterSpacing: '-0.025em',
          }}
        >
          A little practice,{' '}
          <span style={{ color: 'var(--pv-primary-text)' }}>a brighter you.</span>
        </h3>
        <p className={styles.screenSub} style={{ marginTop: 8 }}>
          {tagline}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <span className={styles.mottoPill}>Small steps. Big possibilities.</span>
      </div>

      <div className={styles.splashMascotCard}>
        <img
          src={mascotUrl}
          alt="Lingo sprout mascot on a sunny path"
          className={styles.splashMascotImg}
        />
      </div>

      <button
        type="button"
        className={styles.actionBtn}
        onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'login' })}
      >
        <span>Get started</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>

      <p className={styles.screenSub} style={{ textAlign: 'center', fontSize: '0.72rem' }}>
        Sample welcome screen for {instituteName}
      </p>
    </div>
  )
}
