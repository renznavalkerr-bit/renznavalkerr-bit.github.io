# Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Faster path to proof, more alive motion, and a contact form + chat that really work on Vercel, without breaking the GitHub Pages site.

**Architecture:** Progressive enhancement of the existing static site. New CSS/JS layers on top; two CommonJS Vercel functions in `api/`. Client code probes the API and falls back to today's behaviour.

**Tech Stack:** Static HTML/CSS/JS, Vercel Node functions (built-in `fetch`), Resend HTTP API, Claude Messages API (`claude-haiku-5-5`).

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-refresh-design.md`

## Global Constraints
- No framework, no npm dependencies, no build step for the site itself.
- Brand unchanged: logo SVG, navy `#0F1E33` / gold `#D6B970` / cream `#F4F0E8`, Sedgwick Ave Display.
- `data.js` content and the images/ upload workflow untouched.
- All motion off under `prefers-reduced-motion: reduce`.
- Keys only in Vercel env vars: `RESEND_API_KEY`, `ENQUIRY_TO` (default `renatonavalkerr@gmail.com`), `ANTHROPIC_API_KEY`.
- Work on branch `refresh`; Vercel builds a preview from it. Merge to `main` only on Renz's OK.

## Review Focus
- Site opened on github.io (no `/api`): form must still open mail/WhatsApp; chat box must not appear. → Task 3/4 tests stub a 404.
- API present but key missing: function returns 503, client falls back. → Task 3/4 handler tests.
- Spam/huge input to `/api/enquiry` or `/api/chat`: reject >5,000 chars, require name+msg, honeypot field. → Task 3/4 tests.
- Chat asked about things not in the data: must say it doesn't know and point to WhatsApp, never invent numbers. → system prompt + manual check in Task 5.
- Old Safari without `animation-timeline`: content must still be visible. → Task 2 feature query; checked in Task 5.

---

### Task 1: One shared stylesheet

**Files:** Create `styles.css`, `tools/cssdiff.js`; Modify all 5 `*.html` `<link>`s; Delete the merged files after the diff passes.

- [ ] Step 1: `tools/cssdiff.js` — run in the browser page via the JS tool: walks every element, records `getComputedStyle` for a fixed property list (display, position, color, background-color, font-*, margin, padding, width, grid-template-columns, border-radius, opacity, transform), returns JSON. Capture for all 5 pages on the current CSS.
- [ ] Step 2: `styles.css` = concat in order `site, contact, theme, polish, case, cases, chat, refine`. Pages load `styles.css` then their own extras (`home.css` on index; `offclock.css, oc-extras.css` on offclock).
- [ ] Step 3: Re-capture; diff must be empty per page (desktop 1280 and mobile 375). Where it isn't, scope the offending rule to its page (`body.page-x`) and re-run.
- [ ] Step 4: Delete the 8 merged files once all diffs are empty.

### Task 2: Hero, motion, transitions

**Files:** Modify `index.html` (hero copy), `styles.css` (append), `motion.js`, featured-card hrefs.

- [ ] Hero `<p>` cut to one sentence; stats keep counting up (existing).
- [ ] Append to `styles.css`: `@view-transition { navigation: auto; }`; `view-transition-name: bar` on `.bar` so the header stays put. Inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`: `.feat`, `.q`, `.tl`, `.csnav a` fade/rise with `animation-timeline: view(); animation-range: entry 0% cover 30%`; the hero art drifts slightly on scroll.
- [ ] `motion.js`: skip the IntersectionObserver reveal when `CSS.supports("animation-timeline: view()")` (CSS owns it).
- [ ] Featured cards: Black Friday → `case-studies.html#cs9`, Welcome → `case-studies.html#cs3`, each with a second small link to the work gallery. Sweet Riot unchanged.

### Task 3: `/api/enquiry` + form

**Files:** Create `api/enquiry.js`, `tools/test-api.js`; Modify `contact.js`.

- [ ] Tests in `tools/test-api.js` (plain `node`, stubbed `global.fetch`, fake req/res): 405 on GET; 400 when name or msg empty; 400 when any field > 5000 chars; 200 `{ok:true}` silently when honeypot `company` filled (no fetch); 503 when `RESEND_API_KEY` unset; 200 and one Resend POST with `reply_to` = visitor email when valid.
- [ ] `module.exports = async (req, res)` in `api/enquiry.js`, posts to `https://api.resend.com/emails` from `onboarding@resend.dev`.
- [ ] `contact.js`: the email button `fetch("/api/enquiry")`; on 200 show "Sent, I'll reply soon" in the form; on any other result or network error, fall back to the current mailto. WhatsApp button unchanged. Add hidden honeypot input to `shell/contact.html`, run `python3 make-shell.py`.

### Task 4: `/api/chat` + chat box

**Files:** Create `api/chat.js`, `api/facts.js`; Modify `chat.js`, `styles.css`; extend `tools/test-api.js`.

- [ ] Tests: 405 GET; 400 on empty or >1000-char question or >10 history turns; 503 without key; 200 `{reply}` from stubbed Claude response; health `GET /api/chat?ping=1` → 200 `{ok:true}` only when key set.
- [ ] `api/facts.js`: builds a plain-text fact sheet by `require`-ing nothing from the browser files: reads `data.js` with `fs` and evaluates it in a `vm` sandbox, extracts categories, case-study heads/stats, tools. System prompt: answer as Renz's portfolio assistant, only from the fact sheet, short, UK English, unknown → suggest WhatsApp/enquiry form.
- [ ] `api/chat.js`: POST `{q, history}` → Messages API, `max_tokens` 400, returns `{reply}`. Use the claude-api skill for the current request shape.
- [ ] `chat.js`: on open, `fetch("/api/chat?ping=1")`; if ok, show an "Ask me about my work" input + thread above the existing WhatsApp/message buttons; render replies as text (no HTML).

### Task 5: Verify and ship to a preview

- [ ] `node tools/test-api.js` all pass; `python3 make-shell.py --check` ok.
- [ ] Local static server: all 5 pages render, no console errors, desktop + 375px, reduced-motion on, form falls back (no API locally).
- [ ] Create branch `refresh`, commit, push; Renz checks the Vercel preview and adds env vars; merge to `main` on Renz's OK.
