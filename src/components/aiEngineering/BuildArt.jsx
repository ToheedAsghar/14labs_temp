import { Box } from "@mui/material";
import { colors, FONT_SANS, media } from "@/theme/tokens";

// The small moving drawings beside "What we build", chosen by `art` in
// aiEngineering.js. Each plays the same 7-second round: its parts appear one
// after another, stay, and start again. With reduced motion they stand finished.
const artSx = {
  display: "block",
  width: "100%",
  height: "auto",
  borderRadius: "6px",
  backgroundColor: colors.card,
  "& text": { fontFamily: FONT_SANS, fontSize: 13, fill: colors.ink },
  "& .quiet": { fill: colors.soft },
  "& .bold": { fontWeight: 600 },
  "& .onColour": { fill: colors.navy },
  "& .tag": { fontSize: 12 },
  "& .line": { stroke: colors.line, strokeWidth: 1.5, fill: "none" },
  "& .box": { fill: colors.mist },
  "& .card": { fill: colors.card },
  "& .bar": { fill: colors.bar },
  "& .teal": { fill: colors.teal },
  "& .gold": { fill: colors.gold },
  "& .tick": { fill: "none", stroke: colors.navy, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
  "& .flow": { stroke: colors.tealRule, strokeWidth: 2.5, fill: "none", strokeLinecap: "round", strokeDasharray: "3 9", animation: "art-flow 1.2s linear infinite" },
  "& .appear": { animation: "art-appear 7s ease infinite both" },
  "& .slide": { animation: "art-slide 7s ease infinite both" },
  "& .orbit": { fill: "none", stroke: colors.teal, strokeWidth: 3, strokeLinecap: "round", strokeDasharray: "188 64", transformOrigin: "88px 108px", animation: "art-orbit 6s linear infinite" },
  "@keyframes art-flow": { to: { strokeDashoffset: -12 } },
  "@keyframes art-appear": { "0%": { opacity: 0 }, "5%, 92%": { opacity: 1 }, "100%": { opacity: 0 } },
  "@keyframes art-slide": { "0%": { opacity: 0, transform: "translateX(-14px)" }, "7%, 92%": { opacity: 1, transform: "none" }, "100%": { opacity: 0 } },
  "@keyframes art-orbit": { to: { transform: "rotate(360deg)" } },
  "[data-paused] & *": { animationPlayState: "paused !important" }, // the page's pause button (DotScene)
  [media.still]: { "& *": { animation: "none !important" } },
};

const after = (seconds) => ({ animationDelay: `${seconds}s` });

const Tick = ({ x, y, delay }) => (
  <g className="appear" style={after(delay)}>
    <circle className="teal" cx={x} cy={y} r="10" />
    <path className="tick" d={`M${x - 4.5} ${y + 0.3}l3.2 3.3 5.8-6.4`} />
  </g>
);

// A pale line with the same line running over it as moving dashes.
const Flow = ({ paths }) => (
  <>
    <path className="line" d={paths.join("")} />
    {paths.map((d) => <path key={d} className="flow" d={d} />)}
  </>
);

const Workflow = () => (
  <>
    {["Read the request", "Look things up", "Write the report", "Send it"].map((label, i) => {
      const y = 24 + i * 44;
      return (
        <g key={label}>
          <rect className="box" x="24" y={y} width="222" height="34" rx="6" />
          <circle className="line" cx="45" cy={y + 17} r="10" />
          <Tick x={45} y={y + 17} delay={0.4 + i * 0.9} />
          <text x="66" y={y + 21.5}>{label}</text>
        </g>
      );
    })}
    <Flow paths={["M246 129H302V108"]} />
    <g className="appear" style={after(2.6)}>
      <circle className="gold" cx="302" cy="62" r="11" />
      <path className="gold" d="M280 100a22 22 0 0 1 44 0z" />
    </g>
    <text className="bold" x="302" y="152" textAnchor="middle">Your team</text>
    <text className="quiet" x="302" y="170" textAnchor="middle">decides the</text>
    <text className="quiet" x="302" y="186" textAnchor="middle">unclear ones</text>
  </>
);

const Agent = () => (
  <>
    <Flow paths={["M128 108H190C220 108 214 46 246 46", "M190 108H246", "M190 108C220 108 214 170 246 170"]} />
    <circle className="bar" cx="88" cy="108" r="40" />
    <circle className="orbit" cx="88" cy="108" r="40" />
    <text className="bold" x="88" y="113" textAnchor="middle" style={{ fill: colors.page }}>Agent</text>
    {["Calendar", "Records", "Email"].map((label, i) => {
      const y = 46 + i * 62;
      return (
        <g key={label}>
          <rect className="box" x="246" y={y - 19} width="112" height="38" rx="6" />
          <text x="260" y={y + 4.5}>{label}</text>
          <Tick x={340} y={y} delay={0.5 + i * 1.1} />
        </g>
      );
    })}
  </>
);

const TABLE_COLUMNS = [
  { name: "Name", x: 172, colour: "bar", widths: [40, 32, 42, 28, 38] },
  { name: "Date", x: 238, colour: "teal", widths: [44, 44, 44, 44, 44] },
  { name: "Size", x: 308, colour: "gold", widths: [30, 36, 24, 38, 28] },
];

const Pipeline = () => (
  <>
    {["Sheets", "PDFs", "Web"].map((label, i) => (
      <g key={label}>
        <rect className="box" x="20" y={22 + i * 65} width="74" height="42" rx="6" />
        <text x="57" y={47.5 + i * 65} textAnchor="middle">{label}</text>
      </g>
    ))}
    <Flow paths={["M94 43C134 43 122 108 160 108", "M94 108H160", "M94 173C134 173 122 108 160 108"]} />
    <rect className="box" x="160" y="22" width="200" height="172" rx="6" />
    <path className="line" d="M160 52H360M226 22V194M296 22V194" />
    {TABLE_COLUMNS.map(({ name, x }) => <text key={name} className="bold" x={x} y="42">{name}</text>)}
    {[0, 1, 2, 3, 4].map((row) => (
      <g key={row} className="slide" style={after(0.3 + row * 0.55)}>
        {TABLE_COLUMNS.map(({ name, x, colour, widths }) => <rect key={name} className={colour} x={x} y={66 + row * 26} width={widths[row]} height="8" rx="4" />)}
      </g>
    ))}
  </>
);

const ORDERS = [{ width: 88, tag: "Ready", colour: "teal" }, { width: 68, tag: "Check", colour: "gold" }, { width: 98, tag: "Ready", colour: "teal" }];

const App = () => (
  <>
    <rect className="box" x="24" y="20" width="332" height="176" rx="8" />
    <path className="line" d="M24 48H356M118 48V196" />
    <circle className="bar" cx="42" cy="34" r="4.5" />
    <circle className="bar" cx="57" cy="34" r="4.5" opacity=".5" />
    <rect className="teal" x="36" y="62" width="70" height="24" rx="5" />
    <text className="bold onColour" x="46" y="78.5">Orders</text>
    <text className="quiet" x="46" y="110">Stock</text>
    <text className="quiet" x="46" y="138">Reports</text>
    <text className="bold" x="134" y="78">Orders to check</text>
    {ORDERS.map(({ width, tag, colour }, i) => {
      const y = 92 + i * 32;
      return (
        <g key={y}>
          <rect className="card" x="134" y={y} width="206" height="24" rx="5" />
          <rect className="bar" x="144" y={y + 8} width={width} height="8" rx="4" opacity=".75" />
          <g className="appear" style={after(0.6 + i * 0.9)}>
            <rect className={colour} x="274" y={y + 4} width="58" height="16" rx="8" />
            <text className="tag onColour" x="303" y={y + 16.5} textAnchor="middle">{tag}</text>
          </g>
        </g>
      );
    })}
  </>
);

const drawings = {
  workflow: { Drawing: Workflow, alt: "Four steps are ticked off one after another, and unclear cases go to a person" },
  agent: { Drawing: Agent, alt: "An agent connected to a calendar, records and email" },
  pipeline: { Drawing: Pipeline, alt: "Sheets, PDFs and web pages flow into one tidy table" },
  app: { Drawing: App, alt: "An app window listing orders, marked ready or check" },
};

function BuildArt({ art }) {
  const { Drawing, alt } = drawings[art];
  return (
    <Box component="svg" viewBox="0 0 380 216" role="img" aria-label={alt} sx={artSx}>
      <Drawing />
    </Box>
  );
}

export default BuildArt;
