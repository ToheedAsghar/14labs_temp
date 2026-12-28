"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box } from "@mui/material";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/common/Icons";
import Logo from "@/components/common/Logo";
import NavMenu from "@/components/common/NavMenu";
import { pageWidthSx } from "@/components/general/PageSection";
import { getNavItems } from "@/services/dataService";
import { CARD_RADIUS, colors, media, PILL_RADIUS } from "@/theme/tokens";

const navItems = getNavItems();

const barSx = (theme) => ({
  position: "relative",
  boxSizing: "border-box",
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
  alignItems: "center",
  gap: "20px",
  height: 60,
  p: "0 7px 0 24px",
  border: "1px solid rgba(255,255,255,.16)",
  borderRadius: PILL_RADIUS,
  backgroundColor: "rgba(23,26,74,.86)",
  backdropFilter: "blur(14px)",
  boxShadow: "0 10px 28px rgba(23,26,74,.16)",
  color: "common.white",
  [media.compact]: { gridTemplateColumns: "minmax(0,1fr) auto", pl: "20px" },
  [media.small]: { gap: "8px" },
  ...theme.applyStyles("dark", { backgroundColor: "rgba(44,49,116,.88)", boxShadow: "0 10px 28px rgba(6,8,30,.4)" }),
});

const navLinkSx = {
  display: "flex",
  alignItems: "center",
  boxSizing: "border-box",
  minHeight: 44,
  px: "13px",
  borderRadius: PILL_RADIUS,
  fontSize: 15,
  fontWeight: 500,
  color: "#e6eaf7",
  textDecoration: "none",
  whiteSpace: "nowrap",
  "&:hover": { color: "common.white", textDecoration: "underline", textUnderlineOffset: "6px" },
  "&[aria-current]": { color: "common.white", textDecoration: "underline", textDecorationColor: colors.teal, textDecorationThickness: "2px", textUnderlineOffset: "7px" },
};

const connectSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: "12px",
  boxSizing: "border-box",
  minHeight: 44,
  p: "0 5px 0 18px",
  borderRadius: PILL_RADIUS,
  backgroundColor: "common.white",
  color: "brand.navy",
  fontSize: 15,
  fontWeight: 600,
  textDecoration: "none",
  whiteSpace: "nowrap",
  "&:hover": { backgroundColor: "#dbe5ef", color: `${colors.navy} !important` },
  "& span": { display: "inline-flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: "50%", backgroundColor: "brand.teal" },
  "& svg": { transition: "transform .2s ease" },
  "&:hover svg": { transform: "translateX(2px)" },
  [media.small]: { px: "16px", "& span": { display: "none" } },
  "@media (max-width:365px)": { display: "none" },
  [media.still]: { "& svg": { transition: "none" } },
};

const menuButtonSx = {
  display: "none",
  alignItems: "center",
  justifyContent: "center",
  flex: "0 0 auto",
  width: 44,
  height: 44,
  p: 0,
  border: 0,
  borderRadius: PILL_RADIUS,
  backgroundColor: "transparent",
  color: "common.white",
  cursor: "pointer",
  "&:hover": { backgroundColor: "rgba(255,255,255,.14)" },
  [media.compact]: { display: "inline-flex" },
};

const sheetSx = {
  "--focus": colors.link,
  display: "none",
  position: "absolute",
  left: 0,
  right: 0,
  top: "calc(100% + 8px)",
  boxSizing: "border-box",
  maxHeight: "calc(100svh - 96px)",
  overflow: "auto",
  p: "8px 24px",
  border: `1px solid ${colors.line}`,
  borderRadius: CARD_RADIUS,
  backgroundColor: "background.paper",
  boxShadow: "0 18px 44px rgba(23,26,74,.18)",
  "& ul": { listStyle: "none", m: 0, p: 0 },
  "& li + li": { borderTop: `1px solid ${colors.line}` },
  "& a": { display: "flex", alignItems: "center", minHeight: 52, fontSize: 18, fontWeight: 600, color: "text.primary", textDecoration: "none" },
  "& a:hover": { color: colors.link },
  [media.compact]: { display: "block" },
};

// Where the visitor is: the item whose address, or one of its `also` addresses,
// starts the current one.
const isCurrent = (item, pathname) => (item.also ?? [item.path]).some((path) => pathname === path || pathname.startsWith(`${path}/`));

// The floating header. It takes no space itself (height 0): every page leaves
// room for it with HeaderSpace inside its first section. `menus` comes from the
// layout (getNavMenus()), so the newsletter and blog texts stay on the server.
function Navbar({ menus }) {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  // Which header menu is open, how, and on which page: a new page closes it.
  const [menu, setMenu] = useState({ path: "", how: "", page: "" });
  const openMenu = menu.page === pathname ? menu : { path: "", how: "" };
  const sheetButtonRef = useRef(null);
  const headerRef = useRef(null);
  const closeSheet = () => setSheetOpen(false);

  // The phone menu also closes with a press outside it.
  useEffect(() => {
    if (!sheetOpen) return undefined;
    const onPress = (e) => !headerRef.current.contains(e.target) && setSheetOpen(false);
    document.addEventListener("pointerdown", onPress);
    return () => document.removeEventListener("pointerdown", onPress);
  }, [sheetOpen]);

  const link = (item, extra) => (
    <Box component={Link} href={item.path} aria-current={isCurrent(item, pathname) ? "page" : undefined} sx={{ ...navLinkSx, ...extra }}>
      {item.label}
    </Box>
  );

  return (
    <Box
      component="header"
      ref={headerRef}
      className="on-navy"
      sx={{ position: "sticky", top: 0, zIndex: 60, height: 0 }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !sheetOpen) return;
        closeSheet();
        sheetButtonRef.current.focus();
      }}
      onBlur={(e) => sheetOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && closeSheet()}
    >
      <Box sx={{ ...pageWidthSx, pt: "12px" }}>
        <Box sx={barSx}>
          <Box component={Link} href="/" onClick={closeSheet} sx={{ display: "flex", alignItems: "center", justifySelf: "start", minHeight: 44 }}>
            <Logo label="14Labs home" sx={{ width: 96 }} />
          </Box>

          <Box component="nav" aria-label="Main" sx={{ display: "flex", alignItems: "center", gap: "4px", [media.compact]: { display: "none" } }}>
            {navItems.map((item) =>
              item.menu ? (
                <NavMenu
                  key={item.path}
                  label={item.label}
                  menu={menus[item.menu]}
                  open={openMenu.path === item.path ? openMenu.how : ""}
                  setOpen={(how) => setMenu({ path: item.path, how, page: pathname })}
                >
                  {link(item, { pr: "4px" })}
                </NavMenu>
              ) : (
                <Box key={item.path} sx={{ display: "flex" }}>{link(item)}</Box>
              )
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", justifySelf: "end", gap: "4px" }}>
            <Box component={Link} href="/contact" onClick={closeSheet} sx={connectSx}>
              Let’s connect
              <span><ArrowIcon /></span>
            </Box>
            <Box
              component="button"
              type="button"
              ref={sheetButtonRef}
              aria-label={sheetOpen ? "Close menu" : "Open menu"}
              aria-expanded={sheetOpen}
              onClick={(e) => {
                e.currentTarget.focus(); // Safari doesn't focus a clicked button; Escape needs it
                setSheetOpen((open) => !open);
              }}
              sx={menuButtonSx}
            >
              {sheetOpen ? <CloseIcon /> : <MenuIcon />}
            </Box>
          </Box>

          {sheetOpen && (
            <Box component="nav" aria-label="Menu" sx={sheetSx}>
              <ul>
                {[...navItems, { label: "Contact", path: "/contact" }].map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} onClick={closeSheet} aria-current={isCurrent(item, pathname) ? "page" : undefined}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Navbar;
