// Growth Table — push brand kit into GHL
// Usage:
//   source ~/.env.secrets
//   node scripts/ghl-push-brandkit.mjs --verify   # check token + location only
//   node scripts/ghl-push-brandkit.mjs            # upload assets + set brand custom values
//
// What it does:
//   1. Verifies the token can access the Growth Table location.
//   2. Uploads every file in the brand assets folder to the GHL media library
//      (skips files already present by name — safe to re-run).
//   3. Creates/updates location Custom Values for brand tokens so funnels and
//      emails can reference {{ custom_values.gt_* }} consistently.
//
// NOT automatable via API (do manually in GHL UI afterward):
//   - Sites → Theme: fonts Poppins/Lora + the 4 palette colors
//   - Settings → Business Info: logo upload
//   - Email builder default template header (use gt-template-email-header.png)

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, extname } from 'node:path'

const BASE = 'https://services.leadconnectorhq.com'
const KEY = process.env.GHL_GT_API_KEY
const LOC = process.env.GHL_GT_LOCATION_ID
const ASSETS = join(homedir(), 'Code/life-os/1-Projects/work/growth-table/brand/assets')
const VERIFY_ONLY = process.argv.includes('--verify')
const FORCE = process.argv.includes('--force')

if (!KEY || !LOC) { console.error('❌ GHL_GT_API_KEY / GHL_GT_LOCATION_ID not set — source ~/.env.secrets'); process.exit(1) }

const headers = { Authorization: `Bearer ${KEY}`, Version: '2021-07-28' }
const jsonHeaders = { ...headers, 'Content-Type': 'application/json' }

async function ghl(path, opts = {}) {
  const r = await fetch(`${BASE}${path}`, opts)
  const body = await r.text()
  let data; try { data = JSON.parse(body) } catch { data = body }
  return { ok: r.ok, status: r.status, data }
}

// ── 1. Verify access
const probe = await ghl(`/locations/${LOC}`, { headers })
if (!probe.ok) {
  console.error(`❌ Token cannot access location ${LOC} (HTTP ${probe.status}).`)
  console.error('   Create a Private Integration Token INSIDE the Growth Table sub-account:')
  console.error('   GHL → switch to Growth Table sub-account → Settings → Private Integrations → New.')
  console.error('   Scopes: locations (read), medias, custom values, contacts, opportunities,')
  console.error('   calendars, custom fields, tags, forms, workflows (read), payments/products.')
  console.error('   Then update GHL_GT_API_KEY in ~/.env.secrets and re-run.')
  process.exit(1)
}
console.log(`✅ Connected: ${probe.data.location?.name ?? LOC}`)
if (VERIFY_ONLY) process.exit(0)

// ── 2. Upload assets to media library (idempotent by filename)
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp4': 'video/mp4', '.txt': 'text/plain' }
const existing = new Set()
const existingIds = new Map()
{
  const list = await ghl(`/medias/files?locationId=${LOC}&limit=100&offset=0&type=file&sortBy=createdAt&sortOrder=asc&altType=location&altId=${LOC}`, { headers })
  const files = list.data?.files ?? list.data?.medias ?? []
  for (const f of files) { const n = f.name ?? f.title ?? ''; existing.add(n); existingIds.set(n, f._id ?? f.id) }
}

const assets = readdirSync(ASSETS).filter(f => MIME[extname(f)] && statSync(join(ASSETS, f)).isFile())
try { for (const f of readdirSync(join(ASSETS, 'video'))) if (MIME[extname(f)]) assets.push(join('video', f)) } catch {}
console.log(`\n📁 ${assets.length} asset files in ${ASSETS}`)

for (const file of assets) {
  const baseName = file.split('/').pop()
  if (existing.has(baseName)) {
    if (!FORCE) { console.log(`  ✓ exists  ${file}`); continue }
    const id = existingIds.get(baseName)
    if (id) await ghl(`/medias/${id}?altType=location&altId=${LOC}`, { method: 'DELETE', headers })
  }
  const form = new FormData()
  const buf = readFileSync(join(ASSETS, file))
  const base = file.split('/').pop()
  form.append('file', new Blob([buf], { type: MIME[extname(file)] }), base)
  form.append('name', base)
  form.append('altType', 'location')
  form.append('altId', LOC)
  const up = await ghl('/medias/upload-file', { method: 'POST', headers, body: form })
  console.log(up.ok ? `  ✅ uploaded ${file}` : `  ❌ ${file} → ${up.status}: ${JSON.stringify(up.data).slice(0, 120)}`)
  await new Promise(r => setTimeout(r, 250))
}

// ── 3. Brand custom values (funnels/emails reference {{ custom_values.* }})
const values = {
  'GT Brand Charcoal': '#23282D',
  'GT Brand Slate': '#2E3540',
  'GT Brand Gold': '#C9A053',
  'GT Brand Gold Light': '#E3C27E',
  'GT Brand Gold Deep': '#A67C2E',
  'GT Brand Ivory': '#F7F5F0',
  'GT Brand Heading Font': 'Poppins',
  'GT Brand Body Font': 'Lora',
  'GT Tagline': 'A seat at the table, not a seat in the crowd.',
  'GT Domain': 'growthtable.ca',
}

console.log('\n🎨 Custom values...')
const cvList = await ghl(`/locations/${LOC}/customValues`, { headers })
const cvExisting = cvList.data?.customValues ?? []
for (const [name, value] of Object.entries(values)) {
  const found = cvExisting.find(v => v.name === name)
  if (found) {
    if (found.value === value) { console.log(`  ✓ ok      ${name}`); continue }
    const upd = await ghl(`/locations/${LOC}/customValues/${found.id}`, { method: 'PUT', headers: jsonHeaders, body: JSON.stringify({ name, value }) })
    console.log(upd.ok ? `  ♻️ updated ${name}` : `  ❌ ${name} → ${upd.status}`)
  } else {
    const crt = await ghl(`/locations/${LOC}/customValues`, { method: 'POST', headers: jsonHeaders, body: JSON.stringify({ name, value }) })
    console.log(crt.ok ? `  ✅ created ${name}` : `  ❌ ${name} → ${crt.status}: ${JSON.stringify(crt.data).slice(0, 120)}`)
  }
}

console.log(`\nDone. Manual steps left (no API):
  1. Sites → Theme: Poppins headings / Lora body + palette colors
  2. Settings → Business Info: upload logo-primary.png
  3. Email templates: set gt-template-email-header.png as header
  4. Page Settings → SEO: set gt-template-og.png as social share image`)
