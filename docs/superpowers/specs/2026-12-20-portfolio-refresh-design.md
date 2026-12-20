# Portfolio refresh — design (2026-12-20)

## Intent
Win ecommerce/email clients. Get visitors to the proof (numbers, real work) faster, make the site feel more alive, and make contact actually work, using Vercel now that the repo is linked there.

## Goals
- Hero: shorter copy, stats count up, lead into the work sooner.
- Scroll-driven reveals (CSS `animation-timeline: view()` where supported, existing IntersectionObserver fallback) and cross-page View Transitions (`@view-transition { navigation: auto; }`).
- Featured cards link to their existing case studies (Black Friday, Welcome flows) instead of new duplicate pages.
- Enquiry form posts to `/api/enquiry` (Vercel function, emails Renz via Resend). If the API is missing (github.io) or fails, fall back to today's mailto/WhatsApp behaviour.
- Chat bubble gets an "Ask about my work" box backed by `/api/chat` (Vercel function, Claude API, answers only from data.js facts). Hidden when the API isn't reachable.
- Merge the stacked stylesheets each page loads into one `styles.css` per page set, without visual change.

## Non-goals
- No framework rewrite; stays static HTML/CSS/JS.
- No change to brand (logo, navy/gold/cream, Sedgwick), data.js, or the upload-to-folder workflow.
- No invented results. Sweet Riot gets a case study only when Renz supplies the story/numbers.

## Anti-goals
- Breaking the GitHub Pages site (it must keep working with no API).
- Motion that ignores `prefers-reduced-motion`.
- Exposing API keys client-side.

## Approaches
1. **Progressive enhancement on the current static site (picked).** Smallest change, keeps the upload workflow, works on both hosts.
2. Rebuild in Next.js on Vercel. More creative headroom, but rewrites 2.4k lines and breaks the README workflow.
3. Leave GitHub Pages as is, add a separate Vercel microsite. Splits the brand and the effort.

## Left to Renz
- In Vercel → Project → Settings → Environment Variables: `RESEND_API_KEY` (and optional `ENQUIRY_TO`), `ANTHROPIC_API_KEY`. Without them the form falls back to mailto and the chat box stays hidden.
- Optional: point a custom domain at Vercel.
