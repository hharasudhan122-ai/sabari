import type { SpaceSceneType } from './quotes';

/**
 * SCENE VIDEOS
 * ------------
 * Each entry maps a named "space scene" to a real local .mp4 file living in
 * src/assets/scene-videos/. Vite's `import.meta.glob` scans that folder at
 * build time and turns every .mp4 it finds into a hashed, served URL — no
 * manual import lines to maintain, and nothing breaks if a file is missing
 * (it just falls back to undefined, handled gracefully by SpaceBackground).
 *
 * TO ADD/REPLACE A VIDEO:
 * 1. Download an .mp4 from Pixabay (or anywhere royalty-free).
 * 2. Drop it into src/assets/scene-videos/ using the exact filename below.
 * 3. Done — no code changes needed, Vite picks it up automatically.
 *
 * See src/assets/scene-videos/README.md and PIXABAY_DOWNLOAD_GUIDE.md
 * (project root) for direct search links per theme.
 */

// eager: true inlines the resolved URL string directly (no async import),
// which is what we want since SpaceBackground just needs a <video src>.
const sceneVideoModules = import.meta.glob('../assets/scene-videos/*.mp4', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

// Build a lookup keyed by filename (without extension) so we can map
// scene names -> files regardless of folder depth/casing of the glob key.
const videoByFilename: Record<string, string> = {};
for (const [path, url] of Object.entries(sceneVideoModules)) {
  const filename = path.split('/').pop()?.replace(/\.mp4$/i, '') ?? '';
  videoByFilename[filename] = url;
}

// Filenames expected for each scene type (see README.md in scene-videos/).
const sceneVideoFilenames: Record<SpaceSceneType, string> = {
  'starfield-moon': 'starfield-moon',
  'ringed-planet': 'ringed-planet',
  'pulsar-star': 'pulsar-star',
  nebula: 'nebula',
  'meteor-shower': 'meteor-shower',
  'binary-stars': 'binary-stars',
  'earth-orbit': 'earth-orbit',
  'earth-atmosphere': 'earth-atmosphere',
  'solar-flare': 'solar-flare',
  'black-hole': 'black-hole',
};

/**
 * Map of scene type -> video URL. If the corresponding .mp4 hasn't been
 * downloaded yet, the value is undefined and SpaceBackground will simply
 * skip rendering a <video> for that scene (no crash).
 */
export const sceneVideos: Record<SpaceSceneType, string | undefined> = Object.fromEntries(
  Object.entries(sceneVideoFilenames).map(([scene, filename]) => [
    scene,
    videoByFilename[filename],
  ])
) as Record<SpaceSceneType, string | undefined>;

/** True once every scene video has been downloaded and placed in the folder. */
export const allSceneVideosPresent = Object.values(sceneVideos).every(Boolean);
