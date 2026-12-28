import Link from "next/link";
import { Box, Chip, Typography } from "@mui/material";
import BlogMasthead from "@/components/blog/BlogMasthead";
import CallBand from "@/components/general/CallBand";
import PageSection from "@/components/general/PageSection";
import { getGeneralCall } from "@/services/dataService";
import { getBlog, hasNewsletter } from "@/services/newsService";

const blog = getBlog();

// Shown at /blog until the first post is published: what the blog will cover,
// and links to what visitors can read now.
function BlogComingSoon() {
  const readNow = [
    hasNewsletter() && { label: "Read the newsletter", href: "/newsletter" },
    { label: "See our case studies", href: "/#case-studies" },
    { label: "Read our research papers", href: "/research" },
  ].filter(Boolean);

  return (
    <>
      <BlogMasthead title="Our blog is coming soon" text={`${blog.description} The first posts are being written.`} />
      <PageSection>
        <Typography variant="h4" component="h2" sx={{ mb: "14px" }}>What you will find here</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {blog.plannedTopics.map((topic) => <Chip key={topic} label={topic} />)}
        </Box>
        <Typography variant="h4" component="h2" sx={{ mt: "36px", mb: "8px" }}>Read now</Typography>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, "& a": { display: "inline-block", py: "8px", fontWeight: 600, color: "link", textUnderlineOffset: "5px" } }}>
          {readNow.map((link) => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
        </Box>
      </PageSection>
      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default BlogComingSoon;
