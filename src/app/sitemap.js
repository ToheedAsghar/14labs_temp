import { SITE_URL } from "@/lib/pageMetadata";
import { getCaseStudies, getPublications } from "@/services/dataService";
import { getBlogPosts, getNewsletterIssues } from "@/services/newsService";

// /sitemap.xml: every page search engines should list. Papers, case studies,
// newsletter issues and posts come from the data files, so new ones appear by themselves.
export default function sitemap() {
  const pages = ["", "/ai-engineering", "/research", "/about-us", "/contact", "/newsletter", "/blog"].map((path) => ({ path }));
  const papers = getPublications().map((paper) => ({ path: `/research/${paper.id}` }));
  const cases = getCaseStudies().map((item) => ({ path: `/case-studies/${item.id}` }));
  const issues = getNewsletterIssues().map((issue) => ({ path: `/newsletter/${issue.id}`, date: issue.date }));
  const posts = getBlogPosts().map((post) => ({ path: `/blog/${post.id}`, date: post.date }));
  return [...pages, ...papers, ...cases, ...issues, ...posts].map(({ path, date }) => ({ url: SITE_URL + path, lastModified: date }));
}
