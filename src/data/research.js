// The Research page (/research). Read only through dataService.js. The papers
// themselves are in publications.js and the fields in data.js (`researchAreas`).
export const researchPage = {
  meta: {
    title: "14Labs research",
  },
  title: "Research",
  // Also the page's description. `total`, `published` and `review` are counted from
  // the publication list.
  intro: ({ total, published, review }) =>
    `${total} papers in energy, materials, environment and agriculture. ${published} are published and ${review.toLowerCase()} are under review.`,
  // The four objects in the picture, left to right, are the four fields in order.
  objects: {
    img: "research/objects.webp",
    width: 1833,
    height: 655,
    alt: "Four objects from our fields of research on a pale surface: a solar cell, sintered metal discs, a used air filter and a vial of powder",
  },
  tests: {
    title: "How we test models",
    text: "See how we tested different models in these studies.",
    items: [
      { paperId: "air-quality-urban-planning", label: "Air quality in Lahore", text: "Four time-series models on 20 years of data" },
      { paperId: "slm-ti6al4v-ml-gui", label: "Strength of 3D‑printed titanium", text: "Six machine learning models against neural networks, on 201 results" },
      { paperId: "multi-horizon-solar-prediction", label: "Solar energy in Lahore", text: "Statistical, machine learning and deep learning models over different time ranges" },
    ],
  },
  call: { title: "Planning a study?", text: "We can work with you on the research question, the experiments and the paper." },
  // The card at the end of every paper page.
  paperCall: { title: "Working on something similar?", text: "Tell us your research question. We can work with you on the experiments and the paper." },
};
