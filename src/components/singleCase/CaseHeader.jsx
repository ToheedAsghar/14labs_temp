import { Box, Typography } from "@mui/material";
import ShareLinks from "@/components/blog/ShareLinks";
import CtaButton from "@/components/general/CtaButton";
import SplitHero from "@/components/general/SplitHero";

function CaseHeader({ data }) {
  const { title, subtitle, stats } = data.hero;
  const industry = stats.find((stat) => stat.label === "Industry")?.value;

  return (
    <SplitHero title={title} image={data.cover && { img: data.cover }}>
      <Typography variant="subtitle1" component="p" sx={{ color: "text.body" }}>{subtitle}</Typography>
      <Typography sx={{ mt: "10px", color: "text.soft" }}>{["Case study", industry].filter(Boolean).join(", ")}</Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", mt: "24px" }}>
        {data.pipeline && <CtaButton href="#architecture" arrow={false}>See the architecture</CtaButton>}
        <ShareLinks title={title} />
      </Box>
    </SplitHero>
  );
}

export default CaseHeader;
