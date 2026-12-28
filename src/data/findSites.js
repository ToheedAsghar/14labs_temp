// Our own product (called Find Sites in the code): everything its page, the homepage card and the AI
// engineering page say about it. Read only through dataService.js.
//
// Every sentence here must be true of the running product. Describe controls in
// general terms only, name no technology, database or data vendor, and never say
// that a site is available: the product looks for signs of availability.

// The full product name, as shown everywhere on the site.
const PRODUCT_NAME = "AI Find Sites Real Estate Solution";

// Where requests are sent. The only place this address is written.
const REQUEST_ADDRESS = "demo@14labs.co";

// Its address: /case-studies/<id>. The older /case-studies/find-sites redirects here.
const FIND_SITES_ID = "find-sites-workflow";

export const findSitesCard = {
  id: FIND_SITES_ID,
  title: PRODUCT_NAME,
  img: "cases/find-sites-town.webp",
  kind: "Our product",
  featured: true,
  summary:
    "Email the kind of commercial space you need in one of five Texas counties, and get back a shortlist built from public property records.",
};

const intro = "Describe the commercial space you need in an email, and get back a shortlist of sites built from Texas public records.";

export const findSites = {
  caseId: FIND_SITES_ID,
  // Its own page layout (ProductArticle), not the fixed CaseArticle one.
  layout: "product",
  meta: {
    description: intro,
    image: "cases/find-sites-town-share.jpg",
    imageAlt: "AI Find Sites Real Estate Solution, beside an architect’s model of a town with some buildings in teal",
  },
  hero: {
    title: PRODUCT_NAME,
    intro,
    img: "cases/find-sites-town.webp",
    width: 1776,
    height: 1029,
    alt: "An architect’s model of a town on a wooden base. The buildings that match are teal and marked with brass pins",
  },
  request: {
    address: REQUEST_ADDRESS,
    subject: "Looking for a space",
    // The main city of each county we cover.
    cities: ["Dallas", "Fort Worth", "Plano", "Denton", "Austin"],
    // What the fields hold at first.
    initial: { use: "bank branch", city: "Dallas", min: "4,000", max: "6,000" },
    emailLabel: "Open this in my email",
    copyLabel: "Copy the text",
    copiedLabel: "Copied",
    copyFailedLabel: "Couldn’t copy",
    labels: { use: "Type of business", city: "City", min: "Smallest size in square feet", max: "Largest size in square feet" },
    note: "An automated system reads your email and someone on our team may read it too, so please don’t send confidential information.",
  },
  sample: {
    title: "What lands in your inbox",
    text: "The reply lists the sites it found. The same list comes attached as an Excel file.",
    label: "Example shortlist",
    hint: "Swipe the sheet sideways to see every column.",
    // Same columns, in the same order, as the real file. `city` is the chosen one.
    columns: [
      { key: "address", label: "Address" },
      { key: "city", label: "City or ZIP" },
      { key: "building", label: "Building" },
      { key: "size", label: "Size (sq ft)", numeric: true },
      { key: "miles", label: "Distance (miles)", numeric: true },
      { key: "map", label: "Map" },
      { key: "deal", label: "For lease or sale" },
    ],
    // `share` places each size within the range asked for (0 smallest, 1 largest).
    rows: [
      { address: "101 Example Ave", building: "Office", share: 0.425, miles: "0.8", map: "Open map", deal: "For lease" },
      { address: "2240 Sample St", building: "Shop", share: 0.6, miles: "1.4", map: "Open map", deal: "For sale" },
      { address: "315 Placeholder Blvd", building: "Office", share: 0.06, miles: "2.1", map: "Open map", deal: "For lease" },
      { address: "78 Specimen Ln", building: "Shop", share: 0.99, miles: "2.7", map: "Open map", deal: "For lease or sale" },
      { address: "4600 Mockup Rd", building: "Office", share: 0.2, miles: "3.5", map: "Open map", deal: "For lease" },
    ],
    // Sizes shown when no size is given.
    defaultRange: [4000, 6000],
  },
  problem: {
    title: "Why this is slow by hand",
    text: "The answer is spread over county property records, permit lists, maps and listing pages, each in its own format. Collecting it by hand is slow, and the records keep changing.",
  },
  covers: {
    title: "What Find Sites covers",
    items: [
      { title: "Treat each site as a lead", text: "Results come from public records, so a space may have changed since they were published. A listing is not a confirmed vacancy." },
      { title: "Name a place we cover", text: "That means a city or area in Dallas, Tarrant, Collin, Denton or Travis county, Texas. An email that names no place gets no automatic reply." },
    ],
    // Followed by the contact address.
    noReply: { title: "No reply?", text: "Write to" },
  },
  // Two flows that lead into `joined`. Each step says what happens and how it is checked.
  architecture: {
    title: "How it works",
    text: "Two flows meet at the search: public records we prepare in advance, and your email. Select a step to see what happens and how it’s checked.",
    checkLabel: "How it’s checked",
    initial: "query",
    flows: [
      {
        label: "Before any request",
        steps: [
          { id: "records", title: "Public records", text: "County property records and permit lists. Each source comes in its own format.", check: "Only published public records are used." },
          { id: "cleaning", title: "Cleaning and mapping", text: "Records are put into one format and placed on the map.", check: "Only addresses that can be matched are placed." },
          { id: "database", title: "Property database", text: "The cleaned records sit in one database, ready to be searched.", check: "Searches can read it but can’t change it." },
        ],
      },
      {
        label: "When an email arrives",
        steps: [
          { id: "email", title: "Email", text: "A request arrives as an ordinary email, in one sentence.", check: "An email that names no place gets no automatic reply." },
          { id: "reading", title: "Reading", text: "AI turns the email into structured fields: the business, the area, the size and any wishes.", check: "Code checks every field before it is used." },
          { id: "place", title: "Place lookup", text: "The system finds the area named in the email.", check: "Only places in the areas we cover are searched." },
        ],
      },
    ],
    joined: [
      { id: "query", title: "Checked query", text: "The two flows meet here. AI writes a query for the property database.", check: "Code checks the query before it runs. It runs read-only." },
      { id: "ordering", title: "Ordering", text: "Spaces whose business appears to have left come first, then size preference, how well the building suits, and distance.", check: "Spaces known to be taken are left out." },
      { id: "evidence", title: "Availability evidence", text: "The system looks for signs of availability on the web and in public permits.", check: "The system tries to open each page it cites. Unclear cases go to a person." },
      { id: "reply", title: "Excel reply", text: "The list goes out in the reply and as an Excel file, both built from the same finished result.", check: "The email and the Excel file can’t disagree, because both use the same result." },
    ],
  },
  closing: {
    title: "Does your team do research like this by hand?",
    text: "Tell us what your team looks up, checks and writes by hand. We’ll tell you honestly whether AI is the right tool for it.",
    button: "Discuss your workflow",
  },
  nextCase: { label: "Next case study:", id: "ai-admission-counselor", title: "AI Admission Counselor" },
};
