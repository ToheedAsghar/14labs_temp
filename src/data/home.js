// The homepage, top to bottom. Read only through dataService.js. Papers, research
// fields, case studies and the newest newsletter issue come from their own data
// files; here are the words around them.
export const home = {
  hero: {
    title: "We build AI systems and conduct machine learning research",
    text: "We turn slow, data-heavy work into software for companies, and run studies with universities and labs.",
    main: { label: "Explore AI engineering", href: "/ai-engineering" },
    second: { label: "Explore our research", href: "/research" },
    // One tab per film in src/data/films.js.
    tabs: [
      { label: "Agriculture", film: "wheat" },
      { label: "Materials", film: "titanium" },
      { label: "Energy", film: "solarPanel" },
    ],
    logosLabel: "Co-authored with researchers from",
  },
  services: {
    title: "What we build and research",
    items: [
      { title: "AI workflow automation and agents", text: "Software that reads requests, looks things up and writes the report, with clear limits and a record of what it did.", link: { label: "See AI engineering", href: "/ai-engineering" } },
      { title: "Data pipelines and custom applications", text: "Files in different formats, cleaned and matched in one place, and applications built around one job in your business.", link: { label: "See AI engineering", href: "/ai-engineering" } },
      { title: "Applied machine learning and forecasting", text: "Models that predict what comes next in your data, and explain which factors matter.", link: { label: "See examples in our papers", href: "/research" } },
      { title: "Joint research", text: "We define the research question together, run the experiments and write the paper with universities and labs.", link: { label: "Propose a study", topic: "research" } },
    ],
  },
  // Each paper is shown by its result. The first is the large one. `img`, `alt`
  // and `position` replace the paper's own header photo where they are set.
  research: {
    title: "Our research",
    text: "Applied AI and lab research, and what we’ve found so far.",
    papers: [
      {
        id: "air-quality-urban-planning",
        title: "Lahore’s air quality index is projected to rise 13% from 2022 to 2030",
        text: "We tested four forecasting models on 20 years of pollution and weather data, then set out steps that city planners can use.",
      },
      { id: "solar-irradiance-meta-review", title: "72 reviews of solar forecasting, brought together in one study", position: "70% 60%" },
      { id: "am-ti6al4v-fatigue-life", title: "Stress amplitude explains 74% of the predicted variation in fatigue life of 3D‑printed Ti-6Al-4V", position: "50% 45%" },
      {
        id: "zn-co-nanoferrite-electrocatalysts",
        title: "Cobalt-rich nanoferrites gave the strongest oxygen evolution in water splitting",
        img: "research/bubbles-blue.webp",
        alt: "Gas bubbles rising through blue water",
      },
      { id: "pvp-abamectin-nanoparticles", title: "How a hybrid process changes the properties of abamectin nanoparticles", position: "75% 60%" },
    ],
  },
  cases: {
    title: "Case studies",
    // The first card shows an example request instead of a picture.
    findSites: {
      example: { use: "dental clinic", city: "Austin", min: "1,500", max: "2,500" },
    },
    admission: { img: "cases/admission-cover.webp", alt: "Stone university buildings around a green lawn", position: "62% 50%" },
  },
  focus: { title: "Our focus", text: "Four fields where we apply AI engineering and machine learning research." },
  newsletter: { title: "14Minutes newsletter", latest: "In the latest issue" },
  collaborate: {
    title: "Collaborate with us on research or production AI",
    items: [
      { title: "For companies", text: "Bring us a problem. We design, build and deploy the AI that solves it, from forecasting models to multi-agent systems.", topic: "project", button: "Discuss a project" },
      { title: "For universities and labs", text: "Plan a study with us. We work with you on the problem, the experiments and the paper, and supervise student projects.", topic: "research", button: "Propose joint research" },
    ],
    // Followed by our email address.
    unsure: "Not sure which fits? Write to",
  },
};
