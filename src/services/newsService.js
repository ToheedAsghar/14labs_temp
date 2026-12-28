import "server-only";
import { blog, blogPosts } from "@/data/blog";
import { newsletter, newsletterIssues } from "@/data/newsletter";
import { blockTexts, plainText } from "@/lib/richText";
import { formatIssueNumber, formatPublishedDate, getCaseStudies, getPublications, getResearchAreas } from "@/services/dataService";

// Newsletter issues, blog posts and the header menus. Server only: the texts are long,
// and a draft issue must never reach the browser. Client components get what they show
// as props.

// ---- Newsletter ----

// Drafts show only in local development (`npm run dev`), never in a production build.
const showDrafts = process.env.NODE_ENV === "development";
const byDateDesc = (a, b) => b.date.localeCompare(a.date);
const visibleIssues = newsletterIssues.filter((issue) => showDrafts || !issue.draft).sort(byDateDesc);

export const getNewsletterIssues = () => visibleIssues;
export const getNewsletterIssue = (id) => visibleIssues.find((issue) => issue.id === id);
// True once an issue is published (not a draft). Until then /newsletter shows "Coming
// soon" and the signup boxes stay hidden.
// Drafts stay reachable by URL in `npm run dev`.
export const hasNewsletter = () => newsletterIssues.some((issue) => !issue.draft);
// Used by the send endpoint: drafts included, so they can be test-sent.
export const getNewsletterIssueForSending = (id) => newsletterIssues.find((issue) => issue.id === id);

// ---- Blog ----
// With no posts, /blog is a "coming soon" page (see src/data/blog.js).
const sortedPosts = [...blogPosts].sort(byDateDesc);
export const getBlog = () => blog;
export const hasBlog = () => blogPosts.length > 0;
export const getBlogPosts = () => sortedPosts;
export const getBlogPost = (id) => sortedPosts.find((post) => post.id === id);

// Side and bottom lists on blog pages: the two newest posts or newsletter issues
// (except `excludeId`), then a case study. `latest` and `more` end with different case studies.
export const getNewsLinks = (excludeId) => {
  const feed = [
    ...sortedPosts.filter((post) => post.id !== excludeId).map((post) => ({ kicker: blog.name, title: post.title, date: post.date, img: post.cover?.img, href: `/blog/${post.id}` })),
    ...visibleIssues.map((issue) => ({ kicker: `${newsletter.name}, ${formatIssueNumber(issue).toLowerCase()}`, title: issue.title, date: issue.date, img: issue.cover?.img, href: `/newsletter/${issue.id}` })),
  ]
    .sort(byDateDesc)
    .slice(0, 2);
  const cases = getCaseStudies().map((c) => ({ kicker: c.kind ?? "Case study", title: c.title, img: c.img, href: `/case-studies/${c.id}` }));
  return { latest: [...feed, cases.at(-1)].filter(Boolean), more: [...feed, cases[0]].filter(Boolean) };
};

// Up to `count` headings of an issue's own stories: the numbered sections ("2. Simple
// models still win"), without their numbers.
export const getIssueStories = (issue, count) =>
  issue.sections
    .filter((section) => /^\d+\. /.test(section.heading ?? ""))
    .slice(0, count)
    .map((section) => section.heading.replace(/^\d+\. /, ""));

// Neighbours in date order: `older` is the previous issue, `newer` the next one.
export const getAdjacentIssues = (id) => {
  const i = visibleIssues.findIndex((issue) => issue.id === id);
  return { newer: visibleIssues[i - 1], older: visibleIssues[i + 1] };
};

// About 220 words a minute, rounded up, at least 1.
export const getReadingMinutes = (issue) => {
  const text = [
    issue.summary,
    ...issue.sections.flatMap((s) => [s.heading ?? "", ...s.blocks.filter((b) => !b.emailOnly).flatMap(blockTexts).map((t) => plainText(t))]),
    ...(issue.keyPoints ?? []),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
};

// Menus of the header (see `menu` in navItems). Built from the existing data, so
// new papers, issues and posts appear by themselves. `grid` and `place` are the
// column widths and the position under the label.
const latestPapers = getPublications()
  .filter((p) => p.status === "published")
  .sort((a, b) => b.published.localeCompare(a.published))
  .slice(0, 3);

// The two newest published issues (drafts never count).
const latestIssues = newsletterIssues.filter((issue) => !issue.draft).sort(byDateDesc).slice(0, 2);
// "What AI gets wrong: can it see a bad year coming?" -> the part before the colon.
const menuTitle = (title) => title.split(": ")[0];

const navMenus = {
  research: {
    grid: "minmax(0,1fr) minmax(0,1.25fr)",
    place: { left: "-10px" },
    columns: [
      { title: "Focus areas", links: getResearchAreas().map((area) => ({ label: area.title, href: `/#focus-${area.topics[0]}`, topic: area.topics[0] })) },
      { title: "Latest papers", links: latestPapers.map((p) => ({ label: p.shortTitle, meta: formatPublishedDate(p.published), href: `/research/${p.id}` })) },
    ],
    footer: [
      { label: "All research", href: "/research" },
      { label: "Research team", href: "/about-us#team" },
    ],
  },
  news: {
    grid: "repeat(2, minmax(0,1fr))",
    place: { right: "-170px" },
    columns: [
      {
        title: "Newsletter",
        links: latestIssues.map((issue) => ({ label: menuTitle(issue.title), meta: `${formatIssueNumber(issue)}, ${formatPublishedDate(issue.date)}`, href: `/newsletter/${issue.id}` })),
      },
      { title: blog.name, links: sortedPosts.slice(0, 2).map((post) => ({ label: menuTitle(post.title), meta: formatPublishedDate(post.date), href: `/blog/${post.id}` })) },
    ],
    footer: [
      { label: "All issues", href: "/newsletter" },
      { label: "Blog", href: "/blog" },
    ],
  },
};

export const getNavMenus = () => navMenus;
