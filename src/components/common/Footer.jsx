"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Typography } from "@mui/material";
import Logo from "@/components/common/Logo";
import { cardGapSx } from "@/components/general/CallBand";
import CtaButton from "@/components/general/CtaButton";
import { pageWidthSx } from "@/components/general/PageSection";
import { getContactInfo, getFooterColumns } from "@/services/dataService";
import { CARD_PAD, CARD_RADIUS, media } from "@/theme/tokens";

const { email, legalName, registeredAddress } = getContactInfo();
const { street, city, country } = registeredAddress;
const columns = getFooterColumns();

const headingSx = { mb: 1, fontSize: 16, lineHeight: 1.5, fontWeight: 600, color: "common.white" };
const linkSx = {
  display: "inline-block",
  py: "4px",
  fontSize: 15,
  lineHeight: 1.5,
  color: "brand.onNavy",
  textDecoration: "none",
  "&:hover": { color: "common.white", textDecoration: "underline", textUnderlineOffset: "4px" },
  [media.narrow]: { py: "9px" },
};

function Footer() {
  const onContactPage = usePathname() === "/contact";
  return (
    <Box component="footer" className="on-navy" sx={{ color: "brand.onNavy" }}>
      <Box sx={{ ...pageWidthSx, ...cardGapSx }}>
        <Box
          sx={{
            boxSizing: "border-box",
            overflow: "hidden",
            p: `clamp(32px, 3.8vw, 48px) ${CARD_PAD} clamp(20px, 2vw, 24px)`,
            borderRadius: CARD_RADIUS,
            backgroundColor: "brand.navy",
          }}
        >
          <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.7fr)", gap: "40px", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
            <Box sx={{ maxWidth: 300 }}>
              <Typography component="h2" sx={headingSx}>Contact us</Typography>
              <Typography sx={{ mb: "20px", fontSize: 15, lineHeight: 1.5 }}>Questions about our research, or a project you’d like to discuss?</Typography>
              <CtaButton href={onContactPage ? `mailto:${email}` : "/contact"} onNavy>{onContactPage ? "Email us" : "Get in touch"}</CtaButton>
            </Box>
            <Box
              component="nav"
              aria-label="Footer"
              sx={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: "28px 24px", [media.narrow]: { gridTemplateColumns: "repeat(2, minmax(0,1fr))" } }}
            >
              {columns.map((column) => (
                <div key={column.title}>
                  <Typography component="h2" sx={headingSx}>{column.title}</Typography>
                  <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                    {column.links.map((link) => (
                      <li key={link.path}>
                        <Box component={link.path.startsWith("/") ? Link : "a"} href={link.path} sx={linkSx}>{link.label}</Box>
                      </li>
                    ))}
                  </Box>
                </div>
              ))}
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 40px", mt: "clamp(44px, 5vw, 64px)" }}>
            <Logo mark="brand.navyMark" word="brand.navyMark" sx={{ width: "min(100%, 460px)", [media.narrow]: { width: "min(78%, 300px)" } }} />
            <Typography sx={{ maxWidth: 430, fontSize: 14, lineHeight: 1.5 }}>
              © {new Date().getFullYear()} {legalName}, {street}, {city}, {country}. All rights reserved.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;
