// Growth Table — render animated components to MP4
// Run: node scripts/render-videos.mjs
// Playwright records each scene as webm → ffmpeg → h264 MP4 (yuv420p, faststart).
// Output: brand/assets/video/gt-*.mp4

import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { homedir } from 'node:os'
import { join } from 'node:path'

const ASSETS = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
const OUT = join(ASSETS, 'video')
const TMP = join(OUT, '.rec')
mkdirSync(TMP, { recursive: true })

const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Lora:ital,wght@0,400;1,400&display=swap" rel="stylesheet">`
const BASE_CSS = `*{margin:0;padding:0;box-sizing:border-box}html,body{width:100%;height:100%}body{background:#14382B;display:flex;align-items:center;justify-content:center;overflow:hidden}`

// Animations gated on body.go (added after fonts load) so recordings start clean.
const scenes = {
  // ── Referral flow: passed → confirmed → counted (looping)
  'gt-video-referral-flow': {
    w: 1920, h: 1080, record: 11, trim: 1.2, dur: 9,
    html: `
<div style="width:1560px">
  <p style="font-family:Poppins,sans-serif;font-weight:600;letter-spacing:.14em;font-size:26px;color:#C9A053;text-align:center;margin-bottom:70px">HOW A REFERRAL BECOMES A NUMBER</p>
  <svg viewBox="0 0 760 130" style="width:100%;display:block">
    <line x1="90" y1="52" x2="670" y2="52" stroke="#C9A053" stroke-width="1.5" opacity=".35"/>
    <g class="n n1"><circle cx="90" cy="52" r="15" fill="#1E4A3A" stroke="#C9A053" stroke-width="2"/><text x="90" y="103" fill="#C7CFC9" font-family="Poppins" font-size="14" text-anchor="middle">Referral passed</text></g>
    <g class="n n2"><circle cx="380" cy="52" r="15" fill="#1E4A3A" stroke="#C9A053" stroke-width="2"/><text x="380" y="103" fill="#C7CFC9" font-family="Poppins" font-size="14" text-anchor="middle">Both sides confirm</text></g>
    <g class="n n3"><circle cx="670" cy="52" r="15" fill="#C9A053" stroke="#C9A053" stroke-width="2"/><text x="670" y="103" fill="#C7CFC9" font-family="Poppins" font-size="14" text-anchor="middle">Counted</text></g>
    <circle class="pulse" cy="52" r="6" fill="#E3C27E"/>
  </svg>
  <p style="font-family:Lora,serif;font-style:italic;font-size:30px;color:#F7F5F0;text-align:center;margin-top:80px">Counted, <span style="color:#C9A053">not claimed.</span></p>
</div>
<style>
  .go .pulse{animation:travel 4.5s ease-in-out infinite}
  @keyframes travel{0%{cx:90;opacity:0}10%{opacity:1}45%{cx:380}55%{cx:380}90%{cx:670;opacity:1}100%{cx:670;opacity:0}}
  .go .n1 circle{animation:glow 4.5s ease-in-out infinite}
  .go .n2 circle{animation:glow 4.5s ease-in-out infinite 2.2s}
  @keyframes glow{0%,20%,100%{stroke-width:2}8%{stroke-width:5}}
</style>`,
  },

  // ── Hero table scene (looping) — reuse the standalone file, gated
  'gt-video-hero-table': {
    w: 1920, h: 1080, record: 13, trim: 1.2, dur: 10.5,
    html: readFileSync(join(ASSETS, 'gt-hero-animated.html'), 'utf8')
      .replace('.gt-growth-line{stroke-dasharray:640;stroke-dashoffset:640;animation:gtDraw 2.6s cubic-bezier(.6,0,.2,1) .6s forwards}',
               '.go .gt-growth-line{stroke-dasharray:640;stroke-dashoffset:640;animation:gtDraw 2.6s cubic-bezier(.6,0,.2,1) .6s forwards}.gt-growth-line{stroke-dasharray:640;stroke-dashoffset:640}')
      + `<style>.gt-hero-scene{max-width:1200px}</style>`,
  },

  // ── Kinetic manifesto (single play, 7s)
  'gt-video-counted-not-claimed': {
    w: 1920, h: 1080, record: 9, trim: 1.0, dur: 7,
    html: `
<div style="text-align:left">
  <div class="k" style="font-family:Lora,serif;font-size:150px;line-height:1.12">
    <span class="k1" style="color:#F7F5F0">Counted.</span>
    <span class="k2" style="color:#C9A053;font-style:italic">Not claimed.</span>
  </div>
  <p class="k3" style="font-family:Poppins,sans-serif;font-size:26px;letter-spacing:.1em;color:#C7CFC9;margin-top:56px">EVERY DOLLAR CONFIRMED BY BOTH SIDES · GROWTHTABLE.CA</p>
</div>
<style>
  .k span{display:block;opacity:0;transform:translateY(34px)}
  .k3{opacity:0}
  .go .k1{animation:kin 1s cubic-bezier(.2,.7,.2,1) .4s forwards}
  .go .k2{animation:kin 1s cubic-bezier(.2,.7,.2,1) 1.3s forwards}
  .go .k3{animation:fade 1s ease 2.6s forwards}
  @keyframes kin{to{opacity:1;transform:none}}
  @keyframes fade{to{opacity:1}}
</style>`,
  },

  // ── Social stinger (square, single play, 6s)
  'gt-video-stinger-square': {
    w: 1080, h: 1080, record: 8, trim: 1.0, dur: 6,
    html: `
<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
  <img class="s1" src="data:image/png;base64,${readFileSync(join(ASSETS, 'logo-primary-nodomain-clean.png')).toString('base64')}" style="width:560px">
  <div class="s2" style="height:2px;width:0;background:#C9A053;margin:44px 0"></div>
  <p class="s3" style="font-family:Lora,serif;font-style:italic;color:#C7CFC9;font-size:32px;opacity:0">A seat at the table, not a seat in the crowd.</p>
  <p class="s4" style="font-family:Poppins,sans-serif;font-size:26px;letter-spacing:.12em;color:#C9A053;margin-top:22px;opacity:0">GROWTHTABLE.CA</p>
</div>
<style>
  .s1{opacity:0;transform:scale(.93)}
  .go .s1{animation:pop 1s cubic-bezier(.2,.7,.2,1) .3s forwards}
  .go .s2{animation:line .8s ease 1.3s forwards}
  .go .s3{animation:fade .8s ease 1.7s forwards}
  .go .s4{animation:fade .8s ease 2.1s forwards}
  @keyframes pop{to{opacity:1;transform:none}}
  @keyframes line{to{width:330px}}
  @keyframes fade{to{opacity:1}}
</style>`,
  },

  // ── Seat map filling (looping story: seats flip to taken)
  'gt-video-seat-map': {
    w: 1080, h: 1080, record: 12, trim: 1.2, dur: 9,
    html: `
<div style="width:860px">
  <p style="font-family:Poppins,sans-serif;font-weight:600;letter-spacing:.14em;font-size:24px;color:#C9A053;text-align:center;margin-bottom:52px">THE MILTON TABLE IS BEING SET</p>
  <div class="rows" style="display:grid;gap:18px">
    ${['Marketing & AI|t|0', 'Events|t|1', 'Hospitality|t|2', 'Realtor|o|3', 'Accountant|o|4'].map(r => {
      const [name, kind, i] = r.split('|')
      const taken = kind === 't'
      return `<div class="row ${taken ? 'taken' : 'open'}" style="--i:${i};display:flex;justify-content:space-between;align-items:center;padding:26px 30px;border-radius:14px;font-family:Poppins,sans-serif;${taken ? 'background:#1E4A3A;color:#F7F5F0' : 'background:transparent;color:#F7F5F0;border:1.5px solid #C9A053'}">
        <span style="font-weight:600;font-size:26px">${name}</span>
        <em style="font-style:normal;font-size:15px;font-weight:600;letter-spacing:.1em;padding:10px 20px;border-radius:999px;${taken ? 'background:linear-gradient(120deg,#E3C27E,#A67C2E);color:#14382B' : 'color:#E3C27E;border:1.5px solid #C9A053'}">${taken ? 'SEAT TAKEN' : 'SEAT OPEN'}</em>
      </div>`
    }).join('')}
  </div>
  <p style="font-family:Lora,serif;font-style:italic;font-size:26px;color:#C7CFC9;text-align:center;margin-top:56px">Seats are added one at a time, per industry.</p>
</div>
<style>
  .row{opacity:0;transform:translateY(20px)}
  .go .row{animation:rowIn .7s cubic-bezier(.2,.7,.2,1) calc(.4s + var(--i)*.55s) forwards}
  .go .row.open em{animation:breath 2.8s ease-in-out calc(1s + var(--i)*.55s) infinite}
  @keyframes rowIn{to{opacity:1;transform:none}}
  @keyframes breath{0%,100%{box-shadow:0 0 0 0 rgba(201,160,83,0)}50%{box-shadow:0 0 0 7px rgba(201,160,83,.18)}}
</style>`,
  },
}

const browser = await chromium.launch()
for (const [name, s] of Object.entries(scenes)) {
  const ctx = await browser.newContext({
    viewport: { width: s.w, height: s.h },
    recordVideo: { dir: TMP, size: { width: s.w, height: s.h } },
  })
  const page = await ctx.newPage()
  await page.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>${BASE_CSS}</style></head><body>${s.html}</body></html>`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => document.body.classList.add('go'))
  await page.waitForTimeout(s.record * 1000)
  const video = page.video()
  await ctx.close()
  const webm = await video.path()
  const mp4 = join(OUT, `${name}.mp4`)
  execSync(`ffmpeg -y -i "${webm}" -ss ${s.trim} -t ${s.dur} -c:v libx264 -pix_fmt yuv420p -crf 18 -r 30 -movflags +faststart "${mp4}" 2>/dev/null`)
  console.log(`  ✅ ${name}.mp4 (${s.w}x${s.h}, ${s.dur}s)`)
}
await browser.close()
execSync(`rm -rf "${TMP}"`)
console.log('\nMP4s →', OUT)
