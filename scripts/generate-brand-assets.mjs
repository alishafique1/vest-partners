// Growth Table — brand asset generator
// Run: node scripts/generate-brand-assets.mjs
// Outputs SVGs to ~/Code/life-os/1-Projects/work/growth-table/brand/assets/

import { mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const OUT = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
mkdirSync(OUT, { recursive: true })

const C = {
  charcoal: '#14382B',
  slate: '#1E4A3A',
  gold: '#C9A053',
  goldLight: '#E3C27E',
  goldDeep: '#A67C2E',
  ivory: '#F7F5F0',
  white: '#FFFFFF',
  grayDark: '#C7CFC9',
}

// Seeded RNG so re-runs are identical
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const save = (name, svg) => {
  writeFileSync(join(OUT, name), svg.trim())
  console.log('  ✅', name)
}

// ── The mark (motif approximation of the logo: round table + node network + rising arrow)
// NOT the official logo — a derivative motif for textures/watermarks/templates.
function mark(size = 200, color = C.gold, opacity = 1) {
  const s = size / 200
  return `<g opacity="${opacity}" transform="scale(${s})" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round">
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

save('gt-mark-motif.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">${mark(200)}</svg>`)

// ── Textures (2560x1440, charcoal, subtle gold)
function networkTexture(seed, nodeCount, linkDist, nodeOp, lineOp) {
  const rnd = mulberry32(seed)
  const W = 2560, H = 1440
  const pts = Array.from({ length: nodeCount }, () => ({ x: rnd() * W, y: rnd() * H, r: 2 + rnd() * 4 }))
  let lines = '', dots = ''
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
      if (Math.hypot(dx, dy) < linkDist) lines += `<line x1="${pts[i].x.toFixed(0)}" y1="${pts[i].y.toFixed(0)}" x2="${pts[j].x.toFixed(0)}" y2="${pts[j].y.toFixed(0)}"/>`
    }
    dots += `<circle cx="${pts[i].x.toFixed(0)}" cy="${pts[i].y.toFixed(0)}" r="${pts[i].r.toFixed(1)}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${C.charcoal}"/>
  <g stroke="${C.gold}" stroke-width="1.2" opacity="${lineOp}">${lines}</g>
  <g fill="${C.gold}" opacity="${nodeOp}">${dots}</g>
</svg>`
}

save('gt-texture-network-dark-01.svg', networkTexture(7, 90, 260, 0.14, 0.07))
save('gt-texture-particles-dark-02.svg', (() => {
  const rnd = mulberry32(21), W = 2560, H = 1440
  let dots = ''
  for (let i = 0; i < 420; i++) {
    const y = H * (0.15 + 0.85 * Math.pow(rnd(), 0.6))
    dots += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${y.toFixed(0)}" r="${(1 + rnd() * 3).toFixed(1)}" opacity="${(0.04 + rnd() * 0.14).toFixed(2)}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${C.charcoal}"/><g fill="${C.gold}">${dots}</g></svg>`
})())
save('gt-texture-contours-dark-03.svg', (() => {
  const W = 2560, H = 1440
  let arcs = ''
  for (let i = 0; i < 9; i++) {
    const ry = 140 + i * 90
    arcs += `<ellipse cx="${W / 2}" cy="${H + 200}" rx="${ry * 2.4}" ry="${ry}" opacity="${(0.10 - i * 0.008).toFixed(3)}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${C.charcoal}"/>
  <g fill="none" stroke="${C.gold}" stroke-width="1.5">${arcs}</g>
  <g transform="translate(2080,120)">${mark(280, C.gold, 0.08)}</g></svg>`
})())

// Light texture for ivory sections
save('gt-texture-network-light-04.svg', (() => {
  const svg = networkTexture(13, 70, 240, 0.10, 0.05)
  return svg.replace(`fill="${C.charcoal}"`, `fill="${C.ivory}"`).replaceAll(`stroke="${C.gold}"`, `stroke="${C.goldDeep}"`).replaceAll(`fill="${C.gold}"`, `fill="${C.goldDeep}"`)
})())

// ── Icons (thin-line gold, 96x96, stroke 4)
const icon = (name, inner, stroke = C.gold) => save(name,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" fill="none" stroke="${stroke}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`)

icon('gt-icon-seat.svg', `<rect x="30" y="18" width="36" height="30" rx="6"/><path d="M30 48 v26 M66 48 v26 M26 62 h44"/>`)
icon('gt-icon-room.svg', `<circle cx="48" cy="34" r="10"/><circle cx="24" cy="42" r="8"/><circle cx="72" cy="42" r="8"/><path d="M32 76c0-10 7-16 16-16s16 6 16 16M10 72c0-8 5-13 12-13M86 72c0-8-5-13-12-13"/>`)
icon('gt-icon-calendar.svg', `<rect x="14" y="22" width="68" height="58" rx="8"/><path d="M14 40h68M32 14v14M64 14v14"/><circle cx="36" cy="56" r="4" fill="${C.gold}" stroke="none"/><circle cx="52" cy="56" r="4" fill="${C.gold}" stroke="none"/><circle cx="68" cy="56" r="4" fill="${C.gold}" stroke="none"/>`)
icon('gt-icon-growth.svg', `<path d="M14 78 L38 52 L54 62 L82 28"/><path d="M82 28 h-16 M82 28 v16"/>`)
icon('gt-icon-referral.svg', `<circle cx="26" cy="30" r="10"/><circle cx="70" cy="30" r="10"/><path d="M36 34 h24"/><path d="M54 28 l6 6 -6 6"/><path d="M12 78c0-10 6-16 14-16s14 6 14 16M56 78c0-10 6-16 14-16s14 6 14 16"/>`)
icon('gt-icon-visitor.svg', `<rect x="20" y="26" width="56" height="40" rx="6"/><path d="M20 40h56"/><path d="M34 54h18"/><circle cx="62" cy="54" r="5"/>`)
icon('gt-icon-confirmed.svg', `<circle cx="48" cy="48" r="32"/><path d="M34 48 l10 10 20 -22"/>`)
icon('gt-icon-mic.svg', `<rect x="40" y="16" width="16" height="34" rx="8"/><path d="M28 44c0 12 9 20 20 20s20-8 20-20M48 64v14M36 78h24"/>`)

// ── Templates
const fontDefs = `<defs><style>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600&amp;family=Lora:ital,wght@0,400;1,400&amp;display=swap');
  .h{font-family:'Poppins',Verdana,sans-serif;font-weight:600}
  .b{font-family:'Lora',Georgia,serif}
  .eyebrow{font-family:'Poppins',Verdana,sans-serif;font-weight:600;letter-spacing:.14em}
</style><linearGradient id="goldgrad" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="${C.goldLight}"/><stop offset="1" stop-color="${C.goldDeep}"/>
</linearGradient></defs>`

// Social square 1080x1080
save('gt-template-social-square.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">${fontDefs}
<rect width="1080" height="1080" fill="${C.charcoal}"/>
<g opacity="0.5"><g transform="translate(700,-80) scale(2.2)">${mark(200, C.gold, 0.10)}</g></g>
<text x="90" y="180" class="eyebrow" font-size="30" fill="${C.gold}">THE GROWTH TABLE</text>
<text x="90" y="330" class="h" font-size="86" fill="${C.ivory}">Headline goes</text>
<text x="90" y="430" class="h" font-size="86" fill="${C.ivory}">here, two lines</text>
<text x="90" y="530" class="b" font-size="38" fill="${C.grayDark}">Supporting line in Lora — one sentence only.</text>
<rect x="90" y="880" width="360" height="84" rx="12" fill="url(#goldgrad)"/>
<text x="270" y="934" class="h" font-size="32" fill="${C.charcoal}" text-anchor="middle">Apply for a Seat</text>
<text x="90" y="1010" class="b" font-size="28" fill="${C.gold}">growthtable.ca</text>
<g transform="translate(920,920) scale(0.6)">${mark(200, C.gold, 0.9)}</g>
</svg>`)

// Story 1080x1920
save('gt-template-social-story.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">${fontDefs}
<rect width="1080" height="1920" fill="${C.charcoal}"/>
<g transform="translate(340,120) scale(2)">${mark(200, C.gold, 0.12)}</g>
<text x="540" y="720" class="eyebrow" font-size="34" fill="${C.gold}" text-anchor="middle">MILTON &#183; GTA</text>
<text x="540" y="850" class="h" font-size="96" fill="${C.ivory}" text-anchor="middle">Headline</text>
<text x="540" y="960" class="h" font-size="96" fill="${C.ivory}" text-anchor="middle">stacked here</text>
<text x="540" y="1070" class="b" font-size="40" fill="${C.grayDark}" text-anchor="middle">One supporting sentence.</text>
<rect x="290" y="1560" width="500" height="96" rx="14" fill="url(#goldgrad)"/>
<text x="540" y="1622" class="h" font-size="36" fill="${C.charcoal}" text-anchor="middle">Apply for a Seat</text>
<text x="540" y="1760" class="b" font-size="32" fill="${C.gold}" text-anchor="middle">growthtable.ca</text>
</svg>`)

// OG image 1200x630
save('gt-template-og.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">${fontDefs}
<rect width="1200" height="630" fill="${C.charcoal}"/>
<g transform="translate(880,60) scale(1.4)">${mark(200, C.gold, 0.14)}</g>
<text x="80" y="150" class="eyebrow" font-size="24" fill="${C.gold}">INVITATION-ONLY &#183; ONE SEAT PER INDUSTRY</text>
<text x="80" y="270" class="h" font-size="64" fill="${C.ivory}">A seat at the table</text>
<text x="80" y="350" class="h" font-size="64" fill="${C.ivory}">where businesses grow.</text>
<text x="80" y="440" class="b" font-size="30" fill="${C.grayDark}">Real, tracked referrals for GTA business owners.</text>
<rect x="80" y="500" width="300" height="70" rx="10" fill="url(#goldgrad)"/>
<text x="230" y="546" class="h" font-size="26" fill="${C.charcoal}" text-anchor="middle">growthtable.ca</text>
</svg>`)

// Email header 1200x300
save('gt-template-email-header.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" width="1200" height="300">${fontDefs}
<rect width="1200" height="300" fill="${C.charcoal}"/>
<g transform="translate(80,50) scale(1)">${mark(200, C.gold, 0.95)}</g>
<text x="320" y="150" class="h" font-size="52"><tspan fill="${C.gold}">Growth</tspan> <tspan fill="${C.white}">Table</tspan></text>
<text x="320" y="205" class="b" font-size="24" font-style="italic" fill="${C.grayDark}">A seat at the table, not a seat in the crowd.</text>
<rect x="0" y="292" width="1200" height="8" fill="url(#goldgrad)"/>
</svg>`)

// Name tag 3.5in x 2.25in @300dpi = 1050x675
save('gt-template-nametag.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 675" width="1050" height="675">${fontDefs}
<rect width="1050" height="675" rx="24" fill="${C.charcoal}"/>
<rect x="0" y="0" width="1050" height="10" rx="5" fill="url(#goldgrad)"/>
<g transform="translate(60,60) scale(0.75)">${mark(200, C.gold, 0.95)}</g>
<text x="60" y="380" class="h" font-size="84" fill="${C.white}">First Last</text>
<text x="60" y="450" class="b" font-size="40" fill="${C.grayDark}">Company Name</text>
<rect x="60" y="510" width="330" height="70" rx="35" fill="none" stroke="${C.gold}" stroke-width="3"/>
<text x="225" y="557" class="eyebrow" font-size="30" fill="${C.gold}" text-anchor="middle">CATEGORY</text>
<text x="990" y="620" class="b" font-size="28" fill="${C.gold}" text-anchor="end">growthtable.ca</text>
</svg>`)

// Seat map card (open vs taken) 800x300
save('gt-template-seatmap-row.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" width="800" height="300">${fontDefs}
<rect width="800" height="140" rx="14" fill="${C.slate}"/>
<text x="40" y="85" class="h" font-size="40" fill="${C.ivory}">Realtor</text>
<rect x="560" y="40" width="200" height="60" rx="30" fill="${C.gold}"/>
<text x="660" y="80" class="h" font-size="26" fill="${C.charcoal}" text-anchor="middle">SEAT TAKEN</text>
<rect y="160" width="800" height="140" rx="14" fill="none" stroke="${C.gold}" stroke-width="2"/>
<text x="40" y="245" class="h" font-size="40" fill="${C.ivory}">Accountant</text>
<rect x="560" y="200" width="200" height="60" rx="30" fill="none" stroke="${C.goldLight}" stroke-width="3"/>
<text x="660" y="240" class="h" font-size="26" fill="${C.goldLight}" text-anchor="middle">SEAT OPEN</text>
</svg>`)

// ── Moodboard additions (July 17): membership card, founding medallion, certificate

// Gold membership card (credit-card ratio 1050x660 @ ~300dpi)
save('gt-template-member-card.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 660" width="1050" height="660">${fontDefs}
<defs><linearGradient id="cardgold" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#E9CD8F"/><stop offset=".5" stop-color="#C9A053"/><stop offset="1" stop-color="#A67C2E"/>
</linearGradient></defs>
<rect width="1050" height="660" rx="36" fill="url(#cardgold)"/>
<g transform="translate(70,64) scale(0.62)">${mark(200, C.charcoal, 0.95)}</g>
<text x="230" y="152" class="h" font-size="56" fill="${C.charcoal}">Growth Table</text>
<text x="70" y="420" class="eyebrow" font-size="22" fill="${C.charcoal}" opacity=".75">MEMBER</text>
<text x="70" y="472" class="h" font-size="44" fill="${C.charcoal}">First Last</text>
<text x="70" y="520" class="b" font-size="26" fill="${C.charcoal}" opacity=".85">Category · Milton Table</text>
<text x="70" y="596" class="eyebrow" font-size="20" fill="${C.charcoal}" opacity=".7">SEAT SET ·  MMM YYYY</text>
<text x="980" y="596" class="eyebrow" font-size="20" fill="${C.charcoal}" text-anchor="end" opacity=".8">GROWTHTABLE.CA</text>
</svg>`)

// Founding member medallion (round gold seal, 800x800)
save('gt-badge-founding-medallion.svg', (() => {
  const ring = (r) => `<circle cx="400" cy="400" r="${r}" fill="none" stroke="${C.charcoal}" stroke-width="3" opacity=".8"/>`
  // scalloped edge via 28 overlapping circles
  let scallops = ''
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    scallops += `<circle cx="${(400 + Math.cos(a) * 355).toFixed(1)}" cy="${(400 + Math.sin(a) * 355).toFixed(1)}" r="42" fill="url(#sealgold)"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">${fontDefs}
<defs><radialGradient id="sealgold" cx="38%" cy="32%" r="80%">
  <stop offset="0" stop-color="#EDD49B"/><stop offset=".55" stop-color="#C9A053"/><stop offset="1" stop-color="#A67C2E"/>
</radialGradient>
<path id="sealTop" d="M 400,400 m -252,0 a 252,252 0 1,1 504,0" />
<path id="sealBot" d="M 400,400 m -252,0 a 252,252 0 1,0 504,0" /></defs>
${scallops}
<circle cx="400" cy="400" r="352" fill="url(#sealgold)"/>
${ring(300)}${ring(212)}
<text class="eyebrow" font-size="44" fill="${C.charcoal}" letter-spacing=".3em"><textPath href="#sealTop" startOffset="50%" text-anchor="middle">FOUNDING MEMBER</textPath></text>
<text class="eyebrow" font-size="36" fill="${C.charcoal}" letter-spacing=".28em"><textPath href="#sealBot" startOffset="50%" text-anchor="middle">THE GROWTH TABLE</textPath></text>
<g transform="translate(268,272) scale(1.32)">${mark(200, C.charcoal, 0.92)}</g>
</svg>`
})())

// Welcome certificate (11x8.5in landscape @150dpi = 1650x1275)
save('gt-template-certificate.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1650 1275" width="1650" height="1275">${fontDefs}
<rect width="1650" height="1275" fill="${C.ivory}"/>
<rect x="40" y="40" width="1570" height="1195" fill="none" stroke="${C.charcoal}" stroke-width="3"/>
<rect x="56" y="56" width="1538" height="1163" fill="none" stroke="url(#goldgrad)" stroke-width="1.5"/>
<g transform="translate(725,110) scale(1)">${mark(200, C.gold, 1)}</g>
<text x="825" y="420" class="eyebrow" font-size="30" fill="${C.goldDeep}" text-anchor="middle" letter-spacing=".3em">THE GROWTH TABLE</text>
<text x="825" y="530" class="b" font-size="76" font-style="italic" fill="${C.charcoal}" text-anchor="middle">Founding Member</text>
<line x1="625" y1="580" x2="1025" y2="580" stroke="${C.gold}" stroke-width="2"/>
<text x="825" y="680" class="b" font-size="34" fill="#5B5F66" text-anchor="middle">This certifies that the seat for</text>
<text x="825" y="790" class="h" font-size="64" fill="${C.charcoal}" text-anchor="middle">Category — Business Name</text>
<text x="825" y="880" class="b" font-size="34" fill="#5B5F66" text-anchor="middle">at the Milton Table is held by First Last, set on Date</text>
<text x="440" y="1090" class="b" font-size="30" fill="${C.charcoal}" text-anchor="middle">Ali Shafique</text>
<line x1="290" y1="1110" x2="590" y2="1110" stroke="${C.charcoal}" stroke-width="1.5"/>
<text x="440" y="1145" class="eyebrow" font-size="20" fill="#5B5F66" text-anchor="middle">CO-FOUNDER</text>
<text x="1210" y="1090" class="b" font-size="30" fill="${C.charcoal}" text-anchor="middle">Antonio Marino</text>
<line x1="1060" y1="1110" x2="1360" y2="1110" stroke="${C.charcoal}" stroke-width="1.5"/>
<text x="1210" y="1145" class="eyebrow" font-size="20" fill="#5B5F66" text-anchor="middle">CO-FOUNDER</text>
<text x="825" y="1190" class="b" font-size="24" font-style="italic" fill="${C.goldDeep}" text-anchor="middle">A seat at the table, not a seat in the crowd.</text>
</svg>`)

console.log('\nDone →', OUT)
