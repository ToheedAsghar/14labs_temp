import { Box } from "@mui/material";
import { colors, PILL_RADIUS } from "@/theme/tokens";

// First stop for the keyboard on every page; only visible while focused.
const SkipLink = () => (
  <Box
    component="a"
    href="#main"
    sx={{
      position: "fixed",
      top: 14,
      left: 14,
      zIndex: 70,
      p: "15px 22px",
      borderRadius: PILL_RADIUS,
      backgroundColor: colors.card,
      color: "text.primary",
      fontSize: 15,
      lineHeight: 1.2,
      fontWeight: 600,
      "&:not(:focus)": { transform: "translateY(-100px)" },
    }}
  >
    Skip to content
  </Box>
);

export default SkipLink;
