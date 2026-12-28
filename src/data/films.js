// Short looping films, made for us in Blender. Read only through dataService.js
// and shown with src/components/general/Film.jsx.
//
// `webm` has a transparent background (Chrome, Firefox, Edge). Safari can't show
// that, so `safari` holds the picture in its top half and the matching mask in its
// bottom half. `light` / `dark` are ordinary films for the two colour modes.
// `loopFrom`: after the first run, start again from this second.
export const films = {
  wheat: {
    light: "films/home-wheat-light.mp4",
    dark: "films/home-wheat-dark.mp4",
    loopFrom: 4.2,
    still: "films/home-wheat-still.webp",
    width: 2080,
    height: 1300,
    alt: "A giant golden ear of wheat with a few teal grains and two grains made of open titanium lattice",
  },
  titanium: {
    webm: "films/home-titanium.webm",
    safari: "films/home-titanium-safari.mp4",
    still: "films/home-titanium-still.webp",
    width: 530,
    height: 772,
    alt: "A 3D‑printed titanium test piece. Its threaded ends are solid and its middle opens into a lattice",
  },
  solarPanel: {
    webm: "films/home-solar-panel.webm",
    safari: "films/home-solar-panel-safari.mp4",
    still: "films/home-solar-panel-still.webp",
    width: 724,
    height: 636,
    alt: "A solar panel on a steel post",
  },
  titaniumBars: {
    webm: "films/paper-titanium-bars.webm",
    safari: "films/paper-titanium-bars-safari.mp4",
    still: "films/paper-titanium-bars-still.webp",
    width: 790,
    height: 600,
    alt: "Three 3D‑printed titanium test bars stand on a metal plate, with grey metal powder around their feet",
  },
  seedlings: {
    webm: "films/about-seedlings.webm",
    safari: "films/about-seedlings-safari.mp4",
    still: "films/about-seedlings-still.webp",
    width: 884,
    height: 616,
    alt: "A floating block of dry, cracked earth. Green seedlings grow up through the cracks beside a small field sensor",
  },
};
