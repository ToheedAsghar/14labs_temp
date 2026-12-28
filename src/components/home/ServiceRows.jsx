import { Box, Typography } from "@mui/material";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import { contactLink, getHome } from "@/services/dataService";
import { colors, media } from "@/theme/tokens";

const { services } = getHome();

const rowSx = {
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) minmax(0,1.35fr) 210px",
  gap: "8px clamp(24px, 3.4vw, 48px)",
  alignItems: "baseline",
  py: "22px",
  borderTop: `1px solid ${colors.line}`,
  [media.compact]: { gridTemplateColumns: "minmax(0,1fr) minmax(0,1.35fr)" },
  [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" },
};

// The padding makes the link easier to hit; the margin keeps the row's height.
const linkSx = {
  justifySelf: "end",
  py: "11px",
  my: "-11px",
  fontSize: 15,
  fontWeight: 600,
  color: "link",
  textUnderlineOffset: "5px",
  [media.compact]: { gridColumn: 2, justifySelf: "start" },
  [media.narrow]: { gridColumn: 1, my: "-3px" },
};

// "What we build and research": one row per service, each with a link.
function ServiceRows() {
  return (
    <PageSection id="services">
      <Typography variant="h2" sx={{ mb: "28px" }}>{services.title}</Typography>
      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderBottom: `1px solid ${colors.line}` }}>
        {services.items.map(({ title, text, link }) => (
          <Box key={title} component="li" sx={rowSx}>
            <Typography variant="h4" component="h3">{title}</Typography>
            <Typography sx={{ color: "text.body" }}>{text}</Typography>
            <LinkBox href={link.topic ? contactLink(link.topic) : link.href} sx={linkSx}>{link.label}</LinkBox>
          </Box>
        ))}
      </Box>
    </PageSection>
  );
}

export default ServiceRows;
