import { Box, Typography } from "@mui/material";
import { cardGridSx, NewsCard } from "@/components/blog/PostCards";
import PageSection from "@/components/general/PageSection";

function MoreCaseStudies({ moreCases }) {
  return (
    <PageSection>
      <Typography variant="h2">View more case studies</Typography>
      <Typography sx={{ mt: "14px", mb: "28px", color: "text.body" }}>Other systems we have built, and how they work.</Typography>
      <Box sx={cardGridSx}>
        {moreCases.map(({ id, kind, title, img }) => <NewsCard key={id} item={{ kicker: kind, title, img, href: `/case-studies/${id}` }} />)}
      </Box>
    </PageSection>
  );
}

export default MoreCaseStudies;
