import { Box, Typography } from "@mui/material";
import LinkBox from "@/components/general/LinkBox";
import PageSection from "@/components/general/PageSection";
import PaperRow, { paperListSx } from "@/components/research/PaperRow";

// Other papers at the end of a paper page. `papers`: { id, title, text, label }.
function MoreResearch({ papers, total }) {
  return (
    <PageSection top={false}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "8px 28px", mb: "22px" }}>
        <Typography variant="h2">More research</Typography>
        <LinkBox href="/research" sx={{ fontWeight: 600, textUnderlineOffset: "5px", textDecorationThickness: "2px" }}>{`All ${total} papers`}</LinkBox>
      </Box>
      <Box component="ul" sx={paperListSx}>
        {papers.map((paper) => <PaperRow key={paper.id} {...paper} />)}
      </Box>
    </PageSection>
  );
}

export default MoreResearch;
