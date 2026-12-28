import CallBand from "@/components/general/CallBand";
import ModelTests from "@/components/research/ModelTests";
import ResearchExplorer from "@/components/research/ResearchExplorer";
import { pageMetadata } from "@/lib/pageMetadata";
import { contactLink, formatByline, getPublications, getResearchAreas, getResearchPage } from "@/services/dataService";

const page = getResearchPage();

// The title already names 14Labs, so the site's "· 14Labs" ending is left off.
export const metadata = { ...pageMetadata({ ...page.meta, path: "/research" }), title: { absolute: page.meta.title } };

// Only what the list shows goes to the browser.
const fields = getResearchAreas().map(({ title, topics, img, imgAlt, object }) => ({
  title,
  topic: topics[0],
  img,
  imgAlt,
  object,
  papers: getPublications()
    .filter((paper) => topics.includes(paper.topic))
    .map((paper) => ({ id: paper.id, title: paper.plainTitle, text: paper.result, byline: formatByline(paper), status: paper.status })),
}));

export default function ResearchPage() {
  return (
    <>
      <ResearchExplorer title={page.title} intro={page.intro} objects={page.objects} fields={fields} />
      <ModelTests {...page.tests} />
      <CallBand {...page.call} button={{ label: "Propose joint research", href: contactLink("research") }} />
    </>
  );
}
