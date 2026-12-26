import { describe, expect, it } from 'vitest'
import {
  buildSiteConfig,
  normalizeWhatsappNumber,
  parseStrictBoolean,
} from '../../src/config/site'
import {
  buildPreviewPalette,
  contrastRatio,
  ensureContrast,
  normalizeHex,
} from '../../src/lib/contrast'
import {
  buildEnquiryMessage,
  buildWhatsappUrl,
  getEnquiryCtaLabel,
} from '../../src/lib/enquiry'
import {
  deriveAppName,
  deriveInitials,
  deriveRoomCode,
  displayInstituteName,
  formatInr,
} from '../../src/lib/formatting'
import { validateLogoFileMeta } from '../../src/lib/logoValidation'
import { matchScenarioByTopic, NO_MATCH_MESSAGE } from '../../src/lib/scenarioMatch'

describe('site config & release switches', () => {
  it('parses boolean env strings strictly against "true"', () => {
    expect(parseStrictBoolean('true')).toBe(true)
    expect(parseStrictBoolean('TRUE')).toBe(false)
    expect(parseStrictBoolean('1')).toBe(false)
    expect(parseStrictBoolean('false')).toBe(false)
    expect(parseStrictBoolean(undefined)).toBe(false)
  })

  it('validates international WhatsApp digits only', () => {
    expect(normalizeWhatsappNumber('919876543210')).toBe('919876543210')
    expect(normalizeWhatsappNumber('+919876543210')).toBe('')
    expect(normalizeWhatsappNumber('09876543210')).toBe('')
    expect(normalizeWhatsappNumber('12345')).toBe('')
    expect(normalizeWhatsappNumber('')).toBe('')
  })

  it('keeps approved prices visible when VITE_PRICING_APPROVED is missing, and respects explicit "false"', () => {
    const prodDefault = buildSiteConfig({ DEV: false })
    expect(prodDefault.showDraftPrices).toBe(true)
    expect(prodDefault.pricingApproved).toBe(true)
    expect(prodDefault.betaEnabled).toBe(false)
    expect(prodDefault.betaUrl).toBe('https://lingo-ruby-three.vercel.app/')

    const prodOff = buildSiteConfig({ VITE_PRICING_APPROVED: 'false', DEV: false })
    expect(prodOff.showDraftPrices).toBe(false)
    expect(prodOff.betaEnabled).toBe(false)

    const prodOn = buildSiteConfig({ VITE_PRICING_APPROVED: 'true', VITE_BETA_ENABLED: 'true', DEV: false })
    expect(prodOn.showDraftPrices).toBe(true)
    expect(prodOn.betaEnabled).toBe(true)
  })
})

describe('contrast & colour helpers', () => {
  it('normalizes 3-digit and 6-digit hex strings', () => {
    expect(normalizeHex('#fff')).toBe('#FFFFFF')
    expect(normalizeHex('17345b')).toBe('#17345B')
    expect(normalizeHex('not-a-color')).toBeNull()
  })

  it('keeps readable contrast even when both chosen colours are white or black', () => {
    const whiteLight = buildPreviewPalette('#FFFFFF', '#FFFFFF', 'light')
    expect(contrastRatio(whiteLight['--pv-primary-fill-ink'], whiteLight['--pv-primary-fill'])).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(whiteLight['--pv-primary-text'], whiteLight['--pv-surface'])).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(whiteLight['--pv-primary-fill'], whiteLight['--pv-surface'])).toBeGreaterThanOrEqual(1.35)

    const blackDark = buildPreviewPalette('#000000', '#000000', 'dark')
    expect(contrastRatio(blackDark['--pv-primary-fill-ink'], blackDark['--pv-primary-fill'])).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(blackDark['--pv-primary-text'], blackDark['--pv-surface'])).toBeGreaterThanOrEqual(4.5)

    expect(contrastRatio(ensureContrast('#E5E5E5', '#FFFFFF', 4.5), '#FFFFFF')).toBeGreaterThanOrEqual(4.5)
  })
})

describe('formatting & Unicode handling', () => {
  it('handles ampersands, empty names, Hindi Devanagari, and Indian currency grouping', () => {
    expect(displayInstituteName('   ')).toBe('Your Academy')
    expect(deriveAppName('R&D English Academy')).toBe('R&D Learn')
    expect(deriveInitials('R&D English Academy')).toBe('RD')
    // Intl.Segmenter keeps the Devanagari anusvara attached to इ ("इं")
    expect(deriveInitials('सपना इंग्लिश एकेडमी')).toBe('सइं')
    expect(deriveRoomCode('Maple English Academy')).toBe('MAPL42')
    expect(formatInr(9999)).toBe('₹9,999')
    expect(formatInr(29999)).toBe('₹29,999')
    expect(formatInr(49999)).toBe('₹49,999')
  })
})

describe('logo validation', () => {
  it('accepts valid PNG/JPEG/WebP under 2 MB and rejects SVG, non-image, empty and oversized', () => {
    expect(validateLogoFileMeta({ name: 'logo.png', type: 'image/png', size: 1024 })).toBeNull()
    expect(validateLogoFileMeta({ name: 'logo.svg', type: 'image/svg+xml', size: 512 })).toMatch(/SVG/i)
    expect(validateLogoFileMeta({ name: 'doc.pdf', type: 'application/pdf', size: 512 })).toMatch(/PNG, JPEG or WebP/i)
    expect(validateLogoFileMeta({ name: 'empty.png', type: 'image/png', size: 0 })).toMatch(/empty/i)
    expect(validateLogoFileMeta({ name: 'big.webp', type: 'image/webp', size: 3 * 1024 * 1024 })).toMatch(/2 MB/i)
  })
})

describe('scenario keyword matching', () => {
  it('matches all six prepared topics case-insensitively and returns exact fallback on miss', () => {
    expect(matchScenarioByTopic('meeting after FIVE YEARS')?.scenario?.id).toBe('old-friends')
    expect(matchScenarioByTopic('hiring interview')?.scenario?.id).toBe('job-interview')
    expect(matchScenarioByTopic('vegetarian meal')?.scenario?.id).toBe('restaurant')
    expect(matchScenarioByTopic('airport flight')?.scenario?.id).toBe('travel')
    expect(matchScenarioByTopic('client deadline')?.scenario?.id).toBe('international-client')
    expect(matchScenarioByTopic('networking introduction')?.scenario?.id).toBe('introduction')

    const miss = matchScenarioByTopic('quantum astrophysics')
    expect(miss.matched).toBe(false)
    expect(miss.message).toBe(NO_MATCH_MESSAGE)
  })
})

describe('enquiry builder', () => {
  it('never leaks the untouched Maple default and omits plan & price when none selected', () => {
    const msg = buildEnquiryMessage({
      intent: 'general',
      institute: 'Maple English Academy',
      appName: 'Maple Learn',
      instituteEdited: false,
      appNameEdited: false,
      style: 'professional',
      styleEdited: false,
      primary: '#17345B',
      secondary: '#E98130',
      colorsEdited: false,
      appearance: 'light',
      selectedPlan: null,
      selectedAddOns: [],
      showPrices: true,
    })
    expect(msg).not.toContain('Maple')
    expect(msg).not.toContain('₹')
    expect(msg).not.toMatch(/Basic|Professional|Premium/)
  })

  it('matches exact Professional + two add-ons wording and omits price when hidden', () => {
    const msg = buildEnquiryMessage({
      intent: 'addons',
      institute: 'Riverstone English Academy',
      appName: 'Riverstone Learn',
      instituteEdited: true,
      appNameEdited: false,
      style: 'professional',
      styleEdited: false,
      primary: '#17345B',
      secondary: '#E98130',
      colorsEdited: false,
      appearance: 'light',
      selectedPlan: 'professional',
      selectedAddOns: ['Curriculum integration', 'Assignment management'],
      showPrices: true,
    })
    expect(msg).toBe(
      'Hi Niksau Studio, I’m interested in Professional for Riverstone English Academy at ₹29,999. Could you quote separately for curriculum integration and assignment management? I’d also like to understand the setup and running costs.',
    )

    const hiddenPriceMsg = buildEnquiryMessage({
      intent: 'plan',
      institute: 'Riverstone English Academy',
      appName: 'Riverstone Learn',
      instituteEdited: true,
      appNameEdited: false,
      style: 'professional',
      styleEdited: false,
      primary: '#17345B',
      secondary: '#E98130',
      colorsEdited: false,
      appearance: 'light',
      selectedPlan: 'basic',
      selectedAddOns: [],
      showPrices: false,
    })
    expect(hiddenPriceMsg).not.toContain('₹')
    expect(hiddenPriceMsg).toContain('Could you share a quote and explain the setup and running costs?')
  })

  it('keeps design style and plan independent and encodes newlines & ampersands once', () => {
    const msg = buildEnquiryMessage({
      intent: 'plan',
      institute: 'R&D English Academy',
      appName: 'R&D Learn',
      instituteEdited: true,
      appNameEdited: true,
      style: 'professional',
      styleEdited: true,
      primary: '#17345B',
      secondary: '#E98130',
      colorsEdited: false,
      appearance: 'light',
      selectedPlan: 'basic',
      selectedAddOns: [],
      showPrices: true,
    })
    expect(msg).toContain('I’m interested in Basic for R&D English Academy at ₹9,999.')
    expect(msg).toContain('Design style: Professional (light), #17345B and #E98130')

    const url = buildWhatsappUrl('919876543210', msg)
    expect(url).toMatch(/^https:\/\/wa\.me\/919876543210\?text=/)
    expect(url).toContain('R%26D')
    expect(decodeURIComponent(url!.split('?text=')[1]!)).toBe(msg)

    expect(buildWhatsappUrl('', msg)).toBeNull()
    expect(getEnquiryCtaLabel({ whatsappConfigured: false })).toBe('Write my enquiry')
    expect(getEnquiryCtaLabel({ whatsappConfigured: true })).toBe('Discuss my app on WhatsApp')
    expect(getEnquiryCtaLabel({ whatsappConfigured: true, isBetaRequest: true })).toBe(
      'Request beta access',
    )
  })
})
