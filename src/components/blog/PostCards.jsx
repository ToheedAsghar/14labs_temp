import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { formatPublishedDate } from "@/services/dataService";
import { CARD_RADIUS, colors, IMAGE_RADIUS, media } from "@/theme/tokens";

// Cards for blog posts, newsletter issues and case studies. An item is
// { kicker?, title, date?, summary?, img, position?, href } (see getNewsLinks()).

export const cardGridSx = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0,1fr))",
  gap: "40px clamp(20px, 2.4vw, 32px)",
  [media.compact]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))" },
  [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" },
};

// The whole card is one link; its title is underlined on hover.
const cardSx = {
  "& > a": { display: "block", color: colors.ink, textDecoration: "none", borderRadius: IMAGE_RADIUS },
  "& > a:hover .title": { textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px" },
};

const meta = (item) => [item.kicker, item.date && formatPublishedDate(item.date), item.minutes && `${item.minutes} minute read`].filter(Boolean).join(", ");

// The Find Sites picture is a model with a see-through background: shown whole,
// on a pale blue tile (in dark mode too).
const MODEL_TILE = "#dbe5ef";
const isModel = (img) => img?.startsWith("cases/find-sites");

function Cover({ img, position, ratio, sizes, radius = IMAGE_RADIUS }) {
  return (
    <Box sx={{ position: "relative", aspectRatio: ratio, borderRadius: radius, overflow: "hidden", backgroundColor: isModel(img) ? MODEL_TILE : colors.mist }}>
      {img && <Image src={`/media/${img}`} alt="" fill sizes={sizes} style={{ objectFit: isModel(img) ? "contain" : "cover", objectPosition: position ?? "center" }} />}
    </Box>
  );
}

// Headline list with small thumbnails (side column).
export function NewsList({ items }) {
  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderBottom: `1px solid ${colors.line}` }}>
      {items.map((item) => (
        <Box component="li" key={item.href} sx={{ ...cardSx, borderTop: `1px solid ${colors.line}`, "& > a": { ...cardSx["& > a"], display: "grid", gridTemplateColumns: "minmax(0,1fr) 84px", gap: "16px", py: "16px" } }}>
          <Link href={item.href}>
            <div>
              <Typography className="title" sx={{ fontWeight: 600, lineHeight: 1.35 }}>{item.title}</Typography>
              <Typography sx={{ mt: "4px", fontSize: 14, color: "text.soft" }}>{meta(item)}</Typography>
            </div>
            <Cover img={item.img} ratio="84 / 64" sizes="84px" />
          </Link>
        </Box>
      ))}
    </Box>
  );
}

// Grid card: photo, title, kicker and date, and the summary if there is one.
export function NewsCard({ item }) {
  return (
    <Box sx={cardSx}>
      <Link href={item.href}>
        <Cover img={item.img} position={item.position} ratio="3 / 2" sizes="(min-width: 1440px) 432px, (min-width: 1021px) 31vw, (min-width: 700px) 46vw, 96vw" />
        <Typography className="title" variant="h4" component="h3" sx={{ mt: "16px" }}>{item.title}</Typography>
        <Typography sx={{ mt: "6px", fontSize: 15, color: "text.soft" }}>{meta(item)}</Typography>
        {item.summary && <Typography sx={{ mt: "10px", color: "text.body" }}>{item.summary}</Typography>}
      </Link>
    </Box>
  );
}

// The newest item: a wide photo with the text beside it, or under it when `stacked`.
export function LeadStory({ item, stacked }) {
  const beside = { gridTemplateColumns: "minmax(0,1.25fr) minmax(0,1fr)", gap: "24px clamp(24px, 4vw, 60px)" };
  return (
    <Box
      sx={{
        ...cardSx,
        "& > a": { ...cardSx["& > a"], display: "grid", gap: "20px", alignItems: "center", ...(!stacked && beside), [media.phone]: { gridTemplateColumns: "minmax(0,1fr)" } },
      }}
    >
      <Link href={item.href}>
        <Cover img={item.img} position={item.position} ratio={stacked ? "16 / 9" : "3 / 2"} radius={CARD_RADIUS} sizes="(min-width: 1021px) 56vw, 96vw" />
        <div>
          <Typography className="title" variant="h2" component={stacked ? "h2" : "h3"}>{item.title}</Typography>
          <Typography sx={{ mt: "14px", maxWidth: 760, fontSize: 18, lineHeight: 1.45, color: "text.body" }}>{item.summary}</Typography>
          <Typography sx={{ mt: "14px", fontSize: 15, color: "text.soft" }}>{meta(item)}</Typography>
        </div>
      </Link>
    </Box>
  );
}
