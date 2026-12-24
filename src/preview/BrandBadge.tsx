import { displayInstituteName, deriveInitials } from '../lib/formatting'
import type { BrandState } from '../state/StudioProvider'

export function BrandBadge({
  brand,
  size = 40,
  radius = 12,
}: {
  brand: Pick<BrandState, 'institute' | 'logoObjectUrl'>
  size?: number
  radius?: number
}) {
  const fullName = displayInstituteName(brand.institute)
  if (brand.logoObjectUrl) {
    return (
      <span
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: '#FFFFFF',
          border: '1px solid rgba(25, 24, 44, 0.12)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 4,
          overflow: 'hidden',
          flexShrink: 0,
        }}
        title={fullName}
      >
        <img
          src={brand.logoObjectUrl}
          alt={`${fullName} logo`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </span>
    )
  }

  return (
    <span
      aria-label={`${fullName} monogram`}
      title={fullName}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: 'var(--pv-primary-fill)',
        color: 'var(--pv-primary-fill-ink)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: Math.max(11, Math.round(size * 0.36)),
        letterSpacing: '-0.02em',
        flexShrink: 0,
        border: '1px solid rgba(255,255,255,0.14)',
      }}
    >
      {deriveInitials(fullName)}
    </span>
  )
}
