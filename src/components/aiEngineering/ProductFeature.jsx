import { Box, Typography } from "@mui/material";
import ExampleSheet from "@/components/findSites/ExampleSheet";
import RequestSentence from "@/components/findSites/RequestSentence";
import CtaButton from "@/components/general/CtaButton";
import PageSection from "@/components/general/PageSection";
import { getCaseDetail, getFeaturedCase } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const COLUMNS = ["address", "building", "size", "deal"];

// Our own product, with a short version of its example request and reply.
function ProductFeature({ product }) {
  const card = getFeaturedCase();
  const { request, sample } = getCaseDetail(card.id);

  return (
    <PageSection top={false}>
      <Typography variant="h2" sx={{ mb: "28px" }}>{product.title}</Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.25fr) minmax(0,1fr)",
          gap: "clamp(24px, 3.6vw, 52px)",
          alignItems: "center",
          p: CARD_PAD,
          borderRadius: CARD_RADIUS,
          backgroundColor: colors.mist,
          [media.tablet]: { gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr)" },
          [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" },
        }}
      >
        <Box sx={{ boxSizing: "border-box", minWidth: 0, p: "clamp(16px, 1.8vw, 24px)", borderRadius: IMAGE_RADIUS, backgroundColor: "background.paper" }}>
          <Typography sx={{ mb: "18px", fontSize: "clamp(18px, 1.6vw, 20px)", lineHeight: 1.55, color: "text.primary" }}>
            <RequestSentence {...request.initial} />
          </Typography>
          <ExampleSheet sample={sample} request={request.initial} only={COLUMNS} />
        </Box>
        <Box sx={{ pr: "clamp(0px, 1.6vw, 24px)", pb: "8px" }}>
          <Typography variant="h3">{card.title}</Typography>
          <Typography sx={{ mt: "12px", mb: "24px", maxWidth: 460, color: "text.body" }}>{card.summary}</Typography>
          <Box sx={{ display: "flex" }}>
            <CtaButton href={`/case-studies/${card.id}`} variant="ink">{product.link}</CtaButton>
          </Box>
        </Box>
      </Box>
      <Box
        component="dl"
        sx={{ m: "28px 0 0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "24px clamp(24px, 3.4vw, 48px)", [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" } }}
      >
        {product.facts.map(({ title, text }) => (
          <div key={title}>
            <Typography component="dt" sx={{ fontWeight: 600, color: "text.primary" }}>{title}</Typography>
            <Typography component="dd" sx={{ m: "6px 0 0", color: "text.body" }}>{text}</Typography>
          </div>
        ))}
      </Box>
    </PageSection>
  );
}

export default ProductFeature;
