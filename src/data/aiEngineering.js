// The AI engineering page (/ai-engineering), top to bottom. Read only through
// dataService.js. Say what a client gets, in plain words; no claims we can't prove.
export const aiEngineering = {
  meta: {
    title: "AI engineering at 14Labs",
    description:
      "14Labs designs and builds AI systems: workflow automation, AI agents, data pipelines, custom applications, integration with existing systems, and evaluation.",
    image: "ai-engineering-share-2.jpg",
    imageAlt: "We design and build working AI systems, beside a table made of points of light",
  },
  hero: {
    title: "We design and build working AI systems",
    text: "We turn slow, data-heavy work into software. AI extracts information from documents and other data. Fixed rules handle the calculations and checks that need exact results.",
    button: { label: "Discuss a project", topic: "project" },
    scene: {
      alt: "Points of light form loose pages, then a network that reads them, then a tidy table",
      still: "ai-engineering-hero-still.webp",
      steps: ["Loose files", "AI reads them", "Clean records"],
    },
  },
  // `art` names the drawing beside each item.
  build: {
    title: "What we build",
    text: "Each project starts from a task your team already does, not from a model.",
    items: [
      { art: "workflow", title: "AI workflow automation", text: "A task with many steps, such as reading requests, looking things up and writing a report, done by software. Your team handles the cases that need judgement." },
      { art: "agent", title: "AI agents", text: "An assistant that uses your tools and data to finish a defined task, with clear limits on what it may do and a record of what it did." },
      { art: "pipeline", title: "Data pipelines and integration", text: "Files and sources in different formats, cleaned, matched and kept up to date in one place. We connect it to the email, spreadsheets and software you already use." },
      { art: "app", title: "Custom AI applications", text: "An application built around one job in your business, from the screen people use to the model behind it." },
    ],
  },
  // The product's own words are in findSites.js.
  product: {
    title: "A product we built and run",
    link: "See how it works",
    facts: [
      { title: "The problem", text: "Finding a commercial space means searching county property records, permit lists, maps and listing pages, each in its own format." },
      { title: "What we built", text: "A system that reads one email, searches prepared public records, and sends back a shortlist with an Excel file." },
      { title: "How it’s checked", text: "Code checks every field and every search before it runs. Unclear cases go to a person." },
    ],
  },
  process: {
    title: "How we work",
    text: "Four steps, from a first look at the task to a running system.",
    items: [
      { title: "Understand", text: "We look at how the work is done today and agree on what a good result is." },
      { title: "Prototype", text: "We build a small version that runs on real examples, so you can judge it early." },
      { title: "Evaluate", text: "We test it on real examples against the result we agreed on, and report what works and what doesn’t." },
      { title: "Deploy", text: "We connect it to the systems you use, then track errors, quality and cost." },
    ],
  },
  research: {
    title: "Backed by research",
    // `published` and `review` are filled in from the publication list.
    text: ({ published, review }) =>
      `Our team also conducts machine learning research. We have ${published} published papers and ${review} under review, in energy, materials, environment and agriculture.`,
    link: { label: "See our research", href: "/research" },
  },
  call: { title: "Which task takes your team too long?", text: "Tell us how it’s done today. We’ll tell you whether AI is the right tool for it." },
};
