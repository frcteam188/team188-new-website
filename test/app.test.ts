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
