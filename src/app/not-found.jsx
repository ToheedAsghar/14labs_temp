import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import { cardGapSx } from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import { pageWidthSx } from "@/components/general/PageSection";
import { colors } from "@/theme/tokens";

export const metadata = { title: "Page not found" };

function NotFound() {
  return (
    <Box sx={cardGapSx}>
      <Box component="section" sx={{ backgroundColor: colors.mist }}>
        <HeaderSpace />
        <Box sx={{ ...pageWidthSx, py: "clamp(64px, 9vw, 120px)" }}>
          <Typography variant="h1">Page not found</Typography>
          <Typography variant="subtitle1" component="p" sx={{ mt: "18px", mb: "28px", maxWidth: 560, color: "text.body" }}>
            This page doesn’t exist or has moved. Check the address, or start again from the homepage.
          </Typography>
          <CtaButton href="/">Go to the homepage</CtaButton>
        </Box>
      </Box>
    </Box>
  );
}

export default NotFound;
