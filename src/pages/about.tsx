import { TEAM, yearsSince } from '../content'
import { Breadcrumbs } from './breadcrumbs'

export const AboutPage = () => (
  <main id="main">
    <Breadcrumbs title="About Us" />
    <section class="about" data-aos="fade-up">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 d-flex justify-content-center">
            <img src="/assets/img/about.jpg" class="img-fluid" alt="Team 188 in their competition pit under the Team 188 Woburn Robotics banner" width="2048" height="1365" />
          </div>
          <div class="col-lg-6 pt-4 pt-lg-0">
            <p>
              <strong>Team 188: Blizzard –</strong> In a world brimming with untapped potential, Team 188 is on a mission to ignite the power of
              curiosity in every child. Established in {TEAM.founded}, Team 188: Blizzard, based at Woburn Collegiate Institute in Scarborough,
              Ontario, represents a pioneering force in high school robotics.
            </p>
            <p>
              Competing in the FIRST Robotics Competition, Blizzard has contributed{' '}
              {yearsSince(TEAM.founded)} years of innovation and educational excellence at Woburn C.I. The alumni of Team 188 have distinguished
              themselves across various sectors, ascending to leadership positions in engineering, law, education, and healthcare. Throughout its{' '}
              {yearsSince(TEAM.founded)}-year history, Blizzard has demonstrated remarkable growth and influence on the FIRST community.
            </p>
            <p>
              Initially participating in Canada FIRST (For Inspiration and Recognition of Science and Technology) for two years, the team
              subsequently joined U.S. FIRST, the most extensive school robotics competition globally, thus becoming the first non-American team to
              partake. Team 188's successful integration into FIRST has been a catalyst for increased international participation, facilitating the
              entry of numerous teams from Canada and beyond into the competition. This expansion has led to the emergence of hundreds of teams and
              the establishment of the Ontario District events and championships. Throughout its involvement in FIRST, Team 188 has earned numerous
              prestigious awards at various competitions, underlining its sustained excellence and pioneering spirit in the field of high school
              robotics. <a href="/awards">See our awards</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
)
