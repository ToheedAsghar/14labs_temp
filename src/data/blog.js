// Blog: plain-language explainers of our papers, how we build things, and team
// news. Separate from the newsletter (weekly research summaries by topic).
//
// Posts use the newsletter's block format (src/lib/richText.js), plus
// { type: "quote", text, cite? } for a pulled quote. Photos live in
// public/media/blog/. Lists can take `variant: "steps"` (01, 02 … rows).
// With no posts, /blog shows a "coming soon" page.

export const blog = {
  name: "Blog",
  description: "Plain-language explainers of our research, how we build things, and news from the team.",
  // What the blog will cover, shown on the "coming soon" page.
  plannedTopics: ["Our papers, explained", "How we build", "Team news and events"],
};

export const blogPosts = [
  {
    id: "acm-uet-future-of-development",
    title: "Talking about the future of development at UET Lahore",
    date: "2026-12-07",
    category: "Team news",
    byline: "the 14Labs Media Team",
    summary:
      "Our co-founder Abdullah Sajjad spoke to students at UET Lahore about where software development is heading and how to prepare for it.",
    cover: {
      img: "blog/acm-uet-speaker-close.webp",
      alt: "Abdullah Sajjad presenting a slide titled Think like a project manager",
      position: "50% 45%",
      caption: "**Abdullah Sajjad** presents \"Think like a project manager\" in the CE Seminar Hall, UET Lahore.",
    },
    // Plain labels under the post (not links yet: there's one post).
    topics: ["Team news", "Events", "Students", "Careers"],
    sections: [
      {
        blocks: [
          "On 7 December 2026, ACM UET Lahore invited Abdullah Sajjad, co-founder of 14Labs, to give a talk called \"Future of Development & Roadmap for Current Students\". ACM UET organised the hour-long session with the IEEE Communications Society and the IEEE Computer Society.",
          "The talk was for students thinking about their next steps: how the industry is changing, which career paths are open, and which skills help developers keep up.",
        ],
      },
      {
        heading: "What the industry expects now",
        blocks: [
          "Abdullah's main message was that the job market has changed, and students need to prepare for it early:",
          {
            type: "list",
            items: [
              "The industry now expects graduates to know more than just the basics.",
              "Projects should be well presented. A project that only runs on your own laptop is not enough.",
              "Sales, presentation and communication skills matter more than ever.",
              "There are more graduates than openings, so competition is tough. Students need something that gives them an edge.",
            ],
          },
        ],
      },
      {
        heading: "Think like a project manager",
        blocks: [
          "One idea ran through the talk. As AI tools write more of the code, a developer's value moves towards deciding what to build and checking that it works.",
          {
            type: "list",
            ordered: true,
            variant: "steps",
            // From the talk's slide. It has a 5th step, hidden in the photo: add it once confirmed.
            items: [
              "**Define** — find the real problem before writing any code.",
              "**Plan** — break it into tasks.",
              "**Delegate** — hand tasks to AI tools and teammates.",
              "**Review** — test everything.",
            ],
          },
          { type: "quote", text: "Own the outcome, not just the code.", cite: "Abdullah Sajjad" },
        ],
      },
      {
        blocks: [
          { type: "figure", src: "blog/acm-uet-audience.webp", alt: "Students seated in the CE Seminar Hall at UET Lahore", width: 1600, height: 1200, photo: true },
          { type: "note", text: "Students in the CE Seminar Hall at UET Lahore." },
        ],
      },
      {
        heading: "Thank you",
        blocks: [
          "Thanks to ACM UET Lahore, IEEE ComSoc and IEEE Computer Society for organising the session, and to every student who came and asked questions.",
          "We enjoy talking with students about AI, research and software careers. If your society or department would like a speaker from 14Labs, [get in touch](/contact).",
        ],
      },
    ],
  },
  {
    id: "pu-agricultural-sciences-mou",
    title: "14Labs signs its MoU with the Faculty of Agricultural Sciences at the University of the Punjab",
    // Signing date and who signed (whole faculty or the Department of Soil Science) to be confirmed against the signed MoU.
    date: "2026-12-21",
    category: "Team news",
    byline: "the 14Labs Media Team",
    summary: "The agreement covers joint research projects and AI training for the faculty.",
    cover: {
      img: "blog/pu-mou-group-v2.webp",
      alt: "The 14Labs team and faculty members outside the Faculty of Agricultural Sciences",
      // The photo's own shape, so the sign and everyone's feet both show on desktop.
      ratio: "1354 / 965",
      // Crop for the /blog cards, which have fixed shapes.
      position: "50% 60%",
      caption: "The 14Labs team with faculty members outside the **Faculty of Agricultural Sciences**, University of the Punjab, Lahore.",
    },
    topics: ["Team news", "Universities", "Agriculture"],
    sections: [
      {
        blocks: [
          "On 21 December 2026, 14Labs signed a Memorandum of Understanding (MoU) with the Faculty of Agricultural Sciences at the University of the Punjab, Lahore. It is our first MoU with a university. It brings together agriculture, our newest research area, and the faculty's long experience in the field.",
        ],
      },
      {
        heading: "What the MoU covers",
        blocks: [
          {
            type: "list",
            items: [
              "**Joint research projects.** We work with the faculty's departments on research questions where machine learning can help, from crop data to soil and plant health.",
              "**AI training for faculty.** Sessions for teaching and research staff on recent trends in AI and how to use them in agricultural research.",
            ],
          },
        ],
      },
      {
        heading: "The signing",
        blocks: [
          "We met Prof. Dr. Tehmina Anjum, Dean of the faculty, Prof. Dr. Rashid Mehmood, Chairman of the Department of Soil Science, and Dr. Zain Mushtaq, Assistant Professor in the same department. We talked about where AI can help agricultural research, and which projects to start with.",
          { type: "figure", src: "blog/pu-mou-meeting.webp", alt: "Signing the MoU", width: 1280, height: 960, photo: true },
          { type: "note", text: "Signing the MoU: Prof. Dr. Tehmina Anjum, Dean of Agricultural Sciences, with Muhammad Baqir, CEO of 14Labs." },
          "Thanks to everyone at the faculty for their time and welcome. If your university or department would like to work with us, [get in touch](/contact).",
        ],
      },
    ],
  },
];
