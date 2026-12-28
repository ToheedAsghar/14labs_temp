// Sizes, spacing and colour names shared by the whole site. Colour values live
// in src/contexts/ThemeContext.jsx; use the names here instead of hex values.

// ---- Page layout ----
// Every section uses these, so its content lines up with the header.
export const PAGE_MAX_WIDTH = 1440;
export const PAGE_X = "clamp(18px, 3.4vw, 44px)";
export const SECTION_Y = "clamp(48px, 5.6vw, 72px)";
// Inner padding of cards and panels.
export const CARD_PAD = "clamp(18px, 1.9vw, 24px)";

// ---- Header ----
// Space a page leaves at the top for the floating header (see HeaderSpace).
export const HEADER_SPACE = "76px";
// Sections stop this far from the top on /#anchor jumps, just below the header (set
// once, as scroll-padding on the page).
export const NAV_SCROLL_MARGIN = "84px";

// ---- Corners ----
export const CARD_RADIUS = "8px";
export const IMAGE_RADIUS = "6px";
export const PILL_RADIUS = "999px";

// ---- Media queries of the design ----
export const media = {
  phone: "@media (max-width:699.95px)",
  tablet: "@media (min-width:700px) and (max-width:1020px)",
  compact: "@media (max-width:1020px)", // the header shows its menu button
  medium: "@media (max-width:860px)",
  narrow: "@media (max-width:760px)",
  small: "@media (max-width:520px)",
  still: "@media (prefers-reduced-motion:reduce)",
};

// ---- Colours ----
const v = (name) => `var(--mui-palette-${name})`;
export const colors = {
  page: v("background-default"),
  mist: v("background-mist"), // pale panel
  card: v("background-paper"),
  ink: v("text-primary"), // headings
  body: v("text-body"),
  soft: v("text-soft"), // quiet text
  line: v("divider"),
  field: v("field"), // input borders
  link: v("link"),
  button: v("inkButton"), // background of the dark button
  bar: v("bar"), // main colour in charts and diagrams
  error: v("error-main"),
  // The same in light and dark mode.
  navy: v("brand-navy"),
  onNavy: v("brand-onNavy"), // quiet text on navy
  navyLine: v("brand-navyLine"),
  teal: v("brand-teal"),
  tealRule: v("brand-tealRule"), // underlines
  gold: v("brand-gold"), // small marks on the chosen item
};

// ---- Fonts, self-hosted by next/font in the root layout ----
export const FONT_SANS = "var(--font-sans), 'Helvetica Neue', Arial, sans-serif";
// Only for long reading text on paper and newsletter pages.
export const FONT_SERIF = "var(--font-serif), Georgia, serif";
// Style of that reading text.
export const readingSx = { fontFamily: FONT_SERIF, fontSize: 18, lineHeight: 1.65 };

// ---- Shared styles ----
// A plain text button, underlined like a link.
export const textButtonSx = {
  minWidth: 0,
  minHeight: 44,
  p: 0,
  border: 0,
  backgroundColor: "transparent",
  color: "text.primary",
  font: "inherit",
  fontSize: 15,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "5px",
  cursor: "pointer",
  "&:hover": { backgroundColor: "transparent", color: "link", textDecoration: "underline" },
};

// Text beside a narrower column, on paper, newsletter and case study pages.
export const articleGridSx = {
  display: "grid",
  gridTemplateColumns: "minmax(0,7fr) minmax(0,4fr)",
  gap: "48px clamp(36px, 7vw, 100px)",
  alignItems: "start",
  [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" },
};
