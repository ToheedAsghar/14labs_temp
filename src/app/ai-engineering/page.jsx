import { Box, Typography } from "@mui/material";
import BuildArt from "@/components/aiEngineering/BuildArt";
import EngineeringHero from "@/components/aiEngineering/EngineeringHero";
import ProcessSteps from "@/components/aiEngineering/ProcessSteps";
import ProductFeature from "@/components/aiEngineering/ProductFeature";
import CallBand from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import PageSection from "@/components/general/PageSection";
import { pageMetadata } from "@/lib/pageMetadata";
import { contactLink, getAiEngineering } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, media } from "@/theme/tokens";

const { meta, hero, build, product, process, research, call } = getAiEngineering();

export const metadata = {
  ...pageMetadata({ ...meta, path: "/ai-engineering" }),
  title: { absolute: meta.title }, // it already names 14Labs
};

const itemSx = {
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)",
  gap: "20px clamp(18px, 2vw, 28px)",
  alignItems: "center",
  p: CARD_PAD,
  borderRadius: CARD_RADIUS,
  backgroundColor: colors.mist,
  "@media (max-width:1100px)": { gridTemplateColumns: "minmax(0,1fr)" },
};

export default function AiEngineeringPage() {
  return (
    <>
      <EngineeringHero hero={hero} />

      <PageSection>
        <Typography variant="h2">{build.title}</Typography>
        <Typography sx={{ mt: "12px", mb: "32px", color: "text.primary" }}>{build.text}</Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px", [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
          {build.items.map(({ art, title, text }) => (
            <Box component="li" key={art} sx={itemSx}>
              <BuildArt art={art} />
              <div>
                <Typography variant="h4" component="h3">{title}</Typography>
                <Typography sx={{ mt: "8px", color: "text.body" }}>{text}</Typography>
              </div>
            </Box>
          ))}
        </Box>
      </PageSection>

      <ProductFeature product={product} />
      <ProcessSteps process={process} />

      <PageSection sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "18px clamp(28px, 4.4vw, 60px)", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        <Typography variant="h2">{research.title}</Typography>
        <div>
          <Typography sx={{ mb: "22px", fontSize: "clamp(18px, 1.6vw, 20px)", lineHeight: 1.45, color: "text.primary" }}>{research.text}</Typography>
          <Box sx={{ display: "flex" }}>
            <CtaButton href={research.link.href} variant="ink">{research.link.label}</CtaButton>
          </Box>
        </div>
      </PageSection>

      <CallBand title={call.title} text={call.text} button={{ label: hero.button.label, href: contactLink(hero.button.topic) }} />
    </>
  );
}
