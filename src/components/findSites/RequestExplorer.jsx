"use client";

import { useState } from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import ExampleSheet from "@/components/findSites/ExampleSheet";
import RequestForm from "@/components/findSites/RequestForm";
import PageSection, { pageWidthSx } from "@/components/general/PageSection";
import { colors, media } from "@/theme/tokens";

const heroSx = {
  ...pageWidthSx,
  display: "grid",
  gridTemplateColumns: "minmax(0,1fr) minmax(0,1.12fr)",
  alignItems: "center",
  gap: "20px clamp(24px, 3vw, 44px)",
  pt: "14px",
  pb: "28px",
  // A little wider than its column, into the page margin.
  "& img": { display: "block", width: "calc(100% + 1vw)", height: "auto" },
  [media.tablet]: { gridTemplateColumns: "minmax(0,1.12fr) minmax(0,1fr)", pt: "18px", "& img": { width: "calc(100% + 1.5vw)" } },
  [media.phone]: { gridTemplateColumns: "minmax(0,1fr)", pt: "32px", "& img": { width: "100%", maxWidth: 640, mx: "auto" } },
};

// The first screen and the example sheet. They share one request: the fields
// fill the email, and the sheet shows what would come back.
function RequestExplorer({ hero, request, sample }) {
  const [fields, setFields] = useState(request.initial);

  return (
    <>
      <Box component="section" sx={{ backgroundColor: colors.mist }}>
        <HeaderSpace />
        <Box sx={heroSx}>
          <div>
            <Typography variant="h1" sx={{ [media.tablet]: { fontSize: 28 } }}>{hero.title}</Typography>
            <Typography variant="subtitle1" component="p" sx={{ mt: "14px", mb: "20px", maxWidth: 540, color: "text.body", [media.tablet]: { fontSize: 17 } }}>{hero.intro}</Typography>
            <RequestForm request={request} fields={fields} onChange={(change) => setFields((current) => ({ ...current, ...change }))} />
          </div>
          <Image src={`/media/${hero.img}`} width={hero.width} height={hero.height} alt={hero.alt} preload sizes="(max-width:699px) 100vw, (max-width:1020px) 48vw, (max-width:1440px) 52vw, 730px" />
        </Box>
      </Box>

      <PageSection bottom={false}>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px clamp(28px, 4.4vw, 60px)", alignItems: "end", mb: "28px", [media.compact]: { gridTemplateColumns: "minmax(0,1fr)" } }}>
          <Typography variant="h2">{sample.title}</Typography>
          <Typography sx={{ color: "text.primary" }}>{sample.text}</Typography>
        </Box>
        {/* Shown where the sheet is wider than the page. */}
        <Typography sx={{ display: "none", mb: "10px", fontSize: 15, lineHeight: 1.5, color: "text.soft", "@media (max-width:1010px)": { display: "block" } }}>{sample.hint}</Typography>
        <ExampleSheet sample={sample} request={fields} minWidth={960} />
      </PageSection>
    </>
  );
}

export default RequestExplorer;
