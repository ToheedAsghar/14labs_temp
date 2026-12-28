"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ChevronIcon, FieldIcon } from "@/components/common/Icons";
import { CARD_RADIUS, colors, media } from "@/theme/tokens";

const linkSx = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  boxSizing: "border-box",
  minHeight: 40,
  py: "6px",
  fontSize: 15,
  lineHeight: 1.4,
  fontWeight: 500,
  color: "text.primary",
  textDecoration: "none",
  "&:hover": { color: `${colors.ink} !important`, textDecoration: "underline", textDecorationThickness: "2px", textUnderlineOffset: "4px" },
  "& svg": { flex: "0 0 auto", color: "link" },
  "& small": { display: "block", mt: "1px", fontSize: 14, fontWeight: 400, color: "text.soft" },
};

const cardSx = {
  "--focus": colors.link,
  boxSizing: "border-box",
  p: "22px 24px 14px",
  border: `1px solid ${colors.line}`,
  borderRadius: CARD_RADIUS,
  backgroundColor: "background.paper",
  color: "text.primary",
  boxShadow: "0 18px 44px rgba(23,26,74,.18)",
};

function MenuCard({ menu, onNavigate }) {
  return (
    <Box sx={cardSx}>
      <Box sx={{ display: "grid", gridTemplateColumns: menu.grid, gap: "28px" }}>
        {menu.columns.map((column) => (
          <div key={column.title}>
            <Typography component="h2" sx={{ mb: "6px", fontSize: 14, lineHeight: 1.4, fontWeight: 400, color: "text.soft" }}>{column.title}</Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
              {column.links.map((link) => (
                <li key={link.href}>
                  {/* Focus areas are plain links, so arriving on the homepage fires `hashchange`. */}
                  <Box component={link.topic ? "a" : Link} href={link.href} onClick={onNavigate} sx={linkSx}>
                    {link.topic && <FieldIcon topic={link.topic} />}
                    <span>
                      {link.label}
                      {link.meta && <small>{link.meta}</small>}
                    </span>
                  </Box>
                </li>
              ))}
            </Box>
          </div>
        ))}
      </Box>
      <Box sx={{ display: "flex", gap: "28px", mt: "12px", pt: "6px", borderTop: `1px solid ${colors.line}` }}>
        {menu.footer.map((link) => (
          <Box key={link.href} component={Link} href={link.href} onClick={onNavigate} sx={{ ...linkSx, fontWeight: 600 }}>{link.label}</Box>
        ))}
      </Box>
    </Box>
  );
}

// A header link with a menu. The label stays a link; the menu opens on mouse
// hover, or with the small button beside it (click, tap or keyboard). Leaving
// with the mouse or the keyboard closes it, and so do Escape and a press outside.
// `open`: "" | "hover" | "pinned" (opened with the button).
function NavMenu({ label, menu, open, setOpen, children }) {
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const close = () => setOpen("");

  // On the document, because a menu opened by hover doesn't have the focus.
  useEffect(() => {
    if (!open) return undefined;
    const box = boxRef.current;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (box.contains(document.activeElement)) buttonRef.current.focus();
      setOpen("");
    };
    const onPress = (e) => !box.contains(e.target) && setOpen("");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  });

  return (
    <Box
      ref={boxRef}
      sx={{ position: "relative", display: "flex", alignItems: "center" }}
      onPointerEnter={(e) => e.pointerType === "mouse" && !open && setOpen("hover")}
      onPointerLeave={(e) => e.pointerType === "mouse" && close()}
      // Safari doesn't focus a clicked link, so a click inside gives no relatedTarget.
      onBlur={(e) => open === "pinned" && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      {children}
      <Box
        component="button"
        type="button"
        ref={buttonRef}
        aria-expanded={Boolean(open)}
        aria-label={`${label} menu`}
        onClick={(e) => {
          e.currentTarget.focus(); // Safari doesn't focus a clicked button; Escape needs it
          setOpen(open === "pinned" ? "" : "pinned");
        }}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 28,
          height: 44,
          mr: "4px",
          p: 0,
          border: 0,
          borderRadius: "999px",
          backgroundColor: "transparent",
          color: "#e6eaf7",
          cursor: "pointer",
          "&:hover": { color: "common.white" },
          "& svg": { transition: "transform .2s ease", ...(open && { transform: "rotate(180deg)" }) },
          [media.still]: { "& svg": { transition: "none" } },
        }}
      >
        <ChevronIcon />
      </Box>
      {open && (
        <Box
          sx={{
            position: "absolute",
            top: "100%",
            pt: "18px",
            width: 560,
            ...menu.place,
            animation: "menu-in .18s ease both",
            "@keyframes menu-in": { from: { opacity: 0, transform: "translateY(-6px)" } },
            [media.still]: { animation: "none" },
          }}
        >
          <MenuCard menu={menu} onNavigate={close} />
        </Box>
      )}
    </Box>
  );
}

export default NavMenu;
