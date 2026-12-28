import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { getCollaborators } from "@/services/dataService";
import { media } from "@/theme/tokens";

const universities = getCollaborators();
const LOGO_HEIGHT = 34;
const GAP = "clamp(44px, 5.4vw, 84px)";
// Enough copies to fill wide screens; the row moves by half of them, then repeats.
const COPIES = 4;
const edges = "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)";

const listSx = {
  listStyle: "none",
  m: 0,
  p: 0,
  display: "flex",
  flex: "0 0 auto",
  alignItems: "center",
  gap: GAP,
  pr: GAP,
  fontSize: 15,
  fontWeight: 600,
  "& li": { display: "flex", alignItems: "center", gap: "10px", whiteSpace: "nowrap", opacity: 0.72, filter: "grayscale(1)", transition: "opacity .25s ease, filter .25s ease" },
  "& img": { display: "block" },
  "& li:hover": { opacity: 1, filter: "none" },
  [media.still]: { flex: "1 1 auto", flexWrap: "wrap", justifyContent: "center", gap: "14px 36px", p: 0, "& + ul": { display: "none" } },
};

// The files are white; light mode shows them dark.
const logoColorSx = (theme) => ({ "& img": { filter: "brightness(0)" }, ...theme.applyStyles("dark", { "& img": { filter: "none" } }) });

// The slowly moving row of co-authors' universities at the foot of the hero. The
// row stops under the mouse.
function UniversityLogos({ label, side }) {
  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "clamp(8px, 1.4vh, 14px)",
        p: `clamp(10px, 2.2vh, 20px) ${side} clamp(11px, 2.4vh, 22px)`,
        borderTop: "1px solid rgba(var(--edge),.16)",
        backgroundColor: "rgba(var(--strip),.86)",
      }}
    >
      <Typography variant="caption" sx={{ lineHeight: 1.4, color: "text.body" }}>{label}</Typography>
      <Box sx={{ alignSelf: "stretch", overflow: "hidden", maskImage: edges }}>
        <Box
          sx={{
            display: "flex",
            width: "max-content",
            animation: "logos 46s linear infinite",
            "@keyframes logos": { to: { transform: "translateX(-50%)" } },
            "&:hover": { animationPlayState: "paused" },
            [media.still]: { animation: "none", width: "auto" },
          }}
        >
          {Array.from({ length: COPIES }, (_, copy) => (
            <Box key={copy} component="ul" aria-hidden={copy > 0 || undefined} sx={[listSx, logoColorSx]}>
              {universities.map((u) => (
                <li key={u.name}>
                  <Image
                    src={`/media/${u.logo}`}
                    alt={copy > 0 || u.label ? "" : u.name}
                    width={Math.round((u.width / u.height) * LOGO_HEIGHT)}
                    height={LOGO_HEIGHT}
                  />
                  {u.label && <span>{u.label}</span>}
                </li>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default UniversityLogos;
