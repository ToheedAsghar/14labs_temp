"use client";

import { Box, IconButton, Tooltip } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LinkIcon from "@mui/icons-material/Link";
import { useCopy } from "@/lib/useCopy";
import { colors } from "@/theme/tokens";

const targets = [
  { label: "Share on LinkedIn", Icon: LinkedInIcon, url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  { label: "Share on X", Icon: XIcon, url: (u, t) => `https://x.com/intent/post?url=${u}&text=${t}` },
  { label: "Share on WhatsApp", Icon: WhatsAppIcon, url: (u, t) => `https://wa.me/?text=${t}%20${u}` },
];

const iconSx = {
  width: 44,
  height: 44,
  border: `1.5px solid ${colors.field}`,
  color: "text.primary",
  "& svg": { fontSize: 18 },
  "&:hover": { borderColor: colors.ink, backgroundColor: "transparent" },
};

const COPY_LABELS = { idle: "Copy link", copied: "Link copied", failed: "Couldn’t copy" };

// Round share icons: LinkedIn, X, WhatsApp, and copy link.
function ShareLinks({ title }) {
  const { status, copy } = useCopy();

  const open = (url) => {
    const page = encodeURIComponent(window.location.href);
    window.open(url(page, encodeURIComponent(title)), "_blank", "noopener,noreferrer");
  };

  return (
    <Box role="group" aria-label="Share" sx={{ display: "flex", gap: "8px" }}>
      {targets.map(({ label, Icon, url }) => (
        <IconButton key={label} aria-label={label} onClick={() => open(url)} sx={iconSx}><Icon /></IconButton>
      ))}
      <Tooltip title={COPY_LABELS[status]}>
        <IconButton aria-label={COPY_LABELS[status]} onClick={() => copy(window.location.href)} sx={iconSx}><LinkIcon /></IconButton>
      </Tooltip>
      <Box role="status" sx={visuallyHidden}>{status !== "idle" && COPY_LABELS[status]}</Box>
    </Box>
  );
}

export default ShareLinks;
