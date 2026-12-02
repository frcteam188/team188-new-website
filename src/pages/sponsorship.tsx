import { CONTACT, SPONSORSHIP_PDF } from '../content'
import { Breadcrumbs } from './breadcrumbs'

export const SponsorshipPage = () => (
  <main id="main">
    <Breadcrumbs title="Sponsorship Package" />
    <section class="sponsorship-package" data-aos="fade-up" data-aos-easing="ease-in-out" data-aos-duration="500">
      <div class="container text-center">
        <a href={SPONSORSHIP_PDF} target="_blank" rel="noopener" class="package-cover">
          <img
            src="/assets/img/sponsorship-package-cover.jpg"
            width="320"
            height="414"
            alt="Cover of the Team 188 Sponsorship Proposal"
            class="img-fluid"
          />
        </a>
        <p class="mt-4">
          <a href={SPONSORSHIP_PDF} target="_blank" rel="noopener" class="btn btn-danger">
            View Sponsorship Package (PDF)
          </a>
        </p>
        <p class="lead mt-3">
          Reach us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> for questions related to sponsorship.
        </p>
      </div>
    </section>
  </main>
)
