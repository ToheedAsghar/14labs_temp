"use client";

import { Fragment, useState } from "react";
import { Box, Typography } from "@mui/material";
import CtaButton from "@/components/general/CtaButton";
import PageSection from "@/components/general/PageSection";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS } from "@/theme/tokens";

// Below this width the diagram runs from top to bottom.
const STACKED = "@media (max-width:900px)";

const mapSx = {
  display: "grid",
  gridTemplateColumns: "repeat(7, minmax(0,1fr))",
  gridTemplateRows: "auto 58px auto 58px",
  gap: "8px 28px",
  [STACKED]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))", gridTemplateRows: "none", gap: "26px 12px" },
};

const labelSx = { alignSelf: "end", fontSize: 15, lineHeight: 1.5, color: "text.soft", [STACKED]: { mb: "-14px" } };

const boxSx = {
  width: "100%",
  height: "100%",
  minHeight: 58,
  p: "6px 10px",
  border: 0,
  borderRadius: IMAGE_RADIUS,
  backgroundColor: colors.mist,
  color: "text.primary",
  font: "inherit",
  fontSize: 15,
  lineHeight: 1.25,
  fontWeight: 600,
  cursor: "pointer",
  transition: "background-color .2s ease",
  "&:hover": { boxShadow: `inset 0 0 0 1.5px ${colors.ink}` },
  '&[aria-pressed="true"]': { backgroundColor: "brand.teal", color: "brand.navy", boxShadow: "none" },
  [STACKED]: { minHeight: 54 },
};

const arrowSx = {
  position: "absolute",
  width: 22,
  height: 12,
  left: "calc(100% + 3px)",
  top: "50%",
  mt: "-6px",
  color: colors.field,
  [STACKED]: { left: "50%", top: "calc(100% + 7px)", m: "0 0 0 -11px", transform: "rotate(90deg)" },
};

const Arrow = () => (
  <Box component="svg" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" sx={arrowSx}>
    <path d="M1 6h19M15.5 1.5L20 6l-4.5 4.5" />
  </Box>
);

// `area` and `stacked` are its places in the wide and in the stacked grid.
function Step({ step, area, stacked, middle, last, chosen, onChoose }) {
  return (
    <Box sx={{ position: "relative", minWidth: 0, gridArea: area, ...(middle && { alignSelf: "center", height: 58 }), [STACKED]: { gridArea: stacked, height: "auto" } }}>
      <Box component="button" type="button" aria-pressed={chosen} onClick={onChoose} sx={boxSx}>{step.title}</Box>
      {!last && <Arrow />}
    </Box>
  );
}

// Shows `children(step)` for the chosen step in a box as tall as its longest
// step, so the page doesn't jump when another one is chosen.
function SteadyBox({ steps, current, sx, children }) {
  return (
    <Box sx={{ display: "grid", "& > *": { gridArea: "1 / 1" }, ...sx }}>
      <div aria-live="polite">{children(current)}</div>
      {steps.map((step) => <Box key={step.id} aria-hidden="true" sx={{ visibility: "hidden" }}>{children(step)}</Box>)}
    </Box>
  );
}

// Two flows of steps that lead into one, left to right. Choosing a step shows
// what happens there and how it is checked; Back and Next walk through them all.
function FlowDiagram({ architecture }) {
  const { title, text, checkLabel, initial, flows, joined } = architecture;
  const steps = [...flows.flatMap((flow) => flow.steps), ...joined];
  const [at, setAt] = useState(() => steps.findIndex((step) => step.id === initial));
  const stepProps = (step) => ({ step, chosen: step === steps[at], onChoose: () => setAt(steps.indexOf(step)) });

  const walk = (label, to) => {
    const possible = to >= 0 && to < steps.length;
    // Not `disabled`, which would drop the keyboard focus at the first and last step.
    return (
      <CtaButton variant="alt" arrow={false} aria-disabled={!possible} onClick={() => possible && setAt(to)} sx={{ flex: "0 0 auto", px: "18px", '&[aria-disabled="true"]': { opacity: 0.45, cursor: "default" } }}>
        {label}
      </CtaButton>
    );
  };

  return (
    <PageSection id="architecture">
      <Typography variant="h2">{title}</Typography>
      <Typography sx={{ mt: "12px", mb: "28px", maxWidth: 620, color: "text.primary" }}>{text}</Typography>

      <Box role="group" aria-label="Steps of the system" sx={mapSx}>
        {flows.map((flow, f) => (
          <Fragment key={flow.label}>
            <Typography sx={{ ...labelSx, gridArea: `${1 + 2 * f} / 1 / auto / 4`, [STACKED]: { ...labelSx[STACKED], gridArea: `1 / ${f + 1}` } }}>{flow.label}</Typography>
            {flow.steps.map((step, i) => <Step key={step.id} {...stepProps(step)} area={`${2 + 2 * f} / ${i + 1}`} stacked={`${i + 2} / ${f + 1}`} />)}
          </Fragment>
        ))}
        {joined.map((step, i) => (
          <Step key={step.id} {...stepProps(step)} area={`2 / ${4 + i} / 5`} stacked={`${5 + i} / 1 / auto / 3`} middle={i > 0} last={i === joined.length - 1} />
        ))}
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "18px 40px", minHeight: 176, mt: "20px", p: `22px ${CARD_PAD}`, borderRadius: CARD_RADIUS, backgroundColor: colors.mist }}>
        <SteadyBox steps={steps} current={steps[at]} sx={{ flex: "1 1 420px", maxWidth: 640 }}>
          {(step) => (
            <>
              <Typography variant="h4" component={step === steps[at] ? "h3" : "p"}>{step.title}</Typography>
              <Typography sx={{ mt: "6px", color: "text.body" }}>{step.text}</Typography>
            </>
          )}
        </SteadyBox>
        <SteadyBox steps={steps} current={steps[at]} sx={{ flex: "1 1 280px", maxWidth: 420 }}>
          {(step) => (
            <>
              <Typography sx={{ fontWeight: 600, color: "text.primary" }}>{checkLabel}</Typography>
              <Typography sx={{ mt: "5px", color: "text.body" }}>{step.check}</Typography>
            </>
          )}
        </SteadyBox>
        <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {walk("Back", at - 1)}
          {walk("Next", at + 1)}
          <Typography component="span" sx={{ fontSize: 15, color: "text.soft", whiteSpace: "nowrap" }}>{at + 1} of {steps.length}</Typography>
        </Box>
      </Box>
    </PageSection>
  );
}

export default FlowDiagram;
