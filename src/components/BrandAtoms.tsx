import type { ReactNode } from 'react'
import mascotUrl from '../assets/mascot.webp'

export function SproutMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 23c0-7-5-12-13-12 0 8 5 13 13 12Z"
        fill="#69CE18"
        stroke="#287643"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M32 23c0-7 5-12 13-12 0 8-5 13-13 12Z"
        fill="#7CE02B"
        stroke="#287643"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <rect
        x="15"
        y="22"
        width="34"
        height="30"
        rx="16"
        fill="#69CE18"
        stroke="#287643"
        strokeWidth="2.8"
      />
      <circle cx="25.5" cy="36" r="2.6" fill="#19182C" />
      <circle cx="38.5" cy="36" r="2.6" fill="#19182C" />
      <path
        d="M27.5 42c1.5 1.8 3 2.5 4.5 2.5s3-.7 4.5-2.5"
        stroke="#19182C"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <ellipse cx="24" cy="53" rx="4.5" ry="2.4" fill="#FFB54A" stroke="#C67414" strokeWidth="1.5" />
      <ellipse cx="40" cy="53" rx="4.5" ry="2.4" fill="#FFB54A" stroke="#C67414" strokeWidth="1.5" />
    </svg>
  )
}

export function MascotAvatar({
  size = 56,
  alt = 'Lingo sprout mascot waving',
  className = '',
}: {
  size?: number
  alt?: string
  className?: string
}) {
  return (
    <img
      src={mascotUrl}
      width={size}
      height={size}
      alt={alt}
      className={className}
      style={{
        width: size,
        height: size,
        objectFit: 'cover',
        objectPosition: 'center 25%',
        borderRadius: Math.round(size * 0.28),
        display: 'block',
        flexShrink: 0,
      }}
    />
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  dark = false,
  id,
  badge,
}: {
  eyebrow?: string
  title: string
  lead?: string
  align?: 'left' | 'center'
  dark?: boolean
  id?: string
  badge?: ReactNode
}) {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === 'center' ? 700 : 680,
        marginInline: align === 'center' ? 'auto' : undefined,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        alignItems: align === 'center' ? 'center' : 'flex-start',
      }}
    >
      {(eyebrow || badge) && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10,
            justifyContent: align === 'center' ? 'center' : 'flex-start',
          }}
        >
          {eyebrow && (
            <span
              className="eyebrow"
              style={dark ? { color: '#7BF0C8' } : undefined}
            >
              {eyebrow}
            </span>
          )}
          {badge}
        </div>
      )}
      <h2 id={id} style={dark ? { color: '#F7F8FC' } : undefined}>
        {title}
      </h2>
      {lead && (
        <p
          className="lead"
          style={dark ? { color: '#C6C8DF' } : undefined}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
