import { Box, Typography } from "@mui/material";
import PageSection from "@/components/general/PageSection";
import { colors, media } from "@/theme/tokens";

const PHONE = "@media (max-width:620px)";

// Numbered steps joined by a line: across on laptops, two by two on tablets and
// down the left side on phones.
const listSx = {
  listStyle: "none",
  m: 0,
  p: 0,
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0,1fr))",
  "& li": { position: "relative", pr: "clamp(18px, 2.2vw, 32px)" },
  "& li:not(:last-child)::before": { content: '""', position: "absolute", left: 0, right: 0, top: 19, height: 2, backgroundColor: colors.navyLine },
  [media.compact]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))", rowGap: "36px", "& li:nth-of-type(2)::before": { display: "none" } },
  [PHONE]: {
    gridTemplateColumns: "minmax(0,1fr)",
    rowGap: 0,
    "& li": { minHeight: 60, p: "0 0 30px 62px" },
    "& li:last-child": { pb: 0 },
    "& li:not(:last-child)::before": { display: "block", left: 19, right: "auto", top: 0, bottom: 0, width: 2, height: "auto" },
  },
};

const numberSx = {
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 40,
  height: 40,
  mb: "22px",
  borderRadius: "50%",
  backgroundColor: "brand.navyHover",
  boxShadow: `0 0 0 10px ${colors.navy}`, // a gap in the line
  fontWeight: 600,
  "li:last-child > &": { backgroundColor: "brand.teal", color: "brand.navy" },
  [PHONE]: { position: "absolute", left: 0, top: "-7px", boxShadow: "none" },
};

const ProcessSteps = ({ process }) => (
  <PageSection tone="navy">
    <Typography variant="h2" sx={{ color: "inherit" }}>{process.title}</Typography>
    <Typography sx={{ mt: "12px", mb: "44px", color: "brand.onNavy" }}>{process.text}</Typography>
    <Box component="ol" sx={listSx}>
      {process.items.map(({ title, text }, i) => (
        <li key={title}>
          <Box component="span" aria-hidden="true" sx={numberSx}>{i + 1}</Box>
          <Typography variant="h4" component="h3" sx={{ color: "inherit" }}>{title}</Typography>
          <Typography sx={{ mt: "8px", color: "brand.onNavy" }}>{text}</Typography>
        </li>
      ))}
    </Box>
  </PageSection>
);

export default ProcessSteps;
