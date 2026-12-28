# Changelog

User-visible changes to the 14Labs website.

## [Unreleased]

### Redesign (December 2026)
- New design for the whole site: colours, type, floating header with Research and News menus, and footer. Light or dark follows the visitor's device; the light/dark button is gone.
- Homepage: three short films (Agriculture, Materials, Energy) with tabs and a pause button, services, research findings, case studies, "Our focus", the newest newsletter issue, and two ways to work with us.
- New Research page (`/research`) with all papers, filtered by field and status.
- Paper pages lead with a plain title and the key findings, with the full title, details and citation. Papers now carry search data.
- AI engineering page with a moving scene of light points, and drawings for each thing we build.
- AI Find Sites Real Estate Solution moved to `/case-studies/find-sites-workflow`; the address `/case-studies/find-sites` leads there.
- About, Contact and newsletter issues redesigned. The contact form asks what the message is about, and links can open it with a topic chosen. Issue 2's figures are drawn on the page.
- Blog, newsletter list and AI Admission Counselor take on the new look. New "Page not found" page, `sitemap.xml` and `robots.txt`.
- Easier to use with a keyboard or a screen reader: a "Skip to content" link, menus that close with Escape, selected items never hidden by the header, and pause buttons on everything that moves.
- Faster: smaller picture files (AVIF), and newsletter texts are no longer sent with every page.
- Newsletter: someone who unsubscribed stays unsubscribed until they confirm again, and new subscribers no longer miss an issue in rare cases.

The entries below that describe the old homepage, menu, theme button and Find Sites page were replaced by this redesign before release.

### Added
- New page for AI Find Sites Real Estate Solution (`/case-studies/find-sites`) about our own product. The first screen is a request you can edit (type of business, size and one of five Texas cities), then open in your email or copy. Below it are a sample of the Excel sheet that comes back, which follows your request, the five steps with how each is checked, an architecture section with a clickable diagram of the two flows behind a search and Back and Next buttons to walk through it, and what to know before writing.
- AI engineering page (`/ai-engineering`): what we build, AI Find Sites Real Estate Solution as the featured project, how we work, and a link to our research.
- Case study pages have their own title, description and share image.
- Newsletter issue 3: Russia's wheat.

### Fixed
- A second newsletter send is refused while one is running, so nobody gets an issue twice.
- If a confirmation email fails, signing up again sends a new one.
- The menu is visible on "not found" paper and issue pages.
- Heavy traffic no longer resets the daily form limits.

### Security
- Contact form: length limits, an email check, a limit of 5 messages per 10 minutes per visitor and a hidden bot field. A very long email address can no longer freeze the site.
- Stricter email check, and requests over 64 KB are refused.
- Next.js updated to 16.5.3 and nodemailer to 11.
- Added security headers (HTTPS only, no framing, no file type guessing, referrer and permissions rules).

### Changed
- The homepage starts with AI engineering and case studies, then research. AI Find Sites Real Estate Solution and AI Admission Counselor share one row, each with a label and one sentence on what it does, and the research cards have the heading "Our research". The hero buttons are now "AI engineering" and "Research".
- The menu is AI engineering, Research, Case studies, News, About us. "AI engineering" replaces "Services" there and in the footer, and `/services` now leads to `/ai-engineering`.
- The four services are reworded, with engineering first.
- The site description for search engines and social media mentions building AI systems as well as research.
- The News menu no longer runs off the right edge on small laptop screens.
- Company phone number is now +92 301 7298543 (footer, contact page and contact box).

### Added
- Blog post about the MoU with the Faculty of Agricultural Sciences at the University of the Punjab (`/blog/pu-agricultural-sciences-mou`), with two photos. Blog posts no longer start with a drop cap, and the headline and summary use the wider page.
- First blog post, "Talking about the future of development at UET Lahore" (`/blog/acm-uet-future-of-development`), about Abdullah Sajjad's talk for ACM UET Lahore on 7 December 2026, with two event photos. Blog pages use a news layout: headline above the photo, share icons, a "Latest from 14Labs" column and "More from News" cards. `/blog` now lists posts instead of "coming soon", the News menu shows the latest posts, and the footer's Blog link loses its "Coming soon" tag.
- YouTube link (`@14labs_co`) in the footer, next to LinkedIn and X.
- Newsletter section on the homepage, after "Our focus": a short description, the email signup, and the latest issue as a card with a link to the one before it. It only shows once an issue is published.
- Newsletter issue 2, "What AI gets right, and wrong, about India's wheat: can it see a bad year coming?" (`/newsletter/india-wheat-2026`), with 6 figures.
- "News" menu in the navbar, after Case studies: the latest newsletter issues and the blog. The newsletter row moves there from the Research menu.
- `/blog` page saying the blog is coming soon, with what it will cover and links to read now. "Blog · Coming soon" also appears in the News menu and the footer.
- "News" column in the footer with Newsletter and Blog.
- "Research team" section on the About page, after "Our values": Faisal Ali, Mehmood Ul Haq and Muhammad Ilyas in one compact row, each with a small photo, role, degree and portfolio/LinkedIn links.
- Team roles: Faisal Ali is Director of Research, Mehmood Ul Haq is Lead AI/ML Researcher.
- "Research team" link in the Research menu (desktop and phone), next to "All research".
- "Research team" link in the footer's Research column, after "Newsletter".
- The "By …" line on newsletter issues links to the team section.
- The photo in "Our focus" changes with the open area (Energy, Materials, Environment, Agriculture).
- Newsletter: a `/newsletter` page listing issues, one page per issue, and a signup box on those pages. The footer has a "Newsletter" link but no signup box.
- Signup with email confirmation: subscribers are only added after they click the link in the confirmation email and confirm on the site.
- Unsubscribe page, and a one-click unsubscribe link in every newsletter email.
- The latest issue appears in the Research menu in the navbar, and "Newsletter" in the footer's Research column.
- Until the first issue is published, the footer shows "Newsletter · Coming soon" and `/newsletter` is a short "coming soon" page with no signup. The Research menu shows "Newsletter · Coming soon". Signup boxes stay hidden.
- Issue pages show the key points first in an "In short" box, an optional "By …" line, and an "All issues" link at the top.
- First newsletter issue: "China is the world's biggest wheat grower. Is its farming ready for a hotter, drier world?", by the Research Team. This also turns on the newsletter signup across the site.
- Issues can now hold links, bold and italic text, tables, lists and charts, in both the web page and the email. Charts open full size when clicked.
- Private `GET /api/newsletter/subscribers` endpoint to list newsletter subscribers and counts per status. It needs the newsletter admin token and never returns tokens.
- `npm run newsletter` command to list subscribers and send an issue from your own computer (dry run, test email, real send in batches).
- The private newsletter endpoints lock an IP out for 15 minutes after 5 wrong admin tokens.

### Removed
- The sample newsletter issue.

### Changed
- Newsletter card titles on `/newsletter` use the full card width again instead of pretty wrapping.
- The newsletter is now called "14Minutes". The name appears on the newsletter pages, signup boxes, the homepage section and the emails. The menu and footer still say "Newsletter", and the `/newsletter` address is unchanged.
- Issue titles on the `/newsletter` page now fill the width of their card, instead of being wrapped into short, even lines that left a gap on the right.
- On paper and newsletter-issue pages, the caption and title in the header now sit in the same centred column as the text below, with equal space on both sides. The title is 2px smaller and its lines fill the column.
