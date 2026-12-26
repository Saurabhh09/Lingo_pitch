import { expect, test } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const SHOTS_DIR = path.resolve('tests/e2e/screenshots')

test.beforeAll(() => {
  fs.mkdirSync(SHOTS_DIR, { recursive: true })
})

test('production build at 1440px: visible prices, desktop header buttons, add-ons, enquiry and OG image', async ({ page, request }) => {
  const consoleErrors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(err.message))

  // Verify real PNG share image is served with image/png
  const imgResp = await request.get('/lingo-institutes-share.png')
  expect(imgResp.status()).toBe(200)
  expect(imgResp.headers()['content-type']).toContain('image/png')

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  // Desktop header shows Preview your app + Test beta app side by side
  const header = page.locator('header')
  await expect(header.getByRole('link', { name: 'Preview your app' })).toBeVisible()
  const headerBeta = header.getByRole('link', { name: /Test beta app/i })
  await expect(headerBeta).toBeVisible()
  await expect(headerBeta).toHaveAttribute('href', 'https://lingo-ruby-three.vercel.app/')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-desktop-1440-hero.png') })

  // Prices visible WITHOUT clicking or setting any special env flag
  const plans = page.locator('#plans')
  await plans.scrollIntoViewIfNeeded()
  await expect(plans).toContainText('₹9,999')
  await expect(plans).toContainText('₹29,999')
  await expect(plans).toContainText('₹49,999')
  await expect(plans).not.toContainText('Request a quote')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-desktop-1440-pricing.png') })

  // Expand comparison + pick 2 extras
  await plans.getByText('Compare what is included in each plan').click()
  const addOns = page.locator('#add-ons')
  await addOns.scrollIntoViewIfNeeded()
  await addOns.getByRole('button', { name: 'Curriculum integration' }).click()
  await addOns.getByRole('button', { name: 'Assignment management' }).click()
  await expect(addOns).toContainText('2 selected')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-desktop-1440-addons.png') })

  // Review sheet with River & Stone
  await page.locator('#studio-institute-name').fill('River & Stone')
  await plans.getByRole('button', { name: 'Discuss Professional' }).click()
  const dialog = page.getByRole('dialog', { name: 'Discuss your app' })
  await expect(dialog.locator('textarea')).toHaveValue(/Professional for River & Stone at ₹29,999/)
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-desktop-1440-enquiry.png') })
  await page.keyboard.press('Escape')

  expect(consoleErrors).toEqual([])
})

test('mobile 390px and tablet 768px: Test beta app below Preview your own app, clean 3-lines menu, zero overflow', async ({ page }) => {
  // 390px phone
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  // Test beta app is visible directly below Preview your own app in Hero
  const previewBtn = page.locator('#top').getByRole('link', { name: 'Preview your own app' })
  const betaBtn = page.locator('#top').getByRole('link', { name: /Test beta app/i })
  await expect(previewBtn).toBeVisible()
  await expect(betaBtn).toBeVisible()
  const previewBox = await previewBtn.boundingBox()
  const betaBox = await betaBtn.boundingBox()
  expect(betaBox!.y).toBeGreaterThan(previewBox!.y + 10)
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-mobile-390-hero.png') })

  // Hamburger drawer opens ONLY the 5 nav links (NO Test beta app inside!)
  await page.getByRole('button', { name: /Open navigation menu/i }).click()
  const navDialog = page.getByRole('dialog', { name: 'Navigate' })
  await expect(navDialog.getByRole('link', { name: 'How it works' })).toBeVisible()
  await expect(navDialog.getByRole('link', { name: 'App preview' })).toBeVisible()
  await expect(navDialog.getByRole('link', { name: 'Try a lesson' })).toBeVisible()
  await expect(navDialog.getByRole('link', { name: 'Plans' })).toBeVisible()
  await expect(navDialog.getByRole('link', { name: 'FAQ' })).toBeVisible()
  await expect(navDialog.getByRole('link', { name: /Test beta app/i })).toHaveCount(0)
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-mobile-390-menu.png') })
  await page.keyboard.press('Escape')

  // Check mobile pricing + zero horizontal overflow across 360, 390, 768
  for (const vp of [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
  ]) {
    await page.setViewportSize(vp)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow, `Overflow at ${vp.width}px`).toBeLessThanOrEqual(2)
  }

  // Capture 768px tablet menu to prove Test beta app is NOT merged inside 3 lines
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.getByRole('button', { name: /Open navigation menu/i }).click()
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-tablet-768-menu.png') })
  await page.keyboard.press('Escape')

  // Capture 390px pricing
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('#plans').scrollIntoViewIfNeeded()
  await page.screenshot({ path: path.join(SHOTS_DIR, 'final-mobile-390-pricing.png') })
})
