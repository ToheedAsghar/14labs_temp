import { Box, Typography } from "@mui/material";
import { colors, FONT_SANS, media } from "@/theme/tokens";

// The charts of issue 2, drawn in the site's colours so they work in light and
// dark mode. A figure in src/data/newsletter.js picks one by its `chart` name.

const PALE_TEAL = "#8fe3d3"; // average fields, only used in these charts
const FOLD = "@media (max-width:640px)";

const Square = ({ x, y, size, fill }) => <rect x={x} y={y} width={size} height={size} fill={fill} />;

function Legend({ items }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", mb: "18px", fontSize: 15 }}>
      {items.map(([label, color]) => (
        <Box component="span" key={label} sx={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <Box component="span" aria-hidden="true" sx={{ width: 12, height: 12, backgroundColor: color }} />
          {label}
        </Box>
      ))}
    </Box>
  );
}

const pairSx = { display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "26px 40px", [media.narrow]: { gridTemplateColumns: "minmax(0,1fr)" } };

// `count` squares in columns of ten, from `x`; those after the first 100 are gold.
const waterSquares = (count, x) =>
  Array.from({ length: count }, (_, i) => (
    <Square key={`${x}-${i}`} x={x + Math.floor(i / 10) * 17} y={(i % 10) * 17} size={14} fill={i < 100 ? colors.bar : colors.gold} />
  ));

function Water() {
  return (
    <>
      <svg
        viewBox="0 0 530 168"
        role="img"
        aria-label="Left: 100 squares for the water that rain and rivers put back in Punjab each year. Right: the same 100 squares plus about 67 more for the extra water pumped out."
        style={{ display: "block", width: "100%", height: "auto" }}
      >
        {waterSquares(100, 0)}
        {waterSquares(167, 234)}
      </svg>
      <Box sx={{ display: "grid", gridTemplateColumns: "170fr 64fr 296fr", mt: "12px", fontSize: 15, lineHeight: 1.4 }}>
        <span>Put back each year</span>
        <span />
        <span>Pumped out each year</span>
      </Box>
    </>
  );
}

function Seesaw() {
  const strongSx = { display: "block", fontSize: 18, lineHeight: 1.65, fontWeight: 600 };
  return (
    <div role="img" aria-label="A level seesaw. On the left, a large block for the deep network, with an error of 273 kg per hectare. On the right, a small block for “same as last year”, with an error of 275 kg.">
      <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", px: "3%" }}>
        <Box
          sx={{
            flex: "0 1 270px",
            boxSizing: "border-box",
            minHeight: 210,
            p: "18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "brand.navyHover",
            color: "common.white",
          }}
        >
          <span>
            <Box component="b" sx={strongSx}>Deep network</Box>
            <Box component="span" sx={{ display: "block", mt: "6px", fontSize: 15, lineHeight: 1.45 }}>Three kinds of layers. Soil, weather and satellite data. 275 districts, 23 years.</Box>
          </span>
          <Box component="b" sx={strongSx}>Error 273 kg/ha</Box>
        </Box>
        <Box sx={{ flex: "0 1 200px", boxSizing: "border-box", p: "14px 18px", backgroundColor: colors.gold, color: colors.navy }}>
          <Box component="b" sx={{ ...strongSx, lineHeight: 1.25 }}>“Same as last year”</Box>
          <Box component="span" sx={{ display: "block", m: "4px 0 8px", fontSize: 15, lineHeight: 1.65 }}>One number, no training.</Box>
          <Box component="b" sx={strongSx}>Error 275 kg/ha</Box>
        </Box>
      </Box>
      <Box sx={{ height: 8, backgroundColor: colors.ink }} />
      <svg viewBox="0 0 80 46" style={{ display: "block", width: 80, margin: "0 auto" }}><path d="M40 0L66 46H14z" fill={colors.field} /></svg>
    </div>
  );
}

const LINKS = ["Free data", "Model", "Beats “last year”", "Gives a range: only 2 of 37 do", "Tested in a new place", "Checked in a bad year"];
const BROKEN_LINK = 3;

function Chain() {
  return (
    <Box
      component="ol"
      sx={{ listStyle: "none", m: 0, p: "0 4px", display: "grid", gridTemplateColumns: "repeat(6, minmax(0,1fr))", gap: "22px 0", fontSize: 15, lineHeight: 1.3, textAlign: "center", [FOLD]: { gridTemplateColumns: "repeat(3, minmax(0,1fr))" } }}
    >
      {LINKS.map((label, i) => (
        <li key={label}>
          <svg viewBox="0 0 120 56" aria-hidden="true" fill="none" strokeWidth="9" style={{ display: "block", width: "100%", overflow: "visible" }}>
            {i === BROKEN_LINK ? (
              <path d="M50 6H28a22 22 0 0 0 0 44H50M72 6H92a22 22 0 0 1 0 44H72" stroke={colors.gold} />
            ) : (
              <rect x="1" y="6" width="118" height="44" rx="22" stroke={colors.bar} />
            )}
          </svg>
          <Box component="span" sx={{ display: "block", mt: "12px", px: "4px", fontWeight: i === BROKEN_LINK ? 600 : 400 }}>{label}</Box>
        </li>
      ))}
    </Box>
  );
}

// Test years ("x") of eight states (rows) over twelve years (columns).
const SPLITS = {
  "Random split": ["x...x..x.x..", "........x...", "....x..x....", "...........x", "...x.......x", "x......x....", "..x.xx..x...", ".....x......"],
  "Leave one state out": ["............", "............", "............", "xxxxxxxxxxxx", "............", "............", "............", "............"],
};

function Split() {
  return (
    <>
      <Legend items={[["Training data", colors.bar], ["Test data", colors.gold]]} />
      <Box
        role="img"
        aria-label="Two grids of states and years. On the left, test years are scattered among training years from the same states. On the right, one whole state is held back and used only for testing."
        sx={pairSx}
      >
        {Object.entries(SPLITS).map(([label, rows]) => (
          <div key={label}>
            <Box component="p" sx={{ m: "0 0 10px", fontSize: 18, lineHeight: 1.65, fontWeight: 600 }}>{label}</Box>
            <svg viewBox="0 0 238 158" style={{ display: "block", width: "100%" }}>
              {rows.flatMap((row, y) => [...row].map((cell, x) => <Square key={`${x}-${y}`} x={x * 20} y={y * 20} size={18} fill={cell === "x" ? colors.gold : colors.bar} />))}
            </svg>
          </div>
        ))}
      </Box>
    </>
  );
}

const FIELD_COLORS = { t: colors.tealRule, a: PALE_TEAL, l: colors.gold, s: colors.bar };
const FIELD_ROWS = ["tatlt", "astal", "tlats", "atsat", "ltata"];

function Fields() {
  const labelSx = { m: "14px 0 0", fontSize: 15, lineHeight: 1.4 };
  return (
    <>
      <Legend items={[["Sown on time", colors.tealRule], ["Sown late", colors.gold], ["Lodged or stressed", colors.bar]]} />
      <Box
        role="img"
        aria-label="Left: a district drawn as one plain square with an average of 3.6 tonnes per hectare. Right: a magnifying glass over the same district shows a grid of fields that differ from one another."
        sx={{ ...pairSx, alignItems: "end" }}
      >
        <div>
          <Box sx={{ boxSizing: "border-box", aspectRatio: "1 / 1", maxWidth: 270, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", backgroundColor: PALE_TEAL, color: colors.navy }}>
            <Box component="b" sx={{ fontSize: 32, lineHeight: 1.1, letterSpacing: "-0.024em", fontWeight: 600 }}>3.6 t/ha</Box>
            <Box component="span" sx={{ fontSize: 15, lineHeight: 1.65 }}>district average</Box>
          </Box>
          <Box component="p" sx={labelSx}><b>Official count</b><br />One number, months later</Box>
        </div>
        <div>
          <svg viewBox="0 0 270 262" style={{ display: "block", width: "100%", maxWidth: 290 }}>
            <defs><clipPath id="lens"><circle cx="111" cy="111" r="104" /></clipPath></defs>
            <path d="M186 186L250 246" stroke={colors.field} strokeWidth="17" strokeLinecap="round" />
            <g clipPath="url(#lens)">
              {FIELD_ROWS.flatMap((row, y) => [...row].map((kind, x) => <Square key={`${x}-${y}`} x={2 + x * 44} y={2 + y * 44} size={41} fill={FIELD_COLORS[kind]} />))}
            </g>
            <circle cx="111" cy="111" r="105" fill="none" stroke={colors.field} strokeWidth="9" />
          </svg>
          <Box component="p" sx={labelSx}><b>Sentinel-2</b><br />Every 10 m, every few days</Box>
        </div>
      </Box>
    </>
  );
}

const STEPS = [
  ["First, the inputs and the model", [["Sentinel-2 images", "Free, every few days"], ["A sowing date for every field", "Story 7"], ["February-March heat", "ERA5 and storm warnings"], ["XGBoost against “last year”", "Story 2"]]],
  ["Then, the range and the tests", [["A conformal range", "Story 4"], ["Leave one state out", "Story 5"], ["Replay 2022", "The bad-year check"], ["A field risk map before harvest", "The result"]]],
];

function Steps() {
  return STEPS.map(([title, steps], row) => (
    <Box key={title} sx={{ mt: row ? "24px" : 0 }}>
      <Box component="p" sx={{ m: "0 0 10px", fontSize: 18, lineHeight: 1.65, fontWeight: 600 }}>{title}</Box>
      <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: "10px", [FOLD]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))" } }}>
        {steps.map(([name, detail]) => (
          <Box
            component="li"
            key={name}
            sx={{
              boxSizing: "border-box",
              minHeight: 108,
              p: "14px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "8px",
              backgroundColor: colors.mist,
              // The last one is the result.
              ...(row === 1 && { "&:last-child": { backgroundColor: colors.gold, color: colors.navy } }),
            }}
          >
            <Box component="b" sx={{ fontSize: 16, lineHeight: 1.3, fontWeight: 600 }}>{name}</Box>
            <Box component="span" sx={{ fontSize: 14, lineHeight: 1.35 }}>{detail}</Box>
          </Box>
        ))}
      </Box>
    </Box>
  ));
}

const charts = { water: Water, seesaw: Seesaw, chain: Chain, split: Split, fields: Fields, steps: Steps };

function IssueChart({ chart, title, caption }) {
  const Chart = charts[chart];
  return (
    <Box component="figure" sx={{ m: "44px 0", fontFamily: FONT_SANS, "& b": { fontWeight: 600 } }}>
      <Typography variant="h4" component="h3" sx={{ mb: "20px" }}>{title}</Typography>
      <Chart />
      <Typography component="figcaption" sx={{ mt: chart === "water" ? "14px" : "16px", fontSize: 15, lineHeight: 1.45, color: "text.soft" }}>{caption}</Typography>
    </Box>
  );
}

export default IssueChart;
