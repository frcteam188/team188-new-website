// Builds the Codes of Conduct PDFs from the private sources in conduct/ (git-ignored).
//
//   npm run conduct:pdfs      conduct/*.md and conduct/onepagers/*.html  ->  conduct/pdf/*.pdf
//   npm run conduct:upload    conduct/pdf/*.pdf  ->  the private R2 bucket behind team188.com/conduct
//
// Needs Google Chrome (set CHROME to its path if it isn't in /Applications). The bucket is on the
// team's Cloudflare account; if your login sees several, set CLOUDFLARE_ACCOUNT_ID to that account's ID.
// The file names here must match CONDUCT_GROUPS in src/conduct.ts.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'conduct')
const build = join(src, 'build')
const out = join(src, 'pdf')
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

const DOCS = [
  { source: 'mentor-rev1.md', pdf: 'mentor-code-of-conduct-rev1.pdf' },
  { source: 'member-rev1.md', pdf: 'member-code-of-conduct-rev1.pdf' },
  { source: 'mentor-rev1.1-draft.md', pdf: 'mentor-code-of-conduct-rev1.1-draft.pdf' },
  { source: 'member-rev1.1-draft.md', pdf: 'member-code-of-conduct-rev1.1-draft.pdf' },
  { source: 'onepagers/mentor-coc-onepager.html', pdf: 'mentor-code-of-conduct-quick-reference.pdf' },
  { source: 'onepagers/member-coc-onepager.html', pdf: 'member-code-of-conduct-quick-reference.pdf' },
]

if (process.argv[2] === 'upload') {
  for (const { pdf } of DOCS) {
    const file = join(out, pdf)
    if (!existsSync(file)) throw new Error(`Missing ${file}: run npm run conduct:pdfs first`)
    execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `team188-conduct/${pdf}`, '--file', file, '--content-type', 'application/pdf', '--remote'], {
      stdio: 'inherit',
      cwd: root,
    })
  }
  process.exit(0)
}

if (!existsSync(src)) throw new Error('conduct/ is missing: the sources are private and live only on the machines that build the PDFs')
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome}; set CHROME`)
mkdirSync(build, { recursive: true })
mkdirSync(out, { recursive: true })

const escape = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch])

function frontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) throw new Error('missing front matter')
  const meta = Object.fromEntries(m[1].split('\n').map((line) => line.split(/:\s*(.*)/s).slice(0, 2)))
  return { meta, body: text.slice(m[0].length) }
}

function page(meta, body) {
  let html = marked.parse(body)
  // Proposed changes and the "how to read" note become tinted panels rather than quotes.
  html = html
    .replace(/<blockquote>\s*<p><strong>Proposed change/g, '<blockquote class="proposal"><p><strong>Proposed change')
    .replace(/<blockquote>\s*<p><strong>How to read this draft/g, '<blockquote class="note"><p><strong>How to read this draft')
    // A paragraph that is only a bold label ("Members shall:") introduces the list after it.
    .replace(/<p>(<strong>[^<]*<\/strong>)<\/p>/g, '<p class="label">$1</p>')
  const tag = meta.tag ?? (meta.draft === 'true' ? 'DRAFT FOR VOTE' : '')
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<title>${escape(meta.title)} · ${escape(meta.revision)} · Team 188</title>
<style>
  @font-face { font-family: 'Montserrat'; src: url('../../public/assets/vendor/fonts/montserrat-latin-wght-normal.woff2') format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Montserrat'; src: url('../../public/assets/vendor/fonts/montserrat-latin-wght-italic.woff2') format('woff2'); font-weight: 100 900; font-style: italic; }
  @font-face { font-family: 'Open Sans'; src: url('../../public/assets/vendor/fonts/open-sans-latin-wght-normal.woff2') format('woff2'); font-weight: 300 800; }
  @font-face { font-family: 'Open Sans'; src: url('../../public/assets/vendor/fonts/open-sans-latin-wght-italic.woff2') format('woff2'); font-weight: 300 800; font-style: italic; }

  :root { --red: #b81c1c; --ink: #141414; --grey: #6b6b6b; --pale: #e6e6e6; --rule: rgb(20 20 20 / 0.12); }

  @page {
    size: letter;
    margin: 0.8in 0.85in 0.85in;
    @bottom-left { content: "Team 188 · ${escape(meta.title)} · ${escape(meta.revision)}${meta.tag ? ` · ${escape(meta.tag.toLowerCase().replace(/^./, (c) => c.toUpperCase()))}` : ''}"; font: 600 7.5pt 'Montserrat', sans-serif; color: #6b6b6b; }
    @bottom-right { content: counter(page) " / " counter(pages); font: 600 7.5pt 'Montserrat', sans-serif; color: #6b6b6b; }
  }

  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    background: #fff; color: var(--ink);
    font: 400 10pt/1.5 'Open Sans', sans-serif;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
    hanging-punctuation: first;
  }
  ::selection { background: var(--red); color: #fff; }

  /* Title band: a solid red block across the text column. */
  .band {
    background: var(--red); color: #fff;
    margin: 0 0 0.34in;
    padding: 0.36in 0.4in;
    display: grid; grid-template-columns: 0.95in 1fr; gap: 0.32in; align-items: center;
  }
  .band img { width: 100%; display: block; }
  .band h1 { margin: 0; font: 800 24pt/1.08 'Montserrat', sans-serif; letter-spacing: -0.02em; text-wrap: balance; }
  .band p { margin: 0.1in 0 0; font: 600 10pt/1.3 'Montserrat', sans-serif; color: rgb(255 255 255 / 0.88); }
  .band .tag { display: inline-block; margin-left: 0.6em; padding: 0.04in 0.08in; background: #fff; color: var(--red); font-size: 8pt; letter-spacing: 0.04em; }

  h2 {
    font: 700 14pt/1.2 'Montserrat', sans-serif; color: var(--red);
    margin: 0.34in 0 0.12in; padding-top: 0.12in;
    border-top: 2px solid var(--red);
    break-after: avoid; text-wrap: balance;
  }
  p, ul, ol, dl { margin: 0 0 0.09in; }
  p, li { text-wrap: pretty; orphans: 2; widows: 2; }
  /* A lead-in label such as "Members shall:" stays on the same page as its list. */
  p.label { break-after: avoid; }
  ul { break-before: avoid; }
  ul { padding-left: 0; list-style: none; }
  li { position: relative; padding-left: 0.18in; }
  li + li { margin-top: 0.03in; }
  li::before { content: ""; position: absolute; left: 0.02in; top: 0.6em; width: 0.055in; height: 0.055in; background: var(--red); }
  p > strong:first-child { font-family: 'Montserrat', sans-serif; font-weight: 700; color: var(--red); margin-right: 0.2em; font-variant-numeric: tabular-nums; }
  a { color: var(--red); text-underline-offset: 0.15em; }
  hr { border: 0; border-top: 1px solid var(--rule); margin: 0.2in 0; }

  blockquote { margin: 0.06in 0 0.16in; break-inside: avoid; }
  blockquote p { font: italic 500 12pt/1.4 'Montserrat', sans-serif; color: var(--red); text-wrap: balance; }
  blockquote.proposal, blockquote.note {
    background: rgb(184 28 28 / 0.06);
    border: 1px solid rgb(184 28 28 / 0.28);
    padding: 0.1in 0.14in;
    margin: 0.08in 0 0.14in;
  }
  blockquote.proposal p, blockquote.note p { font: 400 9.5pt/1.5 'Open Sans', sans-serif; color: var(--ink); text-wrap: pretty; }
  blockquote.proposal p:last-child, blockquote.note p:last-child { margin-bottom: 0; }
  blockquote.proposal strong:first-child, blockquote.note strong:first-child { color: var(--red); font-family: 'Montserrat', sans-serif; }
  blockquote.note { background: var(--pale); border-color: var(--rule); }

  /* Commitment / acknowledgement and signature lines stay together on one page. */
  .sign { break-inside: avoid; }
  dl.fields { display: grid; grid-template-columns: max-content 1fr; column-gap: 0.2in; margin: 0.22in 0 0.3in; }
  dl.fields dt { font: 600 9pt/1 'Montserrat', sans-serif; color: var(--grey); align-self: end; padding: 0.3in 0 0.05in; }
  dl.fields dd { margin: 0; border-bottom: 1px solid var(--ink); }
  .sign blockquote { text-align: center; margin-top: 0.3in; }
</style>
</head>
<body>
<header class="band">
  <img src="../../public/brand/team188-leaf-white.svg" alt="Team 188 maple leaf">
  <div>
    <h1>${escape(meta.title)}</h1>
    <p>Team 188 Blizzard · ${escape(meta.revision.replace(/ draft$/, ''))}${tag ? `<span class="tag">${escape(tag)}</span>` : ''}</p>
  </div>
</header>
${html}
</body>
</html>
`
}

for (const { source, pdf } of DOCS) {
  let input = join(src, source)
  if (source.endsWith('.md')) {
    const { meta, body } = frontMatter(readFileSync(input, 'utf8'))
    input = join(build, source.replace(/\.md$/, '.html'))
    writeFileSync(input, page(meta, body))
  }
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer', `--print-to-pdf=${join(out, pdf)}`, `file://${input}`], {
    stdio: ['ignore', 'ignore', 'ignore'],
  })
  console.log(`conduct/pdf/${pdf}`)
}
