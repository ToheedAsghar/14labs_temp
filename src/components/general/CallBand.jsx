import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import { pageWidthSx } from "@/components/general/PageSection";
import { getContactInfo } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors } from "@/theme/tokens";

const { email } = getContactInfo();

export const cardGapSx = { pb: "clamp(10px, 1.6vw, 20px)" };

export const EmailLink = ({ sx }) => (
  <Box component="a" href={`mailto:${email}`} sx={{ fontWeight: 600, textUnderlineOffset: "5px", color: "link", ...sx }}>{email}</Box>
);

// The pale "talk to us" card above the footer. `button` and `second` are
// { label, href }; without `second` our email address stands beside the button.
function CallBand({ title, text, button, second }) {
  return (
    <Box component="section" sx={{ ...pageWidthSx, ...cardGapSx }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px 48px",
          boxSizing: "border-box",
          p: `clamp(28px, 3vw, 40px) ${CARD_PAD}`,
          borderRadius: CARD_RADIUS,
          backgroundColor: colors.mist,
        }}
      >
        <Box sx={{ maxWidth: 560 }}>
          <Typography component="h2" sx={{ fontSize: "clamp(22px, 1.9vw, 24px)", lineHeight: 1.2, letterSpacing: "-0.02em", fontWeight: 600 }}>{title}</Typography>
          <Typography sx={{ mt: 1, color: "text.soft" }}>{text}</Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px" }}>
          <CtaButton href={button.href} variant="ink">{button.label}</CtaButton>
          {second ? <CtaButton href={second.href} variant="alt">{second.label}</CtaButton> : <EmailLink />}
        </Box>
      </Box>
    </Box>
  );
}

export default CallBand;
