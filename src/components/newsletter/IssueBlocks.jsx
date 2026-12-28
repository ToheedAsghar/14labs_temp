import Image from "next/image";
import { Box } from "@mui/material";
import IssueChart from "@/components/newsletter/IssueCharts";
import { parseInline } from "@/lib/richText";
import { CARD_RADIUS, colors, FONT_SANS } from "@/theme/tokens";

// Renders a section's blocks (format in src/lib/richText.js), for newsletter
// issues and blog posts. Paragraphs and lists take the font of the page around them.

export function InlineText({ text }) {
  return parseInline(text).map((node, i) => {
    switch (node.type) {
      case "strong":
        return <Box component="strong" key={i} sx={{ fontWeight: 600 }}>{node.text}</Box>;
      case "em":
        return <em key={i}>{node.text}</em>;
      case "link":
        return (
          // Links to our own pages ("/contact") stay in the same tab.
          <Box
            component="a"
            key={i}
            href={node.href}
            {...(!node.href.startsWith("/") && { target: "_blank", rel: "noopener noreferrer" })}
            sx={{ color: colors.link, textUnderlineOffset: "4px", overflowWrap: "anywhere" }}
          >
            {node.text}
          </Box>
        );
      default:
        return node.text;
    }
  });
}

const BLOCK_GAP = "22px";

function List({ items, ordered }) {
  return (
    <Box component={ordered ? "ol" : "ul"} sx={{ m: `0 0 ${BLOCK_GAP}`, pl: "24px", "& li": { mb: "12px", pl: "4px" } }}>
      {items.map((item) => <li key={item}><InlineText text={item} /></li>)}
    </Box>
  );
}

// Numbered rows between thin lines.
function StepList({ items }) {
  return (
    <Box component="ol" sx={{ listStyle: "none", m: `0 0 ${BLOCK_GAP}`, p: 0, borderBottom: `1px solid ${colors.line}` }}>
      {items.map((item, i) => (
        <Box component="li" key={item} sx={{ display: "grid", gridTemplateColumns: "32px minmax(0,1fr)", py: "14px", borderTop: `1px solid ${colors.line}` }}>
          <Box component="span" aria-hidden="true" sx={{ fontWeight: 600, color: colors.soft }}>{i + 1}</Box>
          <span><InlineText text={item} /></span>
        </Box>
      ))}
    </Box>
  );
}

const tableSx = {
  width: "100%",
  borderCollapse: "collapse",
  borderBottom: `1px solid ${colors.line}`,
  fontFamily: FONT_SANS,
  fontSize: 15,
  lineHeight: 1.4,
  textAlign: "left",
  "& th": { fontWeight: 600 },
  "& thead th": { p: "0 18px 10px 0", color: colors.soft },
  "& tbody th, & td": { p: "12px 18px 12px 0", borderTop: `1px solid ${colors.line}`, verticalAlign: "top" },
};

// Scrolls sideways inside its own box on narrow screens.
function Table({ head, rows, label }) {
  return (
    <Box tabIndex={0} role="region" aria-label={label ?? head.join(", ")} sx={{ overflowX: "auto", mb: BLOCK_GAP }}>
      <Box component="table" sx={{ ...tableSx, minWidth: head.length * 160 }}>
        <thead>
          <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (i === 0 ? <th key={i} scope="row"><InlineText text={cell} /></th> : <td key={i}><InlineText text={cell} /></td>))}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}

// Charts are drawn on white, so they sit on a white tile in both colour modes.
// Clicking opens the full-size image (small chart text is hard to read on phones).
// Photos (`photo: true`) skip the white tile.
function Figure({ src, alt, width, height, photo }) {
  const tile = !photo && { p: "clamp(8px, 1.6vw, 16px)", backgroundColor: "common.white", border: `1px solid ${colors.line}` };
  return (
    <Box component="figure" sx={{ m: "44px 0", overflow: "hidden", borderRadius: CARD_RADIUS, ...tile }}>
      <Box component="a" href={`/media/${src}`} target="_blank" rel="noopener" title="Open full size" sx={{ display: "block", cursor: "zoom-in", "&&:focus-visible": { outlineOffset: "-3px" } }}>
        <Image
          src={`/media/${src}`}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1440px) 797px, (min-width: 1021px) 56vw, 96vw"
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </Box>
    </Box>
  );
}

// `label` names a table for screen readers, e.g. the section's heading.
export function Block({ block, label }) {
  if (typeof block === "string") return <Box component="p" sx={{ m: `0 0 ${BLOCK_GAP}` }}><InlineText text={block} /></Box>;
  switch (block.type) {
    case "note":
      // `emailOnly`: the caption of an image that is a chart with its own caption here.
      if (block.emailOnly) return null;
      return (
        <Box component="p" sx={{ m: `0 0 ${BLOCK_GAP}`, fontFamily: FONT_SANS, fontSize: 15, lineHeight: 1.45, color: colors.soft, "figure + &": { mt: "-30px" } }}>
          <InlineText text={block.text} />
        </Box>
      );
    case "list":
      return block.variant === "steps" ? <StepList items={block.items} /> : <List items={block.items} ordered={block.ordered} />;
    case "table":
      return <Table head={block.head} rows={block.rows} label={label && `${label}, table`} />;
    case "figure":
      return block.chart ? <IssueChart {...block} /> : <Figure {...block} />;
    case "quote":
      return (
        <Box component="blockquote" sx={{ m: "36px 0", p: "2px 0 2px 24px", borderLeft: `3px solid ${colors.gold}`, fontFamily: FONT_SANS }}>
          <Box component="p" sx={{ m: 0, fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: 1.25, letterSpacing: "-0.018em", fontWeight: 600 }}>&ldquo;{block.text}&rdquo;</Box>
          {block.cite && <Box component="footer" sx={{ mt: "10px", fontSize: 15, lineHeight: 1.45, color: colors.soft }}>{block.cite}</Box>}
        </Box>
      );
    default:
      return null;
  }
}
