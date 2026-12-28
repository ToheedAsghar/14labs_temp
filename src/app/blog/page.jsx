import BlogComingSoon from "@/components/blog/BlogComingSoon";
import BlogFront from "@/components/blog/BlogFront";
import CallBand from "@/components/general/CallBand";
import { pageMetadata } from "@/lib/pageMetadata";
import { getGeneralCall } from "@/services/dataService";
import { getBlog, getBlogPosts, getNewsLinks, getReadingMinutes, hasBlog } from "@/services/newsService";

const blog = getBlog();

// Not indexed while there are no posts, so search engines don't list an empty blog.
export const metadata = {
  ...pageMetadata({ title: blog.name, description: blog.description, path: "/blog" }),
  ...(!hasBlog() && { robots: { index: false, follow: true } }),
};

// Only what the cards show goes to the browser.
const posts = getBlogPosts().map((post) => ({
  kicker: post.category,
  title: post.title,
  date: post.date,
  summary: post.summary,
  img: post.cover?.img,
  position: post.cover?.position,
  href: `/blog/${post.id}`,
  minutes: getReadingMinutes(post),
  latest: getNewsLinks(post.id).latest,
}));

function BlogPage() {
  if (!hasBlog()) return <BlogComingSoon />;
  return (
    <>
      <BlogFront title={blog.name} text={blog.description} posts={posts} />
      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default BlogPage;
