import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppContent } from '../../src/App'
import { buildSiteConfig } from '../../src/config/site'
import { StudioProvider } from '../../src/state/StudioProvider'

function renderWithConfig(overrides: {
  VITE_BETA_ENABLED?: string
  VITE_PRICING_APPROVED?: string
  VITE_WHATSAPP_NUMBER?: string
  DEV?: boolean
}) {
  const config = buildSiteConfig(overrides)
  return render(
    <StudioProvider>
      <AppContent config={config} />
    </StudioProvider>,
  )
}

describe('final production fixes: pricing, add-ons, enquiry, header menu and beta modes', () => {
  it('shows approved prices by default when VITE_PRICING_APPROVED is unset in production', () => {
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_WHATSAPP_NUMBER: '',
      DEV: false,
    })

    expect(screen.getByText('₹9,999')).toBeInTheDocument()
    expect(screen.getByText('₹29,999')).toBeInTheDocument()
    expect(screen.getByText('₹49,999')).toBeInTheDocument()
    expect(screen.queryByText('Request a quote')).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Write my enquiry/i }).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByRole('button', { name: /Request beta access/i }).length).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('link', { name: /Try a sample now/i })).toBeInTheDocument()

    // Main/footer omit beta URL when betaEnabled is false; header keeps explicit Test beta app link
    expect(document.querySelector('main')!.querySelectorAll('a[href*="lingo-ruby-three.vercel.app"]').length).toBe(1) // mobile Hero button
    expect(document.querySelector('footer')!.innerHTML).not.toContain('lingo-ruby-three.vercel.app')
    const headerBetaLink = within(document.querySelector('header')!).getByRole('link', {
      name: /Test beta app/i,
    })
    expect(headerBetaLink).toHaveAttribute('href', 'https://lingo-ruby-three.vercel.app/')
    expect(headerBetaLink).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('respects explicit VITE_PRICING_APPROVED=false quote-only mode', () => {
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_PRICING_APPROVED: 'false',
      DEV: false,
    })
    expect(screen.getAllByText('Request a quote').length).toBe(3)
    expect(screen.queryByText('₹9,999')).not.toBeInTheDocument()
  })

  it('opens approved beta link when VITE_BETA_ENABLED=true', async () => {
    const user = userEvent.setup()
    renderWithConfig({
      VITE_BETA_ENABLED: 'true',
      VITE_PRICING_APPROVED: 'true',
      VITE_WHATSAPP_NUMBER: '919876543210',
      DEV: false,
    })

    const betaButtons = screen.getAllByRole('button', { name: /Try the live beta/i })
    await user.click(betaButtons[0]!)
    const dialog = screen.getByRole('dialog')
    const link = within(dialog).getByRole('link', { name: /Open live beta/i })
    expect(link).toHaveAttribute('href', 'https://lingo-ruby-three.vercel.app/')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('keeps mobile hamburger drawer strictly to nav links (no Test beta app inside)', async () => {
    const user = userEvent.setup()
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      DEV: false,
    })

    await user.click(screen.getByRole('button', { name: /Open navigation menu/i }))
    const dialog = screen.getByRole('dialog', { name: 'Navigate' })
    expect(within(dialog).getByRole('link', { name: 'How it works' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'App preview' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'Try a lesson' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'Plans' })).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: 'FAQ' })).toBeInTheDocument()
    expect(within(dialog).queryByRole('link', { name: /Test beta app/i })).not.toBeInTheDocument()
  })

  it('updates enquiry dynamically across River & Stone + Professional + 2 add-ons -> Basic -> cleared', async () => {
    const user = userEvent.setup()
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_WHATSAPP_NUMBER: '',
      DEV: false,
    })

    fireEvent.change(screen.getByLabelText(/Academy name/i), {
      target: { value: 'River & Stone' },
    })

    await user.click(screen.getByRole('button', { name: 'Curriculum integration' }))
    await user.click(screen.getByRole('button', { name: 'Assignment management' }))
    expect(screen.getByText('2 selected')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Discuss Professional' }))
    const dialog = screen.getByRole('dialog', { name: 'Discuss your app' })
    const textarea = within(dialog).getByRole('textbox')
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Professional for River & Stone at ₹29,999. Could you quote separately for curriculum integration and assignment management? I’d also like to understand the setup and running costs.',
    )

    await user.click(within(dialog).getByRole('button', { name: 'Basic' }))
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Basic for River & Stone at ₹9,999. Could you quote separately for curriculum integration and assignment management? I’d also like to understand the setup and running costs.',
    )

    await user.click(within(dialog).getByRole('button', { name: 'Clear all' }))
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Basic for River & Stone at ₹9,999. I’d like to understand the setup and running costs.',
    )

    await user.click(within(dialog).getByRole('button', { name: 'No plan yet' }))
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I explored the Lingo preview for River & Stone. I’d like help choosing a plan and understanding the setup and running costs.',
    )
  })
})
