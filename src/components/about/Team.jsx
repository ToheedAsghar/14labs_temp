import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { EmailLink } from "@/components/general/CallBand";
import PageSection from "@/components/general/PageSection";
import { getTeam } from "@/services/dataService";
import { colors, IMAGE_RADIUS, media } from "@/theme/tokens";

// The profile links shown, in this order.
const PROFILES = { portfolio: "Portfolio", linkedin: "LinkedIn" };

const linkSx = { color: colors.link, textUnderlineOffset: "4px" };

function Member({ person }) {
  const profiles = Object.keys(PROFILES).map((type) => person.links.find((link) => link.type === type)).filter(Boolean);
  return (
    <Box component="li" sx={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
      <Image
        src={`/media/${person.photo}`}
        alt={person.name}
        width={132}
        height={168}
        style={{ flex: "0 0 auto", display: "block", objectFit: "cover", borderRadius: IMAGE_RADIUS }}
      />
      <div>
        <Typography variant="h4" component="h3" sx={{ mb: "4px" }}>{person.name}</Typography>
        <Typography sx={{ mb: "6px", lineHeight: 1.35 }}>{person.role}</Typography>
        <Typography sx={{ mb: "10px", fontSize: 15, lineHeight: 1.4, color: "text.soft" }}>{person.education}</Typography>
        {profiles.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 15, "& a": { ...linkSx, fontWeight: 600 } }}>
            {profiles.map(({ type, url }) => (
              <a key={type} href={url} aria-label={`${PROFILES[type]} of ${person.name}`}>{PROFILES[type]}</a>
            ))}
          </Box>
        )}
        {person.papers?.length > 0 && (
          <Typography sx={{ mt: "10px", fontSize: 15, color: "text.body", "& a": linkSx }}>
            Papers:{" "}
            {person.papers.map(({ id, label }, i) => (
              <Fragment key={id}>{i > 0 && ", "}<Link href={`/research/${id}`}>{label}</Link></Fragment>
            ))}
          </Typography>
        )}
      </div>
    </Box>
  );
}

// Research team; menus and newsletter bylines link here (/about-us#team).
function Team({ title, intro }) {
  return (
    <PageSection id="team" tone="mist">
      <Typography variant="h2">{title}</Typography>
      <Typography sx={{ mt: "14px", mb: "38px" }}>{intro} <EmailLink sx={{ color: "text.primary" }} />.</Typography>
      <Box
        component="ul"
        sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: "32px 40px", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}
      >
        {getTeam().map((person) => <Member key={person.name} person={person} />)}
      </Box>
    </PageSection>
  );
}

export default Team;
