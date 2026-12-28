import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import ContactForm from "@/components/contact/ContactForm";
import { cardGapSx } from "@/components/general/CallBand";
import { pageWidthSx } from "@/components/general/PageSection";
import { pageMetadata } from "@/lib/pageMetadata";
import { getContact, getContactInfo } from "@/services/dataService";
import { colors, media } from "@/theme/tokens";

const { meta, title, intro } = getContact();
const { email, phone, location } = getContactInfo();

export const metadata = {
  ...pageMetadata({ ...meta, path: "/contact" }),
  // Already names 14Labs, so without the site name after it.
  title: { absolute: meta.title },
};

const LINE = `1px solid color-mix(in srgb, ${colors.ink} 20%, transparent)`;

const detailsSx = {
  m: "32px 0 0",
  maxWidth: 430,
  borderBottom: LINE,
  "& > div": { display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", gap: "16px", py: "13px", borderTop: LINE },
  "& dt": { color: colors.soft },
  "& dd": { m: 0, fontWeight: 600 },
  "& a": { textUnderlineOffset: "5px" },
  [media.medium]: { mt: "22px" },
};

function ContactPage() {
  return (
    <Box sx={cardGapSx}>
      <Box component="section" sx={{ backgroundColor: colors.mist }}>
        <HeaderSpace />
        <Box
          sx={{
            ...pageWidthSx,
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) minmax(0,1.25fr)",
            gap: "32px clamp(32px, 6vw, 96px)",
            alignItems: "start",
            pt: "clamp(20px, 3.4vh, 40px)",
            pb: "clamp(40px, 4.6vw, 64px)",
            [media.medium]: { gridTemplateColumns: "minmax(0,1fr)", pt: "28px" },
          }}
        >
          <Box sx={{ pt: "12px" }}>
            <Typography variant="h1">{title}</Typography>
            <Typography variant="subtitle1" component="p" sx={{ mt: "18px", maxWidth: 430, color: "text.body" }}>{intro}</Typography>
            <Box component="dl" sx={detailsSx}>
              <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></dd></div>
              <div><dt>Location</dt><dd>{location}</dd></div>
            </Box>
          </Box>
          <ContactForm />
        </Box>
      </Box>
    </Box>
  );
}

export default ContactPage;
