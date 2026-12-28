# 14Labs website: image guide

Which pictures the website uses, where they come from, and how to add one. The site's design is described in `CLAUDE.md`.

## 1. Where to find photos

Free for commercial use, no attribution required: [unsplash.com](https://unsplash.com) (best quality), [pexels.com](https://www.pexels.com), [pixabay.com](https://pixabay.com).

- Avoid "Unsplash+" photos; these are paid.
- Our own lab photos are better than stock.
- No recognisable faces, brand logos or text in stock photos. For the more scientific papers a general lab photo is fine.

## 2. Paper photos

Each paper has one wide photo (`heroImg`), shown beside the title on its page, on the homepage and in link previews. The titanium strength paper has a film as its header, and its photo is only the link preview (`shareImg`).

| # | Paper | Header photo | Credit |
|---|---|---|---|
| 1 | Solar Forecasting Review | Solar panels in silhouette under a crimson dusk sky | Karsten Würth (Unsplash) |
| 2 | Ti6Al4V Property Prediction | Gold 3D-printed part on a dark print bed | Simon N. (Unsplash) |
| 3 | Fatigue Life Prediction | Dark perforated metal, macro | heino eisner (Unsplash) |
| 4 | Air Quality Prediction | Chimney smoke drifting over a hazy skyline | Anna Yablonskaya (Unsplash) |
| 5 | Nanoferrite Electrocatalysts | Gas bubbles rising through water on black | Zoran Borojevic (Unsplash) |
| 6 | Ensemble Solar Forecasting | Transmission towers against an orange sunset | Tinky 小天 (Unsplash) |
| 7 | Multi-Horizon Solar Prediction | Sunbeams breaking over a wide city from above | Reza Madani (Unsplash) |
| 8 | Automated Fire Extinguishing | Water mist from a ceiling fixture | Daoud Abismail (Unsplash) |
| 9 | Diffusion TEM Imaging | Electron micrograph (SEM) of crystalline particles | Joyita Bhattacharya (Unsplash) |
| 10 | Abamectin Nanoparticles | Tractor spraying a crop field at dusk | Teo Sticea (Unsplash) |
| 11 | Interpretable SPS Modelling | Dark metallic crystals, close-up | Atypeek Dgn (Unsplash) |

- Unsplash has no real photos of electrolysis, TEM microscopes or spark plasma sintering, so #5, #9 and #11 are close stand-ins (#9 is a real electron micrograph, but SEM rather than TEM).
- None of the city photos (#4, #7) is confirmed to be Lahore; don't caption them as Lahore.

## 3. Other photos

| Where | Picture | Credit |
|---|---|---|
| Homepage "Our research", nanoferrite paper (`research/bubbles-blue.webp`) | Bubbles in blue water | **No recorded source: find it or replace the photo** |
| Homepage hero sky (`home/clouds.webp`) | Clouds | **No recorded source: confirm it was made with the films** |
| Research page, Energy (`hero/energy-city-grid.webp`) | City street grid at night | Shio Yang (Unsplash) |
| Research page, Materials (`focus-microscope.webp`) | Microscope close-up | Yassine Khalfalli (Unsplash) |
| Research page, Environment | Same photo as paper 4 | Anna Yablonskaya (Unsplash) |
| Research page, Agriculture (`hero/agriculture.webp`) | Fields from above | Bernd Dittrich (Unsplash) |
| AI Admission Counselor, cover and homepage card | University campus | Zhanhui Li (Unsplash) |
| AI Admission Counselor, small card | Graduation cap | Dragos Blaga (Unsplash) |
| Research team (`team/*-portrait.webp`) | Portraits | From the research document's Drive links |
| Newsletter covers | See `src/data/newsletter.js` | In the data, shown on the page |
| Blog photos (`blog/`) | Our events | Photographer not recorded |

Note: the AI Admission Counselor cover shows the **University of Glasgow**, which is recognisable. Visitors could read it as a connection to that university. Replace it with a less identifiable campus or library photo if that is a concern.

## 4. Made for us

The films (`films/`), `research/objects.webp` and `cases/find-sites-town.webp` came with the redesign and were made in Blender. The still of the AI engineering page (`ai-engineering-hero-still.webp`) and the link previews `ai-engineering-share-2.jpg` and `cases/find-sites-town-share.jpg` are our own drawings.

## 5. Adding a picture

1. Save it under `public/media/`: WebP, quality about 75 to 80, at most 2400 px wide. Newsletter pictures must be PNG or JPG, because mail apps don't show WebP.
2. **Give a replacement a new file name.** The image cache keeps serving the old picture under the old one.
3. Paper photo: set `heroImg`, `heroAlt`, `heroRatio` (width / height, when it isn't 3:2) and, for the crop, `heroPosition` in `src/data/publications.js`.
4. Write the photographer and site in a comment beside the entry, and in the table above. For Unsplash, trigger the photo's `download_location` once (API guideline).
5. Look at the page at 1280, 860 and 390 px, light and dark.
