import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import { pageWidthSx } from "@/components/general/PageSection";
import { colors } from "@/theme/tokens";

function BlogMasthead({ title, text }) {
  return (
    <Box component="header" sx={{ backgroundColor: colors.mist }}>
      <HeaderSpace />
      <Box sx={{ ...pageWidthSx, py: "clamp(36px, 4.4vw, 56px)" }}>
        <Typography variant="h1">{title}</Typography>
        <Typography variant="subtitle1" component="p" sx={{ mt: "18px", maxWidth: 560, color: "text.body" }}>{text}</Typography>
      </Box>
    </Box>
  );
}

export default BlogMasthead;
