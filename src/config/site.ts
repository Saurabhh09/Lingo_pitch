export interface SiteConfig {
  productName: string
  studioName: string
  salesTitle: string
  language: string
  currency: string
  betaUrl: string
  betaEnabled: boolean
  pricingApproved: boolean
  showDraftPrices: boolean
  siteOrigin: string
  whatsappNumber: string
  whatsappConfigured: boolean
}

/** Strict boolean parser: only exact string "true" evaluates to true. */
export function parseStrictBoolean(value: string | undefined): boolean {
  return value === 'true'
}

/**
 * Approved-by-default parser for public pricing visibility.
 * Missing or empty VITE_PRICING_APPROVED keeps approved prices visible in production.
 * Only an explicit "false" switches the site into quote-only mode.
 */
export function parsePricingVisibility(value: string | undefined): boolean {
  if (value === undefined) return true
  const trimmed = value.trim()
  if (trimmed === '') return true
  return trimmed !== 'false'
}

/**
 * Validates an international WhatsApp number:
 * digits only, country code included, no leading zero, 8–15 digits.
 */
export function normalizeWhatsappNumber(raw: string | undefined): string {
  if (!raw) return ''
  const trimmed = raw.trim()
  if (!/^[1-9]\d{7,14}$/.test(trimmed)) return ''
  return trimmed
}

export function buildSiteConfig(env: {
  VITE_BETA_ENABLED?: string
  VITE_PRICING_APPROVED?: string
  VITE_SITE_ORIGIN?: string
  VITE_WHATSAPP_NUMBER?: string
  DEV?: boolean
}): SiteConfig {
  const betaEnabled = parseStrictBoolean(env.VITE_BETA_ENABLED)
  const pricingApproved = parsePricingVisibility(env.VITE_PRICING_APPROVED)
  const whatsappNumber = normalizeWhatsappNumber(env.VITE_WHATSAPP_NUMBER)
  const siteOrigin = (env.VITE_SITE_ORIGIN ?? 'https://lingopitch.vercel.app')
    .trim()
    .replace(/\/+$/, '')

  return {
    productName: 'Lingo',
    studioName: 'Niksau Studio',
    salesTitle: 'Lingo for Institutes',
    language: 'en-IN',
    currency: 'INR',
    betaUrl: 'https://lingo-ruby-three.vercel.app/',
    betaEnabled,
    pricingApproved,
    showDraftPrices: pricingApproved,
    siteOrigin,
    whatsappNumber,
    whatsappConfigured: whatsappNumber.length > 0,
  }
}

export const SITE_CONFIG: SiteConfig = buildSiteConfig({
  VITE_BETA_ENABLED: import.meta.env.VITE_BETA_ENABLED,
  VITE_PRICING_APPROVED: import.meta.env.VITE_PRICING_APPROVED,
  VITE_SITE_ORIGIN: import.meta.env.VITE_SITE_ORIGIN,
  VITE_WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER,
  DEV: import.meta.env.DEV,
})
