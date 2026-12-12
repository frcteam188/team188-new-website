// Builds the downloadable logo files for brand.team188.com from the two master SVGs in brand/.
// Run after changing a master: npm run brand (then commit public/brand and the two icons in public/assets/img).
//
// brand/logo.svg: the full lockup, three paths in order: the leaf mark, the word TEAM, the number 188.
// brand/leaf.svg: the leaf mark on its own.
// Both masters are in full colour; every other version is a recolouring of them.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const RED = '#b81c1c'
const INK = '#141414'
const WHITE = '#ffffff'

/** File name suffix -> fills for [leaf, TEAM, 188]. */
const VERSIONS = {
  colour: [RED, INK, RED],
  red: [RED, RED, RED],
  black: [INK, INK, INK],
  white: [WHITE, WHITE, WHITE],
}
const PNG_WIDTH = { logo: 2400, leaf: 1200 }

const src = new URL('../brand/', import.meta.url)
const out = new URL('../public/brand/', import.meta.url)
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const files = []
for (const name of ['logo', 'leaf']) {
  const master = readFileSync(new URL(`${name}.svg`, src), 'utf8')
  for (const [version, fills] of Object.entries(VERSIONS)) {
    // The leaf master has one path, so it takes only the first fill; colour and red are the same leaf.
    if (name === 'leaf' && version === 'colour') continue
    let i = 0
    const svg = master.replace(/fill="#[0-9a-f]{6}"/gi, () => `fill="${fills[i++]}"`)
    const base = `team188-${name}-${version}`
    writeFileSync(new URL(`${base}.svg`, out), svg)
    await sharp(Buffer.from(svg), { density: 600 }).resize({ width: PNG_WIDTH[name] }).png().toFile(new URL(`${base}.png`, out).pathname)
    files.push(`${base}.svg`, `${base}.png`)
  }
}

// Square app icon: white leaf on red, with room around it for rounded-corner masks.
const leafWhite = readFileSync(new URL('team188-leaf-white.svg', out))
const leafPng = await sharp(leafWhite, { density: 600 }).resize({ width: 132 }).png().toBuffer()
await sharp({ create: { width: 180, height: 180, channels: 4, background: RED } })
  .composite([{ input: leafPng, gravity: 'center' }])
  .png()
  .toFile(new URL('../public/assets/img/apple-touch-icon.png', import.meta.url).pathname)

// Favicon: the red leaf, centred on a transparent square.
const leafRed = await sharp(readFileSync(new URL('team188-leaf-red.svg', out)), { density: 600 }).resize({ width: 480 }).png().toBuffer()
await sharp({ create: { width: 512, height: 512, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: leafRed, gravity: 'center' }])
  .png()
  .toFile(new URL('../public/assets/img/favicon.png', import.meta.url).pathname)

execFileSync('zip', ['-q', '-X', 'team188-logos.zip', ...files], { cwd: out.pathname })
console.log(`public/brand: ${files.length} files + team188-logos.zip; public/assets/img/apple-touch-icon.png and favicon.png`)
