import { PROCESS_STEPS } from '../data/faq'
import { SectionHeading } from '../components/BrandAtoms'
import styles from './Process.module.css'

export function Process() {
  return (
    <section id="process" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="How setup works"
          title="Six clear steps before launch."
          lead="Explore → Discuss needs → Approve written scope → Confirm with 50% advance → Customise and test → Review, settle balance and launch."
        />

        <ol className={styles.stepsGrid} style={{ listStyle: 'none', padding: 0 }}>
          {PROCESS_STEPS.map((item) => (
            <li key={item.step} className={styles.stepCard}>
              <span className={styles.num}>STEP {item.step}</span>
              <h3>{item.title}</h3>
              <p style={{ color: 'var(--color-muted)', fontSize: '0.93rem' }}>
                {item.detail}
              </p>
            </li>
          ))}
        </ol>

        <p className={styles.scopeNote}>
          We confirm deliverables, revisions, bug-fix window, ongoing costs,
          optional maintenance, timeline, licence, cancellation and refund terms in
          writing before your 50% advance. The balance is due after review and
          before launch. Domain configuration is included, though domain and
          ongoing provider charges are separate.
        </p>
      </div>
    </section>
  )
}
