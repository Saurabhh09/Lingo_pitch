export const INSTITUTE_FALLBACK = 'Your Academy'

const INR_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const INT_FORMATTER = new Intl.NumberFormat('en-IN')

export function formatInr(amount: number): string {
  return INR_FORMATTER.format(amount)
}

export function formatNumber(value: number): string {
  return INT_FORMATTER.format(value)
}

export function displayInstituteName(raw: string): string {
  const trimmed = raw.trim()
  return trimmed.length > 0 ? trimmed : INSTITUTE_FALLBACK
}

export function deriveAppName(institute: string): string {
  const clean = institute.trim()
  if (!clean) return 'Your App'
  const firstWord = clean.split(/\s+/)[0] ?? clean
  const trimmedWord = firstWord.replace(/[^\p{L}\p{N}&'-]+/gu, '')
  const base = (trimmedWord || firstWord).slice(0, 24)
  return `${base} Learn`.slice(0, 32)
}

/**
 * Safely derives 1–2 character monogram initials from any Unicode name
 * (handles ampersands, punctuation, emoji, Hindi Devanagari, and short names).
 */
export function deriveInitials(rawName: string): string {
  const name = displayInstituteName(rawName)
  const words = name
    .split(/[\s&/+-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0)

  const pickFirstGrapheme = (word: string): string => {
    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
      const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
      const iter = segmenter.segment(word)[Symbol.iterator]()
      const first = iter.next().value?.segment
      if (first) return first
    }
    return Array.from(word)[0] ?? ''
  }

  if (words.length >= 2) {
    const a = pickFirstGrapheme(words[0]!)
    const b = pickFirstGrapheme(words[1]!)
    return `${a}${b}`.toUpperCase()
  }
  const single = words[0] ?? 'Y'
  const chars = Array.from(single)
  if (chars.length >= 2 && /[A-Za-z0-9]/.test(chars[0]!) && /[A-Za-z0-9]/.test(chars[1]!)) {
    return `${chars[0]}${chars[1]}`.toUpperCase()
  }
  return pickFirstGrapheme(single).toUpperCase() || 'Y'
}

export function deriveRoomCode(rawInstitute: string): string {
  const ascii = rawInstitute
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4)
  const prefix = ascii.padEnd(4, 'L')
  return `${prefix}42`
}

export function clampText(raw: string, maxLength: number): string {
  return raw.slice(0, maxLength)
}
