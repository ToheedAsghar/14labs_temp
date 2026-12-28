"use client";

import Link from "next/link";
import { ButtonBase } from "@mui/material";
import { ArrowIcon } from "@/components/common/Icons";
import { colors, media, PILL_RADIUS } from "@/theme/tokens";

const onHover = (style) => ({ "@media (hover:hover)": { "&:hover": style }, "&:active": { transform: "translateY(1px)" } });
const navyFill = { backgroundColor: "brand.navy", color: "common.white" };
const whiteFill = { backgroundColor: "common.white", color: "brand.navy" };
// Navy on hover in light mode, white in dark mode.
const flip = (theme) => ({ ...navyFill, ...theme.applyStyles("dark", whiteFill) });

const variants = {
  // Teal, always with navy text. The one main action of a section.
  main: (theme, onNavy) => ({ backgroundColor: "brand.teal", color: "brand.navy", ...onHover(onNavy ? whiteFill : flip(theme)) }),
  // Dark fill.
  ink: (theme) => ({
    backgroundColor: colors.button,
    color: "common.white",
    ...onHover({ backgroundColor: "brand.navyHover", color: "common.white", ...theme.applyStyles("dark", whiteFill) }),
  }),
  // Outline.
  alt: (theme) => ({ border: `1.5px solid ${colors.ink}`, color: "text.primary", ...onHover(flip(theme)) }),
  // White fill, for navy panels.
  white: () => ({ ...whiteFill, ...onHover({ backgroundColor: "#dbe5ef", color: "brand.navy" }) }),
};

// The site's pill button: a link with `href`, otherwise a button. The arrow
// slides on hover. `onNavy`: the button sits on a navy panel in both modes.
function CtaButton({ href, variant = "main", arrow = true, onNavy, sx, children, ...rest }) {
  const isPage = href?.startsWith("/");
  const element = href ? { component: isPage ? Link : "a", href } : {};
  return (
    <ButtonBase
      disableRipple
      {...element}
      {...rest}
      sx={[
        {
          boxSizing: "border-box",
          minHeight: 44,
          px: "20px",
          gap: "10px",
          borderRadius: PILL_RADIUS,
          fontFamily: "inherit",
          fontSize: 15,
          fontWeight: 600,
          lineHeight: 1.5,
          textDecoration: "none",
          whiteSpace: "nowrap",
          transition: "background-color .2s ease, color .2s ease",
          "& svg": { flex: "0 0 auto", transition: "transform .2s ease" },
          "&:hover svg": { transform: "translateX(5px)" },
          "&.Mui-disabled": { opacity: 0.7 },
          [media.small]: { flex: "1 1 auto" },
          [media.still]: { transition: "none", "& svg": { transition: "none" }, "&:hover svg, &:active": { transform: "none" } },
        },
        (theme) => variants[variant](theme, onNavy),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
      {arrow && <ArrowIcon />}
    </ButtonBase>
  );
}

export default CtaButton;
