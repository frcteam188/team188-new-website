import { TEAM, yearsSince } from '../content'
import { Breadcrumbs } from './breadcrumbs'

const cards = (legacyYears: number) => [
  {
    title: 'Our Vision',
    image: 'outreach-1.webp',
    alt: 'Two green solar car kits on a Team 188 Woburn Robotics shirt',
    text: 'Team 188 champions the cause of STEM innovation and education across all social strata. Our strategy for realizing the objectives of FIRST Robotics is encapsulated in the "CAN" approach, a testament to our belief in the feasibility of our mission. "CAN" is an acronym denoting "Community", "Around the World", and "Near Us", each word representing a layer of our outreach. In our efforts to enhance STEM awareness, Team 188 proactively engages with young individuals in our local community, extends our initiatives globally, and nurtures connections within the FIRST community.',
  },
  {
    title: 'Community',
    image: 'outreach-2.jpg',
    alt: 'A poster asking "Why is STEM important?" covered in handwritten answers from students',
    text: 'Team 188 is committed to delivering STEM workshops to the local youth in a captivating way. By simplifying complex concepts into interactive activities, participants can directly experience the tangible aspects of STEM innovation. A prime example is the construction of paper straw rockets, an exercise designed to elucidate the principles of drag and thrust forces encountered in actual rocket launches. Through this approach, students from five distinct elementary schools in the Woburn area have been introduced to STEM principles, simultaneously cultivating vital skills in critical thinking and teamwork.',
  },
  {
    title: 'Around the World',
    image: 'outreach-3.jpg',
    alt: "Team 188 members holding the 2019 Chairman's Award banner",
    text: 'The "Cars of Continuity" project, spearheaded by the Team 188 Chairmans in 2018, marked a global endeavor in partnership with the Leacock Foundation. This initiative involved dispatching DIY solar car kits to the Get Ahead Project school in South Africa, providing students with the necessary components to construct a solar-powered vehicle, including a solar panel, motor, wires, and plastic framing parts. Over a six-week period, Team 188 facilitated video conferences to delve into the significance of solar energy and related themes. In subsequent years, our commitment to sparking a passion for STEM continued through online interactions. We offered detailed guidance on constructing spectrometers from available materials, enabling students to investigate celestial light, and emphasized the role of engineering in addressing worldwide challenges, such as the design of accessible playgrounds.',
  },
  {
    title: 'Near Us',
    image: 'outreach-near-us.jpg',
    alt: 'A referee and young competitors at a robotics tournament',
    text: `Team 188 holds the distinction of being the most expansive and oldest club at Woburn Collegiate Institute. We make our presence felt at every major school event, including Grade 9 Orientation and Grade 8 Night, where we highlight our Robotics team and the FIRST program. With a ${legacyYears}-year legacy of cultivating innovators, our recruitment efforts continue to bring fresh talent into our ranks. To inspire further participation in FIRST Robotics among Woburn students, we created a mural that celebrates the dedication and limitless creativity of Team 188's members.`,
  },
]

export const OutreachPage = () => (
  <main id="main">
    <Breadcrumbs title="Outreach" />
    <section class="why-us section-bg" data-aos="fade-up" data-aos-delay="200">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 d-flex justify-content-center align-items-center video-box">
            <img src="/assets/img/outreach-4.webp" class="img-fluid" alt="Team 188 members and a group of young students with a robot in a school gym" width="1502" height="1126" />
          </div>
          <div class="col-lg-6 d-flex flex-column justify-content-center p-5">
            <div class="icon-box">
              <div class="icon">
                <i class="bi bi-fingerprint" aria-hidden="true" />
              </div>
              <h2 class="title h4">Outreach</h2>
              <p class="description">
                Team 188 is dedicated to making STEM education accessible to every child. With a vision to mold the next generation of STEM leaders
                and innovators, Team 188 engages in outreach efforts on three distinct fronts: within the "Community," "Around the World," and in our
                immediate vicinity, "Near Us." This approach underscores our commitment to fostering a broad-based and inclusive environment for STEM
                learning and exploration.
              </p>
            </div>
            <div class="icon-box">
              <div class="icon">
                <i class="bi bi-gift" aria-hidden="true" />
              </div>
              <h2 class="title h4">Community</h2>
              <p class="description">
                In partnership with Catholic Crosscultural Services, we consistently engage with local newcomer students, ages 8-15, to highlight the
                significance of STEM in addressing everyday challenges. This collaboration underscores our commitment to integrating STEM education
                within diverse communities, fostering an environment where young learners can appreciate the practical applications of STEM in their
                daily lives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="service-details">
      <div class="container">
        <div class="row">
          {cards(yearsSince(TEAM.founded)).map((card) => (
            <div class="col-md-6 d-flex align-items-stretch" data-aos="fade-up">
              <div class="card">
                <div class="card-img">
                  <img src={`/assets/img/${card.image}`} alt={card.alt} loading="lazy" />
                </div>
                <div class="card-body">
                  <h3 class="card-title h5">{card.title}</h3>
                  <p class="card-text">{card.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
)
