import { notFound } from "next/navigation";
import CallBand from "@/components/general/CallBand";
import IssueArticle from "@/components/newsletter/IssueArticle";
import IssueHero from "@/components/newsletter/IssueHero";
import { pageMetadata } from "@/lib/pageMetadata";
import { getGeneralCall, getNewsletter } from "@/services/dataService";
import { getNewsletterIssue, getNewsletterIssues } from "@/services/newsService";

const newsletter = getNewsletter();

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsletterIssues().map((issue) => ({ issueId: issue.id }));
}

export async function generateMetadata({ params }) {
  const { issueId } = await params;
  const issue = getNewsletterIssue(issueId);
  if (!issue) return {};
  const description = issue.summary.length > 160 ? `${issue.summary.slice(0, 157)}…` : issue.summary;
  const page = pageMetadata({ title: issue.title, description, path: `/newsletter/${issueId}`, image: issue.cover?.img, imageAlt: issue.cover?.alt });
  return {
    ...page,
    title: `${issue.title} · ${newsletter.name}`,
    openGraph: { ...page.openGraph, type: "article", publishedTime: issue.date },
  };
}

async function IssuePage({ params }) {
  const { issueId } = await params;
  const issue = getNewsletterIssue(issueId);
  if (!issue) notFound();

  return (
    <>
      <IssueHero issue={issue} />
      <IssueArticle issue={issue} />
      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default IssuePage;
