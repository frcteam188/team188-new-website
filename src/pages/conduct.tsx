import { CONDUCT_GROUPS } from '../conduct'
import { Breadcrumbs } from './breadcrumbs'

const TITLE = 'Codes of Conduct'

export const ConductLockedPage = ({ error, unavailable }: { error?: boolean; unavailable?: boolean }) => (
  <main id="main">
    <Breadcrumbs title={TITLE} />
    <section class="conduct">
      <div class="container">
        <div class="conduct-lock">
          <h2 class="h4">Team members and mentors only</h2>
          {unavailable ? (
            <p role="alert">These documents aren’t available right now. Please ask a mentor.</p>
          ) : (
            <>
              <p>Enter the team password to read the Mentor and Member Codes of Conduct. Ask a mentor if you don’t have it.</p>
              <form method="post" action="/conduct" class="conduct-form">
                <label for="conduct-password">Password</label>
                <div class="conduct-field">
                  <input
                    id="conduct-password"
                    name="password"
                    type="password"
                    class="form-control"
                    autocomplete="current-password"
                    required
                    autofocus
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? 'conduct-error' : undefined}
                  />
                  <button type="submit" class="btn btn-danger">
                    Unlock
                  </button>
                </div>
                {error && (
                  <p id="conduct-error" class="conduct-error" role="alert">
                    That password isn’t right. Check it with a mentor and try again.
                  </p>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  </main>
)

export const ConductListPage = () => (
  <main id="main">
    <Breadcrumbs title={TITLE} />
    <section class="conduct">
      <div class="container">
        <p class="conduct-intro">
          These are review copies: nothing has been signed yet. Once the codes are final, every mentor, and every member with their parent or
          guardian, will sign the one that applies to them. Please don’t share these files outside the team.
        </p>
        {CONDUCT_GROUPS.map((group) => (
          <div class="conduct-group">
            <h2 class="h4">{group.heading}</h2>
            <p class="conduct-blurb">{group.blurb}</p>
            <ul class="conduct-docs">
              {group.docs.map((doc) => (
                <li>
                  <a href={`/conduct/${doc.file}`} target="_blank" rel="noopener">
                    <i class="bi bi-file-earmark-pdf" aria-hidden="true" />
                    <span>
                      <strong>{doc.title}</strong>
                      <small>{doc.note}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <form method="post" action="/conduct/sign-out" class="conduct-signout">
          <button type="submit" class="btn btn-link">
            Sign out
          </button>
        </form>
      </div>
    </section>
  </main>
)

export const CONDUCT_TITLE = TITLE
