import Image from "next/image";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import { colors, media, PAGE_X } from "@/theme/tokens";

// Page header with the title and `children` on the left and a photo filling the
// right half; on phones the photo goes below the text. `image` is
// { img, alt?, position? }, with img under public/media/.
function SplitHero({ title, image, children }) {
  return (
    <Box component="header" sx={{ backgroundColor: colors.mist }}>
      <HeaderSpace />
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
        <Box
          sx={{
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "40px",
            // The left edge lines up with the page's 1440px column on wide screens.
            p: `clamp(36px, 5vw, 64px) ${PAGE_X} clamp(36px, 4.4vw, 56px) max(${PAGE_X}, calc(50vw - 676px))`,
          }}
        >
          <Typography component="h1" sx={{ fontSize: "clamp(26px, 2.8vw, 36px)", lineHeight: 1.1, letterSpacing: "-0.032em", fontWeight: 600 }}>{title}</Typography>
          <div>{children}</div>
        </Box>
        {image && (
          // As tall as a 3:2 photo of this width, within limits.
          <Box sx={{ position: "relative", overflow: "hidden", minHeight: 300, maxHeight: 620, "&::before": { content: '""', display: "block", pt: "66.67%" }, [media.phone]: { height: 300, "&::before": { display: "none" } } }}>
            <Image
              src={`/media/${image.img}`}
              alt={image.alt ?? ""}
              fill
              preload
              sizes="(min-width: 700px) 50vw, 100vw"
              style={{ objectFit: "cover", objectPosition: image.position ?? "center" }}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default SplitHero;
