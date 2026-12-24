import { ArrowRight } from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { BetaLink } from '../components/BetaLink'
import { SectionHeading } from '../components/BrandAtoms'
import { ButtonLink } from '../components/Button'
import styles from './LiveBeta.module.css'

export function LiveBeta({
  onJumpToStudio,
  config = SITE_CONFIG,
}: {
  onJumpToStudio: () => void
  config?: SiteConfig
}) {
  return (
    <section id="beta" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="The real product"
          title={
            config.betaEnabled
              ? 'Try the working beta.'
              : 'Request access to the working beta.'
          }
          lead="Explore lessons, practise a topic or start a game in Lingo. This is the current Lingo experience. Your institute's branding appears here in the concept preview and is applied to your own edition during setup."
        />

        <div className={styles.card}>
          <div>
            <h3>How to explore it</h3>
            <div className={styles.steps} aria-label="Suggested beta steps">
              <span className={styles.stepPill}>1. Open Practice</span>
              <ArrowRight size={16} color="#55546B" aria-hidden="true" />
              <span className={styles.stepPill}>2. Choose a topic</span>
              <ArrowRight size={16} color="#55546B" aria-hidden="true" />
              <span className={styles.stepPill}>3. Try a round</span>
            </div>

            <div className={styles.actions}>
              <BetaLink variant="primary" config={config} />
              <ButtonLink variant="secondary" href="#practice">
                Try a sample now
              </ButtonLink>
              <ButtonLink
                variant="ghost"
                href="#studio"
                onClick={(event) => {
                  event.preventDefault()
                  onJumpToStudio()
                }}
              >
                Back to my branded preview
              </ButtonLink>
            </div>
          </div>

          <div className={styles.noticeBox}>
            <strong style={{ fontSize: '0.96rem' }}>Current beta status</strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>
              The web and Android versions have been tested by the developer. iPhone
              testing is pending. The beta may have occasional delays or bugs and may
              require an account.
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-muted)' }}>
              {config.betaEnabled
                ? 'Public beta links open the separate Lingo app in a new tab.'
                : 'Direct public beta access is currently request-only. Use Request access to the working beta or Try a sample now.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
