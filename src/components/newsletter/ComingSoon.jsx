import Link from "next/link";
import { Box, Chip, Typography } from "@mui/material";
import CallBand from "@/components/general/CallBand";
import PageSection from "@/components/general/PageSection";
import SplitHero from "@/components/general/SplitHero";
import { getGeneralCall, getNewsletter, getResearchAreas } from "@/services/dataService";

const newsletter = getNewsletter();

// Shown at /newsletter until the first issue is published. No signup form and
// no issue list: we collect no emails before we can send anything.
function ComingSoon() {
  return (
    <>
      <SplitHero title="Our newsletter is coming soon" image={{ img: newsletter.heroImg }}>
        <Typography sx={{ color: "text.body" }}>{newsletter.name}</Typography>
      </SplitHero>

      <PageSection>
        <Typography variant="subtitle1" component="p" sx={{ maxWidth: 760 }}>
          We are preparing the first issue. It will explain one recent paper from our team in plain language: what we asked, what we found and why it matters.
        </Typography>
        <Typography variant="h4" component="h2" sx={{ mt: "36px" }}>First issue: {newsletter.topic.toLowerCase()}</Typography>
        <Typography sx={{ mt: "6px", color: "text.body" }}>No date yet. Every issue will be checked by the paper’s authors before it goes out.</Typography>
        <Typography variant="h4" component="h2" sx={{ mt: "36px", mb: "14px" }}>Planned topics</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {getResearchAreas().map((area) => <Chip key={area.title} label={area.title} />)}
        </Box>
        <Box sx={{ mt: "36px", "& a": { fontWeight: 600, color: "link", textUnderlineOffset: "5px" } }}>
          <Link href="/research">Read our research papers</Link>
        </Box>
      </PageSection>

      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default ComingSoon;
