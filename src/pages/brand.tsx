import { BRAND, CONTACT, TEAM } from '../content'

const TITLE = 'Team 188 brand'
const DESCRIPTION = 'The Team 188 Blizzard logo and colours: download the files, copy the colours and check the rules before you use them.'

const LogoFiles = () => (
  <ul class="files">
    {BRAND.logos.map((l) => (
      <li>
        <div class={`swatch-ground ${l.ground}`}>
          <img src={`/brand/${l.file}.svg`} alt="" loading="lazy" />
        </div>
        <div class="file-text">
          <h3>{l.name}</h3>
          <p>{l.use}</p>
        </div>
        <div class="file-links">
          <a href={`/brand/${l.file}.svg`} download>
            SVG
          </a>
          <a href={`/brand/${l.file}.png`} download>
            PNG
          </a>
        </div>
      </li>
    ))}
  </ul>
)

const MISUSE = [
  { cls: 'stretch', text: 'Don’t stretch or squash it.' },
  { cls: 'recolour', text: 'Don’t change its colours.' },
  { cls: 'rotate', text: 'Don’t rotate or tilt it.' },
  { cls: 'effects', text: 'Don’t add shadows or outlines.' },
]

export const BrandPage = () => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <link rel="canonical" href={`https://${BRAND.host}/`} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:image" content={`https://${BRAND.host}/brand/team188-logo-red.png`} />
      <meta name="theme-color" content="#b81c1c" />
      <link rel="icon" href="/assets/img/favicon.png" />
      <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" />
      <link rel="preload" href="/assets/vendor/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
      <link rel="preload" href="/assets/vendor/fonts/open-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
      <link rel="stylesheet" href="/assets/vendor/fonts/fonts.css" />
      <link rel="stylesheet" href="/assets/css/brand.css" />
    </head>
    <body>
      <a class="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main">
        <section class="sheet" aria-labelledby="title">
          <div class="field">
            <a class="home" href="https://team188.com/">
              team188.com
            </a>
            <img class="leaf" src="/brand/team188-leaf-white.svg" alt="The Team 188 maple leaf" width="508" height="435" />
          </div>
          <div class="intro">
            <nav aria-label="On this page">
              <a href="#logos">Logos</a>
              <a href="#colours">Colours</a>
              <a href="#rules">Rules</a>
              <a href="#type">Type</a>
            </nav>
            <h1 id="title">The Team 188 brand, on one sheet</h1>
            <p class="lede">
              Everything you need to put the Blizzard logo on a banner, a shirt, a robot or a sponsor slide. Take the
              files from here rather than copying them from somewhere else, so they're always current.
            </p>
            <div class="actions">
              <a class="button primary" href={BRAND.zip.href} download>
                Download all logos <span>ZIP, {BRAND.zip.size}</span>
              </a>
              <button type="button" class="button" data-print>
                Print this sheet
              </button>
            </div>
            <ul class="bands" aria-label="Brand colours">
              {BRAND.colours.map((c) => (
                <li style={`--c:${c.hex}`} class={c.hex === '#FFFFFF' || c.hex === '#E6E6E6' ? 'pale' : undefined}>
                  <span class="band-name">{c.name}</span>
                  <button type="button" class="copy" data-copy={c.hex} aria-label={`Copy ${c.name} ${c.hex}`}>
                    {c.hex}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="logos" class="block" aria-labelledby="logos-title">
          <div class="head">
            <h2 id="logos-title">Logos</h2>
            <p>
              Use SVG wherever you can: it stays sharp at any size and most print shops accept it. PNG files are 2400 px
              wide (1200 px for the leaf) with a transparent background.
            </p>
          </div>
          <LogoFiles />
        </section>

        <section id="colours" class="block" aria-labelledby="colours-title">
          <div class="head">
            <h2 id="colours-title">Colours</h2>
            <p>
              Blizzard red and white, with two greys for the quiet parts. There is no black in the brand. Red is for the
              logo and for one thing per page; let white do most of the work. White text on Blizzard red has a contrast ratio of 6.5 to 1, so it is readable
              at any size.
            </p>
          </div>
          <div class="table-wrap">
            <table class="colours">
              <thead>
                <tr>
                  <th scope="col">Colour</th>
                  <th scope="col">Hex</th>
                  <th scope="col">RGB</th>
                  <th scope="col">Use it for</th>
                </tr>
              </thead>
              <tbody>
                {BRAND.colours.map((c) => (
                  <tr>
                    <th scope="row">
                      <span class="chip" style={`--c:${c.hex}`} aria-hidden="true" />
                      {c.name}
                    </th>
                    <td>
                      <button type="button" class="copy" data-copy={c.hex} aria-label={`Copy ${c.name} ${c.hex}`}>
                        {c.hex}
                      </button>
                    </td>
                    <td class="num">{c.rgb}</td>
                    <td>{c.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p class="note">
            Printing? There is no official Pantone or CMYK match yet. Send the printer the hex value and ask for a proof.
          </p>
        </section>

        <section id="rules" class="block" aria-labelledby="rules-title">
          <div class="head">
            <h2 id="rules-title">Rules</h2>
            <p>Four rules keep the logo looking like ours wherever it appears.</p>
          </div>
          <div class="rules">
            <figure class="rule">
              <div class="space-demo">
                <img src="/brand/team188-logo-red.svg" alt="" />
              </div>
              <figcaption>
                <h3>Give it room</h3>
                <p>
                  Keep clear space on every side at least as tall as the letters in TEAM. Nothing else goes inside
                  the dashed line.
                </p>
              </figcaption>
            </figure>
            <figure class="rule">
              <div class="size-demo">
                <img class="min-logo" src="/brand/team188-logo-red.svg" alt="" />
                <img class="min-leaf" src="/brand/team188-leaf-red.svg" alt="" />
              </div>
              <figcaption>
                <h3>Not too small</h3>
                <p>
                  The full logo is at least 120 px or 30 mm wide. Below that, use the leaf on its own, down to 24 px or
                  8 mm.
                </p>
              </figcaption>
            </figure>
            <figure class="rule">
              <div class="ground-demo">
                <span class="g-red">
                  <img src="/brand/team188-logo-white.svg" alt="" />
                </span>
                <span class="g-white">
                  <img src="/brand/team188-logo-red.svg" alt="" />
                </span>
              </div>
              <figcaption>
                <h3>Pick the right version</h3>
                <p>
                  Red on white or light grey, white on red or anything dark. On a busy photo, put the logo on a
                  solid panel first.
                </p>
              </figcaption>
            </figure>
            <figure class="rule">
              <ul class="misuse">
                {MISUSE.map((m) => (
                  <li>
                    <span class={`bad ${m.cls}`}>
                      <img src="/brand/team188-logo-red.svg" alt="" />
                    </span>
                    {m.text}
                  </li>
                ))}
              </ul>
              <figcaption>
                <h3>Use it as it is</h3>
                <p>Never redraw, rearrange, retype or recolour the logo. If a file you need is missing, ask us for it.</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="type" class="block" aria-labelledby="type-title">
          <div class="head">
            <h2 id="type-title">Type and names</h2>
            <p>Montserrat comes from the logo; Open Sans is the body text on team188.com. Both are free from Google Fonts.</p>
          </div>
          <div class="type">
            <div class="specimen">
              <p class="spec-montserrat">Force from the North</p>
              <p class="spec-label">
                <a href="https://fonts.google.com/specimen/Montserrat">Montserrat</a>, the lettering in TEAM. Headlines,
                bold or light.
              </p>
            </div>
            <div class="specimen">
              <p class="spec-opensans">Canada’s first FIRST team, competing since {TEAM.founded}.</p>
              <p class="spec-label">
                <a href="https://fonts.google.com/specimen/Open+Sans">Open Sans</a>. Body text, captions and forms.
              </p>
            </div>
            <dl class="names">
              <dt>Team name</dt>
              <dd>
                Team {TEAM.number} {TEAM.name}
              </dd>
              <dt>Tagline</dt>
              <dd>Force from the North</dd>
              <dt>Robots</dt>
              <dd>“Blizzard” plus a roman numeral.</dd>
            </dl>
          </div>
        </section>
      </main>
      <footer class="foot">
        <p>
          Need another format, a larger file or permission for something unusual? Email{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
        <p>
          <a href="https://team188.com/">Back to team188.com</a>
        </p>
      </footer>
      <p class="toast" role="status" aria-live="polite" />
      <script src="/assets/js/brand.js" defer />
    </body>
  </html>
)
