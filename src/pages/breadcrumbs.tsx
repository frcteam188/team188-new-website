export const Breadcrumbs = ({ title }: { title: string }) => (
  <section class="breadcrumbs">
    <div class="container">
      <div class="d-flex justify-content-between align-items-center">
        <h1 class="h2">{title}</h1>
        <ol>
          <li>
            <a href="/">Home</a>
          </li>
          <li aria-current="page">{title}</li>
        </ol>
      </div>
    </div>
  </section>
)
