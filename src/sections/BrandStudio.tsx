import { useId, useRef, useState, type DragEvent, type RefObject } from 'react'
import {
  Maximize2,
  Monitor,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { ACADEMY_STYLES } from '../data/academyStyles'
import { isLowContrastChoice, normalizeHex } from '../lib/contrast'
import { getEnquiryCtaLabel } from '../lib/enquiry'
import { deriveAppName, displayInstituteName } from '../lib/formatting'
import { validateAndCreateLogoUrl } from '../lib/logoValidation'
import { SectionHeading } from '../components/BrandAtoms'
import { Button, ButtonLink } from '../components/Button'
import { Dialog } from '../components/Dialog'
import { AppShell } from '../preview/AppShell'
import { useStudio, type ScreenId } from '../state/StudioProvider'
import styles from './BrandStudio.module.css'

const SCREEN_LIST: readonly { id: ScreenId; label: string }[] = [
  { id: 'splash', label: 'Splash' },
  { id: 'login', label: 'Login' },
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn' },
  { id: 'practice', label: 'Practice' },
  { id: 'play', label: 'Play' },
  { id: 'progress', label: 'Progress' },
  { id: 'profile', label: 'Profile' },
] as const

type ControlTab = 'brand' | 'design' | 'explore'

export function BrandStudio({
  instituteInputRef,
  config = SITE_CONFIG,
}: {
  instituteInputRef: RefObject<HTMLInputElement | null>
  config?: SiteConfig
}) {
  const { state, dispatch, setLogoFile, removeLogoFile, resetPreview } = useStudio()
  const [activeTab, setActiveTab] = useState<ControlTab>('brand')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [fullscreenOpen, setFullscreenOpen] = useState(false)
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [logoError, setLogoError] = useState<string | null>(null)
  const [primaryDraft, setPrimaryDraft] = useState(state.brand.primary)
  const [secondaryDraft, setSecondaryDraft] = useState(state.brand.secondary)
  const [primaryError, setPrimaryError] = useState<string | null>(null)
  const [secondaryError, setSecondaryError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const mobileFileInputRef = useRef<HTMLInputElement>(null)

  const appNameId = useId()
  const taglineId = useId()
  const primaryHexId = useId()
  const secondaryHexId = useId()
  const instituteLabel = displayInstituteName(state.brand.institute)

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setLogoError(null)
    const result = await validateAndCreateLogoUrl(file)
    if (!result.ok) {
      setLogoError(result.error)
      return
    }
    setLogoFile(result.objectUrl, result.fileName)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    void handleFile(event.dataTransfer.files?.[0])
  }

  const syncColorDrafts = (primary: string, secondary: string) => {
    setPrimaryDraft(primary)
    setSecondaryDraft(secondary)
    setPrimaryError(null)
    setSecondaryError(null)
  }

  const handleHexInput = (kind: 'primary' | 'secondary', value: string) => {
    if (kind === 'primary') {
      setPrimaryDraft(value)
      const normalized = normalizeHex(value)
      if (normalized) {
        setPrimaryError(null)
        dispatch({ type: 'SET_PRIMARY', hex: normalized })
      } else {
        setPrimaryError('Enter a valid 3- or 6-digit hex colour, e.g. #17345B.')
      }
    } else {
      setSecondaryDraft(value)
      const normalized = normalizeHex(value)
      if (normalized) {
        setSecondaryError(null)
        dispatch({ type: 'SET_SECONDARY', hex: normalized })
      } else {
        setSecondaryError('Enter a valid 3- or 6-digit hex colour, e.g. #E98130.')
      }
    }
  }

  const handleConfirmReset = () => {
    resetPreview()
    setLogoError(null)
    syncColorDrafts('#17345B', '#E98130')
    setConfirmResetOpen(false)
  }

  const renderBrandControls = (isSheet: boolean) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor={appNameId + (isSheet ? '-m' : '')} className={styles.label}>
            App name
          </label>
          <span className={styles.counter}>{state.brand.appName.length}/32</span>
        </div>
        <input
          id={appNameId + (isSheet ? '-m' : '')}
          className={styles.input}
          type="text"
          maxLength={32}
          value={state.brand.appName}
          placeholder={deriveAppName(state.brand.institute)}
          onChange={(e) => dispatch({ type: 'SET_APP_NAME', value: e.target.value })}
        />
        {state.brand.appNameEdited && (
          <button
            type="button"
            className={styles.inlineLinkBtn}
            style={{ alignSelf: 'flex-start' }}
            onClick={() => dispatch({ type: 'USE_SUGGESTED_APP_NAME' })}
          >
            Use suggested name ({deriveAppName(state.brand.institute)})
          </button>
        )}
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor={taglineId + (isSheet ? '-m' : '')} className={styles.label}>
            Tagline
          </label>
          <span className={styles.counter}>{state.brand.tagline.length}/80</span>
        </div>
        <input
          id={taglineId + (isSheet ? '-m' : '')}
          className={styles.input}
          type="text"
          maxLength={80}
          value={state.brand.tagline}
          placeholder="Speak a little every day."
          onChange={(e) => dispatch({ type: 'SET_TAGLINE', value: e.target.value })}
        />
      </div>

      <div
        className={`${styles.uploadZone} ${dragging ? styles.uploadZoneDrag : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div className={styles.label}>Academy logo</div>
            <p className={styles.helper}>PNG, JPEG or WebP up to 2 MB. Your logo stays in this browser.</p>
          </div>
        </div>

        <input
          ref={isSheet ? mobileFileInputRef : fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          aria-label="Upload academy logo"
          onChange={(e) => {
            void handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button
            variant="secondary"
            compact
            onClick={() => (isSheet ? mobileFileInputRef : fileInputRef).current?.click()}
          >
            <Upload size={15} aria-hidden="true" />
            <span>{state.brand.logoObjectUrl ? 'Replace logo' : 'Upload logo'}</span>
          </Button>
          {state.brand.logoObjectUrl && (
            <Button
              variant="ghost"
              compact
              onClick={() => {
                removeLogoFile()
                setLogoError(null)
              }}
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>Remove</span>
            </Button>
          )}
        </div>

        {state.brand.logoFileName && (
          <span className={styles.helper}>Loaded: {state.brand.logoFileName}</span>
        )}
        {logoError && (
          <p className={styles.errorBox} role="alert">
            {logoError}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button
          variant="ghost"
          compact
          onClick={() => setConfirmResetOpen(true)}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>Reset preview</span>
        </Button>
      </div>
    </div>
  )

  const renderDesignControls = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className={styles.field}>
        <span className={styles.label}>Design direction</span>
        <div className={styles.styleGrid} role="group" aria-label="Academy design styles">
          {ACADEMY_STYLES.map((preset) => {
            const active = state.brand.style === preset.id
            const isDarkPreset = preset.defaultAppearance === 'dark'
            return (
              <button
                key={preset.id}
                type="button"
                className={`${styles.styleTile} ${active ? styles.styleTileActive : ''}`}
                aria-pressed={active}
                onClick={() => {
                  dispatch({ type: 'SET_STYLE', style: preset.id })
                  syncColorDrafts(preset.primary, preset.secondary)
                }}
              >
                <div
                  className={styles.miniScreen}
                  style={{ background: isDarkPreset ? '#121324' : '#FBF9F2' }}
                  aria-hidden="true"
                >
                  <div className={styles.miniBar} style={{ background: preset.secondary }} />
                  <div className={styles.miniPill} style={{ background: preset.primary }} />
                </div>
                <span style={{ fontWeight: 800, fontSize: '0.86rem' }}>{preset.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={primaryHexId} className={styles.label}>
          Primary colour
        </label>
        <div className={styles.colorRow}>
          <input
            type="color"
            className={styles.colorPicker}
            aria-label="Pick primary colour"
            value={normalizeHex(state.brand.primary) ?? '#17345B'}
            onChange={(e) => {
              const hex = e.target.value.toUpperCase()
              setPrimaryDraft(hex)
              setPrimaryError(null)
              dispatch({ type: 'SET_PRIMARY', hex })
            }}
          />
          <input
            id={primaryHexId}
            type="text"
            className={styles.input}
            value={primaryDraft}
            onChange={(e) => handleHexInput('primary', e.target.value)}
            aria-invalid={Boolean(primaryError)}
            placeholder="#17345B"
          />
        </div>
        {primaryError && (
          <p className={styles.errorBox} role="alert">
            {primaryError}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={secondaryHexId} className={styles.label}>
          Secondary colour
        </label>
        <div className={styles.colorRow}>
          <input
            type="color"
            className={styles.colorPicker}
            aria-label="Pick secondary colour"
            value={normalizeHex(state.brand.secondary) ?? '#E98130'}
            onChange={(e) => {
              const hex = e.target.value.toUpperCase()
              setSecondaryDraft(hex)
              setSecondaryError(null)
              dispatch({ type: 'SET_SECONDARY', hex })
            }}
          />
          <input
            id={secondaryHexId}
            type="text"
            className={styles.input}
            value={secondaryDraft}
            onChange={(e) => handleHexInput('secondary', e.target.value)}
            aria-invalid={Boolean(secondaryError)}
            placeholder="#E98130"
          />
        </div>
        {secondaryError && (
          <p className={styles.errorBox} role="alert">
            {secondaryError}
          </p>
        )}
      </div>

      {(isLowContrastChoice(state.brand.primary, state.brand.appearance) ||
        isLowContrastChoice(state.brand.secondary, state.brand.appearance)) && (
        <p className={styles.warnBox} role="status">
          One of your chosen colours is very close to the preview background. The app
          automatically adjusts text and button contrast so labels stay readable.
        </p>
      )}

      <div className={styles.field}>
        <span className={styles.label}>Appearance</span>
        <div className={styles.segmented} role="group" aria-label="Preview appearance">
          <button
            type="button"
            className={`${styles.segBtn} ${state.brand.appearance === 'light' ? styles.segBtnActive : ''}`}
            aria-pressed={state.brand.appearance === 'light'}
            onClick={() => dispatch({ type: 'SET_APPEARANCE', appearance: 'light' })}
          >
            <Sun size={15} aria-hidden="true" />
            <span>Light</span>
          </button>
          <button
            type="button"
            className={`${styles.segBtn} ${state.brand.appearance === 'dark' ? styles.segBtnActive : ''}`}
            aria-pressed={state.brand.appearance === 'dark'}
            onClick={() => dispatch({ type: 'SET_APPEARANCE', appearance: 'dark' })}
          >
            <Moon size={15} aria-hidden="true" />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </div>
  )

  const renderExploreControls = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className={styles.field}>
        <span className={styles.label}>Device layout</span>
        <div className={styles.segmented} role="group" aria-label="Preview device mode">
          <button
            type="button"
            className={`${styles.segBtn} ${state.device === 'mobile' ? styles.segBtnActive : ''}`}
            aria-pressed={state.device === 'mobile'}
            onClick={() => dispatch({ type: 'SET_DEVICE', device: 'mobile' })}
          >
            <Smartphone size={15} aria-hidden="true" />
            <span>Mobile</span>
          </button>
          <button
            type="button"
            className={`${styles.segBtn} ${state.device === 'desktop' ? styles.segBtnActive : ''}`}
            aria-pressed={state.device === 'desktop'}
            onClick={() => dispatch({ type: 'SET_DEVICE', device: 'desktop' })}
          >
            <Monitor size={15} aria-hidden="true" />
            <span>Desktop</span>
          </button>
        </div>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Screens (8 interactive views)</span>
        <div className={styles.screenList} role="group" aria-label="Switch preview screen">
          {SCREEN_LIST.map((scr) => (
            <button
              key={scr.id}
              type="button"
              className={`${styles.screenBtn} ${state.screen === scr.id ? styles.screenBtnActive : ''}`}
              aria-pressed={state.screen === scr.id}
              onClick={() => dispatch({ type: 'SET_SCREEN', screen: scr.id })}
            >
              {scr.label}
            </button>
          ))}
        </div>
      </div>

      <Button variant="secondary" full onClick={() => setFullscreenOpen(true)}>
        <Maximize2 size={16} aria-hidden="true" />
        <span>Open full-screen preview</span>
      </Button>
    </div>
  )

  return (
    <section id="studio" className={`section ${styles.studioWrap}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Interactive brand studio"
          title="What would your academy's app look like?"
          lead="Type your academy's name. Watch the app change. Then explore it as a learner."
          badge={
            <span className={styles.conceptBadge}>
              Interactive concept · sample student data
            </span>
          }
        />

        <div className={styles.grid}>
          {/* Controls column */}
          <div className={styles.controlsPanel}>
            {/* Always visible academy name input for quick mobile & desktop access */}
            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label htmlFor="studio-institute-name" className={styles.label}>
                  Academy name
                </label>
                <span className={styles.counter}>
                  {state.brand.institute.length}/64
                </span>
              </div>
              <input
                ref={instituteInputRef}
                id="studio-institute-name"
                className={styles.input}
                type="text"
                maxLength={64}
                value={state.brand.institute}
                placeholder="Maple English Academy"
                onChange={(e) =>
                  dispatch({ type: 'SET_INSTITUTE', value: e.target.value })
                }
              />
              <span className={styles.helper}>
                Empty falls back to &ldquo;Your Academy&rdquo;. Updates every screen live.
              </span>
            </div>

            {state.lastUndoSnapshot && (
              <div className={styles.undoBar} role="status">
                <span>Preview reset to defaults.</span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    className={styles.inlineLinkBtn}
                    onClick={() => {
                      dispatch({ type: 'UNDO_RESET' })
                      syncColorDrafts(
                        state.lastUndoSnapshot!.brand.primary,
                        state.lastUndoSnapshot!.brand.secondary,
                      )
                    }}
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    className={styles.inlineLinkBtn}
                    onClick={() => dispatch({ type: 'DISMISS_UNDO' })}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Mobile expandable controls trigger */}
            <div className={styles.extraToggle}>
              <Button variant="secondary" full onClick={() => setSheetOpen(true)}>
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>Logo, colours &amp; screens</span>
              </Button>
            </div>

            {/* Desktop tabbed controls */}
            <div className={styles.desktopControlsOnly}>
              <div className={styles.tabRow} role="tablist" aria-label="Studio controls">
                {(
                  [
                    { id: 'brand', label: 'Brand' },
                    { id: 'design', label: 'Design' },
                    { id: 'explore', label: 'Explore' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'brand' && renderBrandControls(false)}
              {activeTab === 'design' && renderDesignControls()}
              {activeTab === 'explore' && renderExploreControls()}
            </div>
          </div>

          {/* Preview Stage */}
          <div className={styles.stage}>
            <div className={styles.stageTop}>
              <div className={styles.stageActions}>
                <Button
                  variant={state.device === 'mobile' ? 'primary' : 'secondary'}
                  compact
                  onClick={() => dispatch({ type: 'SET_DEVICE', device: 'mobile' })}
                  aria-pressed={state.device === 'mobile'}
                >
                  <Smartphone size={15} aria-hidden="true" />
                  <span>Mobile</span>
                </Button>
                <Button
                  variant={state.device === 'desktop' ? 'primary' : 'secondary'}
                  compact
                  onClick={() => dispatch({ type: 'SET_DEVICE', device: 'desktop' })}
                  aria-pressed={state.device === 'desktop'}
                >
                  <Monitor size={15} aria-hidden="true" />
                  <span>Desktop</span>
                </Button>
              </div>
              <Button
                variant="secondary"
                compact
                onClick={() => setFullscreenOpen(true)}
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span>Full screen</span>
              </Button>
            </div>

            <div className={state.device === 'desktop' ? styles.desktopConceptScroll : undefined}>
              <div style={state.device === 'desktop' ? { minWidth: 620 } : undefined}>
                <AppShell />
              </div>
            </div>

            <div className={styles.bottomRow}>
              <span style={{ fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                Previewing <strong>{instituteLabel}</strong> · Screen:{' '}
                <strong>{SCREEN_LIST.find((s) => s.id === state.screen)?.label}</strong>
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Button
                  variant="primary"
                  compact
                  onClick={() => dispatch({ type: 'OPEN_ENQUIRY', intent: 'studio' })}
                >
                  {getEnquiryCtaLabel({
                    whatsappConfigured: config.whatsappConfigured,
                  })}
                </Button>
                <ButtonLink variant="secondary" compact href="#plans">
                  Compare plans
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile controls sheet with branded mini-header */}
      <Dialog
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Customise preview"
        subtitle={instituteLabel}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className={styles.tabRow} role="tablist" aria-label="Mobile studio controls">
            {(
              [
                { id: 'brand', label: 'Brand' },
                { id: 'design', label: 'Design' },
                { id: 'explore', label: 'Explore' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {activeTab === 'brand' && renderBrandControls(true)}
          {activeTab === 'design' && renderDesignControls()}
          {activeTab === 'explore' && renderExploreControls()}
        </div>
      </Dialog>

      {/* Full-screen Explore preview */}
      <Dialog
        open={fullscreenOpen}
        onClose={() => setFullscreenOpen(false)}
        title={`${state.brand.appName.trim() || 'Your App'} — full preview`}
        subtitle={`${instituteLabel} · Interactive concept`}
        fullscreen
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1180, marginInline: 'auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {SCREEN_LIST.map((scr) => (
              <button
                key={scr.id}
                type="button"
                className={`${styles.screenBtn} ${state.screen === scr.id ? styles.screenBtnActive : ''}`}
                aria-pressed={state.screen === scr.id}
                onClick={() => dispatch({ type: 'SET_SCREEN', screen: scr.id })}
              >
                {scr.label}
              </button>
            ))}
          </div>
          <AppShell overrideDevice={state.device} />
        </div>
      </Dialog>

      {/* Reset confirmation dialog */}
      <Dialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset preview?"
        subtitle="Only this local demo will be reset. No page reload."
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ color: 'var(--color-muted)' }}>
            This restores Maple English Academy defaults, removes any uploaded logo
            from this browser tab, and clears sample quiz rewards from this visit.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Button variant="primary" onClick={handleConfirmReset}>
              Reset preview
            </Button>
            <Button variant="secondary" onClick={() => setConfirmResetOpen(false)}>
              Keep my changes
            </Button>
          </div>
        </div>
      </Dialog>
    </section>
  )
}
