import { Box, Chip, Typography } from "@mui/material";
import PageSection from "@/components/general/PageSection";
import { Block } from "@/components/newsletter/IssueBlocks";
import { articleGridSx, colors, media } from "@/theme/tokens";

const Heading = ({ children }) => <Typography variant="h3" component="h2" sx={{ mb: "14px", "section + section > &": { mt: "44px" } }}>{children}</Typography>;

// { title, desc } pairs as list items with the title in bold.
const toItems = (list) => list.map(({ title, desc }) => (title ? `**${title}:** ${desc}` : desc));

function Details({ rows }) {
  return (
    <Box component="aside" aria-label="Project" sx={{ gridColumn: 2, gridRow: 1, [media.compact]: { gridColumn: 1, gridRow: "auto" } }}>
      <Typography variant="h4" component="h2" sx={{ mb: "14px" }}>Project</Typography>
      <Box component="dl" sx={{ m: 0, borderBottom: `1px solid ${colors.line}` }}>
        {rows.map(({ label, value }) => (
          <Box key={label} sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "16px", py: "13px", borderTop: `1px solid ${colors.line}` }}>
            <Typography component="dt" sx={{ color: "text.soft" }}>{label}</Typography>
            <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>{value}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// One large figure per result, with its label and detail beneath.
function Results({ items }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, minmax(0,1fr))`, gap: "24px 32px", [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
      {items.map(({ value, label, desc }) => (
        <div key={label}>
          <Typography sx={{ fontSize: 40, lineHeight: 1.1, letterSpacing: "-0.03em", fontWeight: 600 }}>{value}</Typography>
          <Typography sx={{ mt: "8px", fontWeight: 600 }}>{label}</Typography>
          <Typography sx={{ mt: "2px", fontSize: 15, color: "text.soft" }}>{desc}</Typography>
        </div>
      ))}
    </Box>
  );
}

// Built from the case study's entry in `caseDetails`.
function CaseArticle({ data }) {
  const { hero, challenges, approach, key_features: features, techStack, results } = data;
  const tech = techStack?.stacks.flatMap((stack) => stack.values.map(({ name }) => name)) ?? [];

  return (
    <PageSection component="div" sx={articleGridSx}>
      <Details rows={hero.stats} />
      <Box component="article" sx={{ gridColumn: 1, gridRow: 1, minWidth: 0, fontSize: 18, lineHeight: 1.6, [media.compact]: { gridRow: "auto" } }}>
        {challenges && (
          <section>
            <Heading>The challenge</Heading>
            {challenges.text && <Block block={challenges.text} />}
            <Block block={{ type: "list", items: toItems(challenges.items) }} />
          </section>
        )}
        {approach && (
          <section>
            <Heading>Our approach</Heading>
            {approach.text && <Block block={approach.text} />}
            <Block block={{ type: "list", variant: "steps", items: toItems(approach.steps) }} />
          </section>
        )}
        {results?.items?.length > 0 && (
          <section>
            <Heading>Results</Heading>
            {results.text && <Block block={results.text} />}
            <Results items={results.items} />
          </section>
        )}
        {features?.list?.length > 0 && (
          <section>
            <Heading>Key features</Heading>
            <Block block={{ type: "list", items: toItems(features.list) }} />
          </section>
        )}
        {tech.length > 0 && (
          <section>
            <Heading>Technology</Heading>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>{tech.map((name) => <Chip key={name} label={name} />)}</Box>
          </section>
        )}
      </Box>
    </PageSection>
  );
}

export default CaseArticle;
