# 🎬 Pixabay Video Download Guide

Your code is now fully wired to use **real local `.mp4` files** instead of the
old placeholder `.asset.json` files. Nothing else needs to change in the code —
just drop the right `.mp4` into the right folder with the right filename, and
it'll show up automatically (Vite picks it up at build time).

There are **30 video slots total**:
- **20 quote videos** → `src/assets/quote-videos/` (one per quote, shown while scrolling)
- **10 scene videos** → `src/assets/scene-videos/` (currently unused by any
  component, but wired and ready if you want to use them later)

## How to download from Pixabay (per video)

1. Click a link below — it opens a Pixabay video page.
2. Click the green **"Free download"** button.
3. Choose a resolution — **1920×1080 ("HD" or the second-largest option) is
   the sweet spot**: looks great full-screen, much smaller file size than 4K
   (matters a lot for site load time — see note at the bottom).
4. Save the file, rename it to the **exact filename** shown, and move it into
   the folder shown.

No Pixabay account is required to view; downloading does require a free login.
All Pixabay videos are royalty-free, no attribution required.

---

## Quote videos (`src/assets/quote-videos/`)

These play one-per-quote as the user scrolls, with sparkle overlay + zoom
crossfade already built in.

| # | Filename | Theme | Search link |
|---|----------|-------|--------------|
| 1 | `v01-earth-globe.mp4` | Earth/globe rotating | [World, Globe, International](https://pixabay.com/videos/world-globe-international-global-1992/) |
| 2 | `v02-earth-revolution.mp4` | Earth revolving in space | [Search: "earth rotation space"](https://pixabay.com/videos/search/earth%20rotation%20space/) |
| 3 | `v03-moon-earth.mp4` | Moon and Earth together | [Search: "moon earth space"](https://pixabay.com/videos/search/moon%20earth%20space/) |
| 4 | `v04-exoplanet.mp4` | Distant/alien exoplanet | [Search: "exoplanet"](https://pixabay.com/videos/search/exoplanet/) |
| 5 | `v05-alien-planet.mp4` | Alien planet surface/orbit | [Search: "alien planet"](https://pixabay.com/videos/search/alien%20planet/) |
| 6 | `v06-planet-satellite.mp4` | Planet with satellite/moon | [Search: "planet satellite"](https://pixabay.com/videos/search/planet%20satellite/) |
| 7 | `v07-space-flight.mp4` | Flying through space/stars | [Search: "space flight"](https://pixabay.com/videos/search/space%20flight/) |
| 8 | `v08-stars-planet.mp4` | Starfield with planet | [Search: "stars planet"](https://pixabay.com/videos/search/stars%20planet/) |
| 9 | `v09-astronaut.mp4` | Astronaut in space | [Search: "astronaut space"](https://pixabay.com/videos/search/astronaut%20space/) |
| 10 | `v10-nebula-a.mp4` | Nebula (pick one) | [Search: "nebula"](https://pixabay.com/videos/search/nebula/) |
| 11 | `v11-nebula-b.mp4` | Nebula (pick a different one) | [Search: "nebula clouds"](https://pixabay.com/videos/search/nebula%20clouds/) |
| 12 | `v12-wormhole-blue.mp4` | Blue wormhole/tunnel | [Search: "wormhole blue"](https://pixabay.com/videos/search/wormhole%20blue/) |
| 13 | `v13-wormhole-time.mp4` | Time tunnel/wormhole | [Search: "time tunnel space"](https://pixabay.com/videos/search/time%20tunnel%20space/) |
| 14 | `v14-nebula-fantasy.mp4` | Colorful fantasy nebula | [Search: "nebula fantasy"](https://pixabay.com/videos/search/nebula%20fantasy/) |
| 15 | `v15-space-galaxy.mp4` | Deep space galaxy | [Search: "space galaxy"](https://pixabay.com/videos/search/space%20galaxy/) |
| 16 | `v16-stars-galaxy.mp4` | Starfield with galaxy | [Search: "stars galaxy"](https://pixabay.com/videos/search/stars%20galaxy/) |
| 17 | `v17-milky-way.mp4` | Milky Way | [Search: "milky way"](https://pixabay.com/videos/search/milky%20way/) |
| 18 | `v18-nebula-c.mp4` | Nebula (pick a 3rd one) | [Search: "nebula universe"](https://pixabay.com/videos/search/nebula%20universe/) |
| 19 | `v19-stars-universe.mp4` | Wide starfield/universe shot | [Search: "stars universe"](https://pixabay.com/videos/search/stars%20universe/) |
| 20 | `v20-galaxy-sky.mp4` | Galaxy sky | [Search: "galaxy sky"](https://pixabay.com/videos/search/galaxy%20sky/) |

---

## Scene videos (`src/assets/scene-videos/`) — optional, not yet wired into the UI

These were already in the project as scaffolding, fully rewired by me, but
**no component currently renders them**. Fill these in later only if you
decide to use named "scenes" elsewhere in the site.

| Filename | Theme | Search link |
|---|---|---|
| `starfield-moon.mp4` | Starfield + glowing moon | [Search: "starfield moon"](https://pixabay.com/videos/search/starfield%20moon/) |
| `ringed-planet.mp4` | Saturn-like ringed planet | [Search: "saturn rings"](https://pixabay.com/videos/search/saturn%20rings/) |
| `pulsar-star.mp4` | Pulsing/rotating neutron star | [Pulsar, Star Pulsar, Universe](https://pixabay.com/videos/pulsar-star-pulsar-universe-space-192906/) — direct CDN: `https://cdn.pixabay.com/video/2023/12/11/192906-893871983_large.mp4` |
| `nebula.mp4` | Colorful gas clouds | [Search: "nebula"](https://pixabay.com/videos/search/nebula/) |
| `meteor-shower.mp4` | Shooting stars | [Search: "meteor shower"](https://pixabay.com/videos/search/meteor%20shower/) |
| `binary-stars.mp4` | Two stars orbiting | [Search: "binary stars"](https://pixabay.com/videos/search/binary%20stars/) |
| `earth-orbit.mp4` | Earth from orbit | [Search: "earth orbit"](https://pixabay.com/videos/search/earth%20orbit/) |
| `earth-atmosphere.mp4` | Entering atmosphere | [Search: "earth atmosphere entry"](https://pixabay.com/videos/search/earth%20atmosphere%20entry/) |
| `solar-flare.mp4` | Sun with dramatic flares | [Solar Flare, Solar System, Eruption](https://pixabay.com/videos/solar-flare-solar-system-eruption-188306/) — direct CDN: `https://cdn.pixabay.com/video/2023/11/07/188306-882243090_large.mp4` |
| `black-hole.mp4` | Black hole + accretion disk | [Search: "black hole"](https://pixabay.com/videos/search/black%20hole/) |

Two of the scene videos above (`pulsar-star`, `solar-flare`) already have
**direct CDN links** I confirmed — you can paste those straight into your
browser's address bar to download immediately, no need to click through the
page.

---

## ⚠️ Important: file size matters for Vercel/site performance

20+ full HD video files add up fast (10–30 MB each is common → 300MB–1GB+
total). A few tips:

- **Prefer 1920×1080 over 4K** — 4K files are often 3-5x larger for very
  little visible quality gain on a background video behind text.
- **Trim/compress if needed.** If `ffmpeg` is available on your machine:
  ```bash
  ffmpeg -i input.mp4 -vcodec libx264 -crf 28 -preset slow -an output.mp4
  ```
  `-an` strips audio (your `<video>` tags are already `muted`, so audio is
  dead weight). `-crf 28` is a good quality/size balance for background loops.
- **Vercel has deployment size limits** on the free/hobby tier — keeping each
  clip under ~15–20MB and total assets under a few hundred MB is a safe zone.
  If you exceed limits, consider a CDN/object storage (Cloudflare R2, AWS S3,
  Vercel Blob) instead of bundling in the repo — ask me and I can wire that up
  too.

---

## Once your files are in place

Nothing else to do — `quoteVideos.ts` and `sceneVideos.ts` auto-detect
whatever `.mp4` files exist via `import.meta.glob`. Missing files are simply
skipped (no crash), so you can add them progressively and refresh `npm run
dev` (or `bun dev`) to see each one appear.
