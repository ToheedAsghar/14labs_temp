import { Box } from "@mui/material";
import PauseButton from "@/components/general/PauseButton";
import { getHome } from "@/services/dataService";
import { colors, media, PILL_RADIUS } from "@/theme/tokens";

const { tabs } = getHome().hero;
const TAB_TIME = "7s";

const pillSx = { borderRadius: PILL_RADIUS, backgroundColor: "rgba(var(--pill),.88)", backdropFilter: "blur(14px)" };
const plainButton = { p: 0, border: 0, font: "inherit", cursor: "pointer" };

const tabSx = {
  ...plainButton,
  position: "relative",
  flex: "1 1 auto",
  minWidth: 0,
  minHeight: 44,
  px: "12px",
  backgroundColor: "transparent",
  color: "text.soft",
  fontSize: 14,
  lineHeight: 1.2,
  "&:hover, &[aria-pressed='true']": { color: "text.primary" },
  "&[aria-pressed='true']": { fontWeight: 600 },
};

const fillSx = {
  display: "block",
  width: "100%",
  height: "100%",
  backgroundColor: colors.gold,
  transformOrigin: "0 50%",
  animation: `tab-time ${TAB_TIME} linear both`,
  "@keyframes tab-time": { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
  [media.still]: { animation: "none" }, // no automatic change either
};

// The pause button and one tab per film. The line under the chosen tab fills up;
// when it is full the next tab opens. It waits while the mouse or the keyboard is
// on the tabs. The button also stops the films and the moving logos.
function HeroTabs({ chosen, onChoose, paused, onPause, sx }) {
  return (
    <Box sx={{ display: "flex", gap: "8px", ...sx }}>
      <PauseButton what="the moving pictures" paused={paused} onClick={onPause} sx={{ ...pillSx, "&:hover": { backgroundColor: "rgb(var(--pill))" } }} />
      <Box
        role="group"
        aria-label="Choose a research area"
        sx={{
          ...pillSx,
          flex: "1 1 auto",
          boxSizing: "border-box",
          display: "flex",
          px: "8px",
          "@media (hover:hover)": { "&:hover .tab-fill": { animationPlayState: "paused" } },
          "&:has(:focus-visible) .tab-fill": { animationPlayState: "paused" },
        }}
      >
        {tabs.map((tab, i) => (
          <Box key={tab.label} component="button" type="button" aria-pressed={i === chosen} onClick={() => onChoose(i)} sx={tabSx}>
            {tab.label}
            {i === chosen && (
              <Box
                component="span"
                sx={{ position: "absolute", left: 12, right: 12, bottom: 7, height: 2, borderRadius: "2px", overflow: "hidden", backgroundColor: "rgba(var(--edge),.2)" }}
              >
                <Box component="span" className="tab-fill" onAnimationEnd={() => onChoose((i + 1) % tabs.length)} sx={fillSx} />
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default HeroTabs;
