import { notFound } from "next/navigation";
import CallBand from "@/components/general/CallBand";
import BlogArticle from "@/components/blog/BlogArticle";
import { pageMetadata } from "@/lib/pageMetadata";
import { getGeneralCall } from "@/services/dataService";
import { getBlog, getBlogPost, getBlogPosts } from "@/services/newsService";

const blog = getBlog();

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ postId: post.id }));
}

export async function generateMetadata({ params }) {
  const { postId } = await params;
  const post = getBlogPost(postId);
  if (!post) return {};
  const page = pageMetadata({ title: post.title, description: post.summary, path: `/blog/${postId}`, image: post.cover?.img, imageAlt: post.cover?.alt });
  return {
    ...page,
    title: `${post.title} · ${blog.name}`,
    openGraph: { ...page.openGraph, type: "article", publishedTime: post.date },
  };
}

async function BlogPostPage({ params }) {
  const { postId } = await params;
  const post = getBlogPost(postId);
  if (!post) notFound();

  return (
    <>
      <BlogArticle post={post} />
      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default BlogPostPage;
