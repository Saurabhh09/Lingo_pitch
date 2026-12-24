import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost' | 'darkOutline'

interface SharedProps {
  variant?: Variant
  compact?: boolean
  full?: boolean
  className?: string
  children: ReactNode
}

export function Button({
  variant = 'primary',
  compact = false,
  full = false,
  className = '',
  children,
  type = 'button',
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = [
    styles.btn,
    styles[variant],
    compact ? styles.compact : '',
    full ? styles.full : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  compact = false,
  full = false,
  className = '',
  children,
  ...props
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = [
    styles.btn,
    styles[variant],
    compact ? styles.compact : '',
    full ? styles.full : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <a className={classes} {...props}>
      {children}
    </a>
  )
}
