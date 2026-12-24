import type { CSSProperties, ReactNode } from 'react'
import { ACADEMY_STYLE_MAP } from '../data/academyStyles'
import { buildPreviewPalette } from '../lib/contrast'
import type { BrandState, DeviceMode } from '../state/StudioProvider'
import styles from './Preview.module.css'

export function getPreviewStyleVars(brand: BrandState): CSSProperties {
  const preset = ACADEMY_STYLE_MAP[brand.style]
  const palette = buildPreviewPalette(brand.primary, brand.secondary, brand.appearance)

  let cardShadow = `0 3px 0 ${palette['--pv-shadow']}`
  let btnShadow = '0 3px 0 rgba(0, 0, 0, 0.22)'
  if (preset.shadowStyle === 'flat') {
    cardShadow = 'none'
    btnShadow = 'none'
  } else if (preset.shadowStyle === 'bouncy') {
    cardShadow = `0 4px 0 ${palette['--pv-shadow']}, 0 10px 20px -12px rgba(25,24,44,0.22)`
    btnShadow = '0 4px 0 rgba(0, 0, 0, 0.24)'
  } else if (preset.shadowStyle === 'luminous') {
    cardShadow = `0 0 0 1px ${palette['--pv-border']}, 0 10px 26px -14px ${palette['--pv-secondary']}`
    btnShadow = `0 0 14px -4px ${palette['--pv-secondary']}`
  }

  return {
    ...palette,
    '--pv-card-radius': preset.cardRadius,
    '--pv-btn-radius': preset.buttonRadius,
    '--pv-border-w': preset.borderWidth,
    '--pv-card-shadow': cardShadow,
    '--pv-btn-shadow': btnShadow,
  } as CSSProperties
}

export function DeviceShell({
  brand,
  device = 'mobile',
  compact = false,
  children,
}: {
  brand: BrandState
  device?: DeviceMode
  compact?: boolean
  children: ReactNode
}) {
  const vars = getPreviewStyleVars(brand)

  if (device === 'desktop') {
    return (
      <div className={`${styles.scope} ${styles.desktopFrame}`} style={vars}>
        {children}
      </div>
    )
  }

  return (
    <div
      className={`${styles.scope} ${styles.phoneFrame} ${compact ? styles.phoneCompact : ''}`}
      style={vars}
    >
      <div className={styles.phoneInner}>
        <div className={styles.phoneNotch} aria-hidden="true">
          <span className={styles.notchPill} />
        </div>
        {children}
      </div>
    </div>
  )
}
