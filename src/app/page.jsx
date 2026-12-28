import CaseCards from "@/components/home/CaseCards";
import Collaborate from "@/components/home/Collaborate";
import FocusFields from "@/components/home/FocusFields";
import HomeHero from "@/components/home/HomeHero";
import LatestIssue from "@/components/home/LatestIssue";
import PaperHighlights from "@/components/home/PaperHighlights";
import ServiceRows from "@/components/home/ServiceRows";
import { hasNewsletter } from "@/services/newsService";

// Title, description and share image come from the root layout.
export const metadata = { alternates: { canonical: "/" } };

function Home() {
  return (
    <>
      <HomeHero />
      <ServiceRows />
      <PaperHighlights />
      <CaseCards />
      <FocusFields />
      {hasNewsletter() && <LatestIssue />}
      <Collaborate />
    </>
  );
}

export default Home;
