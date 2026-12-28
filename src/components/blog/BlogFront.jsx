"use client";

import { useState } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";
import BlogMasthead from "@/components/blog/BlogMasthead";
import { cardGridSx, LeadStory, NewsCard, NewsList } from "@/components/blog/PostCards";
import PageSection from "@/components/general/PageSection";
import { colors, media, PILL_RADIUS } from "@/theme/tokens";

const filterSx = {
  minHeight: 44,
  px: "18px",
  border: `1.5px solid ${colors.field}`,
  borderRadius: PILL_RADIUS,
  font: "inherit",
  fontSize: 15,
  fontWeight: 600,
  "&[aria-pressed='true']": { borderColor: colors.button, backgroundColor: colors.button, color: "common.white" },
};

// /blog: category filter, the newest post beside a "Latest" column, then the
// older posts in a grid. `posts` are cards (see PostCards), each with its reading time
// in `minutes` and the `latest` list to show beside it.
function BlogFront({ title, text, posts }) {
  // "All" plus each category that has posts.
  const categories = ["All", ...new Set(posts.map((post) => post.kicker))];
  const [category, setCategory] = useState("All");
  const [lead, ...older] = category === "All" ? posts : posts.filter((post) => post.kicker === category);

  return (
    <>
      <BlogMasthead title={title} text={text} />
      <PageSection>
        <Box role="group" aria-label="Categories" sx={{ display: "flex", flexWrap: "wrap", gap: "8px", mb: "32px" }}>
          {categories.map((name) => (
            <ButtonBase key={name} disableRipple aria-pressed={name === category} onClick={() => setCategory(name)} sx={filterSx}>{name}</ButtonBase>
          ))}
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: "48px clamp(32px, 5vw, 72px)", alignItems: "start", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
          <LeadStory item={lead} stacked />
          <Box component="aside" aria-label="Latest from 14Labs">
            <Typography variant="h4" component="h2" sx={{ mb: "14px" }}>Latest from 14Labs</Typography>
            <NewsList items={lead.latest} />
          </Box>
        </Box>
      </PageSection>

      {older.length > 0 && (
        <PageSection top={false}>
          <Typography variant="h2" sx={{ mb: "28px" }}>More posts</Typography>
          <Box sx={cardGridSx}>{older.map((post) => <NewsCard key={post.href} item={{ ...post, minutes: undefined }} />)}</Box>
        </PageSection>
      )}
    </>
  );
}

export default BlogFront;
