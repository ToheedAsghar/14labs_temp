"use client";

import { useEffect } from "react";
import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { colors, FONT_SANS, media, NAV_SCROLL_MARGIN } from "@/theme/tokens";

// The same in light and dark mode: navy panels and what sits on them, the teal
// button and the small gold mark on a chosen item.
const brand = {
  navy: "#171a4a",
  navyHover: "#2e3191",
  onNavy: "#c9d0e8",
  navyLine: "#3d427c",
  navyMark: "#2a2f70",
  teal: "#00d4b0",
  tealRule: "#00b899",
  gold: "#e0a63a",
};

const light = {
  page: "#ffffff",
  mist: "#dbe5ef",
  card: "#ffffff",
  ink: "#171a4a",
  body: "#2b2f5c",
  soft: "#484d7b",
  line: "#c3d0de",
  field: "#6b72a0",
  link: "#2e3191",
  inkButton: "#171a4a",
  bar: "#2e3191",
  error: "#a8201a",
};

const dark = {
  page: "#12143a",
  mist: "#1d2157",
  card: "#2a2f70",
  ink: "#eef2f8",
  body: "#d3daee",
  soft: "#b9c1de",
  line: "#3d427c",
  field: "#8087b8",
  link: "#35e0c1",
  inkButton: "#363c86",
  bar: "#7d84e8",
  error: "#ffb4ab",
};

const palette = (c) => ({
  primary: { main: c.link, contrastText: c.page },
  secondary: { main: brand.teal, contrastText: brand.navy },
  error: { main: c.error },
  background: { default: c.page, paper: c.card, mist: c.mist },
  text: { primary: c.ink, secondary: c.body, body: c.body, soft: c.soft, grey: c.soft, black: c.ink },
  divider: c.line,
  field: c.field,
  link: c.link,
  inkButton: c.inkButton,
  bar: c.bar,
  brand,
  chip: { background: c.mist, text: c.ink },
});

const heading = (fontSize, lineHeight, letterSpacing) => ({ fontWeight: 600, fontSize, lineHeight, letterSpacing });

// The site follows the visitor's device, live: colours are CSS variables that
// switch in a prefers-color-scheme media query, so there is no script, nothing
// stored and no flash of the wrong theme.
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "media" },
  colorSchemes: { light: { palette: palette(light) }, dark: { palette: palette(dark) } },
  breakpoints: { values: { xs: 0, sm: 700, md: 1021, lg: 1230, xl: 1536 } },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: FONT_SANS,
    h1: heading("clamp(32px, 3.4vw, 44px)", 1.06, "-0.03em"),
    h2: heading("clamp(26px, 2.5vw, 32px)", 1.12, "-0.024em"),
    h3: heading("24px", 1.2, "-0.018em"),
    h4: heading("20px", 1.25, "-0.012em"),
    subtitle1: { fontSize: "18px", lineHeight: 1.45, fontWeight: 400 },
    body1: { fontSize: "16px", lineHeight: 1.5 },
    body2: { fontSize: "15px", lineHeight: 1.45 },
    button: { fontSize: "15px", lineHeight: 1.2, fontWeight: 600, textTransform: "none" },
    caption: { fontSize: "14px", lineHeight: 1.45 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // Links to a section, and items reached with the keyboard, stop below the header.
        ":root": { "--focus": colors.link, scrollPaddingTop: NAV_SCROLL_MARGIN },
        // Navy panels, in both modes: the focus ring turns teal so it stays visible.
        ".on-navy": { "--focus": brand.teal },
        a: { color: colors.ink },
        "a:hover": { color: colors.link },
        ".on-navy a:hover": { color: "inherit" },
        "a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, [tabindex]:focus-visible": {
          outline: "3px solid var(--focus)",
          outlineOffset: "3px",
        },
        [media.still]: { html: { scrollBehavior: "auto" } },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme: t }) => ({ minHeight: 36, backgroundColor: t.vars.palette.chip.background, color: t.vars.palette.chip.text }),
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

// Earlier versions had a theme button that stored a choice under these keys.
const OLD_THEME_KEYS = ["mui-mode", "mui-color-scheme-light", "mui-color-scheme-dark"];

export function ThemeProvider({ children }) {
  useEffect(() => {
    try {
      OLD_THEME_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // Storage is blocked; the old choice is ignored anyway.
    }
  }, []);

  return (
    <MuiThemeProvider theme={theme} defaultMode="system" storageManager={null}>
      <CssBaseline enableColorScheme />
      {children}
    </MuiThemeProvider>
  );
}
