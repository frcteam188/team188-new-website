// Plain JS so it can use node:fs without adding Node types to the Worker's tsconfig.
import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import app from '../src/index'

describe('brand sheet files', () => {
  it('links only to logo files that npm run brand has built', async () => {
    const built = new Set(readdirSync(new URL('../public/brand/', import.meta.url)))
    const html = await (await app.request('https://brand.team188.com/')).text()
    const linked = [...html.matchAll(/"\/brand\/([^"]+)"/g)].map((m) => m[1])
    expect(linked.length).toBeGreaterThan(10)
    for (const f of linked) expect(built, f).toContain(f)
  })
})
