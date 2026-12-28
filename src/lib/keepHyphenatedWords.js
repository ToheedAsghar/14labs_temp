// Swaps ordinary hyphens for non-breaking ones (U+2011) so words like
// "meta-review" never split across lines. Only the displayed text changes.
export const keepHyphenatedWords = (text) => text.replace(/-/g, "\u2011");
