export type StyleId = 'professional' | 'playful' | 'minimal' | 'futuristic'

export interface AcademyStylePreset {
  id: StyleId
  label: string
  shortDescription: string
  primary: string
  secondary: string
  defaultAppearance: 'light' | 'dark'
  cardRadius: string
  buttonRadius: string
  borderWidth: string
  shadowStyle: 'crisp' | 'bouncy' | 'flat' | 'luminous'
}

export const ACADEMY_STYLES: readonly AcademyStylePreset[] = [
  {
    id: 'professional',
    label: 'Professional',
    shortDescription: 'Navy, warm highlights, crisp controls, restrained type.',
    primary: '#17345B',
    secondary: '#E98130',
    defaultAppearance: 'light',
    cardRadius: '16px',
    buttonRadius: '12px',
    borderWidth: '1px',
    shadowStyle: 'crisp',
  },
  {
    id: 'playful',
    label: 'Playful',
    shortDescription: 'Soft shapes, larger mascot, colourful achievements.',
    primary: '#6842D8',
    secondary: '#55C671',
    defaultAppearance: 'light',
    cardRadius: '24px',
    buttonRadius: '18px',
    borderWidth: '1.5px',
    shadowStyle: 'bouncy',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    shortDescription: 'Airy white, line icons, quiet borders.',
    primary: '#196557',
    secondary: '#D6E8DD',
    defaultAppearance: 'light',
    cardRadius: '12px',
    buttonRadius: '10px',
    borderWidth: '1px',
    shadowStyle: 'flat',
  },
  {
    id: 'futuristic',
    label: 'Futuristic',
    shortDescription: 'Midnight canvas, thin luminous accents, dark by default.',
    primary: '#6356E8',
    secondary: '#25DCCC',
    defaultAppearance: 'dark',
    cardRadius: '18px',
    buttonRadius: '12px',
    borderWidth: '1px',
    shadowStyle: 'luminous',
  },
] as const

export const ACADEMY_STYLE_MAP: Record<StyleId, AcademyStylePreset> = {
  professional: ACADEMY_STYLES[0]!,
  playful: ACADEMY_STYLES[1]!,
  minimal: ACADEMY_STYLES[2]!,
  futuristic: ACADEMY_STYLES[3]!,
}

export const DEFAULT_BRAND = {
  institute: 'Maple English Academy',
  appName: 'Maple Learn',
  tagline: 'Speak a little every day.',
  primary: '#17345B',
  secondary: '#E98130',
  style: 'professional' as StyleId,
  appearance: 'light' as 'light' | 'dark',
}
