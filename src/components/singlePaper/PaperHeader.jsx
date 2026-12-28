import Image from "next/image";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import { keepHyphenatedWords } from "@/lib/keepHyphenatedWords";
import CtaButton from "@/components/general/CtaButton";
import Film from "@/components/general/Film";
import { pageWidthSx } from "@/components/general/PageSection";
import { getFilm, getResearchArea } from "@/services/dataService";
import { colors, media, PAGE_X } from "@/theme/tokens";

// The plain title is the heading; the full formal title stands under it.
function PaperTitles({ paper, softColor }) {
  const state = paper.status === "published" ? `published ${paper.year}` : "under review";
  return (
    <div>
      <Typography sx={{ mb: "16px", color: softColor }}>{`${getResearchArea(paper.topic).title} paper, ${state}`}</Typography>
      <Typography variant="h1" sx={{ maxWidth: "15em", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.1, textWrap: "balance" }}>{paper.plainTitle}</Typography>
      <Typography sx={{ mt: "16px", maxWidth: "34em", color: softColor }}>{keepHyphenatedWords(paper.title)}</Typography>
    </div>
  );
}

const ViewPaper = ({ paper, onNavy }) =>
  paper.url ? (
    <Box sx={{ display: "flex" }}>
      <CtaButton href={paper.url} onNavy={onNavy}>View paper</CtaButton>
    </Box>
  ) : null;

// A film on the pale background, for a paper with `heroFilm`.
function FilmHeader({ paper }) {
  return (
    <Box component="header" sx={{ backgroundColor: colors.mist }}>
      <HeaderSpace />
      <Box
        sx={{
          ...pageWidthSx,
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,.9fr)",
          alignItems: "center",
          gap: "20px clamp(24px, 3vw, 48px)",
          pt: "26px",
          [media.tablet]: { gridTemplateColumns: "minmax(0,1.08fr) minmax(0,1fr)", pt: "16px" },
          [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <PaperTitles paper={paper} softColor="text.soft" />
          <ViewPaper paper={paper} />
        </Box>
        <Film
          film={getFilm(paper.heroFilm)}
          priority
          pauseButton
          sizes="(max-width:699px) 480px, 45vw"
          sx={{ width: "100%", mb: "-6px", [media.compact]: { maxWidth: 480, mx: "auto" } }}
        />
      </Box>
    </Box>
  );
}

// The paper's photo beside the titles, on navy in both modes.
function PhotoHeader({ paper }) {
  return (
    <Box component="header" className="on-navy" sx={{ backgroundColor: colors.navy, color: "common.white" }}>
      <HeaderSpace />
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "28px",
            p: `clamp(28px, 3.6vw, 48px) ${PAGE_X} clamp(36px, 4.4vw, 56px)`,
          }}
        >
          <PaperTitles paper={paper} softColor={colors.onNavy} />
          <ViewPaper paper={paper} onNavy />
        </Box>
        {/* Keeps the photo's shape between these heights, and fills the row. */}
        <Box sx={{ position: "relative", alignSelf: "stretch", width: "100%", aspectRatio: String(paper.heroRatio ?? 1.5), minHeight: 280, maxHeight: 520 }}>
          <Image
            src={`/media/${paper.heroImg}`}
            alt={paper.heroAlt}
            fill
            preload
            sizes="(max-width:699px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: paper.heroPosition }}
          />
        </Box>
      </Box>
    </Box>
  );
}

const PaperHeader = ({ paper }) => (paper.heroFilm ? <FilmHeader paper={paper} /> : <PhotoHeader paper={paper} />);

export default PaperHeader;
