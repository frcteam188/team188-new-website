# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Desktop and phone browsers are both first-class: every page must work as well on a phone as on a desktop. There is no native app.

## Users

Four audiences, all confirmed as mattering:

- **Sponsors:** companies and organizations deciding whether to fund the team. They need to see credibility, history and impact, then reach out.
- **FIRST community:** other teams, volunteers and event staff looking up Team 188's history and results.
- **Alumni:** former members staying connected or returning to mentor.
- **Prospective members:** Woburn Collegiate Institute students (and their parents) deciding whether to join.

## Product Purpose

team188.com is the public home of FRC Team 188 Blizzard, a high school robotics team at Woburn Collegiate Institute in Scarborough, Ontario, competing since 1995.

The site's first priorities are **sponsorship** and **legacy**: a visit should leave a sponsor convinced the team is worth funding and leave anyone convinced of 188's history as Canada's first FIRST team.

Success: sponsors contact `info@team188.com`; visitors understand what makes 188's history distinctive.

## Positioning

Team 188 was the first Canadian team in FIRST (1998), after winning Canada FIRST in 1995 and 1996. It founded the Greater Toronto Regional, and Team 188 alumni help organize and run Ontario District events. No other team can claim that origin story.

## Operating Context

- **Contact:**
  - Email: `info@team188.com`, the single address for everything including sponsorship.
  - Phone: +1 (416) 396-4575.
  - Address: Woburn Collegiate Institute, 2222 Ellesmere Road, Scarborough, ON M1G 3M3.
- **Social:** Facebook `team188`, Instagram `team188`, X/Twitter `team_188`.
- **Sponsorship package:** `GeneralSponsorshipPackage_Team188.pdf`.
- **Outreach** is organized as "CAN":
  - **Community:** for example, workshops with Catholic Crosscultural Services for newcomer students aged 8–15, and STEM workshops at Woburn-area elementary schools.
  - **Around the World:** for example, the 2018 "Cars of Continuity" solar car kits sent with the Leacock Foundation to the Get Ahead Project school in South Africa.
  - **Near Us:** recruiting at Woburn C.I. events.
- **Awards and events** come from The Blue Alliance (`npm run fetch-tba`, also run weekly by a GitHub Action that opens a PR; the `TBA_KEY` repository secret is set).

## Capabilities and Constraints

- **Stack:** Hono (JSX) on Cloudflare Workers, serving `team188.com` with `www` redirected to the root domain. Static files are served from `public/`.
- **Maintainers:** a mix. Students edit content and a mentor or alum handles code and deploys. Content stays editable without touching layout code: lists live in `src/content.ts`, data in `src/data/`.
- **Pages:** Home, About, Outreach, Awards, Sponsors, Sponsorship Package, Contact, 404.
- **No server-side forms:** the template's PHP contact form was never in use and is removed. Contact happens by email and phone.
- **Open questions:**
  - Whether "Woburn Robotics" stays in use alongside "Blizzard". The current copy uses "Team 188: Blizzard".
  - The current robot.
  - Whether the commented-out student sign-up form returns.

## Brand Commitments

- **Team identity:** FRC Team **188**, team name **Blizzard**.
- **Tagline:** "Force from the North".
- **Robot naming:** robots are named "Blizzard" plus a roman numeral.
- **Marks:** the Team 188 logo files in `public/assets/img/`.

## Evidence on Hand

- **Sponsor list with logos:** as of February 2025.
- **Photos:** the About photo, outreach photos and the home page photo.
- **Award history:** from The Blue Alliance.
- **Outreach programs:** described in detail on the Outreach page.
- **Absent:** no testimonials, sponsor quotes, or impact numbers beyond what the Outreach copy states. Don't fabricate them.

## Product Principles

1. **Lead with legacy, prove with record.** Every claim about 188's history should be backed by a dated award, event or first.
2. **Make sponsoring easy to act on.** The path from "who are these people" to contacting the team is short on every page.
3. **Content outlives the people who wrote it.** Students rotate yearly, so text and data stay in plain, obvious places, and anything time-sensitive is computed, fetched or isolated in one spot.
4. **Never go stale silently.** Prefer showing nothing to showing an outdated season, event or sponsor as current.
