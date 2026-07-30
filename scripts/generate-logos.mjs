// Growth Table — logo recreation generator
// Faithful vector recreation of the official logo design (gold node-network
// round table + rising arrow, "Growth" gold / "Table" contrast wordmark,
// growthtable.ca domain line). Replace with designer master files if/when
// higher-fidelity originals arrive — filenames stay the same.
//
// Run: node scripts/generate-logos.mjs        (writes SVGs)
//      node scripts/render-logos.mjs          (renders transparent PNGs)

import { mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const OUT = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
mkdirSync(OUT, { recursive: true })

const GOLD = '#C9A053'
const CHARCOAL = '#14382B'
const WHITE = '#FFFFFF'

const FONTS = `<defs><style>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&amp;display=swap');
  .w{font-family:'Poppins',Verdana,sans-serif;font-weight:700}
  .d{font-family:'Poppins',Verdana,sans-serif;font-weight:600;letter-spacing:.06em}
</style></defs>`

// The mark — round table (ellipse + legs) topped by a node network, with a
// rising arrow breaking through the table plane. Single-color capable.
// Same geometry as the verified gt-mark-motif (generate-brand-assets.mjs)
function mark(color = GOLD) {
  return `<g fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round">
    <ellipse cx="100" cy="78" rx="72" ry="22"/>
    <line x1="46" y1="94" x2="38" y2="150"/><line x1="154" y1="94" x2="162" y2="150"/>
    <line x1="100" y1="100" x2="100" y2="152"/>
    <g stroke-width="4">
      <line x1="58" y1="72" x2="88" y2="52"/><line x1="88" y1="52" x2="120" y2="64"/>
      <line x1="120" y1="64" x2="142" y2="50"/><line x1="88" y1="52" x2="110" y2="38"/>
      <line x1="110" y1="38" x2="142" y2="50"/><line x1="120" y1="64" x2="96" y2="78"/>
    </g>
    <g fill="${color}" stroke="none">
      <circle cx="58" cy="72" r="7"/><circle cx="88" cy="52" r="7"/><circle cx="120" cy="64" r="7"/>
      <circle cx="142" cy="50" r="7"/><circle cx="110" cy="38" r="6"/><circle cx="96" cy="78" r="6"/>
    </g>
    <g stroke-width="9">
      <polyline points="52,148 84,112 106,126 150,74"/>
    </g>
    <polygon fill="${color}" stroke="none" points="150,74 128,74 150,96 158,66"/>
  </g>`
}

const save = (name, svg) => { writeFileSync(join(OUT, name), svg.trim()); console.log('  ✅', name) }

// Stacked primary lockup builder (mark + Growth Table + domain)
function lockup({ growth, table, domain, oneColor }) {
  const markColor = oneColor ?? GOLD
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="1280" height="720">${FONTS}
  <g transform="translate(220,4)">${mark(markColor)}</g>
  <text x="320" y="250" text-anchor="middle" class="w" font-size="62"><tspan fill="${growth}">Growth</tspan><tspan fill="${table}"> Table</tspan></text>
  <text x="320" y="298" text-anchor="middle" class="d" font-size="25" fill="${domain}">growthtable.ca</text>
</svg>`
}

// 1. Primary — dark backgrounds (gold + white)
save('logo-primary.svg', lockup({ growth: GOLD, table: WHITE, domain: WHITE }))
// 2. Light backgrounds (gold + charcoal)
save('logo-dark-text.svg', lockup({ growth: GOLD, table: CHARCOAL, domain: CHARCOAL }))
// 3. One-color gold (engraving/embroidery/watermark)
save('logo-onecolor-gold.svg', lockup({ growth: GOLD, table: GOLD, domain: GOLD, oneColor: GOLD }))
// 4. One-color charcoal
save('logo-onecolor-charcoal.svg', lockup({ growth: CHARCOAL, table: CHARCOAL, domain: CHARCOAL, oneColor: CHARCOAL }))
// 4b. No-domain lockup (mark + wordmark only — nav, stingers where the URL is separate)
save('logo-primary-nodomain.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="1280" height="600">${FONTS}
  <g transform="translate(220,4)">${mark(GOLD)}</g>
  <text x="320" y="250" text-anchor="middle" class="w" font-size="62"><tspan fill="${GOLD}">Growth</tspan><tspan fill="${WHITE}"> Table</tspan></text>
</svg>`)

// 5. Icon only (square, padded — avatar/favicon master)
save('logo-icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="1024" height="1024">
  <g transform="translate(0,10)">${mark(GOLD)}</g>
</svg>`)

console.log('\nSVG masters →', OUT)
