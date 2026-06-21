/**
 * QUOTE VIDEOS
 * ------------
 * One unique looping background video per quote (indexed by position,
 * 0..19), now sourced from real local .mp4 files in
 * src/assets/quote-videos/ instead of remote asset.json placeholders.
 *
 * Vite's `import.meta.glob` scans the folder at build time and resolves
 * every .mp4 it finds into a hashed, served URL automatically — drop a file
 * in with the right name and it just works, no import lines to maintain.
 *
 * TO ADD/REPLACE A VIDEO:
 * 1. Download an .mp4 (Pixabay or any royalty-free source).
 * 2. Drop it into src/assets/quote-videos/ using the exact filename listed
 *    in that folder's README.md (v01-earth-globe.mp4, v02-..., etc).
 * 3. Done — no code changes needed.
 *
 * If a file is missing, SpaceBackground (the consumer of this array) will
 * simply skip rendering a <video> for that slot rather than crashing —
 * see the `.filter(Boolean)` fallback logic in QuoteSection.
 */

const quoteVideoModules = import.meta.glob('../assets/quote-videos/*.mp4', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

// Ordered filenames, v01..v20 — this order is what maps videos to quote
// position (quote index 0 gets v01, index 1 gets v02, etc.), and the array
// wraps via modulo in QuoteSection if there are more quotes than videos.
const orderedFilenames = [
  'v01-earth-globe',
  'v02-earth-revolution',
  'v03-moon-earth',
  'v04-exoplanet',
  'v05-alien-planet',
  'v06-planet-satellite',
  'v07-space-flight',
  'v08-stars-planet',
  'v09-astronaut',
  'v10-nebula-a',
  'v11-nebula-b',
  'v12-wormhole-blue',
  'v13-wormhole-time',
  'v14-nebula-fantasy',
  'v15-space-galaxy',
  'v16-stars-galaxy',
  'v17-milky-way',
  'v18-nebula-c',
  'v19-stars-universe',
  'v20-galaxy-sky',
];

const videoByFilename: Record<string, string> = {};
for (const [path, url] of Object.entries(quoteVideoModules)) {
  const filename = path.split('/').pop()?.replace(/\.mp4$/i, '') ?? '';
  videoByFilename[filename] = url;
}

/**
 * Ordered list of video URLs, one per quote position. Only includes videos
 * that have actually been downloaded — missing files are skipped (not left
 * as `undefined` gaps), so the rest of the app never has to special-case a
 * missing slot. Add files progressively; this list grows automatically.
 */
export const quoteVideos: string[] = orderedFilenames
  .map((filename) => videoByFilename[filename])
  .filter((url): url is string => Boolean(url));

/** True once every quote video has been downloaded and placed in the folder. */
export const allQuoteVideosPresent = quoteVideos.length === orderedFilenames.length;
