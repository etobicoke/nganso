# Site notes — nganso.com

Working documentation for Gustave Nganso's personal site: what it is, the
positioning decisions behind the copy, how the visuals are built, and what's
still open. Last substantive update: **2026-08-04**.

---

## 1. What this site is

A one-page marketing site + small writing section positioning **Gustave Nganso**
as a **AI consultant who embeds in a company and ships production AI**,
aimed at **enterprise** buyers. Built with **Astro** (static output).

The whole site trades on one asset: it reads like an engineer who actually
ships, not a hype merchant. Every decision below protects that.

---

## 2. Site map

| Route | File | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Homepage. Self-contained (owns its `<head>` + global `<style>`). Does **not** use `Layout.astro`. |
| `/coming-soon` | `src/pages/coming-soon.astro` | The old landing page (video bg). Uses `Layout.astro`. Kept, unlinked. |
| `/writing` | `src/pages/writing/index.astro` | Writing index. Globs `./*.md`, sorts by `date` frontmatter — new posts appear automatically. |
| `/writing/demo-to-production` | `src/pages/writing/demo-to-production.md` | Post: "The gap between an AI demo and production." |
| `/writing/rag-in-production` | `src/pages/writing/rag-in-production.md` | Post: "RAG in production: what the demos don't tell you." Contains the architecture diagram + two concept charts. |
| `/card` | `src/pages/card.astro` | Conference business card. Unlinked and `noindex`. See §6c. |

Blog posts render through `src/layouts/WritingLayout.astro`, which mirrors the
homepage's design tokens so posts feel part of the same site.

Homepage sections (in order): nav → hero (+ trust strip) → services (`#services`)
→ security & governance (`#governance`) → selected work (`#work`) → experience
(`#experience`) → writing (`#writing`) → contact/footer (`#contact`).

---

## 3. Positioning & messaging decisions

These are the *why* behind the copy. Read before rewriting anything.

### "Embedded", never "forward deployed"
The site used to call the engagement model *forward deployed consultant*
(borrowed from Palantir). Dropped it: it's insider jargon that makes an
enterprise buyer stop and decode instead of understand. Replaced everywhere with
plain **"embedded in your team."** Same differentiator (I build inside the
business vs. advising from a deck), no buzzword. The old post
`forward-deployed-consultant.md` was rewritten and renamed to
`demo-to-production.md` (URL changed — see TODOs for the redirect).
Tradeoff we accepted: "embedded" is clearer but less distinctive than the old
term; clarity wins for enterprise.

### Plain "AI", not "generative AI"
Decided 2026-12-13: the site says **"AI"** everywhere, including `<title>`,
meta description, hero lede, services intro and closing CTA. The earlier
deliberate "generative AI" / "GenAI" placements were removed — the plainer
term reads less like marketing. Don't reintroduce "generative AI".

### Enterprise repositioning
The strongest asset for enterprise buyers — a track record inside **RBC, BMO,
Bell Media, CIBC/Simplii** — was buried in the experience list. Two additions
surfaced it:
- **Trust strip** in the hero: `TRUSTED WITH PRODUCTION SYSTEMS AT` + the four
  names, as a text logo-bar (names, not logos — using a bank's trademark can
  imply an endorsement we haven't cleared).
- **Security & governance section** (`#governance`): six points speaking the
  enterprise buyer's real fears — data stays in your cloud, access control at
  the retrieval layer, auditable by design, model-neutral, works inside your
  NDA/MSA/security review, evals+monitoring from day one.
  ⚠️ These six points are **promises that set client expectations.** Confirm each
  is deliverable on every engagement before leaning on it (esp. "never used to
  train a model", which depends on the provider tier, and being able to sign an
  MSA).

### The honesty rule (important)
Credibility is the product, so nothing on the site may claim a result it can't
defend. Concretely:
- **Blog posts** may carry **illustrative concept charts** — clearly captioned
  "Illustrative — not measured." They teach an argument; they are not results.
- **Homepage / case studies** may carry a chart **only when backed by real
  numbers.** A chart in a marketing context reads as a measured results claim.
  We have not added outcome charts/stats yet because we don't have real figures
  (see TODOs). **Do not fabricate metrics.**

### Restraint principle for visuals
No generic "AI" stock art (glowing brains, neural nets, robot hands) — it's the
fastest way to look like every other AI landing page. A visual earns its place
only if it *proves* something (architecture, a real tradeoff), not if it fills
space. Ceiling is ~3 visuals per post before an essay starts to feel like a
slide deck; the RAG post is at that ceiling.

---

## 4. Design system

Tokens are defined identically in `index.astro`, `WritingLayout.astro`, and
`writing/index.astro` (`:root`). The site is **light-mode only** (no dark-mode
handling).

| Token | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | page background |
| `--ink` | `#101418` | primary text |
| `--gray` | `#4a525c` | secondary text, metadata (darkened from `#5b6470` on 2026-11-19 for readability: 7.9:1 on white) |
| `--hairline` | `#e6e8eb` | borders, dividers |
| `--accent` | `#2547f4` | links, highlights, the one thing that matters |
| `--sans` | Instrument Sans | display + body |
| `--mono` | IBM Plex Mono | labels, dates, tags, captions |
| `--fs-meta` | `16px` | mono labels, dates, links, nav, buttons |
| `--fs-small` | `15px` | tags, form labels, figure captions |
| `--fs-text` | `17px` | reading text in cards and lists (posts use the 18px body) |

Type hierarchy on the homepage, largest to smallest: headline (84px max) →
CTA (52px) → project names (34px) → section intros and lede (22–24px) →
card headings (20–23px) → reading text (17px) → meta (16px) → small (15px).
Section labels are mono at `--fs-meta`, ink-coloured, weight 500. Literal
SVG attribute colours use the same hex as the tokens, so update both together.

The nav name is a wordmark (`src/components/Wordmark.astro`): "Gustave" at
500, "Nganso" at 700, then a small `--accent` square. Every page uses the
component; do not restyle it per page. The favicon (`public/favicon.svg`) is
a hand-drawn GN in white on `--ink`, drawn as paths so it needs no font.

Heading structure is load-bearing, even though it looks like small labels:
`h1` headline → `h2.section-label` per section → `h3` per service,
governance point and experience row. Each experience `h3.exp-head` holds
both role and company. The product logos in Selected work have `alt=""`,
with the name in a `.visually-hidden` span beside them. Keep all of this
when restyling: screen readers navigate by it, and the Olotalk chat bubble's
indexer splits the page into answerable sections at headings and drops short
alt text. Before this, with `<p>` labels, it filed Experience, Writing and
the contact form under "Risk Explorer · RBC", and the bubble couldn't say
what was built for RBC.

Conventions: mono for metadata/labels; hairline 1px dividers between sections;
scroll-reveal via IntersectionObserver (respects `prefers-reduced-motion` and
degrades gracefully with JS off); contact form posts to **Web3Forms** (public
access key ships in the HTML by design) with a JS-enhanced inline submit + a
honeypot field; Google Analytics (`gtag`, `G-1KVEFPH9TZ`) is inlined verbatim on
each page.

---

## 5. Visuals — how the diagrams & charts are built

All visuals are **inline SVG** — no image files, no network requests, crisp at
any zoom, and they inherit the palette. There are two styling approaches in use,
and one real pitfall:

- **Homepage SVG (Olotalk diagram):** styled with **presentation attributes +
  literal hex** (`fill="#2547f4"` etc.), *no* nested `<style>`. This sidesteps
  Astro's `<style is:global>` scoper. Prefer this approach for SVG on `.astro`
  pages.
- **Blog SVG (RAG diagram):** uses an internal `<style>` block with CSS classes
  referencing `var(--...)`. Fine inside markdown (Astro doesn't scope raw HTML
  `<style>` in `.md`).
- ⚠️ **Pitfall:** `var(--x)` does **not** resolve in an SVG *presentation
  attribute* (e.g. `stroke="var(--hairline)"` renders as no stroke). CSS custom
  properties only work in a CSS context (a `style=""` attribute or a `<style>`
  rule). Use hex in attributes, or move the color into a class.

Current visuals:
1. **Olotalk architecture diagram** — `index.astro`, inside the Olotalk `<details>`
   card. Slim 5-box vertical flow (INGEST / SERVE), Olotalk-specific.
2. **RAG pipeline diagram** — `rag-in-production.md`, after the intro. 8-node
   vertical flow; the parts a demo skips (permissions, re-rank, citations, evals)
   are in accent.
3. **Two concept charts** — `rag-in-production.md`: "Retrieval quality" (bars)
   and "Where a request spends its time" (stacked bar). Both captioned
   illustrative.

To preview an SVG in isolation while editing: extract it, wrap in a minimal HTML
page, and render headless (Chrome `--headless --screenshot`). Note that
standalone previews fall back to system fonts because the Google Fonts aren't
loaded — the live site renders in Instrument Sans / IBM Plex Mono.

---

## 6. Change log — 2026-08-04 session

1. **No email address anywhere on the site.** `gustave@nganso.com` was removed
   from all four files it appeared in (homepage hero + closing CTA + the JS
   error fallback, `WritingLayout.astro` footer, and the CTA at the end of both
   blog posts). Every one of those now points at the **`#contact` form** — the
   Web3Forms form is the single contact path. If an address is ever added back,
   add it in one place, not six.
   *Exceptions (2026-11-19):* the downloadable resume (`public/resume.pdf`)
   and the card's vCard (`public/gustave-nganso.vcf`) carry the email and
   phone number. The web pages themselves still don't. The homepage hero's "Get in touch" link uses
   `.hero-links a.is-anchor`, which swaps the `↗` prefix for `↓` since it's a
   same-page jump, and the closing CTA line is now a plain `<span class="accent">`
   (the `.cta-email` rule was deleted with its last user).
2. **Olochat AI Inc. (olochat.ca) is now the company Gustave runs**, and the
   site says so: hero kicker ("Founder, Olochat AI Inc."), `olochat.ca` in the
   hero links and footer, the "work with my team" engagement model is his team
   at Olochat AI, training in service 03 runs through Olochat AI, the Olotalk
   case study calls it Olochat's flagship product, and the meta description
   names him as its founder.
3. **Experience reordered.** Olochat AI Inc. is now the first row —
   **2025 – Now, Founder & Principal** (was "2025 – 2026 · Lead Developer ·
   Olochat AI (Olotalk)", which read as a finished contract) — followed by the
   2009 – Now independent practice. Both are current; the company leads.
   Olochat's blurb states what it does: **AI training for teams, and AI products
   of its own**, Olotalk among them.

Framing note: the site still sells **Gustave's consulting** — he is the product,
Olochat is the company behind him. It was deliberately not rewritten into a
company site (no "we", no product-marketing voice).

---

## 6c. Digital business card — `/card` (2026-11-19)

A replacement for paper business cards at conferences. One page, two modes,
picked before first paint:

- **Presenter** (opened with no query string, e.g. from the phone's home
  screen): a big QR code with a Website | LinkedIn | Resume switch; the
  Screen Wake Lock API keeps the screen on while it shows.
- **Visitor** (arrived by scanning, so the URL has `?utm_source=qr`): the QR
  is hidden; they get **Save contact**, the site, LinkedIn, the resume and
  olochat.ca.

Details worth knowing:
- The website QR encodes `https://nganso.com/card/?utm_source=qr&utm_medium=card`,
  so Google Analytics attributes scans to source `qr`. The resume QR
  encodes the bare `https://nganso.com/resume.pdf`: a PDF runs no
  Analytics, so its scans aren't counted. Clicks on Save contact
  fire a `save_contact` event; clicks on Download resume fire
  `download_resume`.
- **Download resume** links the same `public/resume.pdf` as the homepage
  button. No `download` attribute on purpose: phones open the PDF in their
  viewer, where it can be read, shared or saved.
- **The resume PDF is a public version**, kept separate from job
  applications: titled "Principal AI Developer · Founder, Olochat AI Inc." to
  match the card. Its contact line has phone, email, nganso.com and LinkedIn
  (one of the two exceptions to §6.1). Olochat AI Inc. is a single entry with
  Oloproof, Olotalk and Oloform under it, and product statuses match the
  homepage (Oloproof in public alpha, Oloform in development) — keep the two
  in step. Source:
  `~/Documents/Resume/source/Gustave_Nganso_Resume_nganso-com_11-25-2026-v5.html`
  (Olotalk dated Jan 2025, matching the job-application resumes),
  rendered with headless Chrome (`--print-to-pdf --no-pdf-header-footer
  --allow-file-access-from-files`). Every number in it is a public claim
  under the honesty rule (§3).
- QR codes are generated at build time with the `qrcode` package as inline
  SVG. No third-party QR service.
- **Save contact** downloads `public/gustave-nganso.vcf` (vCard 3.0, CRLF line
  endings): name, title, Olochat AI, site, LinkedIn, Toronto, and a note
  pointing at the contact form, plus work phone and email (an exception to
  §6.1).
- Offline backups for bad conference Wi-Fi: `public/assets/images/card/
  qr-lockscreen.png` (iPhone lock-screen layout), `qr-linkedin.png` and
  `qr-resume.png`, linked from the bottom of the card. The home-screen icons
  live in the same folder.
  **After changing a URL in `card.astro`, run `node scripts/card-images.mjs`**
  to regenerate them; the page's own QR codes update on the next build.
- iOS opens the vCard straight into "Add to Contacts" only if the server sends
  `text/vcard` (or `text/x-vcard`). Check with `curl -sI
  https://nganso.com/gustave-nganso.vcf` after each infrastructure change.

---

## 6b. Change log — 2026-07-09 session

1. **Dropped "forward deployed"** everywhere → "embedded." Rewrote + renamed the
   post `forward-deployed-consultant.md` → `demo-to-production.md` ("The gap
   between an AI demo and production"), keeping the thesis, dropping the Palantir
   framing.
2. **Enterprise repositioning:** added the hero **trust strip** (RBC · BMO · Bell
   Media · CIBC/Simplii) and the **Security & governance** section (6 points) +
   its nav link.
3. **"Generative AI" naming:** added to five key spots, later removed in
   favour of plain "AI" (2026-12-13).
4. **Visuals:** Olotalk architecture diagram (homepage), RAG pipeline diagram
   (blog), and two illustrative concept charts (blog).
5. **This doc** + README pointer.

---

### Sharing
Each homepage section has its own URL: `/services`, `/work`, `/governance`,
`/experience`, `/contact` (`src/pages/[section].astro`), and each project
too: `/work/olotalk`, `/work/oloproof`, `/work/oloform`, `/work/oloskill`,
`/work/olosafe`, `/work/risk-explorer`, `/work/cloud-migration-diff`
(`src/pages/work/[project].astro`; the card ids in `Home.astro` must match). Each is the homepage
opened at that section, with its own title, description and preview image,
and a canonical link to `/` so search engines index one copy. A Share button
by each section title opens the phone's share sheet, or on desktop a menu
with Copy link, WhatsApp, LinkedIn and Email. The address bar follows the
section being read. Preview images (1200×630) live in `public/og/` and are
made by `scripts/make-og-images.sh`; re-run it after changing a section's
headline. Image-search blocking doesn't affect previews.

---

## 7. Open TODOs / next steps

Ranked by value. The top one needs something only Gustave can provide.

- [ ] **Real outcome numbers** (Olotalk / BMO / RBC). Unlocks honest stat blocks
  or charts on the homepage case studies — the highest-selling spot. Needed
  before any homepage results visual.
- [ ] **301 redirect** `/writing/forward-deployed-consultant` →
  `/writing/demo-to-production` if the old URL was ever shared publicly.
- [ ] **Reframe "Canadian SMBs"** in the Olotalk case study — signals down-market
  for an enterprise pitch. Consider an enterprise-scale framing.
- [ ] **Strengthen the "work with my team" model** for enterprise (accountability,
  staffing a senior pod) — currently thin.
- [ ] **Optional: headshot.** Decided 2026-12-13 to leave it off for now —
  buyers see the photo on LinkedIn, and the hero links there ("See who you'd
  be working with"). Add one only from an original file Gustave supplies.
- [ ] **Optional:** a tasteful tech-stack strip (AWS · Azure · Qdrant ·
  Kubernetes · Next.js).
- [ ] **Verify the governance promises** are all deliverable (see §3).

---

## 8. Build & run

```bash
npm run dev      # local dev server
npm run build    # static build → dist/
```

Deploy tooling lives in `deploy.sh` / `deploy/` with `.deploy.env.example` as the
config template. `./deploy.sh` builds and rsyncs `dist/` to the shared Linode,
where a Caddy container serves it; `deploy/README.md` describes the full
production setup. First deployed this way on 2026-10-06.

### Languages

The site is in English (root), French (`/fr/…`) and German (`/de/…`).
French is neutral international French with « vous »; German uses « Sie ».
AI is "IA" in French and "KI" in German.

- Homepage, section and project copy: `src/i18n/home.ts` (one object per
  language, same keys). Readiness check: `src/i18n/readiness*.ts`; scores,
  option order and fix keys must stay identical across languages, because
  shared links and saved results encode answers by position.
- Writing: translated posts live in `src/pages/fr/writing` and
  `src/pages/de/writing`, keep the English slug, and set `lang` and `slug`
  in frontmatter. Interface text is in `src/i18n/writing.ts`.
- Every page has an EN/FR/DE switcher to the same page and hreflang links.
- Preview images per language: `public/og/fr`, `public/og/de`, made by
  `scripts/make-og-images.sh` (keep each line under ~27 characters).
- Blog posts have preview images at `public/og[/fr|/de]/writing/<slug>.png`;
  add a `make` line in the script for each new post.
- `/card` has `/fr/card` and `/de/card`; their website QR opens the card in
  the same language. The home-screen manifest and offline QR images stay
  English. The resume PDF is English only.

### Visits

Since 2026-12-13 the edge Caddy logs nganso.com page views to
`/var/log/caddy/nganso.log` (config: `infra/edge/caddy/Caddyfile` in the
oloskill repo; addresses masked, country only, six months).
`node scripts/visits.mjs [days] [--site oloskill] [--all]` reads it over
ssh, adds organization and approximate city from DB-IP Lite (CC BY 4.0,
cached in `~/.cache/nganso-visits`), and sets aside cloud and hosting
networks, which are almost all crawlers. It also sets aside visitors
with no referrer who send no language, or who use Chinese settings on a
Chinese home or mobile network (these sites have no Chinese audience). Visits from home or a phone show
the internet provider, not the employer.
