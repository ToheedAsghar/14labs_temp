"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import PageSection from "@/components/general/PageSection";
import { contactLink, getHome, getPublications, getResearchAreas } from "@/services/dataService";
import { colors, media } from "@/theme/tokens";

const { focus } = getHome();
const HASH = "#focus-";

// How many papers each field has, from the publication list.
const fields = getResearchAreas().map((area) => {
  const count = getPublications().filter((p) => area.topics.includes(p.topic)).length;
  return { ...area, topic: area.topics[0], count: `${count} ${count === 1 ? "paper" : "papers"}` };
});

const subscribeToHash = (onChange) => {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
};
const useHash = () => useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");

// The field on show: the one in the address (/#focus-energy, used by the header
// menu) until the visitor picks another one.
function useField() {
  const hash = useHash();
  const [pick, setPick] = useState(null);
  const linked = hash.startsWith(HASH) ? hash.slice(HASH.length) : "";
  const wanted = pick && pick.hash === hash ? pick.topic : linked;
  const current = fields.find((field) => field.topic === wanted) ?? fields[0];
  const choose = (topic) => {
    // Keep a field in the address up to date, so the same menu link works again.
    if (linked) window.history.replaceState(null, "", HASH + topic);
    setPick({ topic, hash: window.location.hash });
  };
  return [current, choose];
}

const listSx = {
  display: "flex",
  flexDirection: "column",
  borderBottom: `1px solid ${colors.navyLine}`,
  [media.compact]: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "0 24px", borderBottom: 0 },
};

const fieldButtonSx = {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: "16px",
  minHeight: 72,
  p: "18px 0",
  border: 0,
  borderTop: `1px solid ${colors.navyLine}`,
  backgroundColor: "transparent",
  color: "#aab3d8",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer",
  "&:hover, &[aria-pressed='true']": { color: "common.white" },
  "& > span": { fontSize: "clamp(22px, 2.1vw, 28px)", lineHeight: 1.2, letterSpacing: "-0.02em", fontWeight: 600 },
  "&[aria-pressed='true'] > span": { textDecoration: "underline", textDecorationColor: colors.gold, textDecorationThickness: "3px", textUnderlineOffset: "8px" },
  "& small": { fontSize: 15 },
  [media.narrow]: { flexDirection: "column", gap: "2px", minHeight: 60, py: "12px" },
};

const paperLinkSx = {
  display: "block",
  py: "5px",
  fontSize: 15,
  lineHeight: 1.4,
  color: "common.white",
  textDecorationColor: "#7d86c4",
  textUnderlineOffset: "4px",
  "&:hover": { textDecorationColor: colors.gold, textDecorationThickness: "2px" },
};

const ColumnTitle = ({ children }) => <Typography component="h4" sx={{ mb: "8px", fontSize: 15, lineHeight: 1.4, fontWeight: 600 }}>{children}</Typography>;

const FieldDetail = ({ field, show }) => (
  <Box
    sx={{
      display: show ? "flex" : "none",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "28px",
      minHeight: 348,
      pt: "18px",
      [media.compact]: { minHeight: 0, pt: 0 },
    }}
  >
    <Typography component="h3" sx={{ maxWidth: "30em", fontSize: "clamp(20px, 1.7vw, 24px)", lineHeight: 1.36, letterSpacing: "-0.014em", fontWeight: 500 }}>{field.text}</Typography>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0,1fr))",
        gap: "24px clamp(24px, 3vw, 48px)",
        width: "100%",
        [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" },
      }}
    >
      <div>
        <ColumnTitle>Read the research</ColumnTitle>
        {field.papers.map((paper) => (
          <Box key={paper.id} component={Link} href={`/research/${paper.id}`} sx={paperLinkSx}>{paper.label}</Box>
        ))}
      </div>
      <div>
        <ColumnTitle>Open to collaboration on</ColumnTitle>
        <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, fontSize: 15, lineHeight: 1.45, color: "brand.onNavy", "& li": { py: "5px" } }}>
          {field.directions.map((direction) => <li key={direction}>{direction}</li>)}
        </Box>
      </div>
    </Box>
    <CtaButton href={contactLink("research")} variant="white" arrow={false} sx={{ [media.small]: { flex: "0 0 auto" } }}>{field.ask}</CtaButton>
  </Box>
);

// "Our focus": the four research fields, one open at a time.
function FocusFields() {
  const [current, choose] = useField();
  return (
    <PageSection id="research-areas" tone="navy" sx={{ position: "relative" }}>
      {/* Targets of /#focus-<topic>: all at the top of the section, so the heading
          and the opened field are both in view below the header. */}
      {fields.map((field) => (
        <Box key={field.topic} component="span" id={`focus-${field.topic}`} sx={{ position: "absolute", top: 0, scrollMarginTop: "-48px" }} />
      ))}
      <Typography variant="h2" sx={{ mb: "8px" }}>{focus.title}</Typography>
      <Typography variant="subtitle1" component="p" sx={{ mb: "32px", maxWidth: 620, color: "brand.onNavy" }}>{focus.text}</Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1.9fr)",
          gap: "28px clamp(32px, 5vw, 80px)",
          alignItems: "start",
          [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" },
        }}
      >
        <Box role="group" aria-label="Choose a field" sx={listSx}>
          {fields.map((field) => (
            <Box key={field.topic} component="button" type="button" aria-pressed={field === current} onClick={() => choose(field.topic)} sx={fieldButtonSx}>
              <span>{field.title}</span>
              <small>{field.count}</small>
            </Box>
          ))}
        </Box>
        <div>
          {fields.map((field) => <FieldDetail key={field.topic} field={field} show={field === current} />)}
        </div>
      </Box>
    </PageSection>
  );
}

export default FocusFields;
