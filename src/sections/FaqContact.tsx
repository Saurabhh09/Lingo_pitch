import { ChevronDown } from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { FAQ_ITEMS } from '../data/faq'
import { getEnquiryCtaLabel } from '../lib/enquiry'
import { MascotAvatar, SectionHeading } from '../components/BrandAtoms'
import { Button, ButtonLink } from '../components/Button'
import { useStudio } from '../state/StudioProvider'
import styles from './FaqContact.module.css'

export function FaqSection({ config = SITE_CONFIG }: { config?: SiteConfig }) {
  return (
    <section id="faq" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="Straight answers before you enquire."
        />

        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => {
            const answerText = item.dynamicBeta
              ? config.betaEnabled
                ? 'You can explore the local sample lessons and classroom game right here without signing up. To open the separate working beta, use “Try the live beta ↗” in the hero, beta section or footer.'
                : 'You can explore the local sample lessons and classroom game right here without signing up. Use “Request beta access” or “Try a sample now”.'
              : item.answer
            return (
              <details key={item.id} className={styles.item}>
                <summary className={styles.summary}>
                  <span>{item.question}</span>
                  <ChevronDown size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
                </summary>
                <p className={styles.answer}>
                  {answerText}
                  {item.addOnsLink && (
                    <>
                      {' '}
                      <a href="#add-ons" style={{ fontWeight: 700 }}>
                        Explore optional add-ons →
                      </a>
                    </>
                  )}
                </p>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactSection({
  onJumpToStudio,
  config = SITE_CONFIG,
}: {
  onJumpToStudio: () => void
  config?: SiteConfig
}) {
  const { state, dispatch } = useStudio()
  const heading =
    state.brand.instituteEdited && state.brand.institute.trim()
      ? `See your next lesson in ${state.brand.institute.trim()}’s app.`
      : 'See your next lesson in your academy’s app.'

  return (
    <section id="contact" className="section" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className={styles.contactCard}>
          <MascotAvatar size={68} />
          <h2>{heading}</h2>
          <p className="lead" style={{ maxWidth: 560 }}>
            Tell us what you teach and we&apos;ll discuss how Lingo could fit your
            classes.
          </p>
          <div className={styles.ctaRow}>
            <Button
              variant="primary"
              onClick={() => dispatch({ type: 'OPEN_ENQUIRY', intent: 'general' })}
            >
              {getEnquiryCtaLabel({
                whatsappConfigured: config.whatsappConfigured,
              })}
            </Button>
            <ButtonLink
              variant="secondary"
              href="#studio"
              onClick={(event) => {
                event.preventDefault()
                onJumpToStudio()
              }}
            >
              Edit my preview
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
