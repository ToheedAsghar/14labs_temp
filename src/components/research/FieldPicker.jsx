import Image from "next/image";
import { Box } from "@mui/material";
import { colors, media, PAGE_X } from "@/theme/tokens";

// Column edges between the objects in the picture.
const COLUMNS = "26% 26.5% 24.5% 23%";
const NAME_HEIGHT = 48;

// The picture of four objects, one per research field. Each button covers its
// object and carries the field's name below it.
function FieldPicker({ picture, fields, value, onChange }) {
  return (
    <Box
      sx={{
        boxSizing: "border-box",
        // Also limited by the screen's height, so the names stay on a laptop's first screen.
        maxWidth: "min(1060px, calc(150vh + 40px))",
        mx: "auto",
        p: `clamp(12px, 2.6vh, 26px) ${PAGE_X} 24px`,
        [media.medium]: { px: "8px", pb: "18px" },
      }}
    >
      <Box
        role="group"
        aria-label="Show papers in one field"
        sx={{ position: "relative", display: "grid", gridTemplateColumns: COLUMNS, gridTemplateRows: `auto ${NAME_HEIGHT}px`, rowGap: "4px" }}
      >
        <Box sx={{ gridArea: "1 / 1 / 2 / -1", "& img": { display: "block", width: "100%", height: "auto" } }}>
          <Image src={`/media/${picture.img}`} alt={picture.alt} width={picture.width} height={picture.height} sizes="(max-width:1060px) 100vw, 980px" preload />
        </Box>
        {fields.map((field, i) => (
          <Box
            key={field.topic}
            component="button"
            type="button"
            aria-pressed={field.topic === value}
            onClick={() => onChange(field.topic)}
            sx={{
              gridArea: `1 / ${i + 1} / 3 / ${i + 2}`,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              p: 0,
              border: 0,
              backgroundColor: "transparent",
              color: "text.primary",
              font: "inherit",
              cursor: "pointer",
              "& b": { fontSize: 17, fontWeight: 600, textDecorationColor: colors.tealRule, textDecorationThickness: "2px", textUnderlineOffset: "6px" },
              "&:hover b, &[aria-pressed=true] b": { textDecorationLine: "underline" },
              "& small": { display: "block", fontSize: 15, color: "text.soft" },
              [media.medium]: { "& b": { fontSize: 13.5 }, "& small": { display: "none" } },
              "@media (max-width:359.95px)": { "& b": { fontSize: 12 } },
            }}
          >
            <Box component="span" sx={{ minHeight: NAME_HEIGHT, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <b>{field.title}</b>
              <small>{field.object}</small>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default FieldPicker;
