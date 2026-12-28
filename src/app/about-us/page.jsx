import AboutHero from "@/components/about/AboutHero";
import Mission from "@/components/about/Mission";
import ProblemList from "@/components/about/ProblemList";
import Team from "@/components/about/Team";
import CallBand from "@/components/general/CallBand";
import { pageMetadata } from "@/lib/pageMetadata";
import { contactLink, getAbout } from "@/services/dataService";

const { meta, title, intro, findings, problems, team, mission, call } = getAbout();

export const metadata = {
  ...pageMetadata({ ...meta, path: "/about-us" }),
  // Already names 14Labs, so without the site name after it.
  title: { absolute: meta.title },
};

function AboutPage() {
  return (
    <>
      <AboutHero title={title} intro={intro} findings={findings} />
      <ProblemList {...problems} />
      <Team {...team} />
      <Mission {...mission} />
      <CallBand
        {...call}
        button={{ label: "Discuss a project", href: contactLink("project") }}
        second={{ label: "Propose joint research", href: contactLink("research") }}
      />
    </>
  );
}

export default AboutPage;
