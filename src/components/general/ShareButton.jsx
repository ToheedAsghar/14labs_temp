"use client";

import { Box, Button } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { useCopy } from "@/lib/useCopy";
import { textButtonSx } from "@/theme/tokens";

const labels = { idle: "Share", copied: "Link copied", failed: "Couldn’t copy the link" };

// Opens the device share sheet where available (mostly phones); otherwise
// copies the page link and confirms with "Link copied".
function ShareButton({ title }) {
  const { status, copy } = useCopy();

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // The visitor closed the share sheet; nothing to do.
      }
      return;
    }
    copy(url);
  };

  return (
    <>
      <Button onClick={share} sx={textButtonSx}>{labels[status]}</Button>
      <Box component="span" role="status" sx={visuallyHidden}>{status !== "idle" && labels[status]}</Box>
    </>
  );
}

export default ShareButton;
