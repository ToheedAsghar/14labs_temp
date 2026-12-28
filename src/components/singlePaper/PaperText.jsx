import { Fragment } from "react";
import { Box, Typography } from "@mui/material";
import Citation from "@/components/singlePaper/Citation";
import { formatCitation, isTeamAuthor } from "@/services/dataService";
import { colors, readingSx } from "@/theme/tokens";

const rule = `1px solid ${colors.line}`;
const listSx = { ...readingSx, listStyle: "none", m: 0, p: 0 };

const Heading = ({ sx, children }) => <Typography variant="h3" component="h2" sx={{ mb: "16px", ...sx }}>{children}</Typography>;
const Reading = ({ children }) => <Typography sx={{ ...readingSx, "& + &": { mt: "20px" } }}>{children}</Typography>;

function Authors({ names }) {
  return (
    <Typography sx={{ mb: "40px", color: "text.soft" }}>
      {names.map((name, i) => (
        <Fragment key={name}>
          {i > 0 && ", "}
          {isTeamAuthor(name) ? <Box component="b" sx={{ fontWeight: 600, color: "text.primary" }}>{name}</Box> : name}
        </Fragment>
      ))}
    </Typography>
  );
}

function PublishedText({ paper }) {
  return (
    <>
      <Heading>Key findings</Heading>
      <Box component="ul" sx={{ ...listSx, borderTop: `3px solid ${colors.gold}`, "& li": { py: "16px" }, "& li + li": { borderTop: rule } }}>
        {paper.findings.map((finding) => <li key={finding}>{finding}</li>)}
      </Box>
      <Heading sx={{ mt: "48px" }}>Overview</Heading>
      {paper.overview.map((paragraph) => <Reading key={paragraph}>{paragraph}</Reading>)}
      {paper.limitations && (
        <>
          <Heading sx={{ mt: "48px" }}>Limitations</Heading>
          <Box component="ul" sx={{ ...listSx, borderTop: rule, "& li": { py: "14px", borderBottom: rule } }}>
            {paper.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
          </Box>
        </>
      )}
      <Typography sx={{ mt: "22px", fontSize: 15, color: "text.soft" }}>
        This is our summary of the paper. The full text, with its abstract, figures and data, is on the publisher’s site.
      </Typography>
      <Heading sx={{ mt: "52px" }}>Cite this paper</Heading>
      <Citation text={formatCitation(paper)} />
    </>
  );
}

// No abstract is public yet: the question, the method and where the paper stands.
function ReviewText({ paper }) {
  const sections = [
    ["Question", paper.question],
    ["Method", paper.method],
    ["Status", "Under review. We’ll add the findings, limitations and a link once it is published."],
  ];
  return sections.map(([title, text], i) => (
    <Fragment key={title}>
      <Heading sx={{ mb: "12px", mt: i ? "36px" : 0 }}>{title}</Heading>
      <Reading>{text}</Reading>
    </Fragment>
  ));
}

function PaperText({ paper }) {
  return (
    <article>
      {paper.authors.length > 0 && <Authors names={paper.authors} />}
      {paper.status === "published" ? <PublishedText paper={paper} /> : <ReviewText paper={paper} />}
    </article>
  );
}

export default PaperText;
