import Image from "next/image";
import Link from "next/link";
import { Box, Chip, Typography } from "@mui/material";
import { cardGridSx, NewsCard, NewsList } from "@/components/blog/PostCards";
import ShareLinks from "@/components/blog/ShareLinks";
import HeaderSpace from "@/components/common/HeaderSpace";
import PageSection, { pageWidthSx } from "@/components/general/PageSection";
import { Block, InlineText } from "@/components/newsletter/IssueBlocks";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";
import { formatPublishedDate, getNewsletter } from "@/services/dataService";
import { getBlog, getNewsLinks, getReadingMinutes, hasNewsletter } from "@/services/newsService";
import { CARD_RADIUS, colors, media, NAV_SCROLL_MARGIN } from "@/theme/tokens";

const blog = getBlog();
const newsletter = getNewsletter();

function PostHeader({ post }) {
  return (
    <Box component="header" sx={{ backgroundColor: colors.mist }}>
      <HeaderSpace />
      <Box sx={{ ...pageWidthSx, py: "clamp(36px, 4.4vw, 56px)" }}>
        <Typography sx={{ mb: "14px", fontSize: 15, color: "text.soft", "& a": { color: "inherit", textUnderlineOffset: "4px" } }}>
          <Link href="/blog">{blog.name}</Link>, {post.category.toLowerCase()}
        </Typography>
        <Typography variant="h1" sx={{ maxWidth: "22em", textWrap: "pretty" }}>{post.title}</Typography>
        <Typography variant="subtitle1" component="p" sx={{ mt: "18px", maxWidth: 760, color: "text.body" }}>{post.summary}</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px", mt: "28px" }}>
          <Typography sx={{ color: "text.body" }}>
            {post.byline && <>By <Box component="span" sx={{ fontWeight: 600, color: "text.primary" }}>{post.byline}</Box>, </>}
            {formatPublishedDate(post.date)}. {getReadingMinutes(post)} minute read.
          </Typography>
          <ShareLinks title={post.title} />
        </Box>
      </Box>
    </Box>
  );
}

// `ratio` shows the whole photo instead of a wide crop.
function PostCover({ cover }) {
  return (
    <Box component="figure" sx={{ m: "0 0 clamp(36px, 4.4vw, 56px)", ...(cover.ratio && { maxWidth: 960 }) }}>
      <Box sx={{ position: "relative", aspectRatio: cover.ratio ?? "2 / 1", borderRadius: CARD_RADIUS, overflow: "hidden", [media.phone]: { aspectRatio: "4 / 3" } }}>
        <Image src={`/media/${cover.img}`} alt={cover.alt} fill preload sizes="(min-width: 1440px) 1352px, 96vw" style={{ objectFit: "cover", objectPosition: cover.position ?? "center" }} />
      </Box>
      {cover.caption && (
        <Typography component="figcaption" sx={{ mt: "12px", fontSize: 15, lineHeight: 1.45, color: "text.soft" }}><InlineText text={cover.caption} /></Typography>
      )}
    </Box>
  );
}

// Post page: title and byline, wide photo, then the story beside a "Latest"
// column, and "More from News" at the bottom.
function BlogArticle({ post }) {
  const { latest, more } = getNewsLinks(post.id);

  return (
    <>
      <article>
        <PostHeader post={post} />
        <PageSection component="div">
          {post.cover && <PostCover cover={post.cover} />}
          <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0,760px) 360px", justifyContent: "space-between", gap: "48px clamp(32px, 5vw, 72px)", alignItems: "start", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
            <Box sx={{ minWidth: 0, fontSize: 18, lineHeight: 1.6 }}>
              {post.sections.map((section, i) => (
                <section key={section.heading ?? i}>
                  {section.heading && <Typography variant="h3" component="h2" sx={{ mt: i ? "44px" : 0, mb: "14px" }}>{section.heading}</Typography>}
                  {section.blocks.map((block, j) => <Block key={j} block={block} label={section.heading} />)}
                </section>
              ))}
              <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", mt: "44px", pt: "20px", borderTop: `1px solid ${colors.line}` }}>
                {post.topics?.length > 0 && (
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                    <Typography component="h2" sx={{ mr: "4px", fontSize: 16, fontWeight: 600 }}>Topics</Typography>
                    {post.topics.map((topic) => <Chip key={topic} label={topic} />)}
                  </Box>
                )}
                <ShareLinks title={post.title} />
              </Box>
            </Box>

            <Box
              component="aside"
              aria-label="Latest from 14Labs"
              sx={{
                position: "sticky",
                top: NAV_SCROLL_MARGIN,
                display: "grid",
                gap: "32px",
                // Narrow column: no arrow in the sign-up button, so the address has room.
                "& form .MuiButtonBase-root": { px: "12px", "& svg": { display: "none" } },
                "& form input[type='email']": { pl: "10px", pr: 0, "&::placeholder": { fontSize: 13 } },
                [media.compact]: { position: "static" },
              }}
            >
              <div>
                <Typography variant="h4" component="h2" sx={{ mb: "14px" }}>Latest from 14Labs</Typography>
                <NewsList items={latest} />
              </div>
              {hasNewsletter() && <NewsletterSignup stacked title={`Get ${newsletter.name} in your inbox`} />}
            </Box>
          </Box>
        </PageSection>
      </article>

      {more.length > 0 && (
        <PageSection top={false}>
          <Typography variant="h2" sx={{ mb: "28px" }}>More from News</Typography>
          <Box sx={cardGridSx}>{more.map((item) => <NewsCard key={item.href} item={item} />)}</Box>
        </PageSection>
      )}
    </>
  );
}

export default BlogArticle;
