"use client";

import { useState } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";
import Xarrow, { Xwrapper } from "react-xarrows";
import PageSection from "@/components/general/PageSection";
import { CARD_PAD, CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

const nodeSx = {
  position: "relative",
  zIndex: 1, // above the connecting lines
  boxSizing: "border-box",
  gap: "10px",
  minWidth: 220,
  minHeight: 52,
  px: "16px",
  border: `1.5px solid ${colors.field}`,
  borderRadius: IMAGE_RADIUS,
  backgroundColor: colors.card,
  font: "inherit",
  lineHeight: 1.3,
  "&::before": { content: '""', flex: "0 0 auto", width: 10, height: 10, borderRadius: "50%", backgroundColor: colors.bar },
  "&:hover": { borderColor: colors.ink },
  "&[aria-pressed='true']": { borderColor: colors.gold, boxShadow: `0 0 0 1px ${colors.gold}`, fontWeight: 600, "&::before": { backgroundColor: colors.gold } },
  [media.phone]: { minWidth: 0, flex: "1 1 0", px: "10px", fontSize: 15 },
};

// Clickable diagram; the selected agent is described below it. (Find Sites has its
// own version, findSites/FlowDiagram.)
function SingleCasePipeline({ casePipeline }) {
  const { title, text, nodes, layout, edges, defaultNode } = casePipeline;
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const [selectedId, setSelectedId] = useState(defaultNode ?? nodes[0].id);
  const selected = byId[selectedId];

  return (
    // `id` is the target of the "See the architecture" button.
    <PageSection id="architecture" tone="mist">
      <Typography variant="h2">{title}</Typography>
      <Typography sx={{ mt: "14px", mb: "32px", color: "text.body" }}>{text}</Typography>

      <Xwrapper>
        <Box sx={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" }}>
          {layout.map((row) => (
            <Box key={row.join()} sx={{ display: "flex", justifyContent: "center", gap: "48px", width: "100%", [media.phone]: { gap: "14px" } }}>
              {row.map((id) => (
                <ButtonBase key={id} id={id} disableRipple aria-pressed={id === selectedId} onClick={() => setSelectedId(id)} sx={nodeSx}>
                  {byId[id].label}
                </ButtonBase>
              ))}
            </Box>
          ))}
          {edges.map(([start, end]) => (
            <Xarrow key={start} start={start} end={end} showHead={false} strokeWidth={1.5} color={colors.field} path="grid" />
          ))}
        </Box>
      </Xwrapper>

      <Box aria-live="polite" sx={{ maxWidth: 760, mx: "auto", mt: "36px", p: CARD_PAD, borderRadius: CARD_RADIUS, backgroundColor: colors.card }}>
        <Typography variant="h4" component="h3">{selected.label}</Typography>
        <Typography sx={{ mt: "8px", color: "text.body" }}>{selected.desc}</Typography>
      </Box>
    </PageSection>
  );
}

export default SingleCasePipeline;
