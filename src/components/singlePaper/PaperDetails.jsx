import { Box, Typography } from "@mui/material";
import { formatPublishedDate } from "@/services/dataService";
import { colors } from "@/theme/tokens";

// Topics are stored as labels ("Air quality forecasting"). In a sentence-like
// list only the first keeps its capital, except names and abbreviations.
const NAMES = ["Lahore", "Sustainable Development Goals"];
const inList = (topic, i) => (i === 0 || NAMES.includes(topic) || !/^[A-Z][a-z]+([ -]|$)/.test(topic) ? topic : topic[0].toLowerCase() + topic.slice(1));

const DoiLink = ({ doi }) => (
  <Box component="a" href={`https://doi.org/${doi}`} sx={{ color: "link", textUnderlineOffset: "4px", overflowWrap: "anywhere" }}>{doi}</Box>
);

function publishedRows(paper) {
  const volume = paper.issue ? `${paper.volume}, issue ${paper.issue}` : paper.volume;
  const place = paper.pages.includes("–")
    ? [["Volume and pages", `${volume}, pages ${paper.pages}`]]
    : [["Volume", volume], ["Article number", paper.pages]];
  return [["Journal", paper.venue], ["Published", formatPublishedDate(paper.published)], ...place, ["DOI", <DoiLink key="doi" doi={paper.doi} />]];
}

const reviewRows = (paper) => [["Status", "Under review"], ...(paper.venue ? [["Submitted to", paper.venue]] : [])];

function PaperDetails({ paper }) {
  const rows = [...(paper.status === "published" ? publishedRows(paper) : reviewRows(paper)), ["Topics", paper.topics.map(inList).join(", ")]];
  return (
    <aside>
      <Typography component="h2" sx={{ mb: "14px", fontSize: 20, letterSpacing: "-0.018em", fontWeight: 600 }}>Details</Typography>
      <Box component="dl" sx={{ m: 0, borderBottom: `1px solid ${colors.line}` }}>
        {rows.map(([label, value]) => (
          <Box key={label} sx={{ py: "13px", borderTop: `1px solid ${colors.line}` }}>
            <Typography component="dt" sx={{ fontSize: 15, lineHeight: 1.5, color: "text.soft" }}>{label}</Typography>
            <Typography component="dd" sx={{ m: "2px 0 0" }}>{value}</Typography>
          </Box>
        ))}
      </Box>
    </aside>
  );
}

export default PaperDetails;
