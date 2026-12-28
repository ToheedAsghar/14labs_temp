import { Box, Typography } from "@mui/material";
import FlowDiagram from "@/components/findSites/FlowDiagram";
import RequestExplorer from "@/components/findSites/RequestExplorer";
import { cardGapSx, EmailLink } from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import ShareButton from "@/components/general/ShareButton";
import { contactLink } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, media } from "@/theme/tokens";

const oneColumn = { gridTemplateColumns: "minmax(0,1fr)" };

const Point = ({ title, children }) => (
  <div>
    <Typography variant="h4" component="dt">{title}</Typography>
    <Typography component="dd" sx={{ m: "8px 0 0", color: "text.body" }}>{children}</Typography>
  </div>
);

function Closing({ closing, nextCase, title }) {
  return (
    <PageSection top={false} bottom={false} sx={cardGapSx}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px 48px", p: `clamp(28px, 3vw, 40px) ${CARD_PAD}`, borderRadius: CARD_RADIUS, backgroundColor: colors.mist }}>
        <Box sx={{ flex: "1 1 520px", [media.small]: { flexBasis: "100%" } }}>
          <Typography variant="h2">{closing.title}</Typography>
          <Typography sx={{ mt: "12px", maxWidth: 640, color: "text.body" }}>{closing.text}</Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px" }}>
          <CtaButton href={contactLink("project")} variant="ink">{closing.button}</CtaButton>
          <EmailLink sx={{ color: "text.primary" }} />
        </Box>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 28px", pt: "26px", pb: "20px", fontSize: 18, lineHeight: 1.5, color: "text.primary" }}>
        <span>
          {nextCase.label}{" "}
          <LinkBox href={`/case-studies/${nextCase.id}`} sx={{ fontWeight: 600, textUnderlineOffset: "5px" }}>{nextCase.title}</LinkBox>
        </span>
        <ShareButton title={title} />
      </Box>
    </PageSection>
  );
}

// The page of our own product, Find Sites. Its words are in src/data/findSites.js.
function ProductArticle({ data }) {
  const { hero, request, sample, problem, covers, architecture, closing, nextCase } = data;
  return (
    <>
      <RequestExplorer hero={hero} request={request} sample={sample} />

      <PageSection
        bottom={false}
        sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.6fr)", gap: "14px clamp(28px, 4.4vw, 60px)", alignItems: "start", [media.narrow]: oneColumn }}
      >
        <Typography variant="h2">{problem.title}</Typography>
        <Typography sx={{ fontSize: 18, color: "text.body" }}>{problem.text}</Typography>
      </PageSection>

      <PageSection bottom={false}>
        <Typography variant="h2" sx={{ mb: "28px" }}>{covers.title}</Typography>
        <Box component="dl" sx={{ m: 0, display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "28px clamp(28px, 4.4vw, 60px)", [media.compact]: oneColumn }}>
          {covers.items.map(({ title, text }) => <Point key={title} title={title}>{text}</Point>)}
          <Point title={covers.noReply.title}>
            {covers.noReply.text} <EmailLink sx={{ color: "text.primary", textUnderlineOffset: "4px" }} />.
          </Point>
        </Box>
      </PageSection>

      <FlowDiagram architecture={architecture} />
      <Closing closing={closing} nextCase={nextCase} title={hero.title} />
    </>
  );
}

export default ProductArticle;
