# CLAUDE.md

Guidance for Claude Code working on the 14Labs website. Read this before any task.

## Working rule: analyse first, build after approval

For every request from now on:

1. **Critically analyse it first.** Before changing any code, say whether it's a good idea for the website and why: benefits, downsides, risks (UX, credibility with universities, performance, legal), and better alternatives if there are any.
2. **Wait for a second review.** Don't build until the user replies after that analysis and confirms.
3. **Then build it**, and verify it: lint, production build, and headless-browser screenshots at 1280x600, 1440, 860 and 390px, light and dark. Look at the screenshots.

Other standing rules:
- **Branches (standardised 2026-11-24):** `main` = live on 14labs.co (GitHub default), `staging` = preview on staging.14labs.co. Each change gets its own short-lived branch from `staging`, named `feature/<what>`, `fix/<what>` or `docs/<what>`; PR it into `staging`, check staging.14labs.co, then PR `staging` → `main` to release, and delete the change branch after merging. Don't commit, push or open PRs unless asked.
- Keep code well structured and optimised: data lives in `src/data/*.js` and is read only through `src/services/dataService.js`, or `newsService.js` for newsletter issues, blog posts and the header menus. `newsService.js` is server only, so issue texts and drafts never reach the browser: client components get what they show as props. Reuse existing components, tokens (`src/theme/tokens.js`) and theme styles instead of adding one-off styles. Check new parts in light and dark.
- Ask before spending paid AI credits (Figma/Canva image generation), and confirm the target account first.

## Positioning and brand

- **14Labs, Lahore, Pakistan: AI Engineering, Applied Machine Learning & Research.** Always write the name as **"14Labs"** (no space), including metadata, the footer and emails.
- **Legal name (incorporated 2026-11-12):** the company is registered with SECP as **14LABS RESEARCH AND TECHNOLOGY (PRIVATE) LIMITED** (SECP prints names in capitals). On the site it is written in normal case, "14Labs Research and Technology (Private) Limited", and appears **only** in the footer copyright line and `legalName` in the search-engine data (`contactInfo.legalName` in `data.js`); everywhere else use the brand name "14Labs". The registered office, **283-B, GECHS Phase 3, Lahore, Pakistan** (`contactInfo.registeredAddress`), appears in the same two places only (footer copyright line, and `address` in the search-engine data); the contact page keeps the short "Lahore, Pakistan". The user chose **not** to show the SECP registration number (CUIN).
- Audience includes universities (MOU discussions), so claims must be accurate and verifiable: no fake testimonials, no unverifiable stats, no implied partnerships.
- Brand colours: navy `#171A4A`, teal `#00D3B1`. Teal is an accent for a few key items per screen, not a fill colour.

## Site structure (current decisions)

The whole site was redesigned in December 2026 (`feature/site-redesign`) from an approved design folder. Colours, sizes and layout below come from it.

### Look and shared parts
- **Colours follow the visitor's device** (light or dark, live, no switch and no saved choice; the old `mui-mode` choice is cleared). Values live only in `src/contexts/ThemeContext.jsx`; code uses the names in `colors` from `src/theme/tokens.js`, or palette names. Navy `#171A4A`, pale blue panels (`mist`), white cards; teal for the main button, chosen items and small rules; gold for small marks. Pages read `media` from tokens for the design's breakpoints.
- **Fonts:** Instrument Sans everywhere, self-hosted with `next/font`. Literata (`readingSx`) only for long reading text on paper and newsletter pages. No typewriter font, no capital-letter labels, no single coloured word in headings, sentence case throughout. Names, acronyms and brands keep their capitals.
- **Layout:** content is at most 1440px wide with side margins `PAGE_X`; every section lines up with the header. `PageSection` gives a band (`tone` "mist" or "navy"), `CallBand` the pale card above the footer, `CtaButton` the pill buttons.
- **Header** (`Navbar.jsx`, `NavMenu.jsx`): a floating navy bar that stays while scrolling and takes no space itself, so **every page starts with `HeaderSpace` inside its first section**. Section links stop below it (`NAV_SCROLL_MARGIN`). Links: AI engineering, Research, Case studies, News, About us, and "Let’s connect". Research and News have menus (hover with a mouse, or the small arrow by click, tap or keyboard; Escape closes), built from the data by `getNavMenus()` and passed in by the layout. Up to 1020px wide a menu button opens the full list.
- **Keyboard and screen readers:** the layout holds the only `<main id="main">` (pages don't add their own) and the "Skip to content" link. `scroll-padding-top` on the page keeps anchors and focused items below the header, so don't add `scroll-margin-top`. Everything that moves by itself for longer than 5 seconds needs `PauseButton`.
- **Footer:** navy card with "Contact us", the columns Explore, Research, News and Follow us, a large 14Labs mark and the copyright line with the legal name and registered office. **No privacy policy page** (the user doesn't want one).
- **Films** (`src/components/general/Film.jsx`, data `src/data/films.js`): muted loops made for us in Blender. They load when needed, stop off screen and in a hidden tab, and show their still first, for reduced motion and on failure. Safari can't show see-through `.webm`, so `-safari.mp4` holds the picture above its mask and is drawn on a canvas. The hidden video must keep its full size there, or WebKit draws a grey box.
- `pageMetadata()` (`src/lib/pageMetadata.js`) sets title, description, canonical address, `openGraph` and `twitter` together; setting only `openGraph` leaves X with the generic card. `src/app/sitemap.js` lists all pages from the data.
- When replacing a picture, give the file a new name: the image cache keeps serving the old one. Credits are in the data files and `docs/IMAGE_GUIDE.md`.

### Homepage (`src/app/page.jsx`, text in `src/data/home.js`)
Hero → What we build and research (`#services`) → Our research (`#research`) → Case studies (`#case-studies`) → Our focus (`#research-areas`, `#focus-<topic>` opens a field) → Newsletter → Collaborate.
- **Hero:** three tabs (Agriculture, Materials, Energy) of about 7 seconds each with a film; they hold on hover and keyboard focus. One small pause button beside the tabs (user's request) stops the tabs, the films and the moving logos; no "Play again" button. Headline, buttons, tabs and logos must all fit at 1280 x 600. Only the first film loads at the start; phones show the wheat as a still, as in the design.
- **University logos:** "Co-authored with researchers from", 7 institutions, one per country (`collaborators`). Never phrase them as partners or "worked with": they are co-authors' affiliations.
- **Newsletter:** always the newest issue, with its own title, picture, summary and section headings from the data; hidden until an issue is published.
- **Our focus:** Energy, Materials, Environment, Agriculture (`researchAreas`, order fixed by hand). The number of papers is counted from the publication list. "Open to collaboration on" lists future work, not track record, so keep that label; **the researchers should confirm** the directions.

### AI engineering (`/ai-engineering`, text in `src/data/aiEngineering.js`)
Hero with the dot scene, What we build, Find Sites as the product we built and run, How we work, Backed by research, contact card. Say what a client gets; no "enterprise-grade" or "at scale".
- The dot scene (`src/components/aiEngineering/`) is WebGL without a library. It stops off screen, gives its memory back on leaving, and shows a still for reduced motion or without WebGL. Its pause button also stops the drawings further down. Glowing dots appear only on this page.

### Research (`/research`, text in `src/data/research.js`)
The four objects in the picture and the text filters set the same field; field and status combine, and a choice that would leave the list empty clears the other filter.

### Paper pages (`/research/<id>`)
- The plain title (`plainTitle`) is the heading; **the full formal title stays in the page title, citation and search data** (`src/lib/paperSchema.js`) and stands under the heading.
- Published: key findings, overview, limitations (only where the paper states them; none for the two titanium papers), "This is our summary of the paper…", citation with copy button, details. Under review: question, method and status, no findings or citation.
- Directors per paper and countries involved: requested, then **skipped for now**.

### Publications data (`src/data/publications.js`)
- 11 papers: 5 published and 6 under review. Work-in-progress papers are excluded.
- "Ensemble-Based Solar Irradiance…" is the same paper as "Hybrid Ensemble…", so it's listed once.
- Bibliographic details come from Crossref.
- The overviews and findings for the meta-review, SLM, air-quality and Zn–Co papers were written by Claude from the abstracts. **The authors should review them**, and the limitations. The fatigue paper's text was supplied by the user.
- "112 data sources" could not be confirmed for the meta-review, so its limitation is worded without the number (2026-12-27).

### Case studies
- There is no listing page or services page: `/services` redirects to `/ai-engineering`, `/case-studies` to `/#case-studies`, and `/case-studies/find-sites` to `/case-studies/find-sites-workflow`. These are route handlers (`route.js`), because redirects in `next.config.mjs` don't get the security headers.
- **Find Sites is our own product**, shown everywhere as **"AI Find Sites Real Estate Solution"** (`PRODUCT_NAME` in `src/data/findSites.js`, which holds all its text). Page: `ProductArticle.jsx` with `src/components/findSites/`. The email's wording and odd input are handled in `src/lib/spaceRequest.js` (tested, `npm test`).
  - The address requests go to is one constant, `REQUEST_ADDRESS`; it will change.
  - Every claim must match the running product. It "looks for signs of availability"; never say that a site is available. Describe controls in general terms, and say "AI", never a model's name.
  - Leave out: any technology, database or data vendor, result counts, search limits, "free searches", the word "demo" (except in the address) and the phone number, also in metadata, pictures and alt text.
  - The sample rows are invented; never use a real address.
  - It has its own route, `case-studies/find-sites-workflow/page.jsx`, so it doesn't load the other case studies' code.
- **AI Admission Counselor** (`layout: "article"`): `CaseHeader`, `CaseArticle`, the pipeline diagram (`SingleCasePipeline.jsx`), more case studies and the contact card. Cover and card photos: Zhanhui Li and Dragos Blaga (Unsplash). No dates on case studies.

### About (`/about-us`, text in `about` in `data.js`)
Hero with the seedlings film and two findings, Problems we work on, Research team (`#team`), Our mission with three values, contact card.
- Team: Faisal Ali, Mehmood Ul Haq and Muhammad Ilyas (`team`). Photos came from the research doc's Drive links. Ilyas's role needs confirming. Don't link the author "M. Ilyas" to Muhammad Ilyas. `aliases` and `otherTeamAuthors` (Muhammad Baqir) control the bold names in author lists.

### Contact (`/contact`)
`/contact?topic=project|research|other` opens with that topic chosen (`contactLink()`); the topic is sent as the subject. Rules and limits are shared with the server in `src/lib/contactForm.js`. Never test with real messages: catch the request in the browser or use a fake mail transport.

### Newsletter — built 2026-12-03 on `feature/newsletter`, not yet released
- Plan and status: `docs/NEWSLETTER_PLAN.md` (RESEARCHTE-5); design mockup `docs/mockups/newsletter-mockup.html`.
- Name **"14Minutes"** (exact spelling; renamed on 2026-12-21, set as `newsletter.name` in `newsletter.js`; never lowercase it). The News menu and footer keep the generic label "Newsletter", and the URL stays `/newsletter`. Earlier name "Newsletter" (renamed from "Research letter" on 2026-12-10 at the user's request; the `/newsletter` page caption is "Weekly · Agriculture" so the word isn't repeated), topic agriculture first. Issues live in `src/data/newsletter.js` (one entry builds both the web page and the email); a developer adds each issue. `draft: true` issues show only in `npm run dev` and can only be test-sent. Issue text uses a small block format (`src/lib/richText.js`: paragraphs with bold/italic/links, notes, lists, tables, figures); figures and covers must be PNG/JPG because mail apps don't show WebP. Issue 1 (China wheat, by "the Research Team", 2026-12-10) is the first real issue; the letter is weekly.
- Pages: `/newsletter` (list + signup), `/newsletter/<id>` (issue, paper-page style), `/newsletter/confirm` and `/newsletter/unsubscribe` (button pages, noindex). Links: the News menu, the footer and the homepage section. Signup boxes (`SignupForm`) are on the homepage, `/newsletter`, issue pages and blog posts. **All of it stays hidden until a non-draft issue exists** (`hasNewsletter()`).
- Issue page: title and cover side by side, optional byline (`authors`, plus `checkedByAuthors` only once the paper's authors have read it), key points as an "In short" box, a contents list that stays in view, previous/next links only when those issues exist. Figures with `chart`, `title` and `caption` are drawn on the page (`IssueCharts.jsx`) in the theme's colours; the email shows the image and the `emailOnly` note instead.
- Signup is double opt-in (confirm link valid 48 h, confirmed by a button click, same reply for every address, honeypot + rate limits). Subscribers are stored in SQLite via Node's built-in `node:sqlite` at `DATA_DIR/newsletter.sqlite` (`/app/data` in Docker; needs a volume). Only emails are stored.
- Sending is by hand from the developer's own computer: `npm run newsletter -- list [status]` and `npm run newsletter -- send <issue-id> [--dry-run | --test <email>]` (`scripts/newsletter.mjs`; reads `SITE_URL` + `NEWSLETTER_ADMIN_TOKEN` from `.env.local`; `--local`, `--live` with `NEWSLETTER_LIVE_ADMIN_TOKEN`). It calls `GET /api/newsletter/subscribers` and `POST /api/newsletter/send` (`dryRun`, `testTo`, `limit`; real sends go in batches of 50 for Cloudflare's 100 s limit; repeats are safe). **These endpoints are not blocked in nginx** (decided 2026-12-15, so the user can manage the newsletter without SSH); they need the admin token, and 5 wrong tokens lock an IP out for 15 minutes (`adminGuard` in `src/lib/adminAuth.js`). One email per subscriber with a personal unsubscribe link and one-click `List-Unsubscribe` headers. Mail uses the shared `src/lib/mailer.js` (contact form uses it too). Settings: `.env.example`.
- Open: Baqir's review; server setup by Abdullah (in progress 2026-12-15: volume, `.env`, SPF/DKIM/DMARC, backups, optional `newsletter@14labs.co`; no nginx block); real issues written and reviewed by the authors; automatic weekly sending later.

### Blog — news-style layout, first post 2026-12-21 (`feature/blog-first-post`)
- Layout copied from news sites (Democracy Now, The News), in the site's own style; first mockup `docs/mockups/blog-news-mockup.html`.
- Posts live in `blogPosts` in `src/data/blog.js`: `category`, `byline`, `summary` (standfirst), `cover` (`img`, `alt`, `position`, `caption` with **bold**, optional `ratio` to show the whole photo on desktop), `topics` (plain chips, not links yet), `sections` in the newsletter block format (`src/lib/richText.js`) plus `{ type: "quote", text, cite }` (teal left rule), lists with `variant: "steps"` (01/02 rows) and figures with `photo: true` (no white chart tile). Photos in `public/media/blog/` (WebP is fine: posts are not emailed).
- Post page (`BlogArticle.jsx`): breadcrumb, headline, standfirst, byline row with share icons (`ShareLinks.jsx`: LinkedIn, X, WhatsApp, copy link), wide photo + caption, story beside a sticky "Latest from 14Labs" list + 14Minutes signup (`SignupForm stacked`), topics + share, "More from News" cards. Lists come from `getNewsLinks()` (2 newest posts/issues + a case study or our product).
- `/blog` (`BlogFront.jsx`): masthead, category tabs (filter in the browser), lead story beside "Latest from 14Labs", older posts in a grid.
- Post 2 (2026-12-23): MoU with the Faculty of Agricultural Sciences, University of the Punjab. Before release to `main`, confirm the signing date, whether it covers the whole faculty or only the Department of Soil Science, and the university's okay for names and photos.
- Post 1: Abdullah Sajjad's ACM UET Lahore talk (7 Dec 2026), with his four points. The slide's 5th step (hidden in the photo) and the photo credit are left out until confirmed; get ACM UET's okay for the audience photo before release.

## Open items

- **Logo permissions:**
  - UET, ITU, Yonsei and Udine logos are marked "fair use" on Wikipedia, so permission is needed before going live.
  - DFKI, Osaka and Pittsburgh are public domain, but they're still trademarks.
- `public/media/tech_stacks/` is unused on this site version; kept because PR #16 uses it.
- The newsletter and contact emails still use the old colours and lettering.
- `research/bubbles-blue.webp` and `home/clouds.webp` have no recorded source.
- The X and LinkedIn footer links haven't been verified.

## Deployment

- **Official flow:** merge on GitHub, then pull on the VM. Server: `14labs-new` (SSH alias), behind Cloudflare and nginx.
  - **14labs.co** = `/opt/services/website` → `src/` tracks branch **`main`**, port 3000.
  - **staging.14labs.co** = `/opt/services/website-staging` → `src/` tracks branch **`staging`** (preview of upcoming changes), port 3007.
  - **Old versions are archive tags, not branches** (2026-11-24): `archive/previous-live` (site just before the 2026-10-26 release; staging's old fallback), `archive/previous-site` (pre-redesign site, `b505e41`), `archive/old-main` (the old TypeScript `main`, last change 2026-05-05; it was GitHub's default and Vercel's production branch while 14labs.co ran `new-project`), `archive/site-revamp` (hadiscript's unmerged work, Sept 2026), `archive/use-cases`. Restore one with `git switch -c <name> archive/<tag>`. `new-project` was renamed to `main` (GitHub redirects the old name).
  - Deploy: `cd /opt/services/<site>/src && sudo -u abdullah git pull --ff-only origin <branch> && cd .. && sudo docker compose up -d --build`. Folders belong to `abdullah`, who maintains the infra repo `/opt/services` (14labs-infra); tell him when the branch mapping changes.
  - Rollback for 14labs.co: check out a known good commit or tag in `website/src` (e.g. `git checkout <sha>` or `archive/previous-live`), rebuild, then fix forward on `main`.
- **Runtime: Node 22** (`FROM node:22-alpine` in both Dockerfile stages; moved from end-of-life Node 20 on 2026-10-26 for the October 2026 Node.js security release, PR #11). Keep the floating `22-alpine` tag so rebuilds pick up patches.
- First research-redesign deploy: PR #5 (`feature/next-changes` → `new-project`, now `main`), merge commit `3be6f48`, on 2026-10-24.
- The repo's **Cloudflare Pages** check fails on every commit, including ones before the redesign; it is not what serves the site. Vercel previews succeed.
- **Contact form email:** `/api/contact` sends via the self-hosted Stalwart server on the same VM (`mail.14labs.co:465`, TLS) as **`noreply@14labs.co`** (a sending-only user account created 2026-10-24) to `contact@14labs.co`, a Stalwart mailing list that forwards to baqir@ and abdullah@. The SMTP settings and password live only in each site's server `.env` (backups `.env.bak-20261024`); recreate the container after changing them. Stalwart 0.16 is managed via JMAP (`x:Account/set` etc. at `https://mail.14labs.co/jmap/`) or its web admin; there is no `/api` REST endpoint.

## Tools and accounts

- **Second Google Drive:** a local MCP server `gdrive-separate` connected to **baqir@14labs.co**. It uses Google Cloud project `claude-drive-14labs-261020` (Drive and Docs APIs enabled; Sheets is not).
- **Research main doc:** `1HPJdYAN_imZ1t7ZvxCINLB1U1nMpfAbajHjvaCzJZ04`. It holds the vision, mission, values, team and the contacts sheet link.
- **Figma** (for image generation): the connector is signed in as baqir@14labs.co (View seat). Website images are in the file "14Labs – Website images".
- **Browser checks:** `playwright-core` is installed in `/tmp/pw`, driving `/usr/bin/google-chrome`.
