// Process the OFFICIAL Growth Table logo PNG into production files.
// - logo-primary.png      : cropped official lockup (dark backgrounds; gold + white)
// - logo-icon.png/512/64  : mark-only crops from the official pixels
// Keeps every derivative on the official artwork — no recreation drift.
// Run: node scripts/process-official-logo.mjs

import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const DIR = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
const SRC = join(DIR, 'growth-table-logo-transparent.png')

const b64 = readFileSync(SRC).toString('base64')
const browser = await chromium.launch()
const page = await browser.newPage()

const result = await page.evaluate(async (dataUrl) => {
  const img = new Image()
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = dataUrl })
  const W = img.width, H = img.height
  const c = document.createElement('canvas'); c.width = W; c.height = H
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0)
  const px = ctx.getImageData(0, 0, W, H).data

  // Alpha bbox scanner within a window, ignoring near-transparent noise
  function bbox(x0, y0, x1, y1, minAlpha = 200) {
    let L = x1, R = x0, T = y1, B = y0
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      if (px[(y * W + x) * 4 + 3] > minAlpha) {
        if (x < L) L = x; if (x > R) R = x; if (y < T) T = y; if (y > B) B = y
      }
    }
    return { L, R, T, B }
  }

  function crop(l, t, w, h, outW = w, outH = h) {
    const o = document.createElement('canvas'); o.width = outW; o.height = outH
    o.getContext('2d').drawImage(img, l, t, w, h, 0, 0, outW, outH)
    return o.toDataURL('image/png').split(',')[1]
  }

  // Fixed regions from visual inspection of the 1407x768 master (alpha scanning
  // fails: the AI-generated PNG has opaque white streak artifacts that can't be
  // separated from the white wordmark by color or alpha).
  const sx = W / 1407, sy = H / 768
  // Full lockup: mark + wordmark + domain, excludes streaks and the sparkle
  const primary = crop(Math.round(330 * sx), Math.round(150 * sy), Math.round(770 * sx), Math.round(475 * sy))
  // No-domain lockup: mark + "Growth Table" only (for headers/nav where the URL is redundant)
  const primaryNoDomain = crop(Math.round(330 * sx), Math.round(150 * sy), Math.round(770 * sx), Math.round(370 * sy))
  // Wordmark only: the "Growth Table" text row (for tight horizontal placements)
  const wordmark = crop(Math.round(330 * sx), Math.round(415 * sy), Math.round(770 * sx), Math.round(105 * sy))
  // Domain only: "growthtable.ca" line (event screens, video end cards)
  const domainLine = crop(Math.round(430 * sx), Math.round(520 * sy), Math.round(570 * sx), Math.round(75 * sy))

  // Mark only (icon): the table + nodes + arrow
  const ml = Math.round(495 * sx), mt = Math.round(140 * sy)
  const mw = Math.round(430 * sx), mh = Math.round(300 * sy)
  const side = Math.max(mw, mh)
  const sq = document.createElement('canvas'); sq.width = side; sq.height = side
  sq.getContext('2d').drawImage(img, ml, mt, mw, mh, (side - mw) / 2, (side - mh) / 2, mw, mh)
  const iconFull = sq.toDataURL('image/png').split(',')[1]
  const scale = (s) => {
    const o = document.createElement('canvas'); o.width = s; o.height = s
    o.getContext('2d').drawImage(sq, 0, 0, s, s)
    return o.toDataURL('image/png').split(',')[1]
  }
  return { primary, primaryNoDomain, wordmark, domainLine, iconFull, icon512: scale(512), icon64: scale(64), dims: { side } }
}, `data:image/png;base64,${b64}`)

writeFileSync(join(DIR, 'logo-primary.png'), Buffer.from(result.primary, 'base64'))
writeFileSync(join(DIR, 'logo-primary-nodomain.png'), Buffer.from(result.primaryNoDomain, 'base64'))
writeFileSync(join(DIR, 'logo-wordmark.png'), Buffer.from(result.wordmark, 'base64'))
writeFileSync(join(DIR, 'logo-domain-line.png'), Buffer.from(result.domainLine, 'base64'))
writeFileSync(join(DIR, 'logo-icon.png'), Buffer.from(result.iconFull, 'base64'))
writeFileSync(join(DIR, 'logo-icon-512.png'), Buffer.from(result.icon512, 'base64'))
writeFileSync(join(DIR, 'favicon.png'), Buffer.from(result.icon64, 'base64'))
console.log('✅ logo-primary.png (official crop)')
console.log('✅ logo-icon.png / logo-icon-512.png / favicon.png (official mark crops)')
await browser.close()
