import Link from "next/link";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import Film from "@/components/general/Film";
import { pageWidthSx } from "@/components/general/PageSection";
import { getFilm, getPublication, getResearchArea } from "@/services/dataService";
import { colors, media } from "@/theme/tokens";

const COLUMN_GAP = "clamp(24px, 3vw, 48px)";

const findingsSx = {
  ...pageWidthSx,
  display: "grid",
  gridTemplateColumns: "minmax(0,.62fr) minmax(0,1fr) minmax(0,1fr)",
  gap: `0 ${COLUMN_GAP}`,
  pb: "26px",
  // Thin line across the full width.
  "&::before": { content: '""', gridColumn: "1 / -1", height: "1px", mb: "20px", backgroundColor: colors.field, opacity: 0.45 },
  "& a": { fontSize: 16, lineHeight: 1.45, color: colors.ink, textDecoration: "none" },
  "& a span": { fontWeight: 500 },
  "& a:hover span": { textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px" },
  "& a small": { display: "block", mt: "3px", fontSize: 14, color: colors.soft },
  [media.compact]: { gridTemplateColumns: "minmax(0,1fr)", gap: "14px 0", pt: "12px", "&::before": { mb: "6px" } },
  [media.tablet]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))", pt: "14px" },
};

// Two results from our papers, each linked to its paper.
function Findings({ title, items }) {
  return (
    <Box sx={findingsSx}>
      <Typography component="h2" sx={{ fontSize: 16, lineHeight: 1.45, fontWeight: 600, [media.tablet]: { gridColumn: "1 / -1", mb: 1 } }}>{title}</Typography>
      {items.map(({ paperId, text }) => {
        const paper = getPublication(paperId);
        return (
          <Link key={paperId} href={`/research/${paperId}`}>
            <span>{text}</span>
            <small>{getResearchArea(paper.topic).title}, published {paper.year}</small>
          </Link>
        );
      })}
    </Box>
  );
}

function AboutHero({ title, intro, findings }) {
  return (
    <Box component="section" sx={{ backgroundColor: colors.mist }}>
      <HeaderSpace />
      <Box
        sx={{
          ...pageWidthSx,
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1.18fr)",
          alignItems: "center",
          gap: `20px ${COLUMN_GAP}`,
          [media.compact]: { gridTemplateColumns: "minmax(0,1fr)", pt: "24px" },
          [media.tablet]: { gridTemplateColumns: "minmax(0,1fr) minmax(0,1.12fr)", pt: "6px" },
        }}
      >
        <div>
          <Typography variant="h1" sx={{ maxWidth: "12em", [media.tablet]: { fontSize: 30 } }}>{title}</Typography>
          <Typography variant="subtitle1" component="p" sx={{ mt: "22px", maxWidth: 560, color: "text.body", [media.tablet]: { fontSize: 17 } }}>{intro}</Typography>
        </div>
        <Film
          film={getFilm("seedlings")}
          priority
          pauseButton
          sizes="(min-width: 1440px) 720px, (min-width: 700px) 53vw, 100vw"
          sx={{ width: "100%", [media.compact]: { maxWidth: 620, mx: "auto" } }}
        />
      </Box>
      <Findings {...findings} />
    </Box>
  );
}

export default AboutHero;
