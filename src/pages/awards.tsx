import { awards, awardsByYear, bannerAwards, events, TEAM, type TbaEvent } from '../content'
import { Breadcrumbs } from './breadcrumbs'

const dateFmt = new Intl.DateTimeFormat('en-CA', { month: 'long', day: 'numeric', timeZone: 'UTC' })
const dateRange = (e: TbaEvent) => {
  const start = dateFmt.format(new Date(e.start_date))
  const end = dateFmt.format(new Date(e.end_date))
  return start === end ? start : `${start} – ${end}`
}
const place = (e: TbaEvent) => [e.city, e.state_prov].filter(Boolean).join(', ')

const Banner = ({ year, award, event }: { year: number; award: string; event: string }) => (
  <li class="award-banner">
    <img src="/assets/img/first-icon.png" alt="" width="111" height="70" class="award-banner-logo" />
    <p class="award-banner-title">{award}</p>
    <p class="award-banner-event">
      {year}
      <br />
      {event}
    </p>
  </li>
)

const Season = ({ today }: { today: string }) => {
  if (events.season === null || events.events.length === 0) return null
  const upcoming = events.events.filter((e) => e.end_date >= today)
  const past = events.events.filter((e) => e.end_date < today)
  return (
    <section class="season" data-aos="fade-up" aria-labelledby="season-title">
      <div class="container">
        <div class="section-title">
          <h2 id="season-title">{events.season} Season</h2>
        </div>
        <div class="row justify-content-center">
          {[...upcoming, ...past].map((e) => (
            <div class="col-md-6 col-lg-4 d-flex align-items-stretch">
              <div class={`season-event${e.end_date < today ? ' is-past' : ''}`}>
                <p class="season-event-date">
                  {dateRange(e)}
                  {e.end_date < today ? ' · Completed' : ''}
                </p>
                <h3 class="h5">
                  <a href={`https://www.thebluealliance.com/event/${e.key}`} target="_blank" rel="noopener">
                    {e.name}
                  </a>
                </h3>
                {place(e) && <p class="season-event-place">{place(e)}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export const AwardsPage = ({ today }: { today: string }) => {
  const banners = bannerAwards()
  const years = awardsByYear()
  return (
    <main id="main">
      <Breadcrumbs title="Awards" />

      <section class="award-banners" aria-labelledby="banners-title">
        <div class="container">
          <div class="section-title">
            <h2 id="banners-title">Our Banners</h2>
            <p>
              FIRST awards a blue banner for winning an event and for its highest honour, the Chairman's Award (now the FIRST Impact Award). Team
              188 has earned {banners.length}.
            </p>
          </div>
          <ul class="award-banner-wall">
            {banners.map((a) => (
              <Banner {...a} />
            ))}
          </ul>
        </div>
      </section>

      <Season today={today} />

      <section class="award-history section-bg" aria-labelledby="history-title">
        <div class="container">
          <div class="section-title">
            <h2 id="history-title">Award History</h2>
            <p>
              {awards.length} awards since {years.at(-1)?.[0]}. Data from{' '}
              <a href={`${TEAM.tbaUrl}/history`} target="_blank" rel="noopener">
                The Blue Alliance
              </a>
              , updated weekly.
            </p>
          </div>
          <div class="row">
            {years.map(([year, list]) => (
              <div class="col-md-6 col-lg-4 d-flex align-items-stretch">
                <div class="award-year">
                  <h3 class="award-year-title">{year}</h3>
                  <ul>
                    {list.map((a) => (
                      <li>
                        <strong>{a.award}</strong>
                        <br />
                        <span>{a.event}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
