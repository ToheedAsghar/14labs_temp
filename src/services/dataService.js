import {
  about,
  caseDetails,
  caseStudies,
  collaborators,
  contact,
  contactInfo,
  footerColumns,
  generalCall,
  navItems,
  otherTeamAuthors,
  researchAreas,
  team,
} from "@/data/data";
import { aiEngineering } from "@/data/aiEngineering";
import { films } from "@/data/films";
import { home } from "@/data/home";
import { publications } from "@/data/publications";
import { researchPage } from "@/data/research";
import { newsletter } from "@/data/newsletter";

// Research figures are derived from the publication list so they can't drift
// out of sync with the papers shown on the site.
const countByStatus = (status) => publications.filter((p) => p.status === status).length;

// "Eleven", for counts at the start of a sentence. Larger counts stay as digits.
const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const numberWord = (n) => NUMBER_WORDS[n] ?? String(n);

export const getNavItems = () => navItems;
export const getCaseStudies = () => caseStudies;
export const getFeaturedCase = () => caseStudies.find((c) => c.featured);
export const getCaseDetails = () => caseDetails;
export const getCaseDetail = (id) => caseDetails.find((c) => c.caseId === id);
// The research paragraph gets its paper counts from the publication list.
export const getAiEngineering = () => ({
  ...aiEngineering,
  research: {
    ...aiEngineering.research,
    text: aiEngineering.research.text({ published: countByStatus("published"), review: countByStatus("review") }),
  },
});
export const getAbout = () => about;
export const getContact = () => contact;
export const getGeneralCall = () => generalCall;
export const getFilm = (name) => films[name];
export const getHome = () => home;
export const getResearchPage = () => {
  const intro = researchPage.intro({
    total: numberWord(publications.length),
    published: numberWord(countByStatus("published")),
    review: numberWord(countByStatus("review")),
  });
  return { ...researchPage, intro, meta: { ...researchPage.meta, description: intro } };
};
export const getPublications = () => publications;
export const getResearchAreas = () => researchAreas;
export const getTeam = () => team;
export const getCollaborators = () => collaborators;
export const getContactInfo = () => contactInfo;

// Opens the contact page with a topic chosen: "project", "research" or "other".
export const contactLink = (topic) => `/contact?topic=${topic}`;

export const getPublication = (id) => publications.find((p) => p.id === id);

// Same research topic first, then everything else, keeping the list's order.
// Omit `count` to get all of them.
export const getRelatedPublications = (id, count) => {
  const paper = getPublication(id);
  const others = publications.filter((p) => p.id !== id);
  const sameTopic = others.filter((p) => p.topic === paper?.topic);
  return [...sameTopic, ...others.filter((p) => p.topic !== paper?.topic)].slice(0, count);
};

export const getResearchArea = (topic) => researchAreas.find((area) => area.topics.includes(topic));

const profileNames = new Set(team.flatMap((m) => m.aliases));
const teamAuthorNames = new Set([...profileNames, ...otherTeamAuthors]);
export const isTeamAuthor = (name) => teamAuthorNames.has(name);

// One line for a paper in a list: the first two authors and our own people, "and
// 4 others", then journal and year once it is published. "" without authors.
export const formatByline = (paper) => {
  const named = paper.authors.filter((name, i) => i < 2 || profileNames.has(name));
  const others = paper.authors.length - named.length;
  const authors = named.join(", ") + (others ? ` and ${others} other${others > 1 ? "s" : ""}` : "");
  return [authors, paper.status === "published" && `${paper.venue}, ${paper.year}`].filter(Boolean).join(". ");
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// "2026-03-13" -> "13 March 2026", "2025-12" -> "December 2025"
export const formatPublishedDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return [day, MONTHS[month - 1], year].filter(Boolean).join(" ");
};

// Authors (year). Title. Journal, volume(issue), pages. https://doi.org/...
export const formatCitation = (paper) => {
  const volume = paper.issue ? `${paper.volume}(${paper.issue})` : paper.volume;
  return `${paper.authors.join(", ")} (${paper.year}). ${paper.title}. ${paper.venue}, ${volume}, ${paper.pages}. https://doi.org/${paper.doi}`;
};

// The newsletter's name and sign-up texts. Its issues, the blog and the header menus
// are in newsService.js, which stays on the server.
export const getNewsletter = () => newsletter;
export const formatIssueNumber = (issue) => `Issue ${issue.number}`;

export const getFooterColumns = () => footerColumns;
