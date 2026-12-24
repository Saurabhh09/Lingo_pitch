import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG, type SiteConfig } from '../config/site'
import { useStudio } from '../state/StudioProvider'
import { Button, ButtonLink } from './Button'
import { Dialog } from './Dialog'

/**
 * Single component for every working-beta entry across the site.
 * When betaEnabled is false, NEVER puts the beta URL into the DOM markup.
 */
export function BetaLink({
  variant = 'secondary',
  compact = false,
  className = '',
  config = SITE_CONFIG,
}: {
  variant?: 'primary' | 'secondary' | 'ghost' | 'darkOutline'
  compact?: boolean
  className?: string
  config?: SiteConfig
}) {
  const { dispatch } = useStudio()
  const [noticeOpen, setNoticeOpen] = useState(false)

  if (!config.betaEnabled) {
    return (
      <Button
        variant={variant}
        compact={compact}
        className={className}
        onClick={() => dispatch({ type: 'OPEN_ENQUIRY', intent: 'beta' })}
      >
        Request access to the working beta
      </Button>
    )
  }

  return (
    <>
      <Button
        variant={variant}
        compact={compact}
        className={className}
        onClick={() => setNoticeOpen(true)}
      >
        <span>Try the live beta</span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </Button>

      <Dialog
        open={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        title="Opening the separate working beta"
        subtitle="A quick note before you open Lingo in a new tab."
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ color: 'var(--color-muted)' }}>
            This opens the separate Lingo working beta for adult English training
            audiences. It is not customised with your preview logo or colours, may
            require an account, and is tested by the developer on web and Android
            (iPhone testing is pending).
          </p>
          <p
            style={{
              padding: '12px 14px',
              background: 'var(--color-lavender)',
              borderRadius: 12,
              fontSize: '0.92rem',
              color: 'var(--color-ink)',
            }}
          >
            Intended for adult learners, institute owners and trainers evaluating the
            working beta. Review provider terms before using AI-assisted features
            with your batches.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <ButtonLink
              variant="primary"
              href={config.betaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setNoticeOpen(false)}
            >
              <span>Open live beta</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </ButtonLink>
            <Button variant="secondary" onClick={() => setNoticeOpen(false)}>
              Stay on preview
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  )
}
