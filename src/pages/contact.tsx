import { CONTACT } from '../content'
import { Breadcrumbs } from './breadcrumbs'

export const ContactPage = () => (
  <main id="main">
    <Breadcrumbs title="Contact" />
    <section class="contact" data-aos="fade-up" data-aos-easing="ease-in-out" data-aos-duration="500">
      <div class="container">
        <div class="row">
          <div class="col-md-12">
            <div class="info-box">
              <i class="bi bi-geo-alt" aria-hidden="true" />
              <h2 class="h3">Our Address</h2>
              <p>
                {CONTACT.school}, <br />
                {CONTACT.street}, <br />
                {CONTACT.city}
              </p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-box">
              <i class="bi bi-envelope" aria-hidden="true" />
              <h2 class="h3">Email Us</h2>
              <p>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="info-box">
              <i class="bi bi-telephone" aria-hidden="true" />
              <h2 class="h3">Call Us</h2>
              <p>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="map mt-2">
      <div class="container-fluid p-0">
        <iframe
          title="Map showing Woburn Collegiate Institute"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.748599960245!2d-79.23018058455875!3d43.77807717911721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4d0f5eca8fd77%3A0x489469bdf14b13e2!2sWoburn%20Collegiate%20Institute!5e0!3m2!1sen!2sca!4v1663895911770!5m2!1sen!2sca"
          style="border:0;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        />
      </div>
    </section>
  </main>
)
