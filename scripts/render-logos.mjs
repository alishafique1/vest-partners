// Render logo SVGs to transparent PNGs via Playwright (omitBackground).
// Run after generate-logos.mjs: node scripts/render-logos.mjs

import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const DIR = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
const FONT_LINK = '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap" rel="stylesheet">'

const jobs = [
  ['logo-primary', 1280, 720],
  ['logo-dark-text', 1280, 720],
  ['logo-onecolor-gold', 1280, 720],
  ['logo-onecolor-charcoal', 1280, 720],
  ['logo-icon', 1024, 1024],
  ['favicon', 64, 64, 'logo-icon'],       // small render of the icon
  ['logo-icon-512', 512, 512, 'logo-icon'], // app/avatar size
]

const browser = await chromium.launch()
const page = await browser.newPage()
for (const [out, w, h, srcName] of jobs) {
  const src = srcName ?? out
  let svg = readFileSync(join(DIR, `${src}.svg`), 'utf8')
  svg = svg.replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`)
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${FONT_LINK}<style>*{margin:0;padding:0}body{background:transparent}</style></head><body>${svg}</body></html>`
  await page.setViewportSize({ width: w, height: h })
  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: join(DIR, `${out}.png`), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } })
  console.log(`  ✅ ${out}.png (${w}x${h}, transparent)`)
}
await browser.close()
console.log('\nPNGs →', DIR)
