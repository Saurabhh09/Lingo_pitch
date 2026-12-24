export type PlanId = 'basic' | 'professional' | 'premium'

export interface PlanDefinition {
  id: PlanId
  name: string
  priceINR: number
  badge?: string
  lead: string
  features: readonly string[]
  scopeNote?: string
  revisions: number
  bugFixDays: number
  cta: string
  highlighted: boolean
}

export interface ComparisonRow {
  feature: string
  basic: string
  professional: string
  premium: string
}

export const PRICING_HEADING = 'How would you like your students to practise?'

export const PRICING_SUBHEADING =
  'Every plan includes your academy’s name, logo and colours. Choose independent practice, group challenges or teacher-led learning.'

export const FEE_LABEL = 'One-time setup and customisation'

export const PRICING_FOOTNOTE =
  'We’ll confirm the full scope and ongoing costs in writing before your 50% advance.'

export const ADD_ONS_HEADING = 'Need something extra for your academy?'

export const ADD_ONS_SUBHEADING =
  'Want learners to practise from your own course material, or teachers to set weekly assignments? Select the features you’d like us to explore.'

export const ADD_ONS_NOTE =
  'Optional paid add-ons for any plan. We’ll check feasibility and quote separately before development.'

export const ADD_ONS_CTA = 'Discuss custom features'

/**
 * Approved commercial offer — single source of truth.
 * Format with Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).
 * Production builds hide prices unless VITE_PRICING_APPROVED === "true".
 */
export const PLANS: readonly PlanDefinition[] = [
  {
    id: 'basic',
    name: 'Basic',
    priceINR: 9999,
    lead: 'For learners practising on their own',
    features: [
      'Branded web app with individual accounts',
      'English lessons, vocabulary and speaking practice',
      'Solo games with ready-made topics',
      'Saved progress, streaks and rewards',
    ],
    revisions: 1,
    bugFixDays: 15,
    cta: 'Discuss Basic',
    highlighted: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    priceINR: 29999,
    badge: 'Recommended for groups',
    lead: 'For classmates practising together',
    features: [
      'Everything in Basic, plus a branded Android build',
      'AI practice on custom topics for eligible learners',
      'Friend circles and direct challenges',
      'Private game rooms, Hacker mode and live standings',
      'Trainer onboarding and live spectator view',
    ],
    revisions: 2,
    bugFixDays: 30,
    cta: 'Discuss Professional',
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    priceINR: 49999,
    lead: 'For teachers managing batches',
    features: [
      'Everything in Professional',
      'Teacher login and dashboard',
      'Individual student progress overview',
      'Create batches and manage learners',
      'Send in-app announcements to one batch or everyone',
    ],
    scopeNote:
      'Teacher tools are built to the agreed scope after order confirmation. They aren’t in the current beta.',
    revisions: 3,
    bugFixDays: 60,
    cta: 'Discuss Premium',
    highlighted: false,
  },
] as const

export const PLAN_MAP: Record<PlanId, PlanDefinition> = {
  basic: PLANS[0]!,
  professional: PLANS[1]!,
  premium: PLANS[2]!,
}

export const ADD_ONS = [
  'Custom game themes',
  'Curriculum integration',
  'Advanced analytics',
  'Assignment management',
  'Attendance management',
  'Additional AI tools',
] as const

export type AddOnName = (typeof ADD_ONS)[number]

export const PLAN_COMPARISON: readonly ComparisonRow[] = [
  {
    feature: 'Web deployment & domain configuration (domain cost not included)',
    basic: 'Included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Academy name, logo, colours & four studio colour styles',
    basic: 'Included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Accounts, saved progress, levels, listening, speaking, vocabulary, goals, rewards & supported reminders',
    basic: 'Included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Solo games with ready-made topics',
    basic: 'Included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Branded Android build (store publication not guaranteed)',
    basic: 'Not included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'AI practice on custom topics (eligible learners)',
    basic: 'Not included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Username search, friend requests, friend circles & direct challenges',
    basic: 'Not included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Private game rooms, Default & Hacker themes, live standings & host spectator view',
    basic: 'Not included',
    professional: 'Included',
    premium: 'Included',
  },
  {
    feature: 'Teacher login and dashboard (scoped post-confirmation)',
    basic: 'Not included',
    professional: 'Not included',
    premium: 'Included',
  },
  {
    feature: 'Individual student progress overview (scoped post-confirmation)',
    basic: 'Not included',
    professional: 'Not included',
    premium: 'Included',
  },
  {
    feature: 'Create batches and manage learners (scoped post-confirmation)',
    basic: 'Not included',
    professional: 'Not included',
    premium: 'Included',
  },
  {
    feature: 'In-app announcements to one batch or everyone (no push guarantee)',
    basic: 'Not included',
    professional: 'Not included',
    premium: 'Included',
  },
  {
    feature: 'Design / setup revisions included',
    basic: '1 revision',
    professional: '2 revisions',
    premium: '3 revisions',
  },
  {
    feature: 'Bug-fix support period',
    basic: '15 days',
    professional: '30 days',
    premium: '60 days',
  },
  {
    feature: 'Ongoing provider charges & optional maintenance',
    basic: 'Confirmed before advance',
    professional: 'Confirmed before advance',
    premium: 'Confirmed before advance',
  },
] as const
