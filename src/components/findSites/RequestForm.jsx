import { flushSync } from "react-dom";
import { Box, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { ChevronIcon } from "@/components/common/Icons";
import CtaButton from "@/components/general/CtaButton";
import { articleFor, formatSize, mailtoLink, requestMessage } from "@/lib/spaceRequest";
import { useCopy } from "@/lib/useCopy";
import { CARD_RADIUS, colors, media, textButtonSx } from "@/theme/tokens";

const MAX_USE_LENGTH = 80;

const fieldSx = {
  boxSizing: "border-box",
  height: "1.4em",
  maxWidth: "100%",
  p: "0 2px",
  border: 0,
  borderBottom: `2px solid ${colors.field}`,
  borderRadius: 0,
  backgroundColor: "transparent",
  color: "text.primary",
  font: "inherit",
  lineHeight: 1.2,
  fontWeight: 600,
  "&::placeholder": { color: "text.soft", opacity: 1 },
};

const digitsIn = (text) => text.replace(/\D/g, "").length;

// A size in square feet. Commas are added while typing, so the cursor is put
// back beside the digit it was at.
function SizeField({ label, value, onChange }) {
  const handleChange = ({ target }) => {
    const digitsAfter = digitsIn(target.value.slice(target.selectionStart));
    const next = formatSize(target.value);
    flushSync(() => onChange(next));
    let at = next.length;
    while (at > 0 && digitsIn(next.slice(at)) < digitsAfter) at -= 1;
    if (next[at - 1] === ",") at -= 1;
    target.setSelectionRange(at, at);
  };

  return (
    <Box
      component="input"
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label={label}
      value={value}
      onChange={handleChange}
      sx={{ ...fieldSx, width: `${Math.max(3.4, value.length * 0.6)}em` }}
    />
  );
}

// The city, as a dropdown of the places covered. As wide as the chosen name.
function CityField({ label, cities, value, onChange }) {
  return (
    <Box component="span" sx={{ position: "relative", display: "inline-block" }}>
      <Box
        component="select"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{ ...fieldSx, width: `${value.length * 0.52 + 1.5}em`, pr: "22px", appearance: "none", cursor: "pointer", "& option": { backgroundColor: "background.paper", color: "text.primary" } }}
      >
        {cities.map((city) => <option key={city} value={city}>{city}</option>)}
      </Box>
      <Box component="span" sx={{ position: "absolute", right: 4, top: 0, bottom: 0, display: "flex", alignItems: "center", color: colors.field, pointerEvents: "none" }}>
        <ChevronIcon />
      </Box>
    </Box>
  );
}

// The request as one sentence with editable fields. The link opens it in the
// visitor's mail app; the button copies the same text.
function RequestForm({ request, fields, onChange }) {
  const { labels } = request;
  const { status, copy } = useCopy();
  const message = requestMessage(fields);
  const copyResult = { copied: request.copiedLabel, failed: request.copyFailedLabel }[status];

  return (
    <>
      <Box sx={{ p: "18px clamp(18px, 1.9vw, 24px) 22px", borderRadius: CARD_RADIUS, backgroundColor: "background.paper", color: "text.primary" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "2px 28px", pb: "12px", borderBottom: `1px solid ${colors.line}`, fontSize: 15, lineHeight: 1.5, color: "text.soft", "& b": { color: "text.primary", fontWeight: 600 } }}>
          <span>To <b>{request.address}</b></span>
          <span>Subject <b>{request.subject}</b></span>
        </Box>
        <Box component="p" sx={{ m: "12px 0 18px", fontSize: "clamp(19px, 1.7vw, 23px)", lineHeight: 1.68, letterSpacing: "-0.01em", [media.tablet]: { fontSize: 18 } }}>
          We’re looking for {articleFor(fields.use)}{" "}
          <Box
            component="input"
            type="text"
            autoComplete="off"
            aria-label={labels.use}
            placeholder="space"
            value={fields.use}
            // Cut by character, so an emoji is never split in half.
            onChange={(e) => onChange({ use: [...e.target.value].slice(0, MAX_USE_LENGTH).join("") })}
            sx={{ ...fieldSx, width: `${Math.max(4, Math.min(15, fields.use.length * 0.55 + 0.7))}em` }}
          />{" "}
          in{" "}
          <Box component="span" sx={{ whiteSpace: "nowrap" }}>
            <CityField label={labels.city} cities={request.cities} value={fields.city} onChange={(city) => onChange({ city })} />,
          </Box>{" "}
          between <SizeField label={labels.min} value={fields.min} onChange={(min) => onChange({ min })} /> and{" "}
          <SizeField label={labels.max} value={fields.max} onChange={(max) => onChange({ max })} /> square feet.
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 22px" }}>
          <CtaButton href={mailtoLink({ ...request, message })}>{request.emailLabel}</CtaButton>
          <Box component="button" type="button" onClick={() => copy(message)} sx={textButtonSx}>
            {copyResult ?? request.copyLabel}
          </Box>
          <Box component="span" role="status" sx={visuallyHidden}>{copyResult}</Box>
        </Box>
      </Box>
      <Typography sx={{ mt: "12px", maxWidth: 560, fontSize: 14, lineHeight: 1.5, color: "text.soft" }}>{request.note}</Typography>
    </>
  );
}

export default RequestForm;
