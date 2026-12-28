import { Box, Typography } from "@mui/material";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import { colors, media } from "@/theme/tokens";

const oneColumn = { [media.medium]: { gridTemplateColumns: "minmax(0,1fr)" } };

// "How we test models": three studies that compare models, with what was compared.
function ModelTests({ title, text, items }) {
  return (
    <PageSection top={false}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "minmax(0,4fr) minmax(0,8fr)",
          gap: "20px clamp(28px, 4.4vw, 60px)",
          pt: "36px",
          borderTop: `1px solid ${colors.line}`,
          ...oneColumn,
        }}
      >
        <div>
          <Typography variant="h2">{title}</Typography>
          <Typography sx={{ mt: "12px", color: "text.body" }}>{text}</Typography>
        </div>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, "& li + li": { borderTop: `1px solid ${colors.line}` } }}>
          {items.map((item) => (
            <Box key={item.paperId} component="li" sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.3fr)", gap: "4px 28px", py: "12px", ...oneColumn }}>
              <span>
                <LinkBox href={`/research/${item.paperId}`} sx={{ fontWeight: 600, color: "link", textUnderlineOffset: "5px" }}>{item.label}</LinkBox>
              </span>
              <Typography component="span" sx={{ color: "text.body" }}>{item.text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </PageSection>
  );
}

export default ModelTests;
