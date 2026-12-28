import { findSites, findSitesCard } from "@/data/findSites";

// `menu` adds a menu on desktop, built in dataService.getNavMenus(). `also` lists
// the addresses that mark the item as current, when they differ from its path.
export const navItems = [
  { label: "AI engineering", path: "/ai-engineering" },
  { label: "Research", path: "/research", menu: "research" },
  { label: "Case studies", path: "/#case-studies", also: ["/case-studies"] },
  { label: "News", path: "/newsletter", menu: "news", also: ["/newsletter", "/blog"] },
  { label: "About us", path: "/about-us" },
];

export const contactInfo = {
  // Registered company name and office: shown only in the footer copyright line
  // and the search-engine data. Everywhere else the brand name "14Labs" and the
  // short `location` are used.
  legalName: "14Labs Research and Technology (Private) Limited",
  registeredAddress: {
    street: "283-B, GECHS Phase 3",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    countryCode: "PK",
  },
  email: "contact@14labs.co",
  phone: "+92 301 7298543",
  location: "Lahore, Pakistan",
};

// The contact page. `topics` are the choices under "What is it about?"; links such
// as /contact?topic=research open the page with that one chosen (see contactLink()
// in dataService). `subject` is what the message is sent with.
export const contact = {
  title: "Contact us",
  meta: { title: "Contact 14Labs", description: "Tell us about your project or study. Write to contact@14labs.co or send your enquiry with the form." },
  intro: "Tell us about your project or study. Email us or send your enquiry with this form.",
  topics: [
    { id: "project", label: "A project", subject: "A project for my company" },
    { id: "research", label: "Joint research", subject: "Joint research" },
    { id: "other", label: "Something else", subject: "Something else" },
  ],
};

// The card above the footer on newsletter, blog and case-study pages.
export const generalCall = {
  title: "Collaborate with us on research or production AI",
  text: "Whether you’re a company with a problem to solve or a university looking for a research partner, we’d like to hear from you.",
  button: { label: "Start a conversation", href: "/contact" },
};

export const socialLinks = [
  { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/14labs" },
  { type: "x", label: "X", url: "https://x.com/14labs_co" },
  { type: "youtube", label: "YouTube", url: "https://www.youtube.com/@14labs_co" },
];

export const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "AI engineering", path: "/ai-engineering" },
      { label: "Case studies", path: "/#case-studies" },
      { label: "About us", path: "/about-us" },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Publications", path: "/research" },
      { label: "Our focus", path: "/#research-areas" },
      { label: "Research team", path: "/about-us#team" },
    ],
  },
  {
    title: "News",
    links: [
      { label: "Newsletter", path: "/newsletter" },
      { label: "Blog", path: "/blog" },
    ],
  },
  { title: "Follow us", links: socialLinks.map(({ label, url }) => ({ label, path: url })) },
];

// Institutions our papers' co-authors are affiliated with (from the publishers'
// affiliation records). Shown as "co-authored with researchers from", not as
// partners. One-colour files, drawn in the page's ink colour; width/height are their pixel sizes.
// `label` adds the name beside seal-only logos, which are unreadable when small.
export const collaborators = [
  { name: "DFKI (German Research Center for Artificial Intelligence)", country: "Germany", logo: "partners/dfki.webp", width: 290, height: 240 },
  { name: "University of Engineering and Technology, Lahore", country: "Pakistan", logo: "partners/uet.webp", width: 240, height: 240, label: "UET Lahore" },
  { name: "Istanbul Technical University", country: "Türkiye", logo: "partners/itu.webp", width: 426, height: 240 },
  { name: "Yonsei University", country: "South Korea", logo: "partners/yonsei.webp", width: 239, height: 239, label: "Yonsei University" },
  { name: "Osaka Metropolitan University", country: "Japan", logo: "partners/osaka.webp", width: 1139, height: 222 },
  { name: "University of Pittsburgh", country: "United States", logo: "partners/pitt.webp", width: 530, height: 236 },
  { name: "University of Udine", country: "Italy", logo: "partners/udine.webp", width: 240, height: 240, label: "University of Udine" },
];

// Homepage cards and lists, in display order. `featured` is the one shown on the AI
// engineering page; `kind` replaces the label "Case study"; `summary` is one
// sentence on what it does.
export const caseStudies = [
  findSitesCard,
  {
    id: "ai-admission-counselor",
    title: "AI Admission Counselor",
    img: "cases/admission-card.webp",
    summary:
      "One assistant guides students through universities, applications, scholarships, essays and visas.",
  },
];

// The four research fields, in display order ("Our focus" on the homepage, the
// Research page and its menu). `papers` are the two linked under "Read the
// research", with a short link text. `directions` are future work, not track
// record, so keep them under "Open to collaboration on".
// Photos (Unsplash): Energy by Shio Yang, Materials by Yassine Khalfalli,
// Environment by Anna Yablonskaya, Agriculture by Bernd Dittrich.
export const researchAreas = [
  {
    title: "Energy",
    topics: ["energy"],
    text: "Machine learning that forecasts solar irradiance and PV power, plus lab work on hydrogen catalysts.",
    ask: "Talk to us about energy",
    img: "hero/energy-city-grid.webp",
    imgAlt: "City street grid glowing at night, seen from above",
    object: "Solar cell",
    papers: [
      { id: "solar-irradiance-meta-review", label: "Solar forecasting review" },
      { id: "zn-co-nanoferrite-electrocatalysts", label: "Catalysts for splitting water" },
    ],
    directions: ["Grid load and demand forecasting", "Battery health and lifetime prediction", "PV fault detection from drone or thermal images"],
  },
  {
    title: "Materials",
    topics: ["materials"],
    text: "Explainable ML for metal 3D printing and sintering, and AI for microscopy images.",
    ask: "Talk to us about materials",
    img: "focus-microscope.webp",
    imgAlt: "Close-up of a microscope objective lens",
    object: "Sintered metal",
    papers: [
      { id: "am-ti6al4v-fatigue-life", label: "Fatigue life of 3D‑printed Ti-6Al-4V" },
      { id: "slm-ti6al4v-ml-gui", label: "Strength of 3D‑printed titanium" },
    ],
    directions: ["ML-guided process parameter optimisation for 3D printing", "Defect detection in metal parts with computer vision", "Faster alloy and composite screening"],
  },
  {
    title: "Environment",
    topics: ["environment"],
    text: "Machine learning that predicts city air quality, and computer vision for fire safety.",
    ask: "Talk to us about environment",
    img: "research/air-quality-urban-planning-hero-2.webp",
    imgAlt: "Hazy city skyline with smoke rising from chimneys",
    object: "Used air filter",
    papers: [
      { id: "air-quality-urban-planning", label: "Lahore’s air quality to 2030" },
      { id: "yolov11-fire-extinguishing", label: "Automated fire extinguishing" },
    ],
    directions: ["Air-quality and emissions monitoring from sensor networks", "Early wildfire and smoke detection", "Urban heat and flood-risk mapping"],
  },
  {
    title: "Agriculture",
    topics: ["agriculture"],
    text: "Our newest field: a first study on crop-protection nanoparticles, with AI projects open to partners.",
    ask: "Talk to us about agriculture",
    img: "hero/agriculture.webp",
    imgAlt: "Green and ploughed fields seen from above",
    object: "Nanoparticle powder",
    papers: [{ id: "pvp-abamectin-nanoparticles", label: "Abamectin nanoparticles" }],
    directions: ["Crop yield forecasting from satellite and weather data", "Plant disease detection from leaf images", "Controlled-release nano-formulations for crop protection"],
  },
];

export const caseDetails = [
  findSites,
  {
    caseId: "ai-admission-counselor",
    layout: "article",
    // Photos: Unsplash (free licence) by Zhanhui Li (cover) and Dragos Blaga (card).
    cover: "cases/admission-cover.webp",
    hero: {
      title: "AI-Powered Admission Counselor",
      subtitle:
        "Transforming University Admissions with Multi-Agent Intelligence",
      stats: [
        { label: "Industry", value: "EdTech" },
        { label: "Timeline", value: "3 months" },
        { label: "Team size", value: "4 engineers" },
        { label: "Agents", value: "7 AI" },
      ],
    },
    challenges: {
      text: "Applying to universities—especially internationally—is a fragmented and overwhelming process.",
      items: [
        { desc: "Students spend 40+ hours on manual university research" },
        { desc: "Application requirements vary widely across institutions" },
        { desc: "Scholarship discovery is scattered and often outdated" },
        { desc: "Visa requirements are complex and frequently changing" },
        { desc: "Students miss deadlines due to poor planning or lack of guidance" },
      ],
    },
    approach: {
      text: "We built an AI-driven, agentic admissions consulting platform that breaks the process into specialized domains with intelligent orchestration at the core.",
      steps: [
        {
          title: "Master-worker architecture",
          desc: "Centralized orchestrator agent coordinates with 6 specialist agents, each handling specific domains",
        },
        {
          title: "1 orchestrator + 6 specialists",
          desc: "Admission Counselor routes requests to University Search, Application Requirements, Scholarship Search, Scholarship Requirements, Essay, and Visa agents",
        },
        {
          title: "Data-driven recommendations",
          desc: "Personalized recommendations based on student profiles and real data, not generic advice",
        },
        {
          title: "Automated discovery",
          desc: "Automates research across universities, scholarships, and visa requirements while keeping humans in control",
        },
      ],
    },
    pipeline: {
      title: "Multi-agent system",
      text: "Click on any agent to explore its role and responsibilities",
      defaultNode: "counselor",
      nodes: [
        { id: "university", label: "University", desc: "Finds and ranks universities that match the student's academic profile, preferences and goals." },
        { id: "visa", label: "Visa", desc: "Provides country-specific visa requirements, timelines and procedural guidance for international students." },
        { id: "application", label: "Application", desc: "Tracks application requirements, deadlines and document checklists for every institution." },
        { id: "counselor", label: "Admission counselor", desc: "The central orchestrator: understands each student request, routes it to the right specialist agent and keeps the full conversation context." },
        { id: "scholarship", label: "Scholarship", desc: "Searches scholarship databases and matches opportunities to the student's profile and eligibility." },
        { id: "essay", label: "Essay", desc: "Reviews personal essays and statements, suggesting improvements for clarity, structure and impact." },
      ],

      edges: [
        ["university", "counselor"],
        ["visa", "counselor"],
        ["application", "counselor"],
        ["scholarship", "counselor"],
        ["essay", "counselor"],
      ],

      layout: [
        ["university"],
        ["visa", "application"],
        ["counselor"], // center
        ["scholarship", "essay"],
      ],
    },
    key_features: {
      list: [
        {
          title: "Intelligent conversation routing",
          desc: "Understands student queries and routes them to the right specialist agent with full context preservation.",
        },
        {
          title: "Real-time university matching",
          desc: "Instant matching of universities based on academic profile, preferences, and goals with detailed rankings.",
        },
        {
          title: "Scholarship discovery engine",
          desc: "Comprehensive search across thousands of scholarships to find the best opportunities for each student.",
        },
        {
          title: "Application timeline management",
          desc: "Automated deadline tracking, document checklists, and progress monitoring across all applications.",
        },
        {
          title: "Essay assistance & review",
          desc: "AI-powered feedback on personal essays and statements with suggestions for improvement and impact.",
        },
        {
          title: "Visa guidance & requirements",
          desc: "Country-specific visa information, requirements, and procedural guidance for international students.",
        },
      ],
    },
    techStack: {
      stacks: [
        {
          values: [
            { name: "Flask", file: "flask" },
            { name: "Python", file: "python-original" },
          ],
        },
        {
          values: [
            { name: "Supabase", file: "supabase" },
            { name: "PostgreSQL", file: "postgresql-original" },
          ],
        },
        {
          values: [
            { name: "CrewAI", file: "crewai" },
          ],
        },
        {
          values: [
            { name: "OpenAI GPT-4", file: "openai-2" },
          ],
        },
      ],
    },
    results: {
      text: "The agentic system delivered tangible value through intelligent automation and comprehensive guidance.",
      items: [
        { value: "75%", label: "Time reduction", desc: "Reduction in manual research time for students" },
        { value: "6", label: "Specialist agents", desc: "AI agents working in coordination to provide end-to-end guidance" },
        { value: "1", label: "Master orchestrator", desc: "Central coordinator ensuring cohesive student experience" },
      ],
    },
    more_cases: [
      findSitesCard,
    ],
  },
];

// The About page (/about-us), top to bottom.
export const about = {
  meta: {
    title: "About 14Labs",
    description: "14Labs is a machine learning research and AI engineering company in Lahore, Pakistan. We publish research with university researchers and build AI systems for companies.",
  },
  title: "Machine learning research that solves humanity’s real problems",
  intro: "14Labs is a machine learning research and AI engineering company in Lahore, Pakistan. We publish research with university researchers and build AI systems for companies.",
  findings: {
    title: "From our papers",
    items: [
      { paperId: "air-quality-urban-planning", text: "Lahore’s air quality index is projected to rise 13% from 2022 to 2030" },
      { paperId: "solar-irradiance-meta-review", text: "We brought 72 earlier reviews of solar forecasting together in one study" },
    ],
  },
  problems: {
    title: "Problems we work on",
    link: "Read the study",
    items: [
      { title: "Clean air", text: "How will Lahore’s air change, and what can city planners do?", paperId: "air-quality-urban-planning" },
      { title: "Reliable solar power", text: "How well can we forecast sunlight, so that grids can use more of it?", paperId: "solar-irradiance-meta-review" },
      { title: "Metal parts that last", text: "How long will a 3D‑printed titanium part last under repeated loading?", paperId: "am-ti6al4v-fatigue-life" },
      { title: "Crop protection", text: "How does a new process change abamectin nanoparticles?", paperId: "pvp-abamectin-nanoparticles" },
    ],
  },
  team: {
    title: "Research team",
    // Followed by our email address.
    intro: "The people behind our papers and newsletter, based in Lahore. To discuss a study, write to",
  },
  mission: {
    title: "Our mission",
    text: "We study practical problems and build software to address them.",
    values: [
      { title: "Useful advice", text: "We recommend existing tools when they already solve your problem." },
      { title: "Honest results", text: "We report what worked and what didn’t." },
      { title: "Work that helps", text: "We choose work that helps people, and turn down work that would cause harm." },
    ],
  },
  call: {
    title: "Work with us",
    text: "Bring us a task your company does by hand, or a study you want to run together.",
  },
};

// 14Labs people without a profile card, still highlighted in author lists.
export const otherTeamAuthors = ["Muhammad Baqir"];

// Research team, in display order. `papers` are the ones linked under each person,
// with a short link text.
export const team = [
  {
    name: "Faisal Ali",
    aliases: ["Faisal Ali"],
    role: "Director of Research",
    education: "BS Mechanical Engineering, UET Lahore",
    photo: "team/faisal-ali-portrait.webp",
    papers: [
      { id: "air-quality-urban-planning", label: "Air quality" },
      { id: "solar-irradiance-meta-review", label: "Solar review" },
      { id: "zn-co-nanoferrite-electrocatalysts", label: "Catalysts" },
    ],
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=oTPZS2oAAAAJ" },
      { type: "portfolio", url: "https://engfaisaluet.netlify.app/" },
      { type: "email", url: "mailto:engfaisaluet@14labs.co" },
    ],
  },
  {
    name: "Mehmood Ul Haq",
    aliases: ["Mehmood Ul Haq", "Mehmood ul Haq"],
    role: "Lead AI/ML Researcher",
    education: "MS Data Science, UET Lahore",
    photo: "team/mehmood-ul-haq-portrait.webp",
    papers: [
      { id: "slm-ti6al4v-ml-gui", label: "Titanium strength" },
      { id: "am-ti6al4v-fatigue-life", label: "Fatigue life" },
      { id: "yolov11-fire-extinguishing", label: "Fire safety" },
    ],
    links: [
      { type: "scholar", url: "https://scholar.google.com/citations?user=oRDkaNIAAAAJ" },
      { type: "linkedin", url: "https://www.linkedin.com/in/mehmodulhaq570/" },
      { type: "github", url: "https://github.com/mehmoodulhaq570" },
      { type: "portfolio", url: "https://mehmoodulhaq570.netlify.app/" },
      { type: "email", url: "mailto:mehmoodulhaq1040@14labs.co" },
    ],
  },
  {
    name: "Muhammad Ilyas",
    aliases: ["Muhammad Ilyas"],
    role: "Machine Learning Engineer",
    education: "BS Computer Science",
    photo: "team/muhammad-ilyas-portrait.webp",
    links: [
      { type: "email", url: "mailto:m.ilyaskhan5383@14labs.co" },
    ],
  },
];
