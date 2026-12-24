import {
  BookOpen,
  Gamepad2,
  Headphones,
  Home,
  User,
  Users,
} from 'lucide-react'
import type { ScreenId } from '../state/StudioProvider'
import styles from './Preview.module.css'

export interface NavEntry {
  id: 'home' | 'learn' | 'friends' | 'practice' | 'play' | 'profile'
  label: string
  screen: ScreenId
  icon: typeof Home
}

export const APP_NAV_ENTRIES: readonly NavEntry[] = [
  { id: 'home', label: 'Home', screen: 'home', icon: Home },
  { id: 'learn', label: 'Learn', screen: 'learn', icon: BookOpen },
  { id: 'friends', label: 'Friends', screen: 'play', icon: Users },
  { id: 'practice', label: 'Practice', screen: 'practice', icon: Headphones },
  { id: 'play', label: 'Play', screen: 'play', icon: Gamepad2 },
  { id: 'profile', label: 'Profile', screen: 'profile', icon: User },
] as const

export function BottomNav({
  activeScreen,
  gameMode,
  onNavigate,
}: {
  activeScreen: ScreenId
  gameMode: 'solo' | 'friends'
  onNavigate: (entry: NavEntry) => void
}) {
  return (
    <div className={styles.bottomNavWrap}>
      <nav className={styles.bottomNav} aria-label="Sample app navigation">
        {APP_NAV_ENTRIES.map((entry) => {
          const Icon = entry.icon
          const isFriends = entry.id === 'friends'
          const isActive =
            isFriends
              ? activeScreen === 'play' && gameMode === 'friends'
              : entry.id === 'play'
                ? activeScreen === 'play' && gameMode === 'solo'
                : activeScreen === entry.screen
          return (
            <button
              key={entry.id}
              type="button"
              className={`${styles.navTab} ${isActive ? styles.navTabActive : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(entry)}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{entry.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export function SidebarNav({
  activeScreen,
  gameMode,
  onNavigate,
}: {
  activeScreen: ScreenId
  gameMode: 'solo' | 'friends'
  onNavigate: (entry: NavEntry) => void
}) {
  return (
    <nav
      aria-label="Sample app desktop navigation"
      style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
    >
      {APP_NAV_ENTRIES.map((entry) => {
        const Icon = entry.icon
        const isFriends = entry.id === 'friends'
        const isActive =
          isFriends
            ? activeScreen === 'play' && gameMode === 'friends'
            : entry.id === 'play'
              ? activeScreen === 'play' && gameMode === 'solo'
              : activeScreen === entry.screen
        return (
          <button
            key={entry.id}
            type="button"
            className={`${styles.sideNavBtn} ${isActive ? styles.sideNavBtnActive : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onNavigate(entry)}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{entry.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
