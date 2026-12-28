import { Box, Typography } from "@mui/material";
import CallBand from "@/components/general/CallBand";
import PageSection from "@/components/general/PageSection";
import SplitHero from "@/components/general/SplitHero";
import ComingSoon from "@/components/newsletter/ComingSoon";
import { FeaturedIssue, IssueCard } from "@/components/newsletter/IssueCards";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";
import { cardGridSx } from "@/components/blog/PostCards";
import { pageMetadata } from "@/lib/pageMetadata";
import { getGeneralCall, getNewsletter } from "@/services/dataService";
import { getNewsletterIssues, hasNewsletter } from "@/services/newsService";

const newsletter = getNewsletter();

const page = pageMetadata({ title: `${newsletter.name} by 14Labs`, description: newsletter.description, path: "/newsletter", image: newsletter.heroImg });
export const metadata = { ...page, title: newsletter.name };

function NewsletterPage() {
  // Until the first issue is published, show the "coming soon" page.
  if (!hasNewsletter()) return <ComingSoon />;
  const issues = getNewsletterIssues();
  const [latest] = issues;

  return (
    <>
      <SplitHero title={newsletter.name} image={{ img: newsletter.heroImg }}>
        <Typography variant="subtitle1" component="p" sx={{ maxWidth: 560, color: "text.body" }}>{newsletter.description}</Typography>
        <Typography sx={{ mt: "14px", color: "text.soft" }}>Weekly, {newsletter.topic.toLowerCase()}</Typography>
      </SplitHero>

      <PageSection>
        <Typography variant="h2" sx={{ mb: "28px" }}>Latest issue</Typography>
        <FeaturedIssue issue={latest} />
      </PageSection>

      <PageSection top={false} aria-label="Subscribe">
        <NewsletterSignup />
      </PageSection>

      <PageSection top={false}>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 24px", mb: "28px" }}>
          <Typography variant="h2">All issues</Typography>
          <Typography sx={{ color: "text.soft" }}>{issues.length} {issues.length === 1 ? "issue" : "issues"}</Typography>
        </Box>
        <Box sx={cardGridSx}>
          {issues.map((issue) => <IssueCard key={issue.id} issue={issue} />)}
        </Box>
      </PageSection>

      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default NewsletterPage;
