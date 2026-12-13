import { Hono, type Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { CONDUCT_FILES, SESSION_COOKIE, SESSION_DAYS, checkPassword, createSession, verifySession, type ConductEnv } from './conduct'
import { BRAND } from './content'
import { renderer } from './layout'
import { AboutPage } from './pages/about'
import { AwardsPage } from './pages/awards'
import { BrandPage } from './pages/brand'
import { ConductListPage, ConductLockedPage, CONDUCT_TITLE } from './pages/conduct'
import { ContactPage } from './pages/contact'
import { HomePage } from './pages/home'
import { NotFoundPage } from './pages/not-found'
import { OutreachPage } from './pages/outreach'
import { SponsorsPage } from './pages/sponsors'
import { SponsorshipPage } from './pages/sponsorship'

const CANONICAL_HOST = 'team188.com'

/** Old static-site URLs, kept working with permanent redirects. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/index.html': '/',
  '/index.php': '/',
  '/about.html': '/about',
  '/Outreach.html': '/outreach',
  '/Sponsors.html': '/sponsors',
  '/Sponsors-package.html': '/sponsorship',
  '/contact.html': '/contact',
  '/award_test.html': '/awards',
}

const app = new Hono<{ Bindings: ConductEnv }>()

// www.team188.com -> team188.com (static files are served before the Worker runs).
app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  if (url.hostname === `www.${CANONICAL_HOST}`) {
    url.hostname = CANONICAL_HOST
    return c.redirect(url.toString(), 301)
  }
  await next()
})

// brand.team188.com serves the brand sheet at its root and sends every other path to the main site.
// team188.com/brand points there too; other hosts (local dev, preview URLs) show the sheet at /brand.
const brandPage = (c: Context<{ Bindings: ConductEnv }>) => c.html('<!DOCTYPE html>' + (<BrandPage />).toString())

app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  if (url.hostname === BRAND.host) {
    if (url.pathname === '/') return brandPage(c)
    return c.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301)
  }
  if (url.pathname === '/brand') {
    if (url.hostname === CANONICAL_HOST) return c.redirect(`https://${BRAND.host}/`, 301)
    return brandPage(c)
  }
  await next()
})

app.use('*', async (c, next) => {
  const { pathname, search } = new URL(c.req.url)
  const legacy = LEGACY_REDIRECTS[pathname]
  if (legacy) return c.redirect(legacy + search, 301)
  if (pathname.length > 1 && pathname.endsWith('/')) return c.redirect(pathname.replace(/\/+$/, '') + search, 301)
  await next()
})

app.use('*', renderer)

app.get('/', (c) => c.render(<HomePage />, { hero: true }))
app.get('/about', (c) => c.render(<AboutPage />, { title: 'About Us' }))
app.get('/outreach', (c) => c.render(<OutreachPage />, { title: 'Outreach' }))
app.get('/awards', (c) =>
  c.render(<AwardsPage today={new Date().toISOString().slice(0, 10)} />, {
    title: 'Awards',
    description: "Team 188's FIRST Robotics Competition banners and full award history.",
  })
)
app.get('/sponsors', (c) => c.render(<SponsorsPage />, { title: 'Our Sponsors' }))
app.get('/sponsorship', (c) =>
  c.render(<SponsorshipPage />, { title: 'Sponsorship Package', description: 'Sponsor Team 188 Blizzard: download our sponsorship package.' })
)
app.get('/contact', (c) => c.render(<ContactPage />, { title: 'Contact' }))

// Codes of Conduct: one shared password, a signed session cookie, PDFs streamed from private R2.
const conductPage = { title: CONDUCT_TITLE, description: 'Team 188 Codes of Conduct (team members and mentors only).', noindex: true }
const COOKIE_OPTIONS = { path: '/conduct', httpOnly: true, secure: true, sameSite: 'Lax' } as const

// Matches /conduct itself as well as everything under it.
app.use('/conduct/*', async (c, next) => {
  await next()
  c.header('X-Robots-Tag', 'noindex, nofollow')
  c.header('Cache-Control', 'private, no-store')
})

const signedIn = async (c: Context<{ Bindings: ConductEnv }>) =>
  !!c.env?.CONDUCT_PASSWORD && verifySession(getCookie(c, SESSION_COOKIE), c.env.CONDUCT_PASSWORD)

app.get('/conduct', async (c) => {
  if (!c.env?.CONDUCT_PASSWORD) return c.render(<ConductLockedPage unavailable />, conductPage)
  if (await signedIn(c)) return c.render(<ConductListPage />, conductPage)
  return c.render(<ConductLockedPage />, conductPage)
})

app.post('/conduct', async (c) => {
  const password = c.env?.CONDUCT_PASSWORD
  if (!password) return c.redirect('/conduct', 303)
  const form = await c.req.parseBody()
  const attempt = typeof form.password === 'string' ? form.password : ''
  if (!(await checkPassword(attempt, password))) {
    c.status(401)
    return c.render(<ConductLockedPage error />, conductPage)
  }
  setCookie(c, SESSION_COOKIE, await createSession(password), { ...COOKIE_OPTIONS, maxAge: SESSION_DAYS * 24 * 60 * 60 })
  return c.redirect('/conduct', 303)
})

app.post('/conduct/sign-out', (c) => {
  deleteCookie(c, SESSION_COOKIE, COOKIE_OPTIONS)
  return c.redirect('/conduct', 303)
})

app.get('/conduct/:file', async (c) => {
  const file = c.req.param('file')
  if (!CONDUCT_FILES.has(file)) return c.notFound()
  if (!(await signedIn(c))) return c.redirect('/conduct', 303)
  const object = await c.env.CONDUCT?.get(file)
  if (!object) return c.notFound()
  return new Response(object.body, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${file}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
})

app.notFound((c) => {
  c.status(404)
  return c.render(<NotFoundPage />, { title: 'Page Not Found' })
})

export default app
