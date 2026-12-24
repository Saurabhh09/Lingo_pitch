export interface Rgb {
  r: number
  g: number
  b: number
}

const HEX_6_RE = /^#?[0-9a-fA-F]{6}$/
const HEX_3_RE = /^#?[0-9a-fA-F]{3}$/

export function normalizeHex(input: string): string | null {
  const trimmed = input.trim()
  if (HEX_6_RE.test(trimmed)) {
    return `#${trimmed.replace(/^#/, '').toUpperCase()}`
  }
  if (HEX_3_RE.test(trimmed)) {
    const raw = trimmed.replace(/^#/, '').toUpperCase()
    return `#${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`
  }
  return null
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null
}

export function hexToRgb(hex: string): Rgb {
  const clean = (normalizeHex(hex) ?? '#17345B').slice(1)
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  }
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)))
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  )
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex)
  const convert = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * convert(r) + 0.7152 * convert(g) + 0.0722 * convert(b)
}

export function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground)
  const l2 = relativeLuminance(background)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function mixHex(a: string, b: string, weightB: number): string {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  const w = Math.max(0, Math.min(1, weightB))
  return rgbToHex({
    r: ca.r * (1 - w) + cb.r * w,
    g: ca.g * (1 - w) + cb.g * w,
    b: ca.b * (1 - w) + cb.b * w,
  })
}

export function pickReadableForeground(bg: string): string {
  const darkInk = '#161528'
  const lightInk = '#FFFFFF'
  return contrastRatio(darkInk, bg) >= contrastRatio(lightInk, bg)
    ? darkInk
    : lightInk
}

/**
 * Ensures a colour meets minimum contrast against `background` by darkening
 * (on light backgrounds) or lightening (on dark backgrounds) until it passes.
 */
export function ensureContrast(
  color: string,
  background: string,
  minRatio: number,
): string {
  const valid = normalizeHex(color) ?? '#17345B'
  if (contrastRatio(valid, background) >= minRatio) {
    return valid
  }

  const bgLum = relativeLuminance(background)
  const target = bgLum > 0.45 ? '#151428' : '#F8FAFF'

  let low = 0
  let high = 1
  let best = target

  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2
    const candidate = mixHex(valid, target, mid)
    if (contrastRatio(candidate, background) >= minRatio) {
      best = candidate
      high = mid
    } else {
      low = mid
    }
  }
  return best
}

export interface PreviewPaletteTokens {
  '--pv-bg': string
  '--pv-surface': string
  '--pv-surface-soft': string
  '--pv-ink': string
  '--pv-muted': string
  '--pv-border': string
  '--pv-shadow': string
  '--pv-primary': string
  '--pv-primary-ink': string
  '--pv-primary-fill': string
  '--pv-primary-fill-ink': string
  '--pv-primary-text': string
  '--pv-primary-soft': string
  '--pv-primary-border': string
  '--pv-secondary': string
  '--pv-secondary-ink': string
  '--pv-secondary-text': string
  '--pv-secondary-soft': string
  '--pv-nav-bg': string
  '--pv-nav-ink': string
  '--pv-success-bg': string
  '--pv-success-ink': string
  '--pv-success-border': string
  '--pv-error-bg': string
  '--pv-error-ink': string
  '--pv-error-border': string
}

/**
 * Generates high-contrast scoped CSS custom properties for the product preview.
 * Even if both user-chosen colours are #FFFFFF or #000000, every button, label,
 * border and link stays readable.
 */
export function buildPreviewPalette(
  primaryInput: string,
  secondaryInput: string,
  appearance: 'light' | 'dark',
): PreviewPaletteTokens {
  const primaryRaw = normalizeHex(primaryInput) ?? '#17345B'
  const secondaryRaw = normalizeHex(secondaryInput) ?? '#E98130'

  const isDark = appearance === 'dark'
  const bg = isDark ? '#121324' : '#FBF9F2'
  const surface = isDark ? '#1C1E35' : '#FFFFFF'
  const surfaceSoft = isDark ? '#252844' : '#F3F0E6'
  const ink = isDark ? '#F5F6FC' : '#19182C'
  const muted = isDark ? '#B7BCD4' : '#55546B'
  const border = isDark ? '#323659' : '#E5E0D3'
  const shadow = isDark ? 'rgba(0, 0, 0, 0.4)' : '#E4DFD1'

  // Primary button fill: avoid white-on-white or black-on-black invisible buttons
  const primaryFill = isDark
    ? contrastRatio(primaryRaw, surface) < 1.35
      ? '#6D63E6'
      : primaryRaw
    : contrastRatio(primaryRaw, surface) < 1.35
      ? '#19182C'
      : primaryRaw
  const primaryFillInk = pickReadableForeground(primaryFill)
  const primaryBorder = ensureContrast(primaryFill, surface, 3.0)
  const primaryText = ensureContrast(primaryRaw, surface, 4.5)
  const primarySoft = isDark
    ? mixHex(surface, primaryFill, 0.24)
    : mixHex('#FFFFFF', primaryFill, 0.12)

  // Secondary highlight fill & text
  const secondaryFill =
    contrastRatio(secondaryRaw, surface) < 1.25
      ? isDark
        ? '#39D5C6'
        : '#D97B29'
      : secondaryRaw
  const secondaryInk = pickReadableForeground(secondaryFill)
  const secondaryText = ensureContrast(secondaryRaw, surface, 4.5)
  const secondarySoft = isDark
    ? mixHex(surface, secondaryFill, 0.2)
    : mixHex('#FFFFFF', secondaryFill, 0.14)

  const navBg = isDark ? '#17192D' : '#FFFFFF'
  const navInk = isDark ? '#B8BDD6' : '#4E4D63'

  return {
    '--pv-bg': bg,
    '--pv-surface': surface,
    '--pv-surface-soft': surfaceSoft,
    '--pv-ink': ink,
    '--pv-muted': muted,
    '--pv-border': border,
    '--pv-shadow': shadow,
    '--pv-primary': primaryRaw,
    '--pv-primary-ink': pickReadableForeground(primaryRaw),
    '--pv-primary-fill': primaryFill,
    '--pv-primary-fill-ink': primaryFillInk,
    '--pv-primary-text': primaryText,
    '--pv-primary-soft': primarySoft,
    '--pv-primary-border': primaryBorder,
    '--pv-secondary': secondaryFill,
    '--pv-secondary-ink': secondaryInk,
    '--pv-secondary-text': secondaryText,
    '--pv-secondary-soft': secondarySoft,
    '--pv-nav-bg': navBg,
    '--pv-nav-ink': navInk,
    '--pv-success-bg': isDark ? '#173828' : '#E9F8E2',
    '--pv-success-ink': isDark ? '#9BF0B4' : '#1F6337',
    '--pv-success-border': isDark ? '#3A8E59' : '#69CE18',
    '--pv-error-bg': isDark ? '#3D1E26' : '#FDEEEE',
    '--pv-error-ink': isDark ? '#FFB4BF' : '#9B2231',
    '--pv-error-border': isDark ? '#C95A6B' : '#D64556',
  }
}

export function isLowContrastChoice(color: string, appearance: 'light' | 'dark'): boolean {
  const valid = normalizeHex(color)
  if (!valid) return false
  const surface = appearance === 'dark' ? '#1C1E35' : '#FFFFFF'
  return contrastRatio(valid, surface) < 1.8
}
