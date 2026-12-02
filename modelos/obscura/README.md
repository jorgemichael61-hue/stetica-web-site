# Obscura Skin Lab — cinematic model (work in progress)

Fictional skin studio in Brooklyn. One-page, scroll-driven WebGL film with an instrument/HUD look. No external libraries.

Open `index.html` through a local server (`npm run dev` from the repo root, then `/modelos/obscura/`).

## Footage (assets/footage)

The ten stills were generated with AI in Figma (file "Obscura Skin Lab — cinematic stills").
The current files are low-resolution placeholders made from the Figma thumbnails.
Replace each with the full-resolution export, keeping the same name (JPG, about 2000 px wide):

| File | Shot | Used in |
|---|---|---|
| 01.jpg | Amber dropper bottle | Film 01 The Reading · First Reading |
| 02.jpg | Falling drop of serum | Film 02 The Dose · Serum Infusion |
| 03.jpg | Lab glass and petri dish | Film 03 The Peel · Peel Protocol |
| 04.jpg | Empty treatment bed under a lamp | Film 04 The Room · Signature Facial |
| 05.jpg | LED panel | Film 05 The Light · Light Session |
| 06.jpg | Steam from a copper bowl | Film 06 The Warmth · Steam & Extraction |
| 07.jpg | Face cream macro | Barrier Repair |
| 08.jpg | Basalt stones on linen | Basalt Body Ritual |
| 09.jpg | Studio at night | Studio section |
| 10.jpg | Door with light spilling through | Film 07 The Exit |

Fonts: Instrument Serif, Instrument Sans, IBM Plex Mono — SIL Open Font License (assets/fonts).

## Full-quality photos from Figma

In the Figma file, the ten image frames are named `01`–`10` and already have a JPG export setting.
Select all ten → Export → you get `01.jpg` … `10.jpg`. Replace the files in `assets/footage/` with them.
(Downloading straight from figma.com is blocked in the Claude workspace, so the export has to be done in Figma.)

## Instagram carousel

Page "Instagram — Obscura" in the same Figma file: 1080×1350 slides with PNG export settings.
Slides 1–4 were built; `figma/carousel-slides-5-8.js` builds slides 5–8 (needs Figma MCP allowance).
