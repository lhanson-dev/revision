import { expect, test, type Locator, type Page } from '@playwright/test'
import { seedExamAttemptBackend } from './exam-attempt-backend'

const storageKey = 'sb-xwwhshpmeogswxfjtpvq-auth-token'
const appPath = '/revision/app/'
const userId = '00000000-0000-4000-8000-000000000123'
const asCourseId = 'aqa:aqa-as:7131'
const aLevelCourseId = 'aqa:aqa-a-level:7132'

function isResponsiveLayout(page: Page) {
  return (page.viewportSize()?.width ?? 0) <= 960
}

async function seedSession(page: Page) {
  await seedExamAttemptBackend(page)
  await page.addInitScript(({ key, id }) => {
    const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' })).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
    const payload = btoa(JSON.stringify({ sub: id, aud: 'authenticated', exp: 4102444800 })).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
    const accessToken = `${header}.${payload}.synthetic`
    localStorage.setItem('revision:theme', 'dark')
    localStorage.setItem(key, JSON.stringify({
      access_token: accessToken,
      token_type: 'bearer',
      expires_in: 3600,
      expires_at: 4102444800,
      refresh_token: 'synthetic-refresh-token',
      user: {
        id,
        aud: 'authenticated',
        role: 'authenticated',
        email: 'course-theme-test@revision.invalid',
        email_confirmed_at: '2026-08-22T14:50:00.000Z',
        phone: '',
        app_metadata: { provider: 'email', providers: ['email'] },
        user_metadata: { first_name: 'Theme' },
        identities: [],
        created_at: '2026-08-22T14:50:00.000Z',
        updated_at: '2026-08-22T14:50:00.000Z',
      },
    }))
  }, { key: storageKey, id: userId })

  await page.route('**/auth/v1/user**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        id: userId,
        aud: 'authenticated',
        role: 'authenticated',
        email: 'course-theme-test@revision.invalid',
        email_confirmed_at: '2026-08-22T14:50:00.000Z',
        phone: '',
        app_metadata: { provider: 'email', providers: ['email'] },
        user_metadata: { first_name: 'Theme' },
        identities: [],
        created_at: '2026-08-22T14:50:00.000Z',
        updated_at: '2026-08-22T14:50:00.000Z',
      }),
    })
  })

  await page.route('**/rest/v1/profiles**', async (route) => {
    await route.fulfill({ status: 200, contentType: 'application/vnd.pgrst.object+json', body: JSON.stringify({ is_admin: false }) })
  })
  await page.route('**/rest/v1/learner_courses**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { user_id: userId, course_id: asCourseId, created_at: '2026-08-22T18:00:00.000Z' },
        { user_id: userId, course_id: aLevelCourseId, created_at: '2026-08-22T18:00:01.000Z' },
      ]),
    })
  })
  await page.route('**/rest/v1/learner_course_events**', async (route) => {
    await route.fulfill({ status: 201, contentType: 'application/json', body: '[]' })
  })
  await page.route('**/rest/v1/revision_assessments**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          assessment_id: '00000000-0000-4000-8000-000000000777',
          subject_id: 'business',
          course_id: asCourseId,
          module_id: null,
          title: 'AS Business public exam',
          assessment_date: '2099-06-10',
        },
      ]),
    })
  })

  for (const endpoint of [
    'learning_evidence',
    'learner_learn_exposures',
    'revision_availability_exceptions',
    'revision_planning_preferences',
    'revision_activity_events',
  ]) {
    await page.route(`**/rest/v1/${endpoint}**`, async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    })
  }

  await page.route('**/rest/v1/revision_availability_profiles**', async (route) => {
    await route.fulfill({ status: 200, contentType: 'application/json', body: 'null' })
  })
}

async function navigation(page: Page) {
  if (isResponsiveLayout(page)) {
    await page.getByRole('button', { name: 'Open menu' }).click()
    const drawer = page.getByRole('dialog', { name: 'Navigation menu' })
    await expect(drawer).toBeVisible()
    return drawer.getByRole('navigation', { name: 'Mobile navigation' })
  }
  return page.getByRole('navigation', { name: 'Primary navigation' })
}

async function clickNavigation(page: Page, label: string) {
  const nav = await navigation(page)
  await nav.getByRole('button', { name: label, exact: true }).click()
  if (isResponsiveLayout(page)) await expect(page.getByRole('dialog', { name: 'Navigation menu' })).toHaveCount(0)
}

async function themeStyles(locator: Locator, kind: 'surface' | 'accent') {
  return locator.evaluate((element, requestedKind) => {
    const style = getComputedStyle(element)
    const probe = document.createElement('span')
    probe.style.position = 'fixed'
    probe.style.pointerEvents = 'none'
    if (requestedKind === 'surface') probe.style.backgroundColor = 'var(--color-surface)'
    else probe.style.color = 'var(--color-accent-text)'
    element.appendChild(probe)
    const probeStyle = getComputedStyle(probe)
    const result = requestedKind === 'surface'
      ? { actual: style.backgroundColor, expected: probeStyle.backgroundColor }
      : { actual: style.color, expected: probeStyle.color }
    probe.remove()
    return result
  }, kind)
}

async function backgroundRoleStyles(locator: Locator, role: '--color-surface' | '--color-surface-soft' | '--color-inverse-action') {
  return locator.evaluate((element, requestedRole) => {
    const style = getComputedStyle(element)
    const probe = document.createElement('span')
    probe.style.position = 'fixed'
    probe.style.pointerEvents = 'none'
    probe.style.backgroundColor = `var(${requestedRole})`
    element.appendChild(probe)
    const result = { actual: style.backgroundColor, expected: getComputedStyle(probe).backgroundColor }
    probe.remove()
    return result
  }, role)
}

test('course overview uses the governed REV feature treatment and semantic dark surfaces', async ({ page }) => {
  await seedSession(page)
  await page.goto(appPath)

  const runtime = page.locator('.planner-runtime')
  await expect(runtime).toHaveAttribute('data-theme', 'dark')

  await clickNavigation(page, 'Courses')

  const courseCard = page.locator('.courses-programme-card').first()
  const courseCardSurface = await backgroundRoleStyles(courseCard, '--color-surface')
  expect(courseCardSurface.actual).toBe(courseCardSurface.expected)
  await expect(courseCard).toHaveCSS('border-radius', '20px')

  await clickNavigation(page, 'AQA AS Business')
  await expect(page.getByRole('heading', { name: 'Business', exact: true, level: 1 })).toBeVisible()

  // Identity is owned solely by the canonical CourseHeader. The Overview
  // chooses one useful next action and shows aggregate evidence, not a topic list.
  await expect(page.locator('.course-header-identity')).toBeVisible()
  await expect(page.locator('.course-overview-hero, .course-overview-path, .course-overview-weak')).toHaveCount(0)
  const overview = page.locator('.course-overview-v2')
  await expect(overview.getByRole('heading', { name: 'Your next useful step' })).toBeVisible()
  await expect(overview.getByRole('heading', { name: 'Your progress at a glance' })).toBeVisible()
  await expect(overview.getByRole('heading', { name: 'Your path' })).toHaveCount(0)

  const summary = page.locator('.course-overview-summary')
  const summarySurface = await backgroundRoleStyles(summary, '--color-surface')
  expect(summarySurface.actual).toBe(summarySurface.expected)
  await expect(summary).toHaveCSS('border-radius', '20px')
  await expect(summary.getByText('Exam date', { exact: true })).toBeVisible()
  await expect(summary.getByText(/\d+ days|1 day|Today/)).toBeVisible()

  const measures = summary.locator('.ui-progress-measures')
  await expect(measures.getByRole('heading', { name: 'Topics covered' })).toBeVisible()
  await expect(measures.getByRole('heading', { name: 'Understanding' })).toBeVisible()
  await expect(measures.getByRole('heading', { name: 'Exam readiness' })).toBeVisible()
  await expect(measures.getByText('Not enough evidence yet')).toBeVisible()

  const advice = overview.locator('.course-overview-rev .rev-suggestion-card')
  await expect(advice).toBeVisible()
  await expect(advice.getByText('REV’s advice', { exact: true })).toBeVisible()
  await expect(advice.getByText(/A quick check is the best starting point because REV has no scored evidence/i)).toBeVisible()
  await expect(advice.getByRole('button', { name: /^Start quick check$/i })).toBeVisible()
  await expect(advice).toHaveCSS('border-radius', '28px')
  const adviceSurface = await backgroundRoleStyles(advice, '--color-inverse-action')
  expect(adviceSurface.actual).toBe(adviceSurface.expected)
  expect(adviceSurface.actual).not.toBe('rgb(255, 255, 255)')

  // Global Ask REV stays accessible without a redundant second prompt on Overview.
  await expect(overview.locator('.course-overview-ask')).toHaveCount(0)
  await page.getByRole('button', { name: 'Ask REV', exact: true }).first().click()
  const revDialog = page.getByRole('dialog', { name: 'Ask REV' })
  await expect(revDialog).toBeVisible()
  await revDialog.getByRole('button', { name: 'Close Ask REV' }).click()
  await expect(revDialog).toHaveCount(0)

  // The exact recommendation is already open inside the course, without re-selection.
  await advice.getByRole('button', { name: /^Start quick check$/i }).click()
  await expect(page).toHaveURL(/#\/courses\/aqa%3Aaqa-as%3A7131\/practice\/[^/]+$/)
  const quickCheck = page.locator('.practice-activity')
  await expect(quickCheck.locator('.practice-question')).toBeVisible()
  await expect(quickCheck.getByRole('button', { name: 'Pick an answer to check' })).toBeVisible()
  await expect(page.locator('.home-focused-activity')).toHaveCount(0)
  await quickCheck.getByRole('button', { name: 'Back to practice', exact: true }).click()
  await expect(page).toHaveURL(/#\/courses\/aqa%3Aaqa-as%3A7131\/practice\/[^/]+$/)
  await clickNavigation(page, 'AQA AS Business Exam Prep')
  await expect(page.getByRole('heading', { name: 'Business', exact: true, level: 1 })).toBeVisible()

  const mockRow = page.locator('.exam-mock').first()
  await expect(mockRow).toBeVisible()
  const mockSurface = await backgroundRoleStyles(mockRow, '--color-surface')
  expect(mockSurface.actual).toBe(mockSurface.expected)
  expect(mockSurface.actual).not.toBe('rgb(255, 255, 255)')

  await mockRow.getByRole('button', { name: 'Start timed' }).click()
  const simulator = page.getByRole('region', { name: /timed exam$/ })
  await expect(simulator).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('.planner-runtime')).toHaveClass(/planner-runtime--exam-focus/)
})
