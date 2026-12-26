import { Check, ChevronDown, X } from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import {
  ADD_ONS,
  ADD_ONS_CTA,
  ADD_ONS_HEADING,
  ADD_ONS_NOTE,
  ADD_ONS_SUBHEADING,
  FEE_LABEL,
  PLAN_COMPARISON,
  PLANS,
  PRICING_FOOTNOTE,
  PRICING_HEADING,
  PRICING_SUBHEADING,
} from '../data/plans'
import { formatInr } from '../lib/formatting'
import { SectionHeading } from '../components/BrandAtoms'
import { Button } from '../components/Button'
import { useStudio } from '../state/StudioProvider'
import styles from './Pricing.module.css'

export function Pricing({ config = SITE_CONFIG }: { config?: SiteConfig }) {
  const { state, dispatch } = useStudio()
  const showPrices = config.showDraftPrices

  return (
    <section id="plans" className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Plans"
          title={PRICING_HEADING}
          lead={PRICING_SUBHEADING}
        />

        <div className={styles.grid}>
          {PLANS.map((plan) => {
            const isSelected = state.selectedPlan === plan.id
            return (
              <div
                key={plan.id}
                className={`${styles.tier} ${plan.highlighted ? styles.tierHighlight : ''} ${isSelected ? styles.tierSelected : ''}`}
              >
                <div className={styles.tierTop}>
                  <h3>{plan.name}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {plan.badge && (
                      <span className={styles.recBadge}>{plan.badge}</span>
                    )}
                    {isSelected && (
                      <span className={styles.selBadge}>Selected</span>
                    )}
                  </div>
                </div>

                <p className={styles.leadLine}>{plan.lead}</p>

                <div className={styles.priceBlock}>
                  {showPrices ? (
                    <>
                      <div className={styles.price}>{formatInr(plan.priceINR)}</div>
                      <div className={styles.feeLabel}>{FEE_LABEL}</div>
                    </>
                  ) : (
                    <>
                      <div className={styles.price} style={{ fontSize: '1.65rem' }}>
                        Request a quote
                      </div>
                      <div className={styles.feeLabel}>{FEE_LABEL}</div>
                    </>
                  )}
                </div>

                <ul className={styles.list}>
                  {plan.features.map((item) => (
                    <li key={item} className={styles.listItem}>
                      <Check
                        size={17}
                        color="#287643"
                        style={{ flexShrink: 0, marginTop: 2 }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {plan.scopeNote && (
                  <p className={styles.scopeNote}>{plan.scopeNote}</p>
                )}

                <div className={styles.supportMeta}>
                  <span>
                    {plan.revisions} {plan.revisions === 1 ? 'revision' : 'revisions'}
                  </span>
                  <span>{plan.bugFixDays}-day bug fixes</span>
                </div>

                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  full
                  onClick={() =>
                    dispatch({
                      type: 'OPEN_ENQUIRY',
                      intent: 'plan',
                      plan: plan.id,
                    })
                  }
                >
                  {plan.cta}
                </Button>
              </div>
            )
          })}
        </div>

        <p className={styles.footnote}>{PRICING_FOOTNOTE}</p>

        <details className={styles.compareDetails}>
          <summary className={styles.compareSummary}>
            <span>Compare what is included in each plan</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Basic</th>
                  <th scope="col">Professional</th>
                  <th scope="col">Premium</th>
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    <td>{row.basic}</td>
                    <td>{row.professional}</td>
                    <td>{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        {/* Compact Optional Add-ons Section directly below comparison */}
        <div id="add-ons" className={styles.addOnsCard}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 680 }}>
            <h3>{ADD_ONS_HEADING}</h3>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.98rem' }}>
              {ADD_ONS_SUBHEADING}
            </p>
          </div>

          <div
            className={styles.addOnsGrid}
            role="group"
            aria-label="Optional paid add-ons"
          >
            {ADD_ONS.map((addOn) => {
              const selected = state.selectedAddOns.includes(addOn)
              return (
                <button
                  key={addOn}
                  type="button"
                  aria-pressed={selected}
                  className={`${styles.addOnBtn} ${selected ? styles.addOnBtnSelected : ''}`}
                  onClick={() => dispatch({ type: 'TOGGLE_ADD_ON', addOn })}
                >
                  <span>{addOn}</span>
                  <span className={styles.addOnCheck} aria-hidden="true">
                    {selected && <Check size={14} strokeWidth={3} />}
                  </span>
                </button>
              )
            })}
          </div>

          <div className={styles.addOnsFooter}>
            <p className={styles.addOnsNote}>
              {ADD_ONS_NOTE} ·{' '}
              <strong aria-live="polite">
                {state.selectedAddOns.length} selected
              </strong>
            </p>
            <div className={styles.addOnsActions}>
              {state.selectedAddOns.length > 0 && (
                <Button
                  variant="ghost"
                  compact
                  onClick={() => dispatch({ type: 'CLEAR_ADD_ONS' })}
                >
                  <X size={15} aria-hidden="true" />
                  <span>Clear all</span>
                </Button>
              )}
              <Button
                variant="primary"
                onClick={() =>
                  dispatch({
                    type: 'OPEN_ENQUIRY',
                    intent: 'addons',
                  })
                }
              >
                {ADD_ONS_CTA}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
