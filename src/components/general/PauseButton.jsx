import { Box } from "@mui/material";
import { media, PILL_RADIUS } from "@/theme/tokens";

const icon = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

// Round button that holds or restarts everything that moves. `what` names it for
// screen readers ("the film"). Its colours come from `sx`.
const PauseButton = ({ what, paused, onClick, sx }) => (
  <Box
    component="button"
    type="button"
    aria-label={`${paused ? "Play" : "Pause"} ${what}`}
    onClick={onClick}
    sx={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flex: "0 0 auto",
      width: 44,
      height: 44,
      p: 0,
      border: 0,
      borderRadius: PILL_RADIUS,
      color: "text.primary",
      cursor: "pointer",
      ...sx,
      [media.still]: { display: "none" }, // nothing moves
    }}
  >
    <svg {...icon}><path d={paused ? "M5 3.2v9.6L12.6 8z" : "M5.5 3.5v9M10.5 3.5v9"} /></svg>
  </Box>
);

export default PauseButton;
