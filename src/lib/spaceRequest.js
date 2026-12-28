// Wording and numbers of a Find Sites request, built from what the visitor types.
// Plain functions, so odd input (empty fields, letters in a size, the smallest
// size above the largest) is dealt with in one place.

const MAX_SIZE_DIGITS = 7;

const toNumber = (text) => Number(text.replace(/\D/g, ""));
const inOrder = (min, max) => [toNumber(min), toNumber(max)].sort((a, b) => a - b);

// "4000 sq ft" -> "4,000"; nothing usable -> "".
export const formatSize = (text) => {
  const size = Number(text.replace(/\D/g, "").replace(/^0+/, "").slice(0, MAX_SIZE_DIGITS));
  return size ? size.toLocaleString("en-US") : "";
};

// "a bank branch", "an office". Words like "university" start with a "you" sound.
export const articleFor = (words) => (/^(?!uni|use|eu|one)[aeiou]/i.test(words.trim()) ? "an" : "a");

function sizePhrase(min, max) {
  const [low, high] = inOrder(min, max);
  const text = (size) => size.toLocaleString("en-US");
  if (!high) return "";
  if (!low) return `, ${toNumber(min) ? "at least" : "up to"} ${text(high)} square feet`;
  if (low === high) return `, about ${text(high)} square feet`;
  return `, between ${text(low)} and ${text(high)} square feet`;
}

export function requestMessage({ use, city, min, max }) {
  const space = use.trim().replace(/\s+/g, " ") || "space";
  return `Hello,\n\nWe’re looking for ${articleFor(space)} ${space} in ${city}${sizePhrase(min, max)}.\n\nThank you`;
}

// Mail apps expect CRLF line breaks in a mailto: link.
export const mailtoLink = ({ address, subject, message }) =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;

// The range the sample sizes are spread over. With one size missing it runs half
// as far again from the other; with none it is the `fallback` range.
export function sampleRange(min, max, fallback) {
  const [low, high] = inOrder(min, max);
  if (!high) return fallback;
  if (low) return [low, high];
  return toNumber(min) ? [high, high * 1.5] : [high / 1.5, high];
}

// A size `share` of the way through the range (0 to 1), to the nearest 10.
export function sampleSize([low, high], share) {
  const size = Math.round((low + (high - low) * share) / 10) * 10;
  return Math.round(Math.min(Math.max(size, low), high)).toLocaleString("en-US");
}
