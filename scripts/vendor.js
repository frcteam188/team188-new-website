// Copies the front-end libraries the site uses from node_modules into public/assets/vendor.
// Run after updating any of them: npm run vendor (then commit public/assets/vendor).
import { cpSync, rmSync } from 'node:fs'

const files = {
  'bootstrap/dist/css/bootstrap.min.css': 'bootstrap/bootstrap.min.css',
  'bootstrap-icons/font/bootstrap-icons.min.css': 'bootstrap-icons/bootstrap-icons.min.css',
  'bootstrap-icons/font/fonts': 'bootstrap-icons/fonts',
  'aos/dist/aos.css': 'aos/aos.css',
  'aos/dist/aos.js': 'aos/aos.js',
  'animate.css/animate.min.css': 'animate.css/animate.min.css',
}

const out = new URL('../public/assets/vendor/', import.meta.url)
rmSync(out, { recursive: true, force: true })
for (const [from, to] of Object.entries(files)) {
  cpSync(new URL(`../node_modules/${from}`, import.meta.url), new URL(to, out), { recursive: true })
  console.log(`vendor/${to}`)
}
