import { test, expect, type BrowserContext, type Page, type Route, type TestInfo } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const WIDTHS = [360, 390, 820, 1100, 1440]
const AUTH_ID = '11111111-1111-4111-8111-111111111111'
const AUTH_EMAIL = 'qa.admin@example.com'
const NOW = '2026-11-20T08:00:00.000Z'
const SCREENSHOT_DIR = path.join(process.cwd(), 'test-results', 'responsive')

const TOKEN = [
  Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url'),
  Buffer.from(JSON.stringify({ sub: AUTH_ID, email: AUTH_EMAIL, role: 'authenticated', exp: Math.floor(Date.now() / 1000) + 86400 })).toString('base64url'),
  'responsive-test-signature',
].join('.')

const AUTH_USER = {
  id: AUTH_ID,
  aud: 'authenticated',
  role: 'authenticated',
  email: AUTH_EMAIL,
  email_confirmed_at: NOW,
  phone: '',
  confirmed_at: NOW,
  last_sign_in_at: NOW,
  app_metadata: { provider: 'email', providers: ['email'], role: 1, status: 'active' },
  user_metadata: { full_name: 'QA Admin' },
  identities: [],
  created_at: NOW,
  updated_at: NOW,
  is_anonymous: false,
}

const SESSION = {
  access_token: TOKEN,
  token_type: 'bearer',
  expires_in: 86400,
  expires_at: Math.floor(Date.now() / 1000) + 86400,
  refresh_token: 'responsive-refresh-token',
  user: AUTH_USER,
}

const ROLES = [
  { id: 1, title: 'Admin', created_at: NOW },
  { id: 2, title: 'Teacher', created_at: NOW },
  { id: 3, title: 'Pending', created_at: NOW },
  { id: 4, title: 'Student', created_at: NOW },
]

const PERMISSIONS = [
  'admin.dashboard.view',
  'admin.access',
  'admin.users.manage',
  'admin.roles.manage',
  'admin.announcements.manage',
  'teacher.access',
  'teacher.answerkey.manage',
  'teacher.students.view',
]

const ROLE_PAGES = PERMISSIONS.map((pages, index) => ({
  id: index + 1,
  role_id: 1,
  pages,
  created_at: NOW,
}))

const ANSWER_KEYS = [
  {
    id: 1,
    title: 'Algebra Readiness Check',
    description: 'A short diagnostic covering linear equations and fractions.',
    qr_link: 'http://127.0.0.1:4173/student/quiz/1',
    is_active: true,
    created_at: NOW,
    updated_at: NOW,
    created_by: AUTH_ID,
    answer_keys: {
      questions: [
        { question_number: 1, question_text: 'Solve 2x + 4 = 10.', correct_answer: 'A', accepted_answers: ['A', '3'], grading_note: '' },
        { question_number: 2, question_text: 'Simplify 6/8.', correct_answer: 'B', accepted_answers: ['B', '3/4'], grading_note: '' },
      ],
    },
    answer_images: '',
    release_feedback: true,
    grading_mode: 'auto',
    access_code: 'ALG101',
    requires_access_code: false,
  },
  {
    id: 2,
    title: 'Geometry Mastery Quiz',
    description: 'Angles, triangles, and area practice for incoming Grade 7 students.',
    qr_link: 'http://127.0.0.1:4173/student/quiz/2',
    is_active: false,
    created_at: NOW,
    updated_at: NOW,
    created_by: AUTH_ID,
    answer_keys: { questions: [{ question_number: 1, question_text: 'Sum of interior angles?', correct_answer: 'C' }] },
    answer_images: '',
    release_feedback: false,
    grading_mode: 'suggest',
    access_code: 'GEO202',
    requires_access_code: true,
  },
]

const STUDENTS = [
  {
    id: 1,
    created_at: NOW,
    fullname: 'Maria Santos',
    student_id: '2026-0001',
    score: 92,
    remarks: 'Excellent work. Clear solutions throughout.',
    answer_key_id: 1,
    image_url: null,
    answers: [
      { questionNumber: 1, selectedAnswer: 'A', isCorrect: true, needsReview: false },
      { questionNumber: 2, selectedAnswer: 'B', isCorrect: true, needsReview: false },
    ],
    user_id: null,
    claim_code_hash: null,
    needs_review: false,
    review_status: 'finalized',
    finalized_at: NOW,
    finalized_by: AUTH_ID,
    feedback_released: true,
  },
  {
    id: 2,
    created_at: NOW,
    fullname: 'Juan Dela Cruz',
    student_id: '2026-0002',
    score: null,
    remarks: 'Handwriting needs checking for questions 2 and 4.',
    answer_key_id: 1,
    image_url: null,
    answers: [
      { questionNumber: 1, selectedAnswer: 'A', isCorrect: true, needsReview: false },
      { questionNumber: 2, selectedAnswer: 'B', provisionalCredit: true, aiAwardedCredit: true, needsReview: true },
    ],
    user_id: null,
    claim_code_hash: null,
    needs_review: true,
    review_status: 'pending_review',
    finalized_at: null,
    finalized_by: null,
    feedback_released: false,
  },
  {
    id: 3,
    created_at: NOW,
    fullname: 'Ana Reyes',
    student_id: '2026-0003',
    score: 78,
    remarks: 'Good effort.',
    answer_key_id: 1,
    image_url: null,
    answers: [{ questionNumber: 1, selectedAnswer: 'A', isCorrect: true, needsReview: false }],
    user_id: null,
    claim_code_hash: null,
    needs_review: false,
    review_status: 'finalized',
    finalized_at: NOW,
    finalized_by: AUTH_ID,
    feedback_released: true,
  },
]

const ANNOUNCEMENTS = [
  {
    id: 1,
    created_at: NOW,
    user_id: AUTH_ID,
    title: 'Second Semester Enrollment Schedule',
    image_url: '',
    description: 'Enrollment for the second semester opens on Monday. Please prepare your updated course sheets and settle any outstanding balances before your scheduled window.',
  },
  {
    id: 2,
    created_at: NOW,
    user_id: AUTH_ID,
    title: 'Answer Key Review Reminder',
    image_url: '',
    description: 'Teachers should finalize pending answer key reviews before the end of the week so student results can be released on time.',
  },
]

const ADMIN_USERS = {
  users: [
    { id: AUTH_ID, email: AUTH_EMAIL, created_at: NOW, user_metadata: { full_name: 'QA Admin' }, app_metadata: { role: 1, status: 'active' } },
    { id: '22222222-2222-4222-8222-222222222222', email: 'teacher@example.com', created_at: NOW, user_metadata: { full_name: 'QA Teacher' }, app_metadata: { role: 2, status: 'active' } },
    { id: '33333333-3333-4333-8333-333333333333', email: 'student@example.com', created_at: NOW, user_metadata: { full_name: 'QA Student' }, app_metadata: { role: 4, status: 'active' } },
    { id: '44444444-4444-4444-8444-444444444444', email: 'pending@example.com', created_at: NOW, user_metadata: { full_name: 'Pending Applicant' }, app_metadata: { role: 4, status: 'pending' } },
  ],
  pagination: { page: 1, perPage: 50, total: 4, lastPage: 1, nextPage: null },
}

const supabaseRef = (() => {
  try {
    const envFile = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8')
    const line = envFile.split(/\r?\n/).find(item => item.startsWith('VITE_SUPABASE_URL='))
    const raw = process.env.VITE_SUPABASE_URL || line?.slice('VITE_SUPABASE_URL='.length) || 'http://localhost:54321'
    const url = raw.trim().replace(/^['"]|['"]$/g, '')
    if (url.includes('localhost') || url.includes('127.0.0.1')) return 'localhost'
    return new URL(url).hostname.split('.')[0]
  } catch {
    return 'localhost'
  }
})()

const AUTH_STORAGE_KEY = `sb-${supabaseRef}-auth-token`

type Diagnostics = {
  consoleErrors: string[]
  pageErrors: string[]
  httpErrors: string[]
  failedRequests: string[]
}

type LayoutMetrics = {
  scrollWidth: number
  clientWidth: number
  bodyScrollWidth: number
  scrollX: number
  offenders: string[]
  overlay: {
    left: number
    right: number
    top: number
    bottom: number
    width: number
    height: number
  } | null
}

type DialogSpec = {
  name: string
  open: (page: Page) => Promise<boolean>
}

type PageSpec = {
  name: string
  path: string
  dialogs?: DialogSpec[]
}

const publicPages: PageSpec[] = [
  { name: 'landing', path: '/' },
  { name: 'auth', path: '/auth' },
  {
    name: 'student-quiz',
    path: '/student/quiz/1',
    dialogs: [
      {
        name: 'view-record',
        open: async (page) => clickFirst(page, ['button:has-text("View Record")', 'main button:has-text("View Record")']),
      },
      {
        name: 'submission-reminders',
        open: async (page) => clickFirst(page, ['button:has-text("Use Camera")', 'main button:has-text("Use Camera")']),
      },
    ],
  },
]

const authenticatedPages: PageSpec[] = [
  { name: 'account-home', path: '/account/home' },
  { name: 'account-settings', path: '/account/settings' },
  { name: 'account-results', path: '/account/results' },
  {
    name: 'teacher-answer-key',
    path: '/teachertab/teacher-answer-key',
    dialogs: [
      {
        name: 'create-answer-key',
        open: async (page) => clickFirst(page, ['main button:has-text("Create Answer Key")']),
      },
    ],
  },
  {
    name: 'teacher-students',
    path: '/teachertab/teacher-students',
    dialogs: [
      {
        name: 'student-details',
        open: async (page) => clickFirst(page, ['button[title="View Details"]', 'button:has-text("View Details")']),
      },
    ],
  },
  {
    name: 'admin-user-management',
    path: '/admin/user-management',
    dialogs: [
      {
        name: 'user-details',
        open: async (page) => clickFirst(page, ['main button:has-text("View")']),
      },
      {
        name: 'edit-user',
        open: async (page) => clickFirst(page, ['main button:has-text("Edit")']),
      },
      {
        name: 'delete-user',
        open: async (page) => clickFirst(page, ['main button:has-text("Delete")']),
      },
    ],
  },
  {
    name: 'admin-user-roles',
    path: '/admin/user-roles',
    dialogs: [
      {
        name: 'create-role',
        open: async (page) => clickFirst(page, ['h3:has-text("Add New Role")', 'main h3:has-text("Add New Role")']),
      },
    ],
  },
  {
    name: 'admin-announcements',
    path: '/admin/announcements',
    dialogs: [
      {
        name: 'create-announcement',
        open: async (page) => clickFirst(page, ['main button:has-text("New Announcement")']),
      },
      {
        name: 'announcement-details',
        open: async (page) => clickFirst(page, ['main button:has-text("View Details")']),
      },
    ],
  },
]

function tableRows(table: string, url: URL) {
  let rows: any[] = []

  if (table === 'roles') rows = ROLES
  if (table === 'role_pages') rows = ROLE_PAGES
  if (table === 'answer_keys') rows = ANSWER_KEYS
  if (table === 'answer_keys_public') rows = ANSWER_KEYS
  if (table === 'students') rows = STUDENTS
  if (table === 'announcements') rows = ANNOUNCEMENTS

  const id = url.searchParams.get('id')
  const roleId = url.searchParams.get('role_id')
  const userId = url.searchParams.get('user_id')

  if (id?.startsWith('eq.')) rows = rows.filter(row => String(row.id) === id.slice(3))
  if (roleId?.startsWith('eq.')) rows = rows.filter(row => String(row.role_id) === roleId.slice(3))
  if (userId?.startsWith('eq.')) rows = rows.filter(row => String(row.user_id) === userId.slice(3))

  return rows
}

function rpcRows(name: string) {
  if (name === 'get_my_student_results') return []
  if (name === 'claim_student_records') return 0
  if (name === 'search_student_records') return []
  if (name === 'teacher_finalize_clean_papers') return 0
  if (name === 'teacher_finalize_student_paper') return true
  if (name === 'teacher_review_answer') return true
  return []
}

async function fulfillJson(route: Route, body: unknown, status = 200, headers: Record<string, string> = {}) {
  await route.fulfill({
    status,
    contentType: 'application/json',
    headers,
    body: JSON.stringify(body),
  })
}

async function installMocks(page: Page) {
  await page.route(/\/auth\/v1\//, async route => {
    const url = new URL(route.request().url())

    if (url.pathname.endsWith('/user')) {
      return fulfillJson(route, AUTH_USER)
    }

    if (url.pathname.endsWith('/token')) {
      return fulfillJson(route, SESSION)
    }

    if (url.pathname.endsWith('/logout')) {
      return route.fulfill({ status: 204, body: '' })
    }

    return fulfillJson(route, {})
  })

  await page.route(/\/rest\/v1\//, async route => {
    const url = new URL(route.request().url())
    const accept = route.request().headers()['accept'] || ''
    const wantsObject = accept.includes('pgrst.object')
    const segments = url.pathname.split('/').filter(Boolean)
    const rpcName = segments.includes('rpc') ? segments[segments.length - 1] : ''
    const table = rpcName ? '' : segments[segments.length - 1]

    if (rpcName) {
      return fulfillJson(route, rpcRows(rpcName))
    }

    const rows = tableRows(table, url)
    const body = wantsObject ? rows[0] ?? null : rows

    return fulfillJson(route, body, 200, {
      'content-range': rows.length > 0 ? `0-${rows.length - 1}/${rows.length}` : '*/0',
    })
  })

  await page.route(/\/storage\/v1\//, route => fulfillJson(route, {}))

  await page.route(/\/api\//, async route => {
    const url = new URL(route.request().url())

    if (url.pathname === '/api/admin-users' && route.request().method() === 'GET') {
      return fulfillJson(route, ADMIN_USERS)
    }

    if (url.pathname === '/api/verify-access-code') {
      return fulfillJson(route, { valid: true })
    }

    if (url.pathname === '/api/grade') {
      return fulfillJson(route, { success: true, score: 100, remarks: 'Mocked grading response' })
    }

    return fulfillJson(route, { success: true })
  })
}

async function installAuth(context: BrowserContext) {
  await context.addInitScript(({ session, key }) => {
    localStorage.setItem('access_token', session.access_token)
    localStorage.setItem('refresh_token', session.refresh_token)
    localStorage.setItem('auth_id', session.user.id)
    localStorage.setItem(key, JSON.stringify(session))
  }, { session: SESSION, key: AUTH_STORAGE_KEY })
}

function attachDiagnostics(page: Page): Diagnostics {
  const diagnostics: Diagnostics = {
    consoleErrors: [],
    pageErrors: [],
    httpErrors: [],
    failedRequests: [],
  }

  page.on('console', message => {
    if (message.type() === 'error') diagnostics.consoleErrors.push(message.text())
  })

  page.on('pageerror', error => {
    diagnostics.pageErrors.push(error.message)
  })

  page.on('requestfailed', request => {
    const errorText = request.failure()?.errorText || 'request failed'
    if (!errorText.includes('ERR_ABORTED')) {
      diagnostics.failedRequests.push(`${request.method()} ${request.url()} ${errorText}`)
    }
  })

  page.on('response', response => {
    if (response.status() >= 400) {
      diagnostics.httpErrors.push(`${response.status()} ${response.request().method()} ${response.url()}`)
    }
  })

  return diagnostics
}

async function readLayout(page: Page, dialogOnly = false): Promise<LayoutMetrics> {
  return page.evaluate(dialogOnly => {
    const root = document.documentElement
    const width = root.clientWidth
    const overlays = Array.from(document.querySelectorAll<HTMLElement>('.v-overlay--active'))
    const scope = dialogOnly ? overlays[overlays.length - 1] : document.body

    const hasClippingAncestor = (element: HTMLElement) => {
      let parent = element.parentElement
      while (parent && parent !== document.body) {
        const style = window.getComputedStyle(parent)
        if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowX)) return true
        parent = parent.parentElement
      }
      return false
    }

    const elements = scope ? Array.from(scope.querySelectorAll<HTMLElement>('*')) : []
    const offenders = elements
      .map(element => {
        const rect = element.getBoundingClientRect()
        const style = window.getComputedStyle(element)
        return {
          element,
          rect,
          style,
        }
      })
      .filter(item => {
        if (item.rect.width <= 0 || item.rect.height <= 0) return false
        if (item.style.visibility === 'hidden' || item.style.display === 'none') return false
        if (hasClippingAncestor(item.element)) return false
        return item.rect.right > width + 1 || item.rect.left < -1
      })
      .slice(0, 8)
      .map(item => {
        const className = typeof item.element.className === 'string' ? item.element.className.trim().split(/\s+/).slice(0, 4).join('.') : ''
        return `${item.element.tagName.toLowerCase()}${item.element.id ? `#${item.element.id}` : ''}${className ? `.${className}` : ''} [${Math.round(item.rect.left)},${Math.round(item.rect.right)}]`
      })

    const dialogContent = scope?.querySelector<HTMLElement>('.v-overlay__content') || scope?.querySelector<HTMLElement>('.v-card')
    const dialogRect = dialogContent?.getBoundingClientRect()

    return {
      scrollWidth: root.scrollWidth,
      clientWidth: width,
      bodyScrollWidth: document.body.scrollWidth,
      scrollX: window.scrollX,
      offenders: dialogOnly && !scope ? ['active dialog overlay not found'] : offenders,
      overlay: dialogRect
        ? {
            left: dialogRect.left,
            right: dialogRect.right,
            top: dialogRect.top,
            bottom: dialogRect.bottom,
            width: dialogRect.width,
            height: dialogRect.height,
          }
        : null,
    }
  }, dialogOnly)
}

function cleanErrors(errors: string[]) {
  return [...new Set(errors)].slice(0, 20)
}

async function reportPageDiagnostics(label: string, diagnostics: Diagnostics, metrics: LayoutMetrics) {
  await expect.soft(metrics.scrollWidth, `${label}: document has horizontal overflow`).toBeLessThanOrEqual(metrics.clientWidth + 1)
  await expect.soft(metrics.bodyScrollWidth, `${label}: body has horizontal overflow`).toBeLessThanOrEqual(metrics.clientWidth + 1)
  await expect.soft(metrics.offenders, `${label}: elements extend outside the viewport`).toEqual([])
  await expect.soft(cleanErrors(diagnostics.consoleErrors), `${label}: console errors`).toEqual([])
  await expect.soft(cleanErrors(diagnostics.pageErrors), `${label}: page errors`).toEqual([])
  await expect.soft(cleanErrors(diagnostics.httpErrors), `${label}: HTTP errors`).toEqual([])
  await expect.soft(cleanErrors(diagnostics.failedRequests), `${label}: failed requests`).toEqual([])
}

async function capture(page: Page, filename: string, fullPage = true) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true })
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, filename),
    fullPage,
    animations: 'disabled',
  })
}

async function clickFirst(page: Page, selectors: string[]) {
  for (const selector of selectors) {
    const locator = page.locator(selector).first()
    if (await locator.isVisible().catch(() => false)) {
      await locator.click({ timeout: 3000 }).catch(() => undefined)
      return true
    }
  }
  return false
}

async function closeOverlay(page: Page) {
  await page.keyboard.press('Escape')
  await page.waitForTimeout(250)
  if (await page.locator('.v-overlay--active').first().isVisible().catch(() => false)) {
    await page.keyboard.press('Escape')
    await page.waitForTimeout(250)
  }
}

async function verifyMobileNav(page: Page, label: string, width: number) {
  if (width >= 960) return

  const openButton = page.locator('button[aria-label="Open menu"]').first()
  if (!(await openButton.isVisible().catch(() => false))) return

  const drawerSelector = '.nav__drawer, .inner-mobile-drawer'
  await expect.soft(await page.locator(drawerSelector).count(), `${label}: closed mobile menu remains in the DOM`).toBe(0)

  await openButton.click()
  await page.waitForTimeout(500)

  const drawer = page.locator('.v-navigation-drawer--active').last()
  await expect.soft(await drawer.isVisible().catch(() => false), `${label}: mobile menu did not open`).toBe(true)

  const box = await drawer.boundingBox()
  await expect.soft(box?.x, `${label}: mobile menu starts off-screen`).toBeGreaterThanOrEqual(-1)
  await expect.soft((box?.x || 0) + (box?.width || 0), `${label}: mobile menu extends past right edge`).toBeLessThanOrEqual(width + 1)
  await expect.soft(box?.y, `${label}: mobile menu does not start at the top`).toBe(0)
  await expect.soft(Math.round(box?.height || 0), `${label}: mobile menu does not fill height`).toBeGreaterThanOrEqual(page.viewportSize()?.height || 0)

  const lockedOverflow = await page.evaluate(() => document.body.style.overflow)
  await expect.soft(lockedOverflow, `${label}: background scroll is not locked`).toBe('hidden')

  await capture(page, `${width}-${label.startsWith('auth') ? 'authenticated' : 'public'}-mobile-menu.png`, false)

  const closeButton = drawer.locator('button[aria-label="Close menu"]').first()
  await expect.soft(await closeButton.isVisible().catch(() => false), `${label}: mobile menu close button missing`).toBe(true)
  await closeButton.click()
  await page.waitForTimeout(500)

  const restoredOverflow = await page.evaluate(() => document.body.style.overflow)
  await expect.soft(restoredOverflow, `${label}: background scroll was not restored`).toBe('')
  await expect.soft(await page.locator(drawerSelector).count(), `${label}: closed mobile menu remains in the DOM`).toBe(0)
}

async function visitPage(page: Page, spec: PageSpec, width: number, auth: boolean, testInfo: TestInfo) {
  const label = `${auth ? 'auth' : 'public'} ${spec.name} @ ${width}px`
  await installMocks(page)
  const diagnostics = attachDiagnostics(page)

  const response = await page.goto(spec.path, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => undefined)
  await page.waitForFunction(() => Boolean(document.querySelector('#app > *')), null, { timeout: 10_000 }).catch(() => undefined)
  await page.evaluate(() => document.fonts.ready).catch(() => undefined)
  await page.waitForTimeout(900)
  await page.evaluate(() => window.scrollTo(0, 0))

  await expect.soft(response?.status(), `${label}: navigation status`).toBeLessThan(400)
  await expect.soft(new URL(page.url()).pathname, `${label}: unexpected redirect`).toBe(spec.path)

  const metrics = await readLayout(page)
  await expect.soft(metrics.scrollX, `${label}: page is horizontally scrolled`).toBe(0)
  await reportPageDiagnostics(label, diagnostics, metrics)
  await capture(page, `${width}-${spec.name}.png`)

  if (spec.name === 'landing' || spec.name === 'account-home') {
    await verifyMobileNav(page, label, width)
  }

  if (spec.dialogs?.length) {
    for (const dialog of spec.dialogs) {
      const opened = await dialog.open(page)
      await expect.soft(opened, `${label}: could not open ${dialog.name} dialog`).toBe(true)

      if (opened) {
        await page.waitForTimeout(500)
        const dialogMetrics = await readLayout(page, true)
        await expect.soft(dialogMetrics.scrollWidth, `${label} ${dialog.name}: horizontal overflow`).toBeLessThanOrEqual(dialogMetrics.clientWidth + 1)
        await expect.soft(dialogMetrics.offenders, `${label} ${dialog.name}: elements outside viewport`).toEqual([])

        if (dialogMetrics.overlay) {
          await expect.soft(dialogMetrics.overlay.left, `${label} ${dialog.name}: dialog starts left of viewport`).toBeGreaterThanOrEqual(-1)
          await expect.soft(dialogMetrics.overlay.right, `${label} ${dialog.name}: dialog extends past right edge`).toBeLessThanOrEqual(dialogMetrics.clientWidth + 1)
          await expect.soft(dialogMetrics.overlay.width, `${label} ${dialog.name}: dialog is wider than viewport`).toBeLessThanOrEqual(dialogMetrics.clientWidth + 1)
        }

        await capture(page, `${width}-${spec.name}-${dialog.name}.png`, false)
      }

      await closeOverlay(page)
    }
  }

  const finalDiagnostics = {
    consoleErrors: cleanErrors(diagnostics.consoleErrors),
    pageErrors: cleanErrors(diagnostics.pageErrors),
    httpErrors: cleanErrors(diagnostics.httpErrors),
    failedRequests: cleanErrors(diagnostics.failedRequests),
  }

  if (finalDiagnostics.consoleErrors.length || finalDiagnostics.pageErrors.length || finalDiagnostics.httpErrors.length || finalDiagnostics.failedRequests.length) {
    await testInfo.attach(`${label}-diagnostics`, {
      body: JSON.stringify(finalDiagnostics, null, 2),
      contentType: 'application/json',
    })
  }
}

function viewportFor(width: number) {
  return {
    width,
    height: width <= 390 ? 800 : width <= 820 ? 1000 : 900,
  }
}

test.describe('responsive production preview', () => {
  for (const width of WIDTHS) {
    test(`public pages at ${width}px`, async ({ browser }, testInfo) => {
      testInfo.setTimeout(180_000)
      const context = await browser.newContext({ viewport: viewportFor(width) })

      try {
        for (const spec of publicPages) {
          const page = await context.newPage()
          try {
            await visitPage(page, spec, width, false, testInfo)
          } finally {
            await page.close()
          }
        }
      } finally {
        await context.close()
      }
    })

    test(`authenticated pages at ${width}px`, async ({ browser }, testInfo) => {
      testInfo.setTimeout(300_000)
      const context = await browser.newContext({ viewport: viewportFor(width) })
      await installAuth(context)

      try {
        for (const spec of authenticatedPages) {
          const page = await context.newPage()
          try {
            await visitPage(page, spec, width, true, testInfo)
          } finally {
            await page.close()
          }
        }
      } finally {
        await context.close()
      }
    })
  }
})
