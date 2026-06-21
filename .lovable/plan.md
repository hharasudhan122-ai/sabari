## Goal
Make the 10 space scenes feel more realistic by adding real space footage as a backdrop behind the existing Three.js objects (moon, ringed planet, etc.). The current scroll-driven 3D camera flight stays intact — videos sit behind the 3D foreground.

## Approach
For each of the 10 stations, render a large textured plane behind the existing 3D content using a looping `<video>` mapped as a Three.js `VideoTexture`. The 3D moons/planets/rings continue to float in front, so the parallax camera journey is preserved but the void of empty starfield is replaced with real footage (Earth from ISS, nebulae, solar flares, etc.).

## Video sourcing
Download 10 royalty-free clips (NASA public domain + Pexels/Pixabay CC0) matching each scene, then upload each via `lovable-assets create` so they're served from Lovable's CDN. Target ~5-10MB per clip (720p, 10-20s loops, H.264 MP4, muted).

Scene → clip mapping:
- starfield-moon → moon surface / lunar orbit loop
- ringed-planet → Saturn flyby (NASA Cassini)
- pulsar-star → bright pulsating star field
- nebula → Hubble nebula pan
- meteor-shower → time-lapse meteor shower
- binary-stars → deep-space star field
- earth-orbit → Earth from ISS
- earth-atmosphere → clouds-from-above timelapse
- solar-flare → SDO solar surface footage
- black-hole → dark swirling cosmic clouds

## Technical changes
- New `src/components/SceneVideoBackplate.tsx`: takes a video URL + station position, mounts a single `<video>` element (autoplay/muted/loop/playsInline), wraps in `THREE.VideoTexture`, renders as a large `<mesh>` plane positioned slightly behind the station origin, sized to fill the camera frustum at that depth. Uses `MeshBasicMaterial` (unlit) with `depthWrite={false}` so foreground 3D objects layer cleanly.
- `SpaceBackground.tsx`: import a `sceneVideos` map (sceneType → asset URL). In `buildStations`, attach the video URL. Render a `<SceneVideoBackplate>` per station alongside the existing scene component. Reduce existing `<Stars>` density slightly so video shows through.
- `src/data/sceneVideos.ts`: new file exporting `{ [SpaceSceneType]: string }` of CDN URLs from the uploaded asset pointers.
- Asset pointers: 10 `.asset.json` files under `src/assets/scene-videos/`.
- Lower `fogFar` for video stations so the backplate isn't fogged out; tune per-scene.

## Performance
10 simultaneous `<video>` elements is heavy. Only the 2-3 stations near the current camera position need to be playing. Add an `IntersectionObserver`-free, scroll-progress-based gate: each backplate's video calls `.play()` when its station is within ±1.5 stations of camera, otherwise `.pause()`. Preload `metadata` only.

## Out of scope
- Replacing the 3D station objects themselves
- Changing quote text, navigation, or scroll behavior
- Audio (all clips muted)
