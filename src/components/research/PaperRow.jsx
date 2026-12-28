import { Box, Typography } from "@mui/material";
import LinkBox from "@/components/general/LinkBox";
import { colors, media } from "@/theme/tokens";

export const paperListSx = { listStyle: "none", m: 0, p: 0, borderBottom: `1px solid ${colors.line}` };

// One paper in a list: its plain title, a line about it, optionally who wrote it,
// and a short label on the right (status or field). Use inside a list with `paperListSx`.
function PaperRow({ id, title, text, byline, label }) {
  // With authors the row needs more width before the label can stand beside it.
  const oneColumn = byline === undefined ? media.narrow : media.medium;
  return (
    <Box component="li" sx={{ borderTop: `1px solid ${colors.line}` }}>
      <LinkBox
        href={`/research/${id}`}
        sx={{
          display: "grid",
          gridTemplateColumns: `minmax(0,1fr) ${byline === undefined ? 130 : 110}px`,
          gap: "6px 28px",
          alignItems: "baseline",
          py: "18px",
          color: "text.primary",
          textDecoration: "none",
          "&:hover h3": { textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "5px" },
          [oneColumn]: { gridTemplateColumns: "minmax(0,1fr)" },
        }}
      >
        <div>
          <Typography variant="h4" component="h3" sx={{ mb: "4px" }}>{title}</Typography>
          <Typography component="span" sx={{ display: "block", color: "text.body" }}>{text}</Typography>
          {byline && <Typography component="span" variant="body2" sx={{ display: "block", mt: "6px", color: "text.soft" }}>{byline}</Typography>}
        </div>
        <Typography component="span" variant="body2" sx={{ color: "text.soft", textAlign: "right", [oneColumn]: { textAlign: "left" } }}>{label}</Typography>
      </LinkBox>
    </Box>
  );
}

export default PaperRow;
