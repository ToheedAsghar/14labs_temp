import { notFound } from "next/navigation";
import CallBand from "@/components/general/CallBand";
import CaseHeader from "@/components/singleCase/CaseHeader";
import CaseArticle from "@/components/singleCase/CaseArticle";
import MoreCaseStudies from "@/components/singleCase/MoreCaseStudies";
import SingleCasePipeline from "@/components/singleCase/SingleCasePipeline";
import { getCaseDetail, getCaseDetails, getCaseStudies, getGeneralCall } from "@/services/dataService";
import { pageMetadata } from "@/lib/pageMetadata";

export const dynamicParams = false;

export function generateStaticParams() {
  // Our own product has its own page (find-sites-workflow/page.jsx).
  return getCaseDetails().filter(({ layout }) => layout !== "product").map(({ caseId }) => ({ caseId }));
}

export async function generateMetadata({ params }) {
  const { caseId } = await params;
  const data = getCaseDetail(caseId);
  if (!data) return {};

  return pageMetadata({
    title: data.hero.title,
    description: data.approach.text,
    path: `/case-studies/${caseId}`,
    image: getCaseStudies().find((c) => c.id === caseId).img,
    imageAlt: data.hero.title,
  });
}

async function SingleCasePage({ params }) {
  const { caseId } = await params;
  const data = getCaseDetail(caseId);
  if (!data) notFound();

  return (
    <>
      <CaseHeader data={data} />
      <CaseArticle data={data} />
      {data.pipeline && <SingleCasePipeline casePipeline={data.pipeline} />}
      <MoreCaseStudies moreCases={data.more_cases} />
      <CallBand {...getGeneralCall()} />
    </>
  );
}

export default SingleCasePage;
