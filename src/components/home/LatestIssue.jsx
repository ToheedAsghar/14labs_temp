import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { ArrowIcon } from "@/components/common/Icons";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import { titleHoverSx } from "@/components/home/linkCard";
import SignupForm from "@/components/newsletter/SignupForm";
import { formatIssueNumber, formatPublishedDate, getHome, getNewsletter } from "@/services/dataService";
import { getIssueStories, getNewsletterIssues } from "@/services/newsService";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const { newsletter } = getHome();

// A clock with 14 of its 60 minutes marked.
const Clock = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" style={{ flex: "0 0 auto" }}>
    <circle cx="24" cy="24" r="19" strokeWidth="5" style={{ stroke: colors.line }} />
    <circle cx="24" cy="24" r="19" strokeWidth="5" strokeDasharray="27.86 119.38" transform="rotate(-90 24 24)" style={{ stroke: colors.teal }} />
    <path d="M24 14.5V24l8.4 1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IssueCard = ({ issue, href }) => (
  <LinkBox href={href} sx={{ ...titleHoverSx, display: "flex", flexDirection: "column", minWidth: 0, pb: "8px" }}>
    <Box
      component="span"
      sx={{ position: "relative", display: "block", flex: "1 1 280px", borderRadius: IMAGE_RADIUS, overflow: "hidden", [media.compact]: { flex: "none", height: "clamp(180px, 42vw, 340px)" } }}
    >
      <Image
        src={`/media/${issue.cover.img}`}
        alt={issue.cover.alt ?? ""}
        fill
        sizes="(max-width: 1020px) 94vw, (max-width: 1440px) 45vw, 640px"
        style={{ objectFit: "cover", objectPosition: issue.cover.position ?? "50% 40%" }}
      />
    </Box>
    <Box component="span" sx={{ display: "block", pt: "20px" }}>
      <Typography component="span" sx={{ display: "block", mb: "8px", fontSize: 15, lineHeight: 1.4, color: "text.soft" }}>
        {formatIssueNumber(issue)}, {formatPublishedDate(issue.date)}
      </Typography>
      <Typography variant="h3" sx={{ maxWidth: "20em" }}>{issue.title}</Typography>
      <Typography component="span" sx={{ display: "block", mt: "10px", maxWidth: 520, color: "text.body" }}>{issue.summary}</Typography>
    </Box>
  </LinkBox>
);

const storyLinkSx = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  boxSizing: "border-box",
  minHeight: 44,
  py: "8px",
  lineHeight: 1.4,
  textDecoration: "none",
  "& svg": { flex: "0 0 auto", color: "link", transition: "transform .2s ease" },
  "&:hover span": { textDecoration: "underline", textUnderlineOffset: "4px" },
  "&:hover svg": { transform: "translateX(4px)" },
  [media.still]: { "& svg": { transition: "none" } },
};

// The newest newsletter issue beside the sign-up form. Title, picture, summary and
// the three stories all come from the issue itself.
function LatestIssue() {
  const [issue] = getNewsletterIssues();
  const stories = getIssueStories(issue, 3);
  const href = `/newsletter/${issue.id}`;
  return (
    <PageSection id="newsletter" aria-labelledby="newsletter-title" bottom={false}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0,1fr))",
          gap: CARD_PAD,
          p: CARD_PAD,
          borderRadius: CARD_RADIUS,
          backgroundColor: colors.mist,
          [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" },
        }}
      >
        <IssueCard issue={issue} href={href} />
        <Box sx={{ minWidth: 0, p: "clamp(20px, 2.5vw, 32px)", borderRadius: IMAGE_RADIUS, backgroundColor: colors.card }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <Clock />
            <Typography variant="h2" id="newsletter-title" sx={{ fontSize: "clamp(24px, 2.3vw, 28px)" }}>{newsletter.title}</Typography>
          </Box>
          <Typography sx={{ m: "16px 0 22px", color: "text.body" }}>{getNewsletter().description}</Typography>
          <SignupForm />
          {stories.length > 0 && (
            <Box sx={{ mt: "24px", pt: "20px", borderTop: `1px solid ${colors.line}` }}>
              <Typography component="h3" sx={{ mb: "4px", fontSize: 15, lineHeight: 1.4, fontWeight: 600 }}>{newsletter.latest}</Typography>
              <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, "& li + li": { borderTop: `1px solid ${colors.line}` } }}>
                {stories.map((story) => (
                  <li key={story}>
                    <LinkBox href={href} sx={storyLinkSx}>
                      <span>{story}</span>
                      <ArrowIcon />
                    </LinkBox>
                  </li>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </PageSection>
  );
}

export default LatestIssue;
