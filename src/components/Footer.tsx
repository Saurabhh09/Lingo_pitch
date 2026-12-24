import { SproutMark } from './BrandAtoms'
import { BetaLink } from './BetaLink'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import styles from './Footer.module.css'

export function Footer({ config = SITE_CONFIG }: { config?: SiteConfig }) {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <a href="#top" className={styles.brandRow}>
              <SproutMark size={26} />
              <span>Lingo · by Niksau Studio</span>
            </a>
            <p className={styles.note}>
              Local preview notice: any academy name, logo, colour choice, typed
              topic, quiz answer or game round stays inside your browser tab for
              this visit. No student records are stored.
            </p>
          </div>

          <nav className={styles.links} aria-label="Footer navigation">
            <a className={styles.link} href="#after-class">
              How it works
            </a>
            <a className={styles.link} href="#studio">
              App preview
            </a>
            <a className={styles.link} href="#practice">
              Try a lesson
            </a>
            <a className={styles.link} href="#game">
              Class game
            </a>
            <a className={styles.link} href="#plans">
              Plans
            </a>
            <a className={styles.link} href="#faq">
              FAQ
            </a>
            <BetaLink variant="ghost" compact config={config} />
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Niksau Studio. Lingo for Institutes.</span>
          <span>Sample learner data shown across interactive previews.</span>
        </div>
      </div>
    </footer>
  )
}
