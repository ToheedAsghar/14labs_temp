import Link from "next/link";
import { Box, Typography } from "@mui/material";
import PageSection from "@/components/general/PageSection";
import { colors, media } from "@/theme/tokens";

const rowSx = {
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) minmax(0,1.9fr) 130px",
  gap: "6px clamp(24px, 3.4vw, 48px)",
  alignItems: "baseline",
  py: "20px",
  borderTop: `1px solid ${colors.line}`,
  "& a": { justifySelf: "end", fontSize: 15, fontWeight: 600, color: colors.link, textUnderlineOffset: "5px" },
  [media.medium]: { gridTemplateColumns: "minmax(0,1fr)", "& a": { justifySelf: "start", py: "8px" } },
};

// "Problems we work on": one row per question, linked to the paper that studies it.
function ProblemList({ title, link, items }) {
  return (
    <PageSection>
      <Typography variant="h2" sx={{ mb: "28px" }}>{title}</Typography>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderBottom: `1px solid ${colors.line}` }}>
        {items.map((item) => (
          <Box component="li" key={item.paperId} sx={rowSx}>
            <Typography variant="h4" component="h3">{item.title}</Typography>
            <Typography sx={{ color: "text.body" }}>{item.text}</Typography>
            <Link href={`/research/${item.paperId}`} aria-label={`${link}: ${item.title}`}>{link}</Link>
          </Box>
        ))}
      </Box>
    </PageSection>
  );
}

export default ProblemList;
