import { LeadStory, NewsCard } from "@/components/blog/PostCards";
import { formatIssueNumber } from "@/services/dataService";
import { getReadingMinutes } from "@/services/newsService";

const toItem = (issue) => ({
  kicker: formatIssueNumber(issue),
  title: issue.title,
  date: issue.date,
  summary: issue.summary,
  img: issue.cover?.img,
  position: issue.cover?.position,
  href: `/newsletter/${issue.id}`,
});

// The newest issue, large.
export const FeaturedIssue = ({ issue }) => <LeadStory item={{ ...toItem(issue), minutes: getReadingMinutes(issue) }} />;

export const IssueCard = ({ issue }) => <NewsCard item={toItem(issue)} />;
