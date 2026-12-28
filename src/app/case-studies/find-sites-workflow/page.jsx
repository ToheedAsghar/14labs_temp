import ProductArticle from "@/components/singleCase/ProductArticle";
import { pageMetadata } from "@/lib/pageMetadata";
import { getCaseDetail } from "@/services/dataService";

const CASE_ID = "find-sites-workflow";
const data = getCaseDetail(CASE_ID);

// Its own route, so it doesn't load the code of the other case study pages.
export const metadata = pageMetadata({ title: data.hero.title, path: `/case-studies/${CASE_ID}`, ...data.meta });

export default function FindSitesPage() {
  return <ProductArticle data={data} />;
}
