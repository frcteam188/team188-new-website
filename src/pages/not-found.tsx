import { Breadcrumbs } from './breadcrumbs'

export const NotFoundPage = () => (
  <main id="main">
    <Breadcrumbs title="Page not found" />
    <section class="not-found">
      <div class="container text-center">
        <p class="lead">We couldn't find that page. It may have moved when the site was updated.</p>
        <p>
          <a href="/" class="btn btn-danger">
            Go to the home page
          </a>
        </p>
        <p>
          Or try <a href="/about">About</a>, <a href="/awards">Awards</a> or <a href="/sponsors">Sponsors</a>.
        </p>
      </div>
    </section>
  </main>
)
