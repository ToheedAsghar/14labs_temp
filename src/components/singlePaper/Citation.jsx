"use client";

import { Box, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import CtaButton from "@/components/general/CtaButton";
import { useCopy } from "@/lib/useCopy";

const labels = { idle: "Copy citation", copied: "Copied", failed: "Select the text to copy it" };

function Citation({ text }) {
  const { status, copy } = useCopy();
  return (
    <div>
      <Typography sx={{ mb: "16px", fontSize: 15, lineHeight: 1.55, color: "text.body", overflowWrap: "anywhere" }}>{text}</Typography>
      <CtaButton type="button" variant="alt" arrow={false} onClick={() => copy(text)}>{labels[status]}</CtaButton>
      <Box role="status" sx={visuallyHidden}>{status !== "idle" && labels[status]}</Box>
    </div>
  );
}

export default Citation;
