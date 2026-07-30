// scripts/ghl-setup.mjs
// Run: node scripts/ghl-setup.mjs
// Re-run safe: all tasks are idempotent (check-before-create)

const BASE = 'https://services.leadconnectorhq.com'
const KEY  = process.env.GHL_GT_API_KEY
const LOC  = process.env.GHL_GT_LOCATION_ID

if (!KEY || !LOC) {
  console.error('❌  GHL_GT_API_KEY and GHL_GT_LOCATION_ID must be set in environment')
  process.exit(1)
}

const headers = {
  'Authorization': `Bearer ${KEY}`,
  'Version': '2021-07-28',
  'Content-Type': 'application/json',
}

async function ghlGet(path) {
  const r = await fetch(`${BASE}${path}`, { headers })
  if (!r.ok) throw new Error(`GET ${path} → ${r.status}: ${await r.text()}`)
  return r.json()
}

async function ghlPost(path, body) {
  const r = await fetch(`${BASE}${path}`, { method: 'POST', headers, body: JSON.stringify(body) })
  if (!r.ok) throw new Error(`POST ${path} → ${r.status}: ${await r.text()}`)
  return r.json()
}

async function ghlPut(path, body) {
  const r = await fetch(`${BASE}${path}`, { method: 'PUT', headers, body: JSON.stringify(body) })
  if (!r.ok) throw new Error(`PUT ${path} → ${r.status}: ${await r.text()}`)
  return r.json()
}

function findExisting(items, predicate) {
  return items.find(predicate) ?? null
}

// GHL API drift: older API accepted `acceptedValues` on POST /customFields;
// current API requires `options`. Try modern shape first, fall back.
async function createCustomField(field) {
  const base = { name: field.name, dataType: field.dataType, model: 'contact' }
  if (!field.acceptedValues) return ghlPost(`/locations/${LOC}/customFields`, base)
  try {
    return await ghlPost(`/locations/${LOC}/customFields`, { ...base, options: field.acceptedValues })
  } catch {
    return ghlPost(`/locations/${LOC}/customFields`, { ...base, acceptedValues: field.acceptedValues })
  }
}

// ─── TASK 2: Custom Fields ────────────────────────────────────────────────────
async function setupCustomFields() {
  console.log('📋 Custom Fields...')
  const { customFields: existing } = await ghlGet(`/locations/${LOC}/customFields`)

  const fields = [
    {
      name: 'GT - Industry / Category',
      dataType: 'RADIO',
      acceptedValues: [
        'Realtor', 'Mortgage Broker', 'Insurance', 'Accountant',
        'Lawyer', 'Contractor', 'Financial Advisor', 'Marketing/Digital',
        'Events', 'Other',
      ],
    },
    {
      name: 'GT - Annual Revenue',
      dataType: 'RADIO',
      acceptedValues: ['Under $250K', '$250K-$500K', '$500K-$1M', '$1M-$5M', '$5M+'],
    },
    {
      name: 'GT - Table',
      dataType: 'RADIO',
      acceptedValues: ['Milton', 'Mississauga', 'Other GTA / Virtual'],
    },
    {
      name: 'GT - Membership Tier',
      dataType: 'RADIO',
      // July 2026 model: unified pricing, Table Leader role; Founding recognition moved to its own checkbox
      acceptedValues: ['Visitor', 'Flexible', 'Leader', 'Table Leader'],
    },
    {
      name: 'GT - Member Status',
      dataType: 'RADIO',
      acceptedValues: ['Applicant', 'Approved', 'Active', 'Paused', 'Churned'],
    },
    { name: 'GT - Referred By',       dataType: 'TEXT'       },
    { name: 'GT - Referrals Given',   dataType: 'NUMERICAL'  },
    { name: 'GT - Referral $ Passed', dataType: 'MONETORY'   },
    { name: 'GT - Application Notes', dataType: 'LARGE_TEXT' },
    // ── Roadmap Phase 1 additions (policies + accountability engine)
    { name: 'GT - Founding Roster',   dataType: 'CHECKBOX', acceptedValues: ['Founding Member'] },
    { name: 'GT - Visitors Brought',  dataType: 'NUMERICAL' },
    { name: 'GT - 1to1s Logged',      dataType: 'NUMERICAL' },
    { name: 'GT - Growth Score',      dataType: 'NUMERICAL' },
    {
      name: 'GT - Traffic Light',
      dataType: 'RADIO',
      acceptedValues: ['Green', 'Yellow', 'Red'],
    },
    { name: 'GT - Absences 6mo',      dataType: 'NUMERICAL' },
    { name: 'GT - Visit Count',       dataType: 'NUMERICAL' },
    { name: 'GT - Renewal Date',      dataType: 'DATE'      },
    { name: 'GT - Consent Timestamp', dataType: 'TEXT'      },
    { name: 'GT - Consent Source',    dataType: 'TEXT'      },
  ]

  for (const field of fields) {
    const exists = findExisting(existing, f => f.name === field.name)
    if (exists) {
      // Update option lists that drifted from the current model (e.g. Membership Tier)
      if (field.acceptedValues) {
        const current = exists.picklistOptions ?? []
        const wanted = field.acceptedValues
        if (JSON.stringify(current) !== JSON.stringify(wanted)) {
          // PUT rejects option updates entirely — delete + recreate.
          // Safe pre-launch only (recreating loses any per-contact values on this field).
          const del = await fetch(`${BASE}/locations/${LOC}/customFields/${exists.id}`, { method: 'DELETE', headers })
          if (!del.ok) throw new Error(`DELETE customField ${field.name} → ${del.status}: ${await del.text()}`)
          const rec = await createCustomField(field)
          console.log(`  ♻️ recreated ${field.name} options → ${wanted.join(' / ')} (${rec.customField?.id ?? rec.id})`)
          continue
        }
      }
      console.log(`  ✓ exists  ${field.name} (${exists.id})`)
      continue
    }
    const res = await createCustomField(field)
    const id = res.customField?.id ?? res.id
    console.log(`  ✅ created ${field.name} (${id})`)
  }
}

// ─── TASK 3: Pipelines ────────────────────────────────────────────────────────
async function setupPipelines() {
  console.log('\n🔀 Pipelines...')
  const { pipelines: existing } = await ghlGet(`/opportunities/pipelines?locationId=${LOC}`)

  const pipelines = [
    {
      name: 'GT - Member Applications',
      stages: [
        // Founding recognition is the GT - Founding Roster checkbox now, not a stage
        { name: 'Applied',            position: 0 },
        { name: 'Screening',          position: 1 },
        { name: 'Intro Call Booked',  position: 2 },
        { name: 'Invited',            position: 3 },
        { name: 'Active',             position: 4 },
        { name: 'Declined / Lost',    position: 5 },
      ],
    },
    {
      name: 'GT - Referrals',
      stages: [
        { name: 'Referral Submitted',    position: 0 },
        { name: 'Intro Made',            position: 1 },
        { name: 'In Progress',           position: 2 },
        { name: 'Awaiting Confirmation', position: 3 }, // two-party confirm gates the public number
        { name: 'Closed / Won',          position: 4 },
        { name: 'Closed / Lost',         position: 5 },
      ],
    },
  ]

  for (const pipeline of pipelines) {
    const exists = findExisting(existing, p => p.name === pipeline.name)
    if (exists) {
      const currentNames = (exists.stages ?? []).map(s => s.name)
      const wantedNames = pipeline.stages.map(s => s.name)
      if (JSON.stringify(currentNames) !== JSON.stringify(wantedNames)) {
        // Preserve existing stage IDs where names match so opportunities keep their stage
        const merged = pipeline.stages.map(s => {
          const match = (exists.stages ?? []).find(es => es.name === s.name)
          return match ? { id: match.id, name: s.name, position: s.position } : s
        })
        // PUT rejects locationId (unlike POST)
        await ghlPut(`/opportunities/pipelines/${exists.id}`, {
          name: pipeline.name,
          stages: merged,
        })
        console.log(`  ♻️ updated ${pipeline.name} stages → ${wantedNames.join(' → ')}`)
        continue
      }
      console.log(`  ✓ exists  ${pipeline.name} (${exists.id})`)
      continue
    }
    const res = await ghlPost('/opportunities/pipelines', {
      name: pipeline.name,
      locationId: LOC,
      stages: pipeline.stages,
    })
    const id = res.pipeline?.id ?? res.id
    console.log(`  ✅ created ${pipeline.name} (${id})`)
    console.log(`     ${pipeline.stages.map(s => s.name).join(' → ')}`)
  }
}

// ─── TASK 4: Tags ─────────────────────────────────────────────────────────────
async function setupTags() {
  console.log('\n🏷️  Tags...')
  const { tags: existing } = await ghlGet(`/locations/${LOC}/tags`)

  const tags = [
    'applicant',
    'approved',
    'founding-member',
    'active-member',
    'waitlist-category-full', // repurposed: category-full → pitch Flexible + first consideration
    'icp-review',
    'event-rsvp',
    // Roadmap Phase 1 additions
    'visit-cap-reached',
    'flexible-member',
    'leader-member',
  ]

  for (const name of tags) {
    const exists = findExisting(existing, t => t.name === name)
    if (exists) {
      console.log(`  ✓ exists  ${name}`)
      continue
    }
    await ghlPost(`/locations/${LOC}/tags`, { name })
    console.log(`  ✅ created ${name}`)
  }
}

// ─── TASK 5: Calendar ─────────────────────────────────────────────────────────
async function setupCalendar() {
  console.log('\n📅 Calendar...')
  const { calendars: existing } = await ghlGet(`/calendars/?locationId=${LOC}`)

  const name = 'GT - Intro Call'
  const exists = findExisting(existing, c => c.name === name)
  if (exists) {
    console.log(`  ✓ exists  ${name} (${exists.id})`)
    console.log(`  📎 Set availability: Calendars → GT - Intro Call → Availability`)
    return
  }

  const res = await ghlPost('/calendars/', {
    name,
    locationId: LOC,
    description: 'Growth Table — 20-minute intro call for applicants',
    slotDuration: 20,
    slotBuffer: 10,
    appoinmentPerSlot: 1,
    isActive: true,
    calendarType: 'event',
    availabilityType: 0,
    openHours: [1, 2, 3, 4, 5].map(day => ({
      daysOfTheWeek: [day],
      hours: [{ openHour: 9, openMinute: 0, closeHour: 17, closeMinute: 0 }],
    })),
    autoConfirm: true,
    allowCancellation: true,
    allowReschedule: true,
    formSubmitType: 'ThankYouMessage',
    formSubmitThanksMessage: 'Your intro call is booked — see you soon!',
  })

  const cal = res.calendar ?? res
  console.log(`  ✅ created ${name} (${cal.id})`)
  console.log(`  📎 Next: Calendars → GT - Intro Call → Availability → set your weekly hours`)
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\n🌱 Growth Table — GHL Setup`)
  console.log(`   Location: ${LOC}\n`)

  await setupCustomFields()
  await setupPipelines()
  await setupTags()
  await setupCalendar()

  console.log('\n✅ API setup complete!')
  console.log('\n📋 Remaining manual steps (GHL UI):')
  console.log('   1. Brand colors + fonts (Settings → Brand Settings)')
  console.log('   2. Domain: growthtable.ca (Settings → Domains)')
  console.log('   3. Email domain SPF/DKIM (Settings → Email Services)')
  console.log('   4. Phone number 905/289 (Settings → Phone Numbers)')
  console.log('   5. Application form (Sites → Forms → + New)')
  console.log('   6. Landing page (Sites → Websites → Build with AI)')
  console.log('   7. 4 Workflows (Automation → Workflows)')
  console.log('   8. Stripe + products (Settings → Payments)')
}

main().catch(e => { console.error('❌', e.message); process.exit(1) })
