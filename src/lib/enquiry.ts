import { ACADEMY_STYLE_MAP, type StyleId } from '../data/academyStyles'
import { PLAN_MAP, type PlanId } from '../data/plans'
import { normalizeWhatsappNumber } from '../config/site'
import { formatInr } from './formatting'

export type EnquiryIntent = 'general' | 'studio' | 'plan' | 'addons' | 'beta'

export interface EnquiryContext {
  intent: EnquiryIntent
  institute: string
  appName: string
  instituteEdited: boolean
  appNameEdited: boolean
  style: StyleId
  styleEdited: boolean
  primary: string
  secondary: string
  colorsEdited: boolean
  appearance: 'light' | 'dark'
  selectedPlan: PlanId | null
  selectedAddOns: readonly string[]
  showPrices: boolean
}

function formatList(items: readonly string[]): string {
  const unique = Array.from(
    new Set(items.map((item) => item.trim()).filter((item) => item.length > 0)),
  )
  const lowered = unique.map((item) => item.toLowerCase())
  if (lowered.length === 0) return ''
  if (lowered.length === 1) return lowered[0]!
  if (lowered.length === 2) return `${lowered[0]} and ${lowered[1]}`
  return `${lowered.slice(0, -1).join(', ')} and ${lowered[lowered.length - 1]}`
}

/**
 * Generates an accurate, plain-text enquiry message.
 * - Never leaks the untouched "Maple English Academy" default.
 * - Omits plan and price if no plan was chosen.
 * - Asks for a quote if prices are explicitly hidden.
 * - Keeps design style (e.g. Professional design) strictly independent of plan (e.g. Professional plan).
 * - Excludes uploaded logos, quiz answers, practice topics and learner details.
 */
export function buildEnquiryMessage(ctx: EnquiryContext): string {
  const cleanInstitute = ctx.institute.trim()
  const cleanApp = ctx.appName.trim()
  const hasCustomInstitute = ctx.instituteEdited && cleanInstitute.length > 0
  const hasCustomApp = ctx.appNameEdited && cleanApp.length > 0
  const hasStyleChoice = ctx.styleEdited || ctx.colorsEdited
  const formattedAddOns = formatList(ctx.selectedAddOns)
  const hasAddOns = formattedAddOns.length > 0
  const plan = ctx.selectedPlan ? PLAN_MAP[ctx.selectedPlan] : null

  if (ctx.intent === 'beta') {
    const opener = hasCustomInstitute
      ? `Hi Niksau Studio, I’d like to request access to the working beta of Lingo for ${cleanInstitute}.`
      : 'Hi Niksau Studio, I’d like to request access to the working beta of Lingo.'
    const parts = [opener]
    if (plan) {
      parts.push(
        ctx.showPrices
          ? `I’m also interested in ${plan.name} at ${formatInr(plan.priceINR)}.`
          : `I’m also interested in a quote for ${plan.name}.`,
      )
    }
    if (hasAddOns) {
      parts.push(`Could you quote separately for ${formattedAddOns}?`)
    }
    parts.push('Please share how I can try the working beta.')
    return parts.join('\n\n')
  }

  const lines: string[] = []

  if (plan) {
    const forPart = hasCustomInstitute ? ` for ${cleanInstitute}` : ''
    const pricePart = ctx.showPrices ? ` at ${formatInr(plan.priceINR)}` : ''
    let sentence = `Hi Niksau Studio, I’m interested in ${plan.name}${forPart}${pricePart}.`
    if (hasAddOns) {
      sentence += ` Could you quote separately for ${formattedAddOns}?`
      sentence += ' I’d also like to understand the setup and running costs.'
    } else if (!ctx.showPrices) {
      sentence += ' Could you share a quote and explain the setup and running costs?'
    } else {
      sentence += ' I’d like to understand the setup and running costs.'
    }
    lines.push(sentence)
  } else {
    let sentence = hasCustomInstitute
      ? `Hi Niksau Studio, I explored the Lingo preview for ${cleanInstitute}.`
      : 'Hi Niksau Studio, I explored the Lingo for Institutes preview.'
    if (hasAddOns) {
      sentence += ` Could you quote separately for ${formattedAddOns}?`
      sentence += ' I’d also like to understand the setup and running costs.'
    } else if (!ctx.showPrices) {
      sentence += ' Could you share a quote and explain the setup and running costs?'
    } else {
      sentence += ' I’d like help choosing a plan and understanding the setup and running costs.'
    }
    lines.push(sentence)
  }

  if (hasCustomApp || hasStyleChoice) {
    const stylePreset = ACADEMY_STYLE_MAP[ctx.style]
    const details: string[] = []
    if (hasCustomApp) {
      details.push(`App name: ${cleanApp}`)
    }
    if (hasStyleChoice) {
      details.push(
        `Design style: ${stylePreset.label} (${ctx.appearance}), ${ctx.primary.toUpperCase()} and ${ctx.secondary.toUpperCase()}`,
      )
    }
    lines.push(details.join(' · '))
  }

  return lines.join('\n\n')
}

export function buildWhatsappUrl(rawNumber: string, message: string): string | null {
  const digits = normalizeWhatsappNumber(rawNumber)
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function getEnquiryCtaLabel(options: {
  whatsappConfigured: boolean
  isBetaRequest?: boolean
}): string {
  if (options.isBetaRequest) return 'Request beta access'
  return options.whatsappConfigured ? 'Discuss my app on WhatsApp' : 'Write my enquiry'
}
