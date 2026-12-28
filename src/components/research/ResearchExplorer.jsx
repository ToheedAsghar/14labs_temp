"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import HeaderSpace from "@/components/common/HeaderSpace";
import PageSection, { pageWidthSx } from "@/components/general/PageSection";
import FieldPicker from "@/components/research/FieldPicker";
import PaperRow, { paperListSx } from "@/components/research/PaperRow";
import { useReducedMotion } from "@/lib/useMediaQuery";
import { colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const ALL = "all";
const statuses = [
  { value: ALL, label: "Any status" },
  { value: "published", label: "Published" },
  { value: "review", label: "Under review" },
];
const statusLabel = (value) => statuses.find((s) => s.value === value).label;
function FilterTabs({ label, options, value, onChange }) {
  return (
    <Box role="group" aria-label={label} sx={{ display: "flex", flexWrap: "wrap", gap: "0 26px" }}>
      {options.map((option) => (
        <Box
          key={option.value}
          component="button"
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          sx={{
            minHeight: 48,
            p: 0,
            mb: "-1px", // its underline covers the line below
            border: 0,
            borderBottom: "3px solid transparent",
            backgroundColor: "transparent",
            color: "text.soft",
            font: "inherit",
            fontSize: 16,
            cursor: "pointer",
            "&:hover": { color: "text.primary" },
            "&[aria-pressed=true]": { color: "text.primary", fontWeight: 600, borderBottomColor: colors.teal },
          }}
        >
          {option.label}
        </Box>
      ))}
    </Box>
  );
}

// The top of /research and its list of papers. The four objects in the picture
// and the text filters set the same field. `fields` are the research fields in
// order, each with its papers ({ id, title, text, byline, status }).
function ResearchExplorer({ title, intro, objects, fields }) {
  const [field, setField] = useState(ALL);
  const [status, setStatus] = useState(ALL);
  const filtersRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const matching = (inField, withStatus) =>
    fields
      .filter((f) => inField === ALL || f.topic === inField)
      .map((f) => ({ ...f, papers: f.papers.filter((p) => withStatus === ALL || p.status === withStatus) }))
      .filter((f) => f.papers.length > 0);

  // A choice that would leave the list empty clears the other filter.
  const chooseField = (value) => {
    setField(value);
    if (!matching(value, status).length) setStatus(ALL);
  };
  const chooseStatus = (value) => {
    setStatus(value);
    if (!matching(field, value).length) setField(ALL);
  };
  const chooseObject = (value) => {
    setField(value);
    setStatus(ALL);
    filtersRef.current.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const groups = matching(field, status);
  const count = groups.reduce((sum, group) => sum + group.papers.length, 0);
  const fieldOptions = [{ value: ALL, label: "All fields" }, ...fields.map((f) => ({ value: f.topic, label: f.title }))];
  const fieldLabel = fieldOptions.find((option) => option.value === field).label;

  return (
    <>
      <Box sx={{ backgroundColor: colors.mist }}>
        <HeaderSpace />
        <Box
          sx={{
            ...pageWidthSx,
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0,1fr))",
            gap: "12px clamp(28px, 4.4vw, 60px)",
            alignItems: "end",
            pt: "clamp(16px, 3.4vh, 34px)",
            [media.medium]: { gridTemplateColumns: "minmax(0,1fr)", pt: "28px" },
          }}
        >
          <Typography variant="h1">{title}</Typography>
          <Typography variant="subtitle1" component="p" sx={{ maxWidth: 520, color: "text.body" }}>{intro}</Typography>
        </Box>
        <FieldPicker picture={objects} fields={fields} value={field} onChange={chooseObject} />
      </Box>

      <PageSection sx={{ pt: "44px" }}>
        <Box
          ref={filtersRef}
          id="papers"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "4px 40px",
            mb: "30px",
            borderBottom: `1px solid ${colors.line}`,
          }}
        >
          <FilterTabs label="Filter by field" options={fieldOptions} value={field} onChange={chooseField} />
          <FilterTabs label="Filter by status" options={statuses} value={status} onChange={chooseStatus} />
        </Box>
        <Box role="status" sx={visuallyHidden}>
          {`${count} ${count === 1 ? "paper" : "papers"}. ${fieldLabel}, ${statusLabel(status).toLowerCase()}.`}
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "56px" }}>
          {groups.map((group) => (
            <Box
              key={group.topic}
              sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0,4fr) minmax(0,8fr)",
                gap: "24px clamp(28px, 4.4vw, 60px)",
                alignItems: "start",
                [media.medium]: { gridTemplateColumns: "minmax(0,1fr)" },
              }}
            >
              <Box sx={{ position: "relative", aspectRatio: "3 / 2", borderRadius: IMAGE_RADIUS, overflow: "hidden" }}>
                <Image src={`/media/${group.img}`} alt={group.imgAlt} fill sizes="(max-width:860px) 100vw, 432px" style={{ objectFit: "cover" }} />
              </Box>
              <div>
                <Typography variant="h3" component="h2" sx={{ mb: "14px" }}>{group.title}</Typography>
                <Box component="ul" sx={paperListSx}>
                  {group.papers.map((paper) => (
                    <PaperRow key={paper.id} {...paper} label={statusLabel(paper.status)} />
                  ))}
                </Box>
              </div>
            </Box>
          ))}
        </Box>
      </PageSection>
    </>
  );
}

export default ResearchExplorer;
