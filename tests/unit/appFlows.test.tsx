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

describe('updated pricing, add-ons, enquiry and release switches', () => {
  it('hides beta URL and unapproved fees when release switches are off', () => {
    const { container } = renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_PRICING_APPROVED: 'false',
      VITE_WHATSAPP_NUMBER: '',
      DEV: false,
    })

    const mainContent = document.querySelector('main')!
    const footerContent = document.querySelector('footer')!
    expect(mainContent.innerHTML).not.toContain('lingo-ruby-three.vercel.app')
    expect(footerContent.innerHTML).not.toContain('lingo-ruby-three.vercel.app')

    const headerBetaLink = within(document.querySelector('header')!).getByRole('link', {
      name: /Test beta app/i,
    })
    expect(headerBetaLink).toHaveAttribute('href', 'https://lingo-ruby-three.vercel.app/')
    expect(headerBetaLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(
      screen.getAllByRole('button', { name: /Request access to the working beta/i }).length,
    ).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('link', { name: /Try a sample now/i })).toBeInTheDocument()
    expect(screen.getAllByText('Request a quote').length).toBe(3)
    expect(screen.queryByText('₹9,999')).not.toBeInTheDocument()
    expect(screen.queryByText('₹29,999')).not.toBeInTheDocument()
    expect(screen.queryByText('₹49,999')).not.toBeInTheDocument()
    expect(container.innerHTML).not.toMatch(/4,999|14,999|24,999/)
  })

  it('shows all three new prices, removes old prices, and opens approved beta link', async () => {
    const user = userEvent.setup()
    const { container } = renderWithConfig({
      VITE_BETA_ENABLED: 'true',
      VITE_PRICING_APPROVED: 'true',
      VITE_WHATSAPP_NUMBER: '919876543210',
      DEV: false,
    })

    expect(screen.getByText('₹9,999')).toBeInTheDocument()
    expect(screen.getByText('₹29,999')).toBeInTheDocument()
    expect(screen.getByText('₹49,999')).toBeInTheDocument()
    expect(screen.getByText('Recommended for groups')).toBeInTheDocument()
    expect(
      screen.getByText(/Teacher tools are built to the agreed scope after order confirmation/i),
    ).toBeInTheDocument()
    expect(container.innerHTML).not.toMatch(/₹4,999|₹14,999|₹24,999/)

    const betaButtons = screen.getAllByRole('button', { name: /Try the live beta/i })
    await user.click(betaButtons[0]!)
    const dialog = screen.getByRole('dialog')
    const link = within(dialog).getByRole('link', { name: /Open live beta/i })
    expect(link).toHaveAttribute('href', 'https://lingo-ruby-three.vercel.app/')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('updates enquiry dynamically across Professional + 2 add-ons -> Basic -> cleared add-ons', async () => {
    const user = userEvent.setup()
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_PRICING_APPROVED: 'true',
      VITE_WHATSAPP_NUMBER: '',
      DEV: false,
    })

    // Type custom academy name
    fireEvent.change(screen.getByLabelText(/Academy name/i), {
      target: { value: 'Riverstone English Academy' },
    })

    // Select 2 optional add-ons
    await user.click(screen.getByRole('button', { name: 'Curriculum integration' }))
    await user.click(screen.getByRole('button', { name: 'Assignment management' }))

    // Click Discuss Professional
    await user.click(screen.getByRole('button', { name: 'Discuss Professional' }))
    const dialog = screen.getByRole('dialog', { name: 'Discuss your app' })
    const textarea = within(dialog).getByRole('textbox')
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Professional for Riverstone English Academy at ₹29,999. Could you also quote separately for curriculum integration and assignment management? I’d like to understand the setup and ongoing costs.',
    )

    // Switch to Basic inside dialog — no stale ₹29,999!
    await user.click(within(dialog).getByRole('button', { name: 'Basic' }))
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Basic for Riverstone English Academy at ₹9,999. Could you also quote separately for curriculum integration and assignment management? I’d like to understand the setup and ongoing costs.',
    )

    // Clear all add-ons inside dialog
    await user.click(within(dialog).getByRole('button', { name: 'Clear all' }))
    expect(textarea).toHaveValue(
      'Hi Niksau Studio, I’m interested in Basic for Riverstone English Academy at ₹9,999. I’d like to understand the setup and ongoing costs.',
    )
  })

  it('runs a sample practice question with wrong retry and single +10 XP update', async () => {
    const user = userEvent.setup()
    renderWithConfig({
      VITE_BETA_ENABLED: 'false',
      VITE_PRICING_APPROVED: 'true',
      DEV: false,
    })

    const practiceSection = document.getElementById('practice')!
    const q = within(practiceSection)

    await user.click(q.getByRole('button', { name: /Where you have been\?/i }))
    expect(q.getByText(/Hint:/i)).toBeInTheDocument()
    await user.click(q.getByRole('button', { name: /Try again/i }))

    await user.click(q.getByRole('button', { name: /It's been ages! How have you been\?/i }))
    expect(q.getByText(/1,250 XP/i)).toBeInTheDocument()
  })
})
