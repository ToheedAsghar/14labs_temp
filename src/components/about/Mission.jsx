import { Box, Typography } from "@mui/material";
import PageSection from "@/components/general/PageSection";
import { colors, media } from "@/theme/tokens";

const oneColumn = { [media.medium]: { gridTemplateColumns: "minmax(0,1fr)" } };

function Mission({ title, text, values }) {
  return (
    <PageSection sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.3fr)", gap: "28px clamp(28px, 4.4vw, 60px)", ...oneColumn }}>
      <div>
        <Typography variant="h2" sx={{ mb: "14px" }}>{title}</Typography>
        <Typography sx={{ maxWidth: "24em", fontSize: "clamp(20px, 1.9vw, 24px)", lineHeight: 1.32, letterSpacing: "-0.018em", fontWeight: 500 }}>{text}</Typography>
      </div>
      <Box component="dl" sx={{ m: 0, borderBottom: `1px solid ${colors.line}` }}>
        {values.map((value) => (
          <Box key={value.title} sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr)", gap: "4px 28px", py: "16px", borderTop: `1px solid ${colors.line}`, ...oneColumn }}>
            <Typography component="dt" sx={{ fontWeight: 600 }}>{value.title}</Typography>
            <Typography component="dd" sx={{ m: 0, color: "text.body" }}>{value.text}</Typography>
          </Box>
        ))}
      </Box>
    </PageSection>
  );
}

export default Mission;
