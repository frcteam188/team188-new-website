import { Hono, type Context } from 'hono'
import { BRAND } from './content'
import { renderer } from './layout'
import { AboutPage } from './pages/about'
import { AwardsPage } from './pages/awards'
import { BrandPage } from './pages/brand'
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

const app = new Hono()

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
const brandPage = (c: Context) => c.html('<!DOCTYPE html>' + (<BrandPage />).toString())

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

app.notFound((c) => {
  c.status(404)
  return c.render(<NotFoundPage />, { title: 'Page Not Found' })
})

export default app
