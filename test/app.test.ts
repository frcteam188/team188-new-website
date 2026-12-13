import { describe, expect, it } from 'vitest'
import app, { LEGACY_REDIRECTS } from '../src/index'
import { bannerAwards } from '../src/content'

const get = (path: string, host = 'team188.com') => app.request(`https://${host}${path}`)

describe('pages', () => {
  for (const path of ['/', '/about', '/outreach', '/awards', '/sponsors', '/sponsorship', '/contact']) {
    it(`renders ${path}`, async () => {
      const res = await get(path)
      expect(res.status).toBe(200)
      const html = await res.text()
      expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
      expect(html).toContain('name="viewport"')
      expect(html).toContain('<main id="main"')
      expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    })
  }

  it('marks the current nav item', async () => {
    const html = await (await get('/awards')).text()
    expect(html).toMatch(/<a[^>]*href="\/awards"[^>]*aria-current="page"/)
  })

  it('preloads self-hosted fonts instead of Google Fonts', async () => {
    const html = await (await get('/')).text()
    expect(html).toContain('href="/assets/vendor/fonts/fonts.css"')
    expect(html).toMatch(/rel="preload" href="\/assets\/vendor\/fonts\/roboto-latin-wght-normal\.woff2" as="font"/)
    expect(html).not.toContain('fonts.googleapis.com')
  })

  it('renders a 404 page for unknown paths', async () => {
    const res = await get('/nope')
    expect(res.status).toBe(404)
    expect(await res.text()).toContain('<!DOCTYPE html>')
  })
})

describe('awards page', () => {
  it('shows one pennant per banner award', async () => {
    const html = await (await get('/awards')).text()
    const count = html.match(/class="award-banner"/g)?.length ?? 0
    expect(count).toBe(bannerAwards().length)
    expect(count).toBeGreaterThan(0)
    expect(html).toContain('Award History')
  })

  it('only counts winner, Chairman’s/Impact and Engineering Inspiration as banners', () => {
    for (const a of bannerAwards()) expect([0, 1, 9]).toContain(a.type)
  })
})

describe('redirects', () => {
  it('sends www to the root domain', async () => {
    const res = await get('/about?x=1', 'www.team188.com')
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('https://team188.com/about?x=1')
  })

  it('strips trailing slashes', async () => {
    const res = await get('/about/')
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('/about')
  })

  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    it(`redirects ${from} to ${to}`, async () => {
      const res = await get(from)
      expect(res.status).toBe(301)
      expect(res.headers.get('location')).toBe(to)
    })
  }
})

describe('brand sheet', () => {
  it('serves the brand sheet at the root of brand.team188.com', async () => {
    const res = await get('/', 'brand.team188.com')
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html.startsWith('<!DOCTYPE html>')).toBe(true)
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(html).toContain('href="/brand/team188-logos.zip"')
    expect(html).toContain('#B81C1C')
    expect(html).not.toContain('/assets/css/style.css')
  })

  it('sends other paths on the brand host to the main site', async () => {
    const res = await get('/about?x=1', 'brand.team188.com')
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('https://team188.com/about?x=1')
  })

  it('redirects team188.com/brand to the brand host', async () => {
    const res = await get('/brand')
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('https://brand.team188.com/')
  })

  it('shows the sheet at /brand on preview hosts', async () => {
    const res = await get('/brand', 'team188-website.example.workers.dev')
    expect(res.status).toBe(200)
    expect(await res.text()).toContain('The Team 188 brand')
  })
})

describe('codes of conduct', () => {
  const PASSWORD = 'blizzard-test'
  const bucket = {
    get: async (key: string) => (key === 'mentor-code-of-conduct-rev1.pdf' ? { body: '%PDF-test' } : null),
  } as unknown as R2Bucket
  const env = { CONDUCT_PASSWORD: PASSWORD, CONDUCT: bucket }
  const req = (path: string, init: RequestInit = {}, e: object = env) => app.request(`https://team188.com${path}`, init, e)
  const login = (password: string) =>
    req('/conduct', { method: 'POST', body: new URLSearchParams({ password }), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
  const sessionCookie = async () => (await login(PASSWORD)).headers.get('Set-Cookie')!.split(';')[0]

  it('shows the password form and keeps the page out of search', async () => {
    const res = await req('/conduct')
    expect(res.status).toBe(200)
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow')
    expect(res.headers.get('Cache-Control')).toBe('private, no-store')
    const html = await res.text()
    expect(html).toContain('name="password"')
    expect(html).toContain('<meta name="robots" content="noindex, nofollow"/>')
    expect(html).not.toContain('/conduct/mentor-code-of-conduct-rev1.pdf')
  })

  it('rejects a wrong password without setting a cookie', async () => {
    const res = await login('nope')
    expect(res.status).toBe(401)
    expect(res.headers.get('Set-Cookie')).toBeNull()
    expect(await res.text()).toContain('role="alert"')
  })

  it('signs in with the right password and lists the documents', async () => {
    const res = await login(PASSWORD)
    expect(res.status).toBe(303)
    const cookie = res.headers.get('Set-Cookie')!
    expect(cookie).toMatch(/HttpOnly/)
    expect(cookie).toMatch(/Secure/)
    expect(cookie).toMatch(/Path=\/conduct/)
    const html = await (await req('/conduct', { headers: { Cookie: cookie.split(';')[0] } })).text()
    expect(html).toContain('/conduct/mentor-code-of-conduct-rev1.pdf')
    expect(html).toContain('/conduct/member-code-of-conduct-rev1.1-draft.pdf')
  })

  it('serves a PDF only with a valid session', async () => {
    const anon = await req('/conduct/mentor-code-of-conduct-rev1.pdf')
    expect(anon.status).toBe(303)
    expect(anon.headers.get('Location')).toBe('/conduct')

    const forged = await req('/conduct/mentor-code-of-conduct-rev1.pdf', { headers: { Cookie: 'conduct_session=99999999999999.deadbeef' } })
    expect(forged.status).toBe(303)

    const res = await req('/conduct/mentor-code-of-conduct-rev1.pdf', { headers: { Cookie: await sessionCookie() } })
    expect(res.status).toBe(200)
    expect(res.headers.get('Content-Type')).toBe('application/pdf')
    expect(res.headers.get('Cache-Control')).toBe('private, no-store')
    expect(await res.text()).toBe('%PDF-test')
  })

  it('ends sessions when the password changes', async () => {
    const cookie = await sessionCookie()
    const res = await req('/conduct/mentor-code-of-conduct-rev1.pdf', { headers: { Cookie: cookie } }, { ...env, CONDUCT_PASSWORD: 'rotated' })
    expect(res.status).toBe(303)
  })

  it('only serves files on the list', async () => {
    const res = await req('/conduct/secret.pdf', { headers: { Cookie: await sessionCookie() } })
    expect(res.status).toBe(404)
  })

  it('says the documents are unavailable when no password is configured', async () => {
    const res = await req('/conduct', {}, {})
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('aren’t available')
    expect(html).not.toContain('name="password"')
  })

  it('signs out by clearing the cookie', async () => {
    const res = await req('/conduct/sign-out', { method: 'POST', headers: { Cookie: await sessionCookie() } })
    expect(res.status).toBe(303)
    expect(res.headers.get('Set-Cookie')).toMatch(/conduct_session=;.*Max-Age=0/)
  })
})
