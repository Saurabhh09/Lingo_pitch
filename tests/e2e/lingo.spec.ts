import { expect, test } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const SHOTS_DIR = path.resolve('tests/e2e/screenshots')

test.beforeAll(() => {
  fs.mkdirSync(SHOTS_DIR, { recursive: true })
})

test('updated pricing cards, comparison, add-ons, dynamic enquiry and classroom labels at 1440px', async ({ page }) => {
  const consoleErrors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => consoleErrors.push(err.message))

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  // Check zero old prices in DOM
  const bodyText = await page.evaluate(() => document.body.innerText)
  expect(bodyText).not.toMatch(/₹4,999|₹14,999|₹24,999|₹25,000/)

  // Verify new pricing cards & prices
  const plans = page.locator('#plans')
  await plans.scrollIntoViewIfNeeded()
  await expect(plans).toContainText('How would you like your students to practise?')
  await expect(plans).toContainText('₹9,999')
  await expect(plans).toContainText('₹29,999')
  await expect(plans).toContainText('₹49,999')
  await expect(plans).toContainText('Recommended for groups')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-1440-cards.png') })

  // Expand comparison table and capture
  await plans.getByText('Compare what is included in each plan').click()
  await expect(plans).toContainText('Teacher login and dashboard (scoped post-confirmation)')
  await page.locator('table').scrollIntoViewIfNeeded()
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-1440-comparison.png') })

  // Select two add-ons and capture #add-ons
  const addOns = page.locator('#add-ons')
  await addOns.scrollIntoViewIfNeeded()
  await addOns.getByRole('button', { name: 'Curriculum integration' }).click()
  await addOns.getByRole('button', { name: 'Assignment management' }).click()
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-1440-addons.png') })

  // Type genuine academy name
  await page.locator('#studio-institute-name').fill('Riverstone English Academy')

  // Open Professional enquiry with 2 add-ons
  await plans.getByRole('button', { name: 'Discuss Professional' }).click()
  const dialog = page.getByRole('dialog', { name: 'Discuss your app' })
  await expect(dialog.locator('textarea')).toHaveValue(
    /Hi Niksau Studio, I’m interested in Professional for Riverstone English Academy at ₹29,999\. Could you also quote separately for curriculum integration and assignment management\?/,
  )
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-1440-enquiry-pro-addons.png') })

  // Switch to Basic -> verify ₹9,999 and no stale ₹29,999
  await dialog.getByRole('button', { name: 'Basic' }).click()
  await expect(dialog.locator('textarea')).toHaveValue(/Basic for Riverstone English Academy at ₹9,999/)
  await expect(dialog.locator('textarea')).not.toHaveValue(/29,999/)

  // Clear add-ons -> verify omitted
  await dialog.getByRole('button', { name: 'Clear all' }).click()
  await expect(dialog.locator('textarea')).not.toHaveValue(/curriculum integration/)
  await page.keyboard.press('Escape')

  // Verify classroom static friend example + Professional and above label
  const game = page.locator('#game')
  await game.scrollIntoViewIfNeeded()
  await expect(game).toContainText('Professional and above')
  await expect(game).toContainText('Find Kabir by username → Add friend → Challenge Kabir')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'game-1440-labels.png') })

  expect(consoleErrors).toEqual([])
})

test('pricing cards, expanded comparison and add-ons at 390px with zero overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const plans = page.locator('#plans')
  await plans.scrollIntoViewIfNeeded()
  await expect(plans).toContainText('₹9,999')
  await expect(plans).toContainText('₹29,999')
  await expect(plans).toContainText('₹49,999')
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-390-cards.png') })

  await plans.getByText('Compare what is included in each plan').click()
  await page.locator('#add-ons').scrollIntoViewIfNeeded()
  await page.screenshot({ path: path.join(SHOTS_DIR, 'pricing-390-addons.png') })

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(2)
})
