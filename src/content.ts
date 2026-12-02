import awardsData from './data/awards.json'
import eventsData from './data/events.json'

export const TEAM = {
  number: 188,
  name: 'Blizzard',
  founded: 1995,
  tbaUrl: 'https://www.thebluealliance.com/team/188',
}

export const CONTACT = {
  email: 'info@team188.com',
  phone: '+1 (416) 396-4575',
  phoneHref: 'tel:+14163964575',
  school: 'Woburn Collegiate Institute',
  street: '2222 Ellesmere Road',
  city: 'Scarborough, ON M1G 3M3',
}

export const SOCIAL = [
  { name: 'Facebook', icon: 'bi-facebook', className: 'facebook', url: 'https://www.facebook.com/team188/' },
  { name: 'Instagram', icon: 'bi-instagram', className: 'instagram', url: 'https://www.instagram.com/team188/' },
  { name: 'X (Twitter)', icon: 'bi-twitter-x', className: 'twitter', url: 'https://twitter.com/team_188' },
]

export const SPONSORSHIP_PDF = '/GeneralSponsorshipPackage_Team188.pdf'

export const NAV = [
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' },
  { name: 'Outreach', url: '/outreach' },
  { name: 'Awards', url: '/awards' },
  { name: 'Sponsors', url: '/sponsors' },
  { name: 'Contact Us', url: '/contact' },
]

/** Current sponsors, in display order. Logos live in public/assets/img/sponsors/. */
export const SPONSORS: { name: string; description: string; image: string; url: string; instagram?: boolean }[] = [
  { name: 'Woburn Collegiate Institute', description: 'Team School', image: 'woburn-ci.png', url: 'https://schoolweb.tdsb.on.ca/woburnci/' },
  { name: 'Bot Camp', description: 'Robotics Camps & Workshops', image: 'botcamp.png', url: 'https://botcamp.org/' },
  { name: 'DevCycle', description: 'Feature Flag Company', image: 'devcycle.png', url: 'https://devcycle.com/' },
  { name: 'CGI', description: 'Business Consultancy', image: 'cgi.png', url: 'https://www.cgi.com/en' },
  { name: 'EM Dynamics', description: 'Manufacturing Business', image: 'em-dynamics.png', url: 'https://em-dynamics.ca/' },
  { name: 'TECTLE', description: '3D Printed Plant Pots', image: 'tectle.png', url: 'https://www.tectle.com/' },
  { name: 'Bespoke Engineering', description: 'Electrical Engineering Firm', image: 'bespoke-engineering.png', url: 'https://www.bespokeengineering.ca/' },
  { name: 'Bartlett Family Restaurants', description: "O/A McDonald's", image: 'bartlett-family-restaurants.png', url: 'https://www.instagram.com/mcds_scarborough/', instagram: true },
  { name: 'Specialist High Skills Major', description: 'Government of Ontario', image: 'shsm.png', url: 'https://ontario.ca/shsm' },
  { name: 'Toronto District School Board', description: 'School Board', image: 'tdsb.png', url: 'https://tdsb.on.ca/' },
]

export const yearsSince = (year: number) => new Date().getUTCFullYear() - year

/** TBA award types: 0 = Chairman's / FIRST Impact, 1 = Winner, 9 = Engineering Inspiration. */
const BANNER_TYPES = new Set([0, 1, 9])

export type Award = { year: number; award: string; event: string; type: number | null }

export const awards = awardsData as Award[]

/** Awards that come with a blue banner at FIRST events, newest first. */
export const bannerAwards = () => awards.filter((a) => a.type !== null && BANNER_TYPES.has(a.type))

export const awardsByYear = (): [number, Award[]][] => {
  const byYear = new Map<number, Award[]>()
  for (const a of awards) byYear.set(a.year, [...(byYear.get(a.year) ?? []), a])
  return [...byYear.entries()].sort((a, b) => b[0] - a[0])
}

export type TbaEvent = {
  key: string
  name: string
  start_date: string
  end_date: string
  city?: string | null
  state_prov?: string | null
  country?: string | null
}

export const events = eventsData as { season: number | null; events: TbaEvent[] }
