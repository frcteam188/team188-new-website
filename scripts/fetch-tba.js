// Refreshes src/data/awards.json and src/data/events.json from The Blue Alliance API.
// Usage: TBA_KEY=<read key> npm run fetch-tba
// Get a free read key at https://www.thebluealliance.com/account (Read API Keys).
import { writeFile } from 'node:fs/promises'

const TEAM = 'frc188'
const key = process.env.TBA_KEY
if (!key) {
  console.error('Set TBA_KEY to a Blue Alliance read API key (https://www.thebluealliance.com/account).')
  process.exit(1)
}

async function tba(path) {
  const res = await fetch(`https://www.thebluealliance.com/api/v3${path}`, { headers: { 'X-TBA-Auth-Key': key } })
  if (!res.ok) throw new Error(`TBA ${path}: ${res.status} ${await res.text()}`)
  return res.json()
}

const [awards, allEvents] = await Promise.all([tba(`/team/${TEAM}/awards`), tba(`/team/${TEAM}/events/simple`)])
const eventsByKey = new Map(allEvents.map((e) => [e.key, e]))

const awardRows = awards
  .map((a) => {
    const event = eventsByKey.get(a.event_key)
    const person = a.recipient_list.find((r) => r.team_key === TEAM && r.awardee)?.awardee
    return {
      year: a.year,
      award: person ? `${a.name} (${person})` : a.name,
      event: event?.name ?? a.event_key,
      type: a.award_type ?? null,
      _date: event?.start_date ?? '',
    }
  })
  .sort((x, y) => y.year - x.year || y._date.localeCompare(x._date) || x.award.localeCompare(y.award))
  .map(({ _date, ...row }) => row)

const season = Math.max(...allEvents.map((e) => e.year))
const seasonEvents = allEvents
  .filter((e) => e.year === season)
  .sort((x, y) => x.start_date.localeCompare(y.start_date))
  .map(({ key, name, start_date, end_date, city, state_prov, country }) => ({ key, name, start_date, end_date, city, state_prov, country }))

await writeFile(new URL('../src/data/awards.json', import.meta.url), JSON.stringify(awardRows, null, 2) + '\n')
await writeFile(new URL('../src/data/events.json', import.meta.url), JSON.stringify({ season, events: seasonEvents }, null, 2) + '\n')
console.log(`Wrote ${awardRows.length} awards and ${seasonEvents.length} events for the ${season} season.`)
