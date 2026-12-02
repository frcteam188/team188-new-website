import { SPONSORS } from '../content'
import { Breadcrumbs } from './breadcrumbs'

export const SponsorsPage = () => (
  <main id="main">
    <Breadcrumbs title="Our Sponsors" />
    <section class="team" data-aos="fade-up" data-aos-easing="ease-in-out" data-aos-duration="500">
      <div class="container">
        <div class="row">
          {SPONSORS.map((s) => (
            <div class="col-lg-4 col-md-6 d-flex align-items-stretch">
              <div class="member">
                <div class="member-img">
                  <img src={`/assets/img/sponsors/${s.image}`} class="img-fluid" alt={`${s.name} logo`} width="416" height="418" loading="lazy" />
                  <div class="social">
                    <a href={s.url} target="_blank" rel="noopener" aria-label={`Visit ${s.name}`}>
                      <i class={`bi ${s.instagram ? 'bi-instagram' : 'bi-link'}`} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div class="member-info">
                  <h2 class="h4">{s.name}</h2>
                  <span>{s.description}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div class="text-center mt-4">
          <a href="/sponsorship" class="btn btn-danger">
            Become a sponsor
          </a>
        </div>
      </div>
    </section>
  </main>
)
