import { Box, Typography } from "@mui/material";
import SignupForm from "@/components/newsletter/SignupForm";
import { getNewsletter } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const { signup, description } = getNewsletter();

// Pale panel with the newsletter's pitch and the sign-up form in a white card.
// `stacked`: pitch above the form, for narrow columns.
function NewsletterSignup({ title = signup.title, text = description, stacked }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: stacked ? "minmax(0,1fr)" : "repeat(2, minmax(0,1fr))",
        gap: CARD_PAD,
        alignItems: "center",
        p: CARD_PAD,
        borderRadius: CARD_RADIUS,
        backgroundColor: colors.mist,
        [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" },
      }}
    >
      <Box>
        <Typography variant="h3" component="h2">{title}</Typography>
        <Typography sx={{ mt: "12px", maxWidth: 520, color: "text.body" }}>{text}</Typography>
      </Box>
      <Box sx={{ boxSizing: "border-box", minWidth: 0, p: "clamp(20px, 2.5vw, 32px)", borderRadius: IMAGE_RADIUS, backgroundColor: colors.card }}>
        <SignupForm />
      </Box>
    </Box>
  );
}

export default NewsletterSignup;
