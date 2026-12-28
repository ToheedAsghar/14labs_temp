import { Box } from "@mui/material";
import { colors, PAGE_MAX_WIDTH, PAGE_X, SECTION_Y } from "@/theme/tokens";

export const pageWidthSx = { boxSizing: "border-box", maxWidth: PAGE_MAX_WIDTH, mx: "auto", px: PAGE_X };

const tones = {
  mist: { backgroundColor: colors.mist },
  navy: { backgroundColor: colors.navy, color: "common.white" },
};

// A full-width band whose content lines up with the header.
// `tone`: "mist" (pale) or "navy" (dark in both modes). `top` / `bottom` false
// removes that padding, for sections on the same background as their neighbour.
// `sx` styles the inner box, e.g. to make it a grid.
function PageSection({ id, tone, top = true, bottom = true, component = "section", sx, children, ...rest }) {
  return (
    <Box
      component={component}
      id={id}
      className={tone === "navy" ? "on-navy" : undefined}
      sx={tones[tone]}
      {...rest}
    >
      <Box sx={{ ...pageWidthSx, pt: top ? SECTION_Y : 0, pb: bottom ? SECTION_Y : 0, ...sx }}>{children}</Box>
    </Box>
  );
}

export default PageSection;
