export const HomePage = () => (
  <>
    <section id="hero" class="d-flex justify-cntent-center align-items-center">
      <div class="container carousel carousel-fade">
        <div class="carousel-item active">
          <div class="carousel-container">
            <h1 class="h2 animate__animated animate__fadeInDown">
              Welcome to <span>Team 188</span>
            </h1>
            <p class="animate__animated animate__fadeInUp hero-text">
              <strong>Team 188: Blizzard</strong> is a high school robotics team from Woburn Collegiate Institute in Scarborough, Ontario. Blizzard
              competes in the FIRST Robotics Competition each year.
            </p>
            <a href="/about" class="btn-get-started animate__animated animate__fadeInUp hero-cta">
              Read More
            </a>
          </div>
        </div>
      </div>
    </section>

    <main id="main">
      <section class="why-us section-bg" data-aos="fade-up" data-aos-delay="200">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-lg-6 d-flex justify-content-center">
              <img src="/assets/img/home.jpg" class="img-fluid" alt="Team 188 members in red team hoodies at a FIRST competition" width="2048" height="1365" />
            </div>
            <div class="col-lg-6 d-flex flex-column justify-content-center p-5">
              <div class="icon-box">
                <div class="icon">
                  <i class="bi bi-fingerprint" aria-hidden="true" />
                </div>
                <h2 class="title h4">Team 188</h2>
                <p class="description">
                  Team 188 has consistently carved its own niche in the realm of robotics, achieving notable milestones along the way. Distinguished as
                  the inaugural Canadian team to participate in US FIRST in 1998 and as the founders of the Greater Toronto Regional, Team 188 has
                  evolved into an exemplar of leadership, mentorship, and inspiration for other robotics teams both in Canada and the United States.
                </p>
              </div>
              <div class="icon-box">
                <div class="icon">
                  <i class="bi bi-gift" aria-hidden="true" />
                </div>
                <h2 class="title h4">Our History</h2>
                <p class="description">
                  Team 188 is committed to fostering positive transformation, recognizing that achieving groundbreaking milestones necessitates a
                  network of collaborative actions and relationships. In our pursuit, we are dedicated to promoting STEM awareness across all societal
                  levels. Our strategy for disseminating the ethos of FIRST is encapsulated in our "CAN" methodology, which underscores our belief in
                  the attainability of our goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="features">
        <div class="container">
          <div class="section-title">
            <h2>About FIRST Robotics</h2>
          </div>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div class="row">
                <div class="col-md-5 d-flex justify-content-center align-items-center">
                  <img src="/assets/img/first-logo.png" class="img-fluid" alt="FIRST" width="1692" height="442" loading="lazy" />
                </div>
                <div class="col-md-7 pt-4">
                  <h3>
                    <a href="https://www.firstinspires.org/robotics/frc" target="_blank" rel="noopener">
                      FIRST Robotics
                    </a>
                  </h3>
                  <p class="fst-italic">
                    FIRST, an acronym for "For Inspiration and Recognition of Science and Technology," is a global initiative aimed at igniting high
                    school students' interest in engineering and technology. Founded in 1989 by inventor Dean Kamen, FIRST seeks to motivate young
                    minds through engaging, mentor-driven programs that enhance skills in science, engineering, and technology, foster innovation, and
                    cultivate essential life competencies such as self-confidence, communication, and leadership.
                  </p>
                  <p>
                    The organization's headquarters is located in Manchester, New Hampshire, where the inaugural FIRST Robotics Competition (FRC)
                    unfolded in 1992. Beyond FRC, FIRST also organizes the FIRST Tech Challenge (FTC) and FIRST LEGO League (FLL). Initiated by Dean
                    Kamen as an homage to the fields of science and technology, the mission of FIRST is to stimulate young individuals through dynamic,
                    mentor-based initiatives that not only enrich technical skills but also inspire creativity and a broad spectrum of life skills.
                  </p>
                  <p>
                    Participants in FIRST programs gain exposure not only to engineering principles but also to essential practices such as project
                    management, programming, and computer-aided design, enabling them to construct their own projects from the ground up. The ethos of
                    FIRST instills a perpetual passion for science and technology in its participants, fulfilling the vision of its founders. The
                    remarkable expansion of the league serves as testament to its enduring success in fostering a love for technology, science, and
                    the principle of "gracious professionalism" among generations of participants, a legacy that promises to continue inspiring future
                    innovators.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </>
)
