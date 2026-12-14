import type { PropsWithChildren } from 'hono/jsx'
import { jsxRenderer } from 'hono/jsx-renderer'
import { CONTACT, NAV, SOCIAL, SPONSORSHIP_PDF, TEAM } from './content'

type PageProps = {
  title?: string
  description?: string
  /** Home page only: transparent header over the hero, plus animate.css. */
  hero?: boolean
  /** Keep the page out of search engines (the password-protected Codes of Conduct). */
  noindex?: boolean
}

declare module 'hono' {
  interface ContextRenderer {
    (content: string | Promise<string>, props: PageProps): Response
  }
}

const SITE_NAME = 'Team 188 Blizzard'
const DEFAULT_DESCRIPTION =
  'Team 188 Blizzard is a FIRST Robotics Competition team from Woburn Collegiate Institute in Scarborough, Ontario, and the first Canadian team in FIRST.'

const isActive = (url: string, path: string) => (url === '/' ? path === '/' : path === url || path.startsWith(`${url}/`))

const Header = ({ path, hero }: { path: string; hero?: boolean }) => (
  <header id="header" class={`fixed-top d-flex align-items-center${hero ? ' header-transparent' : ''}`}>
    <div class="container d-flex justify-content-between align-items-center">
      <div class="logo">
        <a href="/">
          <img src="/assets/img/logo.png" alt="Team 188 home" class="img-fluid" />
        </a>
      </div>
      <nav id="navbar" class="navbar" aria-label="Main">
        <ul>
          {NAV.map((item) => (
            <li>
              <a
                class={[item.cta && 'nav-cta', isActive(item.url, path) && 'active'].filter(Boolean).join(' ') || undefined}
                href={item.url}
                aria-current={isActive(item.url, path) ? 'page' : undefined}
              >
                <strong>{item.name}</strong>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" class="bi bi-list mobile-nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="navbar" />
      </nav>
    </div>
  </header>
)

const Footer = () => (
  <footer id="footer" data-aos="fade-up" data-aos-easing="ease-in-out" data-aos-duration="500">
    <div class="footer-top">
      <div class="container">
        <div class="row">
          <div class="col-lg-3 col-md-6 col-xs-12 footer-links">
            <h4>Useful Links</h4>
            <ul>
              {NAV.filter((n) => n.url !== '/contact').map((n) => (
                <li>
                  <i class="bi bi-chevron-right" aria-hidden="true" /> <a href={n.url}>{n.name === 'About' ? 'About us' : n.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div class="col-lg-3 col-md-6 col-xs-12 footer-links">
            <h4>Sponsor Us</h4>
            <p>
              Want to be a part of Team 188 <br /> by sponsoring us?
            </p>
            <ul>
              <li>
                <i class="bi bi-newspaper" aria-hidden="true" /> <a href="/sponsorship">Learn More</a>
              </li>
              <li>
                <i class="bi bi-file-earmark-pdf" aria-hidden="true" />{' '}
                <a href={SPONSORSHIP_PDF} target="_blank" rel="noopener">
                  Sponsorship Package (PDF)
                </a>
              </li>
            </ul>
          </div>
          <div class="col-lg-3 col-md-6 col-xs-12 footer-contact">
            <h4>Contact Us</h4>
            <p>
              {CONTACT.school} <br />
              {CONTACT.street}
              <br />
              {CONTACT.city} <br />
              <br />
              <strong>Phone:</strong> <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <br />
              <strong>Email:</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <br />
            </p>
          </div>
          <div class="col-lg-3 col-md-6 col-xs-12 footer-info">
            <h4>About Team 188</h4>
            <p>
              Team 188 is the Robotics team that represents
              <br /> Woburn Collegiate Institute in Scarborough, Ontario, Canada.
            </p>
            <div class="social-links mt-3 text-center">
              {SOCIAL.map((s) => (
                <a href={s.url} target="_blank" rel="noopener" class={s.className} aria-label={`Team 188 on ${s.name}`}>
                  <i class={`bi ${s.icon}`} aria-hidden="true" />
                </a>
              ))}
              <a href={TEAM.tbaUrl} target="_blank" rel="noopener" class="tba" aria-label="Team 188 on The Blue Alliance">
                <i class="bi bi-trophy" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container">
      <div class="copyright">
        &copy; {new Date().getUTCFullYear()} <strong><span>Team 188 Blizzard</span></strong>. All Rights Reserved
      </div>
    </div>
  </footer>
)

export const renderer = jsxRenderer(({ children, title, description, hero, noindex }: PropsWithChildren<PageProps>, c) => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title ? `${title} | ${SITE_NAME}` : SITE_NAME}</title>
      <meta name="description" content={description ?? DEFAULT_DESCRIPTION} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={title ?? SITE_NAME} />
      <meta property="og:description" content={description ?? DEFAULT_DESCRIPTION} />
      <meta property="og:image" content="https://team188.com/assets/img/home.jpg" />
      <meta name="theme-color" content="#b81c1c" />
      <link rel="icon" href="/assets/img/favicon.png" />
      <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" />
      {/* Self-hosted fonts (npm run vendor). Preload the two files every page needs first. */}
      <link rel="preload" href="/assets/vendor/fonts/open-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
      <link rel="preload" href="/assets/vendor/fonts/roboto-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
      <link rel="stylesheet" href="/assets/vendor/fonts/fonts.css" />
      {hero && <link rel="stylesheet" href="/assets/vendor/animate.css/animate.min.css" />}
      <link rel="stylesheet" href="/assets/vendor/aos/aos.css" />
      <link rel="stylesheet" href="/assets/vendor/bootstrap/bootstrap.min.css" />
      <link rel="stylesheet" href="/assets/vendor/bootstrap-icons/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="/assets/css/style.css" />
      <link rel="stylesheet" href="/assets/css/site.css" />
    </head>
    <body>
      <a class="skip-link" href="#main">
        Skip to content
      </a>
      <Header path={c.req.path} hero={hero} />
      {children}
      <Footer />
      <a href="#" class="back-to-top d-flex align-items-center justify-content-center" aria-label="Back to top">
        <i class="bi bi-arrow-up-short" aria-hidden="true" />
      </a>
      <script src="/assets/vendor/aos/aos.js" defer />
      <script src="/assets/js/main.js" defer />
    </body>
  </html>
))
