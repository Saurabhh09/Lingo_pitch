import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { SproutMark } from './BrandAtoms'
import { Button, ButtonLink } from './Button'
import { Dialog } from './Dialog'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { href: '#after-class', id: 'after-class', label: 'How it works' },
  { href: '#studio', id: 'studio', label: 'App preview' },
  { href: '#practice', id: 'practice', label: 'Try a lesson' },
  { href: '#plans', id: 'plans', label: 'Plans' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
] as const

export function Header({ onJumpToStudio }: { onJumpToStudio: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const allSections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    if (allSections.length === 0 || typeof IntersectionObserver === 'undefined') return
    const navIds = new Set<string>(NAV_ITEMS.map((item) => item.id))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const nextId = visible[0]?.target.id ?? ''
        if (nextId) {
          setActiveId(navIds.has(nextId) ? nextId : '')
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] },
    )

    allSections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label="Lingo by Niksau Studio, back to top">
          <SproutMark size={30} />
          <span className={styles.wordmark}>
            <span className={styles.product}>Lingo</span>
            <span className={styles.studio}>by Niksau Studio</span>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`${styles.navLink} ${activeId === item.id ? styles.navLinkActive : ''}`}
              aria-current={activeId === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <ButtonLink
            variant="primary"
            compact
            href="#studio"
            onClick={(event) => {
              event.preventDefault()
              onJumpToStudio()
            }}
          >
            Preview your app
          </ButtonLink>
          <ButtonLink
            variant="secondary"
            compact
            href={SITE_CONFIG.betaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Test beta app</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </ButtonLink>
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Navigate"
        subtitle="Lingo for Institutes by Niksau Studio"
      >
        <div className={styles.mobileNav}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`${styles.mobileLink} ${activeId === item.id ? styles.mobileLinkActive : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Button
              variant="primary"
              full
              onClick={() => {
                setMenuOpen(false)
                onJumpToStudio()
              }}
            >
              Preview your app
            </Button>
            <ButtonLink
              variant="secondary"
              full
              href={SITE_CONFIG.betaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span>Test beta app</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Dialog>
    </header>
  )
}
