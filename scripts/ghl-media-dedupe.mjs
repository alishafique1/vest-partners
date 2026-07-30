// One-time cleanup: remove duplicate media files GHL auto-renamed as "name (2).ext" etc.
// Keeps the original (or oldest copy) of every file. Run: node scripts/ghl-media-dedupe.mjs

const BASE = 'https://services.leadconnectorhq.com'
const KEY = process.env.GHL_GT_API_KEY
const LOC = process.env.GHL_GT_LOCATION_ID
const headers = { Authorization: `Bearer ${KEY}`, Version: '2021-07-28' }

async function listAll() {
  const all = []
  for (let offset = 0; offset < 2000; offset += 100) {
    const r = await fetch(`${BASE}/medias/files?locationId=${LOC}&limit=100&offset=${offset}&type=file&sortBy=createdAt&sortOrder=asc&altType=location&altId=${LOC}`, { headers })
    if (!r.ok) throw new Error(`list → ${r.status}: ${await r.text()}`)
    const { files = [] } = await r.json()
    all.push(...files)
    if (files.length < 100) break
  }
  return all
}

const canonical = (name) => name.replace(/ \(\d+\)(\.[a-z]+)$/i, '$1')

const files = await listAll()
console.log(`Total media files: ${files.length}`)

const keep = new Map() // canonical name -> first (oldest) file
const dupes = []
for (const f of files) {
  const c = canonical(f.name ?? '')
  if (!keep.has(c)) keep.set(c, f)
  else dupes.push(f)
}
console.log(`Unique: ${keep.size} · Duplicates to delete: ${dupes.length}`)

let deleted = 0
for (const f of dupes) {
  const r = await fetch(`${BASE}/medias/${f._id ?? f.id}?altType=location&altId=${LOC}`, { method: 'DELETE', headers })
  if (r.ok) deleted++
  else console.log(`  ❌ ${f.name} → ${r.status}`)
  await new Promise(res => setTimeout(res, 150))
}
console.log(`Deleted ${deleted}/${dupes.length} duplicates. Library now ${keep.size} files.`)
