import Link from "next/link";
import { Box, Typography } from "@mui/material";
import PageSection from "@/components/general/PageSection";
import { Block } from "@/components/newsletter/IssueBlocks";
import SignupForm from "@/components/newsletter/SignupForm";
import { getPublication } from "@/services/dataService";
import { getAdjacentIssues } from "@/services/newsService";
import { articleGridSx, CARD_RADIUS, CARD_PAD, colors, FONT_SANS, media, NAV_SCROLL_MARGIN, readingSx } from "@/theme/tokens";

const headingSx = { mt: "52px", mb: "16px" };
const strongLinkSx = { "& a": { fontWeight: 600, textUnderlineOffset: "4px" } };

// Beside the article; it stays in view below the header, and above the article on smaller screens.
function Contents({ sections }) {
  return (
    <Box
      component="nav"
      aria-label="In this issue"
      sx={{
        gridColumn: 2,
        gridRow: 1,
        position: "sticky",
        top: NAV_SCROLL_MARGIN,
        maxHeight: `calc(100svh - ${NAV_SCROLL_MARGIN})`,
        overflowY: "auto",
        [media.compact]: { gridColumn: 1, gridRow: "auto", position: "static", maxHeight: "none" },
      }}
    >
      <Typography component="h2" sx={{ mb: "14px", fontSize: 20, letterSpacing: "-0.018em", fontWeight: 600 }}>In this issue</Typography>
      <Box
        component="ol"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          borderBottom: `1px solid ${colors.line}`,
          lineHeight: 1.4,
          "& li": { borderTop: `1px solid ${colors.line}` },
          "& a": { display: "block", py: "11px", textDecoration: "none", "&:hover": { textDecoration: "underline", textUnderlineOffset: "4px" }, "&:focus-visible": { outlineOffset: "-3px" } },
        }}
      >
        {sections.map(({ id, heading }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}
      </Box>
    </Box>
  );
}

function RelatedPapers({ papers }) {
  return (
    <>
      <Typography variant="h3" component="h2" sx={headingSx}>Related research</Typography>
      <Box component="ul" sx={{ m: 0, pl: "24px", fontFamily: FONT_SANS, fontSize: 16, lineHeight: 1.5, "& li": { mb: "12px" }, ...strongLinkSx }}>
        {papers.map((paper) => (
          <li key={paper.id}>
            <Link href={`/research/${paper.id}`}>{paper.title}</Link>
            {paper.status !== "published" && <Box component="span" sx={{ color: "text.soft" }}> (under review)</Box>}
          </li>
        ))}
      </Box>
    </>
  );
}

function Sources({ sources }) {
  return (
    <>
      <Typography variant="h3" component="h2" sx={headingSx}>Sources</Typography>
      <Box component="ol" sx={{ m: 0, pl: "24px", fontFamily: FONT_SANS, fontSize: 15, lineHeight: 1.5, color: "text.soft", "& li": { mb: "6px" } }}>
        {sources.map(({ href, label, note }) => (
          <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a>{note && `, ${note}`}</li>
        ))}
      </Box>
    </>
  );
}

function OtherIssue({ label, issue }) {
  return (
    <Box sx={{ mt: "36px", pt: "20px", borderTop: `1px solid ${colors.line}`, fontFamily: FONT_SANS, fontSize: 16, lineHeight: 1.5, ...strongLinkSx }}>
      <Box component="span" sx={{ display: "block", fontSize: 15, color: "text.soft" }}>{label}</Box>
      <Link href={`/newsletter/${issue.id}`}>{issue.title}</Link>
    </Box>
  );
}

function IssueArticle({ issue }) {
  const papers = (issue.relatedPapers ?? []).map(getPublication).filter(Boolean);
  const { newer, older } = getAdjacentIssues(issue.id);
  const titled = issue.sections.filter((section) => section.heading);
  const sections = issue.sections.map((section) => ({ ...section, id: section.heading && `s${titled.indexOf(section) + 1}` }));

  return (
    <PageSection
      component="div"
      sx={{ ...articleGridSx, pt: "64px" }}
    >
      <Contents sections={sections.filter((section) => section.id)} />

      <Box component="article" sx={{ ...readingSx, gridColumn: 1, gridRow: 1, minWidth: 0, [media.compact]: { gridRow: "auto" } }}>
        <Typography variant="h4" component="p" sx={{ mb: "36px", fontWeight: 400 }}>{issue.summary}</Typography>

        {issue.keyPoints?.length > 0 && (
          <Box
            sx={{ mb: "36px", p: `22px ${CARD_PAD}`, borderRadius: CARD_RADIUS, backgroundColor: colors.mist, fontFamily: FONT_SANS, fontSize: 17, lineHeight: 1.5, "& ul": { m: 0, pl: "20px" }, "& li": { py: "3px" } }}
          >
            <Typography component="h2" sx={{ mb: "8px", fontSize: 18, lineHeight: 1.4, fontWeight: 600 }}>In short</Typography>
            <ul>{issue.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          </Box>
        )}

        {sections.map(({ id, heading, blocks }) => (
          <section key={id ?? "start"} aria-labelledby={id}>
            {heading && <Typography id={id} variant="h3" component="h2" sx={headingSx}>{heading}</Typography>}
            {blocks.map((block, i) => <Block key={i} block={block} label={heading} />)}
          </section>
        ))}

        {papers.length > 0 && <RelatedPapers papers={papers} />}
        {issue.sources?.length > 0 && <Sources sources={issue.sources} />}

        <Box sx={{ mt: "56px", p: "clamp(24px, 3vw, 36px)", backgroundColor: colors.mist, fontFamily: FONT_SANS, fontSize: 16, lineHeight: 1.5 }}>
          <Typography variant="h3" component="h2" sx={{ mb: "18px" }}>Get the next issue by email</Typography>
          <Box sx={{ maxWidth: 520 }}><SignupForm /></Box>
        </Box>

        {older && <OtherIssue label="Previous issue" issue={older} />}
        {newer && <OtherIssue label="Next issue" issue={newer} />}
      </Box>
    </PageSection>
  );
}

export default IssueArticle;
