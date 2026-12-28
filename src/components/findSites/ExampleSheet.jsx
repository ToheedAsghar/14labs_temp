import { Box } from "@mui/material";
import { sampleRange, sampleSize } from "@/lib/spaceRequest";
import { colors } from "@/theme/tokens";

const border = `1px solid ${colors.line}`;

const tableSx = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: 15,
  lineHeight: 1.45,
  fontVariantNumeric: "tabular-nums",
  color: "text.primary",
  "& th, & td": { p: "9px 12px", textAlign: "left", borderRight: border, borderTop: border, whiteSpace: "nowrap" },
  "& tr > :last-child": { borderRight: 0 },
  "& thead tr:first-of-type > *": { borderTop: 0 },
  "& th": { fontWeight: 600 },
  "& .number": { textAlign: "right" },
  // Column letters and row numbers, as in a spreadsheet program.
  "& .ruler": { width: 51, p: "3px 6px", textAlign: "center", fontSize: 14, color: "text.soft", backgroundColor: colors.mist },
};

const cellClass = ({ numeric }) => (numeric ? "number" : undefined);

// The example reply as a spreadsheet, for the city and sizes of `request`. On
// small screens it scrolls sideways in its own box. `only`: keys of the columns
// to show; without it all of them.
function ExampleSheet({ sample, request, only, minWidth }) {
  const range = sampleRange(request.min, request.max, sample.defaultRange);
  const rows = sample.rows.map((row) => ({ ...row, city: request.city, size: sampleSize(range, row.share) }));
  const columns = sample.columns.filter((column) => !only || only.includes(column.key));

  return (
    <Box tabIndex={0} role="region" aria-label={sample.label} sx={{ overflowX: "auto", border }}>
      <Box component="table" sx={{ ...tableSx, minWidth }}>
        <thead>
          <tr aria-hidden="true">
            <td className="ruler" />
            {columns.map(({ key }, i) => <td key={key} className="ruler">{String.fromCharCode(65 + i)}</td>)}
          </tr>
          <tr>
            <td className="ruler" aria-hidden="true">1</td>
            {columns.map((column) => <th key={column.key} scope="col" className={column.numeric ? "number" : undefined}>{column.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.address}>
              <td className="ruler" aria-hidden="true">{i + 2}</td>
              {columns.map((column) => <td key={column.key} className={cellClass(column)}>{row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}

export default ExampleSheet;
