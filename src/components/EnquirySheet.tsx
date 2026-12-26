import { useEffect, useId, useRef, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { ACADEMY_STYLE_MAP } from '../data/academyStyles'
import { ADD_ONS, PLANS, type PlanId } from '../data/plans'
import { buildEnquiryMessage, buildWhatsappUrl } from '../lib/enquiry'
import { formatInr } from '../lib/formatting'
import { useStudio } from '../state/StudioProvider'
import { Button, ButtonLink } from './Button'
import { Dialog } from './Dialog'
import styles from './EnquirySheet.module.css'

export function EnquirySheet({ config = SITE_CONFIG }: { config?: SiteConfig }) {
  const { state, dispatch } = useStudio()
  const messageId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const userEditedRef = useRef(false)
  const prevOpenRef = useRef(false)

  const showPrices = config.showDraftPrices

  const computeMessage = (
    planOverride?: PlanId | null,
    addOnsOverride?: readonly string[],
  ) =>
    buildEnquiryMessage({
      intent: state.enquiryIntent,
      institute: state.brand.institute,
      appName: state.brand.appName,
      instituteEdited: state.brand.instituteEdited,
      appNameEdited: state.brand.appNameEdited,
      style: state.brand.style,
      styleEdited: state.brand.styleEdited,
      primary: state.brand.primary,
      secondary: state.brand.secondary,
      colorsEdited: state.brand.colorsEdited,
      appearance: state.brand.appearance,
      selectedPlan: planOverride !== undefined ? planOverride : state.selectedPlan,
      selectedAddOns: addOnsOverride !== undefined ? addOnsOverride : state.selectedAddOns,
      showPrices,
    })

  // Refresh message when opening a fresh enquiry; never overwrite user edits while open
  useEffect(() => {
    const justOpened = state.enquiryOpen && !prevOpenRef.current
    prevOpenRef.current = state.enquiryOpen
    if (justOpened) {
      userEditedRef.current = false
      setDraft(computeMessage())
      setCopyStatus('idle')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.enquiryOpen])

  const stylePreset = ACADEMY_STYLE_MAP[state.brand.style]
  const whatsappUrl = config.whatsappConfigured
    ? buildWhatsappUrl(config.whatsappNumber, draft)
    : null

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(draft)
        setCopyStatus('copied')
        return
      }
      throw new Error('Clipboard API unavailable')
    } catch {
      textareaRef.current?.focus()
      textareaRef.current?.select()
      setCopyStatus('fallback')
    }
  }

  const handleSelectPlan = (plan: PlanId | null) => {
    dispatch({ type: 'SELECT_PLAN', plan })
    setDraft(computeMessage(plan, state.selectedAddOns))
    userEditedRef.current = false
  }

  const handleToggleAddOn = (addOn: string) => {
    const exists = state.selectedAddOns.includes(addOn)
    const nextAddOns = exists
      ? state.selectedAddOns.filter((item) => item !== addOn)
      : [...state.selectedAddOns, addOn]
    dispatch({ type: 'TOGGLE_ADD_ON', addOn })
    setDraft(computeMessage(state.selectedPlan, nextAddOns))
    userEditedRef.current = false
  }

  const handleClearAddOns = () => {
    dispatch({ type: 'CLEAR_ADD_ONS' })
    setDraft(computeMessage(state.selectedPlan, []))
    userEditedRef.current = false
  }

  const instituteSummary =
    state.brand.instituteEdited && state.brand.institute.trim()
      ? state.brand.institute.trim()
      : 'Not specified yet'

  const activePlan = state.selectedPlan
    ? PLANS.find((p) => p.id === state.selectedPlan) ?? null
    : null

  return (
    <Dialog
      open={state.enquiryOpen}
      onClose={() => dispatch({ type: 'CLOSE_ENQUIRY' })}
      title="Discuss your app"
      subtitle={
        config.whatsappConfigured
          ? "You'll review and send the message yourself."
          : 'Paste this into your conversation with Niksau Studio.'
      }
    >
      <div className={styles.sheet}>
        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Academy</span>
            <span className={styles.summaryValue}>{instituteSummary}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Design style</span>
            <span className={styles.summaryValue}>
              {stylePreset.label} ({state.brand.appearance})
            </span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Plan</span>
            <span className={styles.summaryValue}>
              {activePlan
                ? showPrices
                  ? `${activePlan.name} (${formatInr(activePlan.priceINR)})`
                  : activePlan.name
                : 'Not selected'}
            </span>
          </div>
        </div>

        <div>
          <span className={styles.fieldLabel}>Plan preference (optional)</span>
          <div className={styles.planRow} role="group" aria-label="Select a plan preference">
            <button
              type="button"
              className={`${styles.planChip} ${state.selectedPlan === null ? styles.planChipActive : ''}`}
              aria-pressed={state.selectedPlan === null}
              onClick={() => handleSelectPlan(null)}
            >
              No plan yet
            </button>
            {PLANS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                className={`${styles.planChip} ${state.selectedPlan === plan.id ? styles.planChipActive : ''}`}
                aria-pressed={state.selectedPlan === plan.id}
                onClick={() => handleSelectPlan(plan.id)}
              >
                {plan.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
            <span className={styles.fieldLabel} style={{ marginBottom: 0 }}>
              Optional add-ons (quoted separately)
            </span>
            {state.selectedAddOns.length > 0 && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={handleClearAddOns}
              >
                Clear all
              </button>
            )}
          </div>
          <div className={styles.planRow} role="group" aria-label="Optional add-on features">
            {ADD_ONS.map((addOn) => {
              const selected = state.selectedAddOns.includes(addOn)
              return (
                <button
                  key={addOn}
                  type="button"
                  className={`${styles.addOnChip} ${selected ? styles.addOnChipActive : ''}`}
                  aria-pressed={selected}
                  onClick={() => handleToggleAddOn(addOn)}
                >
                  {addOn}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label htmlFor={messageId} className={styles.fieldLabel}>
            Editable enquiry message
          </label>
          <textarea
            ref={textareaRef}
            id={messageId}
            className={styles.textarea}
            value={draft}
            onChange={(event) => {
              userEditedRef.current = true
              setDraft(event.target.value)
            }}
          />
        </div>

        <p className={styles.privacyNote}>
          Design style and plan are independent choices. Uploaded logos, typed lesson
          topics, quiz answers and sample learner data are never included in this
          message. No sign-up or automatic sending happens here.
        </p>

        <div className={styles.actions}>
          {whatsappUrl ? (
            <ButtonLink
              variant="primary"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open WhatsApp</span>
              <ExternalLink size={16} aria-hidden="true" />
            </ButtonLink>
          ) : null}
          <Button
            variant={whatsappUrl ? 'secondary' : 'primary'}
            onClick={handleCopy}
          >
            {copyStatus === 'copied' ? (
              <>
                <Check size={16} aria-hidden="true" />
                <span>Copied message</span>
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden="true" />
                <span>Copy message</span>
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            onClick={() => dispatch({ type: 'CLOSE_ENQUIRY' })}
          >
            Close
          </Button>
        </div>

        <div aria-live="polite">
          {copyStatus === 'copied' && (
            <p className={`${styles.status} ${styles.statusOk}`}>
              Message copied to your clipboard. Paste it into your conversation with
              Niksau Studio.
            </p>
          )}
          {copyStatus === 'fallback' && (
            <p className={`${styles.status} ${styles.statusWarn}`}>
              Clipboard access was blocked. Your message is selected above — press
              Ctrl+C (or Cmd+C) to copy it manually.
            </p>
          )}
        </div>
      </div>
    </Dialog>
  )
}
