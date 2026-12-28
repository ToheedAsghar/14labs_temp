import Image from "next/image";
import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import { titleHoverSx } from "@/components/home/linkCard";
import { getHome, getPublication, getPublications, getResearchArea } from "@/services/dataService";
import { colors, media } from "@/theme/tokens";

const { research } = getHome();

// The homepage's own words and crop, on top of the paper's data.
const papers = research.papers.map((item) => {
  const paper = getPublication(item.id);
  return {
    ...item,
    href: `/research/${item.id}`,
    img: item.img ?? paper.heroImg,
    alt: item.alt ?? paper.heroAlt,
    position: item.position ?? "50% 50%",
    field: getResearchArea(paper.topic).title,
    source: paper.status === "published" ? `${paper.venue}, ${paper.year}` : "Under review",
  };
});
const [lead, ...others] = papers;

const Photo = ({ paper, sizes, sx }) => (
  <Box component="span" sx={{ position: "relative", display: "block", overflow: "hidden", ...sx }}>
    <Image src={`/media/${paper.img}`} alt={paper.alt} fill sizes={sizes} style={{ objectFit: "cover", objectPosition: paper.position }} />
  </Box>
);

const Source = ({ paper }) => (
  <Typography component="span" sx={{ display: "block", fontSize: 15, lineHeight: 1.4, color: "text.soft" }}>
    <Box component="b" sx={{ display: "block", fontWeight: 600, color: "text.primary" }}>{paper.field}</Box>
    {paper.source}
  </Typography>
);

const LeadPaper = () => (
  <LinkBox href={lead.href} sx={{ ...titleHoverSx, display: "flex", flexDirection: "column", minWidth: 0 }}>
    <Photo paper={lead} sizes="(max-width: 860px) 94vw, (max-width: 1440px) 46vw, 650px" sx={{ flex: "1 1 340px", [media.medium]: { flex: "none", aspectRatio: "16 / 10" } }} />
    <Box component="span" sx={{ display: "block", pt: "22px" }}>
      <Typography variant="h3" sx={{ mb: "10px", textWrap: "balance" }}>{lead.title}</Typography>
      <Typography component="span" sx={{ display: "block", mb: "14px", maxWidth: 520, color: "text.body" }}>{lead.text}</Typography>
      <Source paper={lead} />
    </Box>
  </LinkBox>
);

const PaperRow = ({ paper }) => (
  <Box component="li" sx={{ borderTop: `1px solid ${colors.line}` }}>
    <LinkBox
      href={paper.href}
      sx={{
        ...titleHoverSx,
        display: "grid",
        gridTemplateColumns: "132px minmax(0,1fr)",
        gap: "22px",
        alignItems: "center",
        py: "18px",
        [media.small]: { gridTemplateColumns: "104px minmax(0,1fr)", gap: "16px" },
      }}
    >
      <Photo paper={paper} sizes="132px" sx={{ aspectRatio: "4 / 3" }} />
      <Box component="span" sx={{ display: "block", minWidth: 0 }}>
        <Typography component="h3" sx={{ mb: "8px", fontSize: 18, lineHeight: 1.3, letterSpacing: "-0.01em", fontWeight: 600, textWrap: "balance" }}>{paper.title}</Typography>
        <Source paper={paper} />
      </Box>
    </LinkBox>
  </Box>
);

// "Our research": five papers by their result, one large and four in a list.
function PaperHighlights() {
  return (
    <PageSection id="research" top={false}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px 40px", mb: "32px" }}>
        <div>
          <Typography variant="h2" sx={{ mb: "10px" }}>{research.title}</Typography>
          <Typography sx={{ maxWidth: 660, fontSize: 18, color: "text.body" }}>{research.text}</Typography>
        </div>
        <CtaButton href="/research" variant="alt" arrow={false}>See all {getPublications().length} papers</CtaButton>
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0,1fr))",
          gap: "0 clamp(28px, 4vw, 56px)",
          [media.medium]: { gridTemplateColumns: "minmax(0,1fr)", gap: "30px 0" },
        }}
      >
        <LeadPaper />
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderBottom: `1px solid ${colors.line}` }}>
          {others.map((paper) => <PaperRow key={paper.id} paper={paper} />)}
        </Box>
      </Box>
    </PageSection>
  );
}

export default PaperHighlights;
