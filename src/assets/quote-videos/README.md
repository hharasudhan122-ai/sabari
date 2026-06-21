# quote-videos

Drop your downloaded `.mp4` files in this folder using **exactly** these filenames
(these are the names `quoteVideos.ts` imports — one unique video per quote, in order):

| Filename                     | Suggested theme           |
|-------------------------------|----------------------------|
| `v01-earth-globe.mp4`         | Earth / globe rotating     |
| `v02-earth-revolution.mp4`    | Earth revolution / orbit   |
| `v03-moon-earth.mp4`          | Moon and Earth             |
| `v04-exoplanet.mp4`           | Exoplanet / alien world    |
| `v05-alien-planet.mp4`        | Alien planet surface       |
| `v06-planet-satellite.mp4`    | Planet with satellite      |
| `v07-space-flight.mp4`        | Flying through space       |
| `v08-stars-planet.mp4`        | Stars + planet             |
| `v09-astronaut.mp4`           | Astronaut in space         |
| `v10-nebula-a.mp4`            | Nebula (variant A)         |
| `v11-nebula-b.mp4`            | Nebula (variant B)         |
| `v12-wormhole-blue.mp4`       | Blue wormhole / tunnel     |
| `v13-wormhole-time.mp4`       | Time tunnel / wormhole     |
| `v14-nebula-fantasy.mp4`      | Fantasy-colored nebula     |
| `v15-space-galaxy.mp4`        | Galaxy in deep space       |
| `v16-stars-galaxy.mp4`        | Starfield + galaxy         |
| `v17-milky-way.mp4`           | Milky Way                  |
| `v18-nebula-c.mp4`            | Nebula (variant C)         |
| `v19-stars-universe.mp4`      | Stars / universe wide shot |
| `v20-galaxy-sky.mp4`          | Galaxy sky                 |

See `/PIXABAY_DOWNLOAD_GUIDE.md` in the project root for direct search links
and step-by-step download instructions for each one.

Once a file is in place, `quoteVideos.ts` will pick it up automatically —
no further code changes needed. If a file is missing, that quote will simply
have no background video (see fallback note in `quoteVideos.ts`).
