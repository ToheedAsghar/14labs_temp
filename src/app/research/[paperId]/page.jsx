import { notFound } from "next/navigation";
import CallBand from "@/components/general/CallBand";
import PageSection from "@/components/general/PageSection";
import MoreResearch from "@/components/singlePaper/MoreResearch";
import PaperDetails from "@/components/singlePaper/PaperDetails";
import PaperHeader from "@/components/singlePaper/PaperHeader";
import PaperText from "@/components/singlePaper/PaperText";
import { pageMetadata } from "@/lib/pageMetadata";
import { paperSchema } from "@/lib/paperSchema";
import { contactLink, getPublication, getPublications, getRelatedPublications, getResearchArea, getResearchPage } from "@/services/dataService";
import { articleGridSx } from "@/theme/tokens";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublications().map((paper) => ({ paperId: paper.id }));
}

export async function generateMetadata({ params }) {
  const { paperId } = await params;
  const paper = getPublication(paperId);
  if (!paper) return {};
  return pageMetadata({
    title: paper.title,
    description: paper.result,
    path: `/research/${paper.id}`,
    image: paper.heroImg ?? paper.shareImg,
    imageAlt: paper.heroAlt,
  });
}

const fieldName = (paper) => getResearchArea(paper.topic).title;

async function ResearchPaperPage({ params }) {
  const { paperId } = await params;
  const paper = getPublication(paperId);
  if (!paper) notFound();

  const more = getRelatedPublications(paper.id, 3).map((other) => ({ id: other.id, title: other.plainTitle, text: other.blurb, label: fieldName(other) }));
  // "<" is escaped so the data can never close the script tag.
  const schema = JSON.stringify(paperSchema(paper, fieldName(paper))).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <PaperHeader paper={paper} />
      <PageSection
        component="div"
        sx={{ ...articleGridSx, pt: "60px" }}
      >
        <PaperText paper={paper} />
        <PaperDetails paper={paper} />
      </PageSection>
      <MoreResearch papers={more} total={getPublications().length} />
      <CallBand {...getResearchPage().paperCall} button={{ label: "Propose joint research", href: contactLink("research") }} />
    </>
  );
}

export default ResearchPaperPage;
