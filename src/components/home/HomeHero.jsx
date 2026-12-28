"use client";

import { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import HeaderSpace from "@/components/common/HeaderSpace";
import CtaButton from "@/components/general/CtaButton";
import HeroScene from "@/components/home/HeroScene";
import HeroTabs from "@/components/home/HeroTabs";
import { smallTablet } from "@/components/home/heroMedia";
import UniversityLogos from "@/components/home/UniversityLogos";
import { getHome } from "@/services/dataService";
import { media, PAGE_X } from "@/theme/tokens";

const { hero } = getHome();

// Lines up with PageSection, also on screens wider than the page.
const SIDE = `max(${PAGE_X}, calc(50% - 676px))`;
const BOTTOM = "clamp(20px, 4.8vh, 44px)";

// Washes of the sky behind the text and the logos, as red, green and blue so
// each layer can choose how much shows through. Used by the scene, tabs and logos.
const lightWash = { "--haze": "240,244,249", "--low": "230,237,244", "--strip": "236,242,248", "--pill": "247,250,253", "--edge": "23,26,74", "--ground": "223,232,241" };
const darkWash = { "--haze": "18,20,58", "--low": "18,20,58", "--strip": "22,25,68", "--pill": "38,43,104", "--edge": "238,242,248", "--ground": "26,30,82" };

const heroSx = (theme) => ({
  ...lightWash,
  ...theme.applyStyles("dark", darkWash),
  position: "relative",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  height: "min(100svh, 800px)",
  minHeight: 560,
  overflow: "hidden",
  // The pause button stops everything that moves by CSS; the films stop by themselves.
  "&[data-paused='true'] *": { animationPlayState: "paused !important" },
  [media.tablet]: { height: "clamp(520px, 100svh, 660px)", minHeight: 0 },
  [smallTablet]: { height: "clamp(540px, 100svh, 600px)" },
  [media.phone]: { height: "auto" },
});

// First screen of the homepage: what we do, three films to choose from and the
// universities we have written papers with.
function HomeHero() {
  const [chosen, setChosen] = useState(0); // the marked tab
  const [shown, setShown] = useState(0); // the film on screen
  const [paused, setPaused] = useState(false);
  const sceneRef = useRef(null);
  const latest = useRef(0);

  // The old film stays until the still picture of the next one is ready to draw.
  const choose = async (index) => {
    latest.current = index;
    setChosen(index);
    const still = sceneRef.current.querySelector(`[data-layer="${index}"] img`);
    await still?.decode().catch(() => {});
    if (latest.current === index) setShown(index);
  };

  return (
    <Box component="section" data-paused={paused} sx={heroSx}>
      <HeroScene ref={sceneRef} shown={shown} paused={paused} />
      <HeaderSpace />
      <Box
        sx={{
          position: "relative",
          flex: "1 1 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "40px",
          p: `clamp(12px, 5vh, 120px) ${SIDE} ${BOTTOM}`,
          [media.phone]: { pt: "290px" },
        }}
      >
        <Box sx={{ flex: "0 1 660px", minWidth: 0, display: "flex", flexDirection: "column", gap: "clamp(13px, 2.6vh, 24px)" }}>
          <Typography variant="h1" sx={{ maxWidth: "11em", fontSize: "clamp(30px, min(3.3vw, 6.2vh), 48px)" }}>{hero.title}</Typography>
          <Typography
            sx={{
              maxWidth: 480,
              fontSize: "clamp(16px, 2.1vh, 18px)",
              color: "text.body",
              textWrap: "pretty",
              [media.tablet]: { maxWidth: 400 },
              [smallTablet]: { maxWidth: 330 },
            }}
          >
            {hero.text}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              pt: "4px",
              [smallTablet]: { maxWidth: 200, "& > *": { flex: "1 1 100%" } },
            }}
          >
            <CtaButton href={hero.main.href}>{hero.main.label}</CtaButton>
            <CtaButton href={hero.second.href} variant="alt" arrow={false}>{hero.second.label}</CtaButton>
          </Box>
        </Box>
        <HeroTabs
          chosen={chosen}
          onChoose={choose}
          paused={paused}
          onPause={() => setPaused(!paused)}
          sx={{ position: "absolute", right: SIDE, bottom: BOTTOM, [media.phone]: { position: "static", flex: "1 1 100%" } }}
        />
      </Box>
      <UniversityLogos label={hero.logosLabel} side={SIDE} />
    </Box>
  );
}

export default HomeHero;
