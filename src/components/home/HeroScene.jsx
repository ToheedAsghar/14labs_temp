import Image from "next/image";
import { Box } from "@mui/material";
import Film from "@/components/general/Film";
import { smallTablet } from "@/components/home/heroMedia";
import { getFilm, getHome } from "@/services/dataService";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { media } from "@/theme/tokens";

const tabs = getHome().hero.tabs;

const layer = { position: "absolute", inset: 0 };
const fade = "opacity 1.1s ease";

// One sky per film, each a slightly different blue. At night they are the same.
const skies = [
  "linear-gradient(200deg, #b9cadd 0%, #d3dfeb 48%, #e6edf4 100%)",
  "linear-gradient(200deg, #bccbe0 0%, #d5e0ec 48%, #e7eef4 100%)",
  "linear-gradient(200deg, #b7cfdb 0%, #d2e1ea 48%, #e6eff3 100%)",
];
const nightSky = "linear-gradient(200deg, #0f123a 0%, #181c54 48%, #222a66 100%)";

const Clouds = ({ position, opacity = 1, animation, sx }) => (
  <Box
    aria-hidden="true"
    sx={(theme) => ({
      ...sx,
      position: "absolute",
      opacity,
      animation: `drift ${animation}`,
      "@keyframes drift": { from: { transform: "translateX(-2.5%)" }, to: { transform: "translateX(2.5%)" } },
      ...theme.applyStyles("dark", { opacity: 0.09 }),
      [media.still]: { animation: "none" },
    })}
  >
    <Image src="/media/home/clouds.webp" alt="" fill sizes="108vw" style={{ objectFit: "cover", objectPosition: position }} />
  </Box>
);

const veil = "radial-gradient(ellipse 58% 92% at 6% 84%, transparent 58%, rgba(0,0,0,.12) 72%, #000 100%)";
const slowClouds = "linear-gradient(90deg, transparent 0%, #000 38%)";

// Where each film stands. The wheat (a still picture on phones) fills the whole scene (its film has its own
// sky) and thins out behind the text; the other two are cut-out objects.
const places = {
  wheat: {
    sizes: "(max-width: 699px) 560px, max(100vw, 1280px)",
    fit: "cover",
    position: "var(--film-x) 50%",
    stillOnPhones: true,
    boxSx: { "--film-x": "100%", maskImage: veil, [media.phone]: { "--film-x": "84%", maskImage: "none" } },
    filmSx: {
      left: 0,
      top: 0,
      width: "100%",
      height: "100%",
      aspectRatio: "auto",
      [media.phone]: { height: 350 },
      // The film fades in over its still, which leaves only once it is covered.
      "& img": { transition: "opacity 0s .6s" },
      "& video": { transition: "opacity .6s ease" },
    },
  },
  titanium: {
    sizes: "400px",
    filmSx: {
      right: "max(15vw, calc(50% - 500px))",
      top: 88,
      height: "calc(100% - 238px)",
      [media.tablet]: { right: "14vw", top: 92, height: "calc(100% - 256px)" },
      [smallTablet]: { right: "9vw", height: "min(300px, calc(100% - 256px))" },
      [media.phone]: { right: "6vw", height: 215 },
    },
  },
  solarPanel: {
    sizes: "650px",
    filmSx: {
      right: "max(2.4vw, calc(50% - 660px))",
      top: 92,
      height: "calc(100% - 232px)",
      [media.tablet]: { right: "1vw", top: 96, height: "calc(100% - 250px)" },
      [smallTablet]: { height: "min(290px, calc(100% - 250px))" },
      [media.phone]: { top: 88, right: "6vw", height: 215 },
    },
  },
};

// The moving picture behind the hero's text: sky, clouds and one film at a time.
// All stills are in the page, so a change of tab never shows an empty sky; a film
// itself loads when its tab is first shown.
function HeroScene({ ref, shown, paused }) {
  const phone = useMediaQuery(media.phone.replace("@media ", ""));
  const film = (index, first) => {
    const name = tabs[index].film;
    const { boxSx, filmSx, stillOnPhones, ...rest } = places[name];
    const on = index === shown;
    return (
      <Box key={name} data-layer={index} aria-hidden={!on} sx={{ ...layer, ...boxSx, opacity: on ? 1 : 0, transition: fade, pointerEvents: "none" }}>
        <Film film={getFilm(name)} play={on && !(stillOnPhones && phone !== false)} paused={paused} priority={first} {...rest} sx={{ position: "absolute", ...filmSx }} />
      </Box>
    );
  };

  return (
    <Box ref={ref} sx={layer}>
      {skies.map((sky, i) => (
        <Box
          key={sky}
          aria-hidden="true"
          sx={[{ ...layer, background: sky, opacity: i === shown ? 1 : 0, transition: "opacity 1.4s ease" }, (theme) => theme.applyStyles("dark", { background: nightSky, opacity: i === 0 ? 1 : 0 })]}
        />
      ))}
      <Clouds position="50% 0" animation="48s ease-in-out infinite alternate" sx={{ left: "-4%", top: 0, width: "108%", height: "74%" }} />
      {film(0, true)}
      <Clouds
        position="0 0"
        opacity={0.85}
        animation="75s ease-in-out infinite alternate-reverse"
        sx={{ right: "-22%", top: "-7%", width: "86%", height: "44%", maskImage: slowClouds }}
      />
      {/* Quiet ground behind the text, then behind the logos. */}
      <Box
        aria-hidden="true"
        sx={{
          ...layer,
          background: "radial-gradient(ellipse 60% 84% at 4% 82%, rgba(var(--haze),.94) 0%, rgba(var(--haze),.86) 48%, rgba(var(--haze),.4) 76%, rgba(var(--haze),0) 100%)",
          [media.phone]: { display: "none" },
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          ...layer,
          background: "linear-gradient(0deg, rgba(var(--low),.96) 0%, rgba(var(--low),.75) 9%, rgba(var(--low),0) 30%)",
          [media.phone]: { background: "linear-gradient(180deg, rgba(var(--ground),0) 180px, rgb(var(--ground)) 330px)" },
        }}
      />
      {film(1)}
      {film(2)}
    </Box>
  );
}

export default HeroScene;
