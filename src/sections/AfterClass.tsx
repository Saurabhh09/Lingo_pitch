import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../components/BrandAtoms'
import { AFTER_CLASS_MOMENTS } from '../data/useCases'
import { displayInstituteName } from '../lib/formatting'
import { useStudio } from '../state/StudioProvider'
import styles from './AfterClass.module.css'

export function AfterClass({ onJumpToStudio }: { onJumpToStudio: () => void }) {
  const { state } = useStudio()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = AFTER_CLASS_MOMENTS[activeIndex] ?? AFTER_CLASS_MOMENTS[0]!

  return (
    <section id="after-class" className={`section ${styles.sectionWrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="What happens after class?"
          title="One evening in a learner’s routine."
          lead="Between live classes, practice time is scarce and teacher prep adds up. Here is how one short lesson keeps working after the call ends."
        />

        <div className={styles.layout}>
          <div className={styles.moments} role="tablist" aria-label="Evening learning moments">
            {AFTER_CLASS_MOMENTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`${styles.momentBtn} ${idx === activeIndex ? styles.momentBtnActive : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className={styles.momentMeta}>
                  {item.time} · {item.label}
                </span>
                <span className={styles.momentTitle}>{item.title}</span>
              </button>
            ))}
          </div>

          <div className={styles.stage} role="tabpanel">
            <span className="eyebrow">
              {active.time} · {active.label}
            </span>
            <h3>{active.title}</h3>
            <p className="lead" style={{ fontSize: '1.05rem' }}>
              {active.copy}
            </p>
            <div className={styles.sampleCard}>
              <span className={styles.sampleTag}>{active.cardTag}</span>
              <div className={styles.sampleTitle}>{active.cardTitle}</div>
              <p className={styles.sampleBody}>{active.cardBody}</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)', marginTop: 4 }}>
                Shown inside: <strong>{displayInstituteName(state.brand.institute)}</strong>
              </p>
            </div>
            <a
              href="#studio"
              className={styles.jumpLink}
              onClick={(event) => {
                event.preventDefault()
                onJumpToStudio()
              }}
            >
              <span>See it with your academy&apos;s name</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
