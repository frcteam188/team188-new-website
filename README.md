# team188.com

The website for FRC Team 188 Blizzard, built with [Hono](https://hono.dev) and served on Cloudflare Workers.

## Development

```sh
npm ci
npm run dev        # http://localhost:8787
npm test           # route, redirect and Awards page tests
npm run typecheck
```

## Where things live

| What | Where |
|---|---|
| Nav, contact details, socials, sponsors | `src/content.ts` |
| Awards and current-season events (from The Blue Alliance) | `src/data/awards.json`, `src/data/events.json` |
| Pages | `src/pages/*.tsx` |
| Shared header, footer and `<head>` | `src/layout.tsx` |
| Routes and redirects (www → root, old `.html` URLs) | `src/index.tsx` |
| Images, CSS, JS, sponsorship PDF | `public/` |
| Site-specific CSS (on top of the template's `style.css`) | `public/assets/css/site.css` |

To add a sponsor, drop the logo into `public/assets/img/sponsors/` and add an entry to `SPONSORS` in `src/content.ts`.

## Awards from The Blue Alliance

`.github/workflows/update-tba.yml` runs every Monday, and on demand from the Actions tab. It fetches awards and the current season's events from The Blue Alliance and opens a pull request when something changed. It needs:

- the `TBA_KEY` repository secret (a read key from https://www.thebluealliance.com/account), and
- **Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests"** turned on.

To run it locally: `TBA_KEY=... npm run fetch-tba`.

## Front-end libraries

Bootstrap (CSS), Bootstrap Icons, AOS and animate.css are installed from npm and copied into `public/assets/vendor/`. After updating them, run:

```sh
npm run vendor
```

## Preview links for pull requests

Connect the repo to Cloudflare Workers Builds once:

1. Cloudflare dashboard → **Workers & Pages** → `team188-website` → **Settings → Build** → **Connect** to `frcteam188/team188-new-website`. (Or create the Worker by importing the repo, if it doesn't exist yet.)
2. Production branch: `master`. Deploy command: `npx wrangler deploy`.
3. Turn on **Builds for non-production branches**. The non-production deploy command is `npx wrangler versions upload`.

After that, `master` deploys automatically, and every pull request gets a comment from Cloudflare with its preview URL. Preview URLs don't change the live site.

## Deploying

```sh
npx wrangler login
npm run deploy
```

`wrangler.jsonc` attaches the Worker to `team188.com` and `www.team188.com` as custom domains. The `team188.com` zone must be on the same Cloudflare account; Cloudflare creates the DNS records and certificates. Remove any existing DNS records for those hostnames first.
