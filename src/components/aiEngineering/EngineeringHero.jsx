import { Box, Typography } from "@mui/material";
import DotScene from "@/components/aiEngineering/DotScene";
import HeaderSpace from "@/components/common/HeaderSpace";
import CtaButton from "@/components/general/CtaButton";
import { pageWidthSx } from "@/components/general/PageSection";
import { contactLink } from "@/services/dataService";
import { media } from "@/theme/tokens";

const EngineeringHero = ({ hero }) => (
  <Box component="section" className="on-navy" sx={{ position: "relative", overflow: "clip", backgroundColor: "brand.navy", color: "common.white" }}>
    <HeaderSpace />
    <Box
      sx={{
        ...pageWidthSx,
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,1.12fr)",
        alignItems: "center",
        gap: "20px clamp(24px, 3vw, 44px)",
        pt: "14px",
        pb: "28px",
        [media.tablet]: { gridTemplateColumns: "minmax(0,1fr) minmax(0,1.05fr)", pt: "8px" },
        [media.phone]: { gridTemplateColumns: "minmax(0,1fr)", pt: "32px" },
      }}
    >
      {/* Above the scene, which is wider than its column. */}
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography variant="h1" sx={{ maxWidth: "11em", color: "inherit" }}>{hero.title}</Typography>
        <Typography variant="subtitle1" component="p" sx={{ mt: "22px", mb: "28px", maxWidth: 540, color: "brand.onNavy" }}>{hero.text}</Typography>
        <Box sx={{ display: "flex" }}>
          <CtaButton href={contactLink(hero.button.topic)} onNavy>{hero.button.label}</CtaButton>
        </Box>
      </Box>
      <DotScene scene={hero.scene} />
    </Box>
  </Box>
);

export default EngineeringHero;
