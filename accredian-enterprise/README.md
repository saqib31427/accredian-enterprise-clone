# Accredian Enterprise — Partial Clone

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page,
built for the Full Stack Developer Intern assignment. Next.js App Router, Tailwind CSS,
reusable functional components, and two mock API routes (program catalog + lead capture).

> This is an educational assignment project and is not affiliated with or endorsed by Accredian.

---

## 1. Setup Instructions

**Requirements:** Node.js 18.17+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
http://localhost:3000

# 4. Production build (optional, matches what Vercel runs)
npm run build
npm start
```

No environment variables are required — both API routes are self-contained mocks.

### Deploying to Vercel

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Deploy — Vercel builds `npm run build` and serves the App Router output automatically.

---

## 2. Approach

**Structure.** Sections are broken into single-purpose components
(`Navbar`, `Hero`, `Stats`, `Pillars`, `Process`, `Specializations`, `Testimonials`,
`Contact` → `LeadForm`, `Footer`) composed in `app/page.js`. Each is self-contained and
reusable — none depend on prop-drilling from the page.

**Design direction.** Rather than pixel-matching the live site, I read the reference page's
actual positioning (enterprise learning "operating system," IIT/IIM co-designed programs,
mentor network, ROI analytics) and designed around that content: a navy/gold institutional
palette (trust + achievement), a serif display face (Fraunces) for gravitas paired with
Inter for body text and IBM Plex Mono for data/labels. The hero's "Cohort Command Center"
card and the numbered 5-step process section are the two signature elements — the process
steps are genuinely sequential (diagnose → design → deploy → mentor → measure), so numbering
carries real information rather than decorating the section.

**Responsiveness.** Built mobile-first with Tailwind breakpoints; the nav collapses into a
slide-down mobile menu, grids reflow from 1 → 2 → 3/4 columns, and the hero stacks vertically
below `lg`.

**API integration.**
- `GET /api/programs` — mock catalog endpoint. The `Specializations` section fetches this
  client-side on mount (with a loading skeleton and error state) instead of hardcoding the
  program list, to satisfy the "API integration" requirement in a way that mirrors how a real
  CMS-backed catalog would work.
- `POST /api/leads` (bonus) — the lead capture form in the Contact section posts here.
  The route validates required fields and email format server-side and stores submissions
  in an in-memory array. `GET /api/leads` exists as a quick way to sanity-check submissions
  in development. In-memory storage is intentionally simple for this assignment; see
  "Improvements" below for what a production version needs.

**Components/hooks.** All interactive pieces (`Navbar` mobile menu, `Specializations` fetch,
`LeadForm`) are functional components using `useState`/`useEffect`. Everything else is a
server component by default for smaller client bundles.

---

## 3. AI Usage Explanation

This project was built with Claude (Anthropic) as the primary AI pair-programmer, per the
assignment's AI usage requirement.

**Where AI helped:**
- Scaffolding the Next.js App Router file structure (`app/layout.js`, `app/page.js`, API
  routes) and Tailwind configuration from a blank repo.
- Researching the reference site's actual content/positioning (since the live page renders
  client-side JS and isn't scrapeable as static HTML) to write accurate, non-generic copy
  for each section instead of lorem-ipsum placeholders.
- Generating the initial design token system (color palette, type pairing, layout concept)
  and the first draft of every component's markup and Tailwind classes.
- Writing the mock API route logic (validation, response shapes) and the client-side fetch/
  loading/error handling pattern in `Specializations` and `LeadForm`.
- Drafting this README.

**What I modified or would modify manually:**
- Reviewed and adjusted the color palette and type scale against the "generic AI design"
  patterns (cream+terracotta, pure black+neon) to make sure the navy/gold institutional
  direction was a deliberate choice tied to the IIT/IIM partnership positioning, not a default.
- Verified copy accuracy against what could be confirmed about Accredian's actual programs
  and partner institutions, and marked anything illustrative (e.g. sample client logos,
  testimonial attributions) as generic placeholders rather than presenting them as real quotes.
- Would run a real device/browser QA pass (Chrome, Safari, and an actual mobile device) before
  calling this submission-ready — I've only reasoned through responsive breakpoints, not
  visually verified them in a live browser.
- Would replace the in-memory lead store with a real database before this ever saw production
  traffic.

---

## 4. Improvements With More Time

- **Persistence:** Swap the in-memory `leads` array for Postgres (Vercel Postgres/Supabase)
  or a lightweight service like Airtable, plus an email/Slack notification on new submissions.
- **CMS-driven content:** Move program catalog, testimonials, and stats into a headless CMS
  (Sanity/Contentful) so non-engineers can update copy without a deploy.
- **Animation:** A subtle scroll-reveal on section entry and a page-load sequence for the
  hero's dashboard card, respecting `prefers-reduced-motion` (already stubbed in `globals.css`).
- **Testing:** Component tests (React Testing Library) for `LeadForm` validation states and
  an API route test suite for `/api/leads`.
- **Accessibility pass:** Full keyboard-navigation audit, ARIA labeling on the mobile menu
  and form errors, and a Lighthouse accessibility score check.
- **Real logos/testimonials:** Replace placeholder client names and testimonial attributions
  with real, permissioned assets once available.
- **Analytics:** Wire up basic pageview/CTA-click tracking (Vercel Analytics or PostHog) to
  actually measure the funnel this page is designed to drive.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI:** React functional components + hooks
- **Styling:** Tailwind CSS
- **Fonts:** Fraunces (display), Inter (body), IBM Plex Mono (data/labels) via `next/font`
- **API:** Next.js Route Handlers (`app/api/*/route.js`)
- **Deployment target:** Vercel

## Project Structure

```
app/
  api/
    leads/route.js        # POST lead capture, GET for dev sanity-check
    programs/route.js      # GET mock program catalog
  layout.js                 # Fonts + metadata
  page.js                   # Composes all sections
  globals.css                # Tailwind + design tokens
components/
  Navbar.jsx
  Hero.jsx
  Stats.jsx
  Pillars.jsx
  Process.jsx
  Specializations.jsx        # Fetches /api/programs
  Testimonials.jsx
  Contact.jsx
  LeadForm.jsx                # Posts to /api/leads
  Footer.jsx
```
