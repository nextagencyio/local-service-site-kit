# Local Service Site Kit

A Next.js 16 starter for local service businesses (contractors, clinics, law firms, salons, cleaners).
The whole site is driven by **one content file**, so a new business is mostly editing JSON, not code.

- **One command re-brands everything:** colors, copy, photos, services, service-area pages, FAQs, schema type
- **Lead form that works:** saves the lead, emails the owner, creates or updates a HubSpot contact, with spam protection
- **Fast on phones:** Lighthouse mobile 95+ in all four categories, sticky call button
- **Accessible:** automated WCAG 2.2 AA run (axe-core) with 0 violations, plus keyboard and focus work
- **Search and AI ready:** LocalBusiness, Service and FAQ structured data, sitemap, and an `llms.txt` for AI assistants

Video walkthrough (about 90 s): https://assets.nextagency.site/demos/sitekit/sitekit-linkedin-full.mp4

| Desktop | Mobile |
|---|---|
| ![Home page](docs/home.png) | ![Mobile](docs/mobile.png) |
| ![Lighthouse mobile scores](docs/lighthouse.png) | ![Structured data and llms.txt](docs/structured-data.png) |

Three invented sample businesses ship with it: **Summit Ridge Heating & Air** (HVAC), **Brightside Family Dental**
and **Hartwell & Reyes Injury Law**. Every name, phone number (555 range), address and review is made up.

## Run it
```
npm install
npm run dev                 # http://localhost:3250
npm run build && npm run start
```
Nothing needs an account: leads are saved to `data/`, the notification email goes to a local log (mock transport),
and the CRM push is off until you set a token. Copy `.env.example` to `.env.local` to turn things on.

## Re-brand (one command)
```
npm run brand -- hvac       # or: dental | law
```
This copies `content/brands/<name>.json` to `content/business.json`, writes the matching heading font (`lib/heading-font.ts`) and copies that brand's photos from `brand-assets/` into `public/img/`. Palette, copy, services, service-area pages, FAQs, reviews, team, hours, schema type and images all change together. With `npm run dev` running, the open page updates itself.

### A brand for a new client
1. Copy `content/brands/hvac.json` to `content/brands/<client>.json`.
2. Edit the text, colors (`theme`), services, areas and FAQs. `schemaType` is the schema.org type (`HVACBusiness`, `Dentist`, `LegalService`, `Plumber`, `Electrician`, `BeautySalon`, `LocalBusiness`...).
3. Put photos in `brand-assets/` named `<client>-hero.jpg` etc. and reference them as `/img/<client>-hero.jpg`. Photos are not stock: the three sample sets were generated for this kit with an image model, so there is no stock license or watermark to check. Use the client's own photos for a real job.
4. `npm run brand -- <client>`.

## How a client edits content
Everything a client changes lives in `content/business.json`: business name and logo text, phone, hours, colors, hero text, each service (with its own page), each service area (with its own page), FAQs, reviews, team, and the form wording. Pages, navigation, sitemap, `llms.txt` and structured data are all generated from that file, so one edit updates all of them. For a non-technical client, host the file in a Git repo they can edit on GitHub, or put a CMS in front of it later (the shape is already a clean JSON model).

## The lead form
`app/actions.ts` (server action) -> `lib/leads.ts`.
| Step | Default | Switch |
|---|---|---|
| Validation | name, phone with area code, email, service, consent, all with accessible inline errors | edit `submitLead` |
| Spam | hidden honeypot field, 2.5 s minimum fill time, in-memory rate limit (5 per IP per 10 min) | `LEAD_RATE_LIMIT` |
| Storage | `data/leads.jsonl` | swap `saveLead` for a database |
| Owner email | mock transport: written to `data/outbox.jsonl` and the console | set `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `LEAD_FROM` |
| CRM | off | set `HUBSPOT_TOKEN` (or `HUBSPOT_TOKEN_FILE`): creates the contact, or updates it when the email exists |

Set `DEMO_INBOX=1` to see `/dev/inbox` (saved leads, mock emails, CRM result). Never enable it in production.

## SEO and AEO built in
Per-page title, description and canonical; LocalBusiness (typed per industry), Service, FAQPage, WebPage and BreadcrumbList JSON-LD; `sitemap.xml`; `robots.txt`; `llms.txt` (business facts, services, areas and FAQs in plain markdown for AI assistants); Open Graph images generated per page (`opengraph-image.tsx`); one `h1` per page and a clean heading order. Review stars are deliberately not put in the schema: self-published review markup is against Google's guidelines.

## Accessibility (WCAG 2.2 AA)
Skip link, landmarks, visible 3 px focus rings, 24 px or larger targets, a keyboard-operable mobile menu (Escape closes it), labelled fields with `aria-invalid` and `aria-describedby` errors, a polite error summary, and scroll padding so focused fields are never hidden behind the sticky call bar (2.4.11). `scripts/axe.mjs` runs axe-core with the WCAG 2.0/2.1/2.2 A and AA rule sets plus best practices on every route at desktop and mobile widths, plus the form error state and the open mobile menu. **axe alone is not proof of conformance.** It finds roughly a third of issues. Before a client launch also do a keyboard-only pass, a screen reader pass (VoiceOver and NVDA), zoom to 400 percent, and a review of the client's own photos (alt text) and copy.

## Deploy later
It is static-first. `npm run build` pre-renders every page; only the form action runs on a server.
- **Vercel:** import the repo, set `SITE_URL` and the optional keys. Works as is. Note that `data/` is not persistent there: point `saveLead` at a database or rely on email and CRM.
- **Netlify:** use the Next.js runtime (same notes).
- **Any static host:** the pages are static, but the form needs a server. Either keep the Node server (`npm run start` behind nginx or on Fly) or replace the action with a form service endpoint.
- The in-memory rate limiter is per process; use Upstash or Redis on serverless.

## Results
Real runs against the production build (`scripts/audit-all.sh`), Lighthouse mobile (default mobile emulation, simulated slow 4G), median of 3 runs.
| Site | Home page (Perf / A11y / Best Practices / SEO) | Service page | Area page |
|---|---|---|---|
| Summit Ridge (HVAC) | 95 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Brightside (dental) | 95 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Hartwell & Reyes (law) | 95 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The home page sits right at 95 on performance (LCP about 3 s under simulated throttling, TBT under 60 ms); one earlier single run scored 91 when the machine was busy, so expect a few points of noise. Contact and FAQ pages scored 98 to 100 in the earlier single runs.

axe-core (WCAG 2.0/2.1/2.2 A and AA rules plus best practices), every route at 1440 px and 390 px, plus the form error state and the open mobile menu: **0 violations** on all three sites (35, 33 and 33 page states). Fixed along the way: a heading-order skip on the services index, a landmark for the sticky call bar, and a focused field hidden behind that bar (target size).

| Check | Result |
|---|---|
| `npm run build` (Next 16.4, Turbopack) | passes, type check clean, 31 static pages |
| Lead form in a real browser | saved, mock email written, HubSpot contact created (201), thank-you page reached |
| HubSpot cleanup | `scripts/hubspot-cleanup.mjs` deleted every test contact (204) |

## Real vs sample
Real: the site, the form, the server action, the storage, the Resend and HubSpot code (HubSpot was exercised against a real account), the audits. Sample: every business, name, phone number, address, review and statistic, and the three photo sets (generated).

## Honest notes
- The email transport is a local log by default. Resend is wired and untested here because no key is configured.
- HubSpot sends name, email, phone and lifecycle stage only. The message text is in the notification email and `data/leads.jsonl`, not in HubSpot, because a note needs another API scope.
- Fonts come from Google Fonts at build time (self-hosted in the output).
- The `Where we can help` headline and the stats strip are plain content in the JSON, not claims about any real firm. Replace them with the client's real facts.
- Law and dental forms carry a "do not send confidential or health details" note; a real build needs the client's own compliance wording.

## License
MIT. The sample photos were generated for this kit with an image model; use your client's own photos for a real site.
