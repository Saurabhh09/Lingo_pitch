import { Flame, Trophy, Zap } from 'lucide-react'
import { displayInstituteName, formatNumber } from '../lib/formatting'
import { useStudio, type ScreenId } from '../state/StudioProvider'
import { BrandBadge } from './BrandBadge'
import { DeviceShell } from './DeviceShell'
import { BottomNav, SidebarNav, type NavEntry } from './ScreenNav'
import { SplashScreen } from './screens/SplashScreen'
import { LoginScreen } from './screens/LoginScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LearnScreen } from './screens/LearnScreen'
import { PracticeScreen } from './screens/PracticeScreen'
import { PlayScreen } from './screens/PlayScreen'
import { ProgressScreen } from './screens/ProgressScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import styles from './Preview.module.css'

export function renderActiveScreen(screen: ScreenId) {
  switch (screen) {
    case 'splash':
      return <SplashScreen />
    case 'login':
      return <LoginScreen />
    case 'home':
      return <HomeScreen />
    case 'learn':
      return <LearnScreen />
    case 'practice':
      return <PracticeScreen />
    case 'play':
      return <PlayScreen />
    case 'progress':
      return <ProgressScreen />
    case 'profile':
      return <ProfileScreen />
  }
}

export function AppShell({
  overrideDevice,
}: {
  overrideDevice?: 'mobile' | 'desktop'
}) {
  const { state, stats, dispatch } = useStudio()
  const device = overrideDevice ?? state.device
  const instituteLabel = displayInstituteName(state.brand.institute)
  const appLabel = state.brand.appName.trim() || 'Your App'
  const showChrome = state.screen !== 'splash' && state.screen !== 'login'

  const handleNavigate = (entry: NavEntry) => {
    if (entry.id === 'friends') {
      dispatch({ type: 'SET_GAME_MODE', mode: 'friends' })
    } else if (entry.id === 'play') {
      dispatch({ type: 'SET_GAME_MODE', mode: 'solo' })
    }
    dispatch({ type: 'SET_SCREEN', screen: entry.screen })
  }

  const screenContent = renderActiveScreen(state.screen)

  if (device === 'desktop') {
    return (
      <DeviceShell brand={state.brand} device="desktop">
        <div className={styles.desktopGrid}>
          <aside className={styles.desktopSidebar}>
            <div className={styles.appBrandGroup}>
              <BrandBadge brand={state.brand} size={38} radius={10} />
              <div className={styles.appBrandText}>
                <span className={styles.appName} title={appLabel}>
                  {appLabel}
                </span>
                <span className={styles.academySub} title={instituteLabel}>
                  {instituteLabel}
                </span>
              </div>
            </div>
            <SidebarNav
              activeScreen={state.screen}
              gameMode={state.game.mode}
              onNavigate={handleNavigate}
            />
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button
                type="button"
                className={`${styles.sideNavBtn} ${state.screen === 'progress' ? styles.sideNavBtnActive : ''}`}
                onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
              >
                <Trophy size={18} aria-hidden="true" />
                <span>Progress</span>
              </button>
              <div
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--pv-muted)',
                  padding: '8px 10px',
                  borderRadius: 10,
                  background: 'var(--pv-surface-soft)',
                }}
              >
                Concept desktop layout · Sample data
              </div>
            </div>
          </aside>

          <div className={styles.desktopMain}>
            {showChrome && (
              <div className={styles.appHeader}>
                <span className={styles.academySub} title={state.brand.tagline}>
                  {state.brand.tagline || 'Speak a little every day.'}
                </span>
                <div className={styles.statPills}>
                  <button
                    type="button"
                    className={`${styles.statPill} ${styles.pillStreak}`}
                    onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
                    aria-label={`${stats.streakDays} day streak. View progress.`}
                  >
                    <Flame size={13} color="#D97B0E" aria-hidden="true" />
                    <span>{stats.streakDays}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.statPill} ${styles.pillXp}`}
                    onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
                    aria-label={`${formatNumber(stats.totalXp)} XP. View progress.`}
                  >
                    <Zap size={13} color="#287643" aria-hidden="true" />
                    <span>{formatNumber(stats.totalXp)}</span>
                  </button>
                </div>
              </div>
            )}
            <div className={styles.scrollArea} style={{ padding: 20 }}>
              {screenContent}
            </div>
          </div>

          <aside className={styles.desktopAside}>
            <span className={styles.eyebrowSmall}>Learner snapshot</span>
            <div className={styles.card}>
              <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Mira</div>
              <div className={styles.screenSub}>{instituteLabel}</div>
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>Total XP</span>
                  <strong className="tabular">{formatNumber(stats.totalXp)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>Words learned</span>
                  <strong className="tabular">{stats.wordsLearned}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>Lessons done</span>
                  <strong className="tabular">{stats.completedLessons}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>Streak</span>
                  <strong className="tabular">{stats.streakDays} days</strong>
                </div>
              </div>
              <button
                type="button"
                className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
                style={{ marginTop: 12, minHeight: 38, fontSize: '0.8rem' }}
                onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
              >
                Open progress
              </button>
            </div>
            <div className={styles.card}>
              <span className={styles.eyebrowSmall}>Daily goal</span>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: 4 }}>
                {state.profile.dailyGoalMinutes} min / day
              </div>
              <p className={styles.screenSub} style={{ marginTop: 4 }}>
                Reminder: {state.profile.reminderEnabled ? 'On (simulated)' : 'Off'}
              </p>
            </div>
          </aside>
        </div>
      </DeviceShell>
    )
  }

  return (
    <DeviceShell brand={state.brand} device="mobile">
      {showChrome && (
        <div className={styles.appHeader}>
          <div className={styles.appBrandGroup}>
            <BrandBadge brand={state.brand} size={32} radius={9} />
            <div className={styles.appBrandText}>
              <span className={styles.appName} title={appLabel}>
                {appLabel}
              </span>
              <span className={styles.academySub} title={instituteLabel}>
                {instituteLabel}
              </span>
            </div>
          </div>
          <div className={styles.statPills}>
            <button
              type="button"
              className={`${styles.statPill} ${styles.pillStreak}`}
              onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
              aria-label={`${stats.streakDays} day streak. View progress.`}
            >
              <Flame size={12} color="#D97B0E" aria-hidden="true" />
              <span>{stats.streakDays}</span>
            </button>
            <button
              type="button"
              className={`${styles.statPill} ${styles.pillXp}`}
              onClick={() => dispatch({ type: 'SET_SCREEN', screen: 'progress' })}
              aria-label={`${formatNumber(stats.totalXp)} XP. View progress.`}
            >
              <Zap size={12} color="#287643" aria-hidden="true" />
              <span>{formatNumber(stats.totalXp)}</span>
            </button>
          </div>
        </div>
      )}

      <div className={`${styles.scrollArea} ${showChrome ? styles.scrollAreaWithNav : ''}`}>
        {screenContent}
      </div>

      {showChrome && (
        <BottomNav
          activeScreen={state.screen}
          gameMode={state.game.mode}
          onNavigate={handleNavigate}
        />
      )}
    </DeviceShell>
  )
}
