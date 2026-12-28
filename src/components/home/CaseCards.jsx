import Image from "next/image";
import { Box, Typography } from "@mui/material";
import RequestSentence from "@/components/findSites/RequestSentence";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import { titleHoverSx } from "@/components/home/linkCard";
import { getCaseDetail, getCaseStudies, getHome } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const { cases } = getHome();
const { findSites, admission } = cases;
const [findSitesCase, admissionCase] = getCaseStudies();
const { hero, request } = getCaseDetail(findSitesCase.id);

const PICTURE_HEIGHT = `calc(300px - 2 * ${CARD_PAD})`;

const cardSx = {
  ...titleHoverSx,
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: CARD_PAD,
  p: `${CARD_PAD} ${CARD_PAD} 32px`,
  borderRadius: CARD_RADIUS,
};

const CardText = ({ title, text, color }) => (
  <Box component="span" sx={{ display: "block" }}>
    <Typography variant="h4" component="h3" sx={{ mb: "8px" }}>{title}</Typography>
    <Typography component="span" sx={{ display: "block", maxWidth: 460, color }}>{text}</Typography>
  </Box>
);

// The example request of Find Sites, set as the email a customer would write.
const ExampleEmail = () => (
  <Box
    component="span"
    sx={{
      display: "block",
      boxSizing: "border-box",
      minHeight: PICTURE_HEIGHT,
      p: "22px 26px 26px",
      borderRadius: IMAGE_RADIUS,
      backgroundColor: colors.card,
      color: "text.primary",
      [media.compact]: { minHeight: 0 },
    }}
  >
    <Box component="span" sx={{ display: "block", pb: "12px", borderBottom: `1px solid ${colors.line}`, fontSize: 15, color: "text.soft" }}>
      Subject <Box component="b" sx={{ fontWeight: 600, color: "text.primary" }}>{request.subject}</Box>
    </Box>
    <Box
      component="span"
      sx={{ display: "block", mt: "16px", fontSize: "clamp(20px, 2.35vw, 32px)", lineHeight: 1.5, letterSpacing: "-0.02em", [media.compact]: { fontSize: "clamp(18px, 2.6vw, 22px)" } }}
    >
      <RequestSentence {...findSites.example} />
    </Box>
  </Box>
);

function CaseCards() {
  return (
    <PageSection id="case-studies" top={false}>
      <Typography variant="h2" sx={{ mb: "28px" }}>{cases.title}</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px", [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        <LinkBox href={`/case-studies/${findSitesCase.id}`} sx={{ ...cardSx, backgroundColor: colors.mist }}>
          <ExampleEmail />
          <CardText title={findSitesCase.title} text={hero.intro} color="text.body" />
        </LinkBox>
        <LinkBox
          href={`/case-studies/${admissionCase.id}`}
          sx={{ ...cardSx, backgroundColor: "brand.navy", "&, &:hover": { color: "common.white" } }}
        >
          <Box component="span" sx={{ position: "relative", display: "block", height: PICTURE_HEIGHT, borderRadius: IMAGE_RADIUS, overflow: "hidden" }}>
            <Image
              src={`/media/${admission.img}`}
              alt={admission.alt}
              fill
              sizes="(max-width: 699px) 700px, (max-width: 1440px) 48vw, 650px"
              style={{ objectFit: "cover", objectPosition: admission.position }}
            />
          </Box>
          <CardText title={admissionCase.title} text={admissionCase.summary} color="brand.onNavy" />
        </LinkBox>
      </Box>
    </PageSection>
  );
}

export default CaseCards;
