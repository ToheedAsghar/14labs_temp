import { Box, Typography } from "@mui/material";
import { EmailLink } from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import PageSection from "@/components/general/PageSection";
import { contactLink, getHome } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, media } from "@/theme/tokens";

const { collaborate } = getHome();

// Two ways to work with us; each button opens Contact with its topic chosen.
function Collaborate() {
  return (
    <PageSection id="collaborate" sx={{ pb: "clamp(40px, 4.4vw, 56px)" }}>
      <Typography variant="h2" sx={{ mb: "24px", maxWidth: "26em" }}>{collaborate.title}</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px", [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        {collaborate.items.map((item) => (
          <Box
            key={item.title}
            sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", p: `32px ${CARD_PAD}`, borderRadius: CARD_RADIUS, backgroundColor: colors.mist }}
          >
            <Typography variant="h3">{item.title}</Typography>
            <Typography sx={{ m: "10px 0 20px", maxWidth: 460, color: "text.soft" }}>{item.text}</Typography>
            <CtaButton href={contactLink(item.topic)} variant="ink">{item.button}</CtaButton>
          </Box>
        ))}
      </Box>
      <Typography sx={{ mt: "24px", color: "text.soft" }}>{collaborate.unsure} <EmailLink /></Typography>
    </PageSection>
  );
}

export default Collaborate;
