import { useEffect, useRef } from 'react';

interface SpaceBackgroundProps {
  /** Ordered list of video URLs — one per quote/section. */
  videos: string[];
  /** 0..1 scroll progress; mutable ref so we never re-render on scroll. */
  progressRef: { current: number };
}

/**
 * One looping video per quote. As scroll progresses, the active video
 * zooms in (1 → 1.25) and the next crossfades in from 1.1 → 1.0, creating
 * a continuous "warp to the next world" feel. A CSS sparkle layer adds
 * twinkling stars on top of every clip.
 */
export default function SpaceBackground({ videos, progressRef }: SpaceBackgroundProps) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const n = videos.length;
      if (n === 0) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const p = Math.max(0, Math.min(1, progressRef.current)) * (n - 1);
      const idx = Math.min(Math.floor(p), n - 1);
      const nextIdx = Math.min(idx + 1, n - 1);
      const frac = p - idx; // 0..1 between idx and nextIdx

      for (let i = 0; i < n; i++) {
        const v = videoRefs.current[i];
        if (!v) continue;

        let opacity = 0;
        let scale = 1;

        if (i === idx) {
          // Current scene fades out over the last 35% of its segment.
          opacity = 1 - Math.max(0, (frac - 0.65) / 0.35);
          scale = 1 + frac * 0.25;
        } else if (i === nextIdx && i !== idx) {
          opacity = Math.max(0, (frac - 0.65) / 0.35);
          scale = 1.1 - frac * 0.1;
        }

        v.style.opacity = String(opacity);
        v.style.transform = `scale(${scale})`;

        const shouldPlay = i === idx || i === nextIdx;
        if (shouldPlay) {
          if (v.paused) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [videos, progressRef]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ background: '#000005' }}
    >
      {videos.map((src, i) => (
        <video
          key={src + i}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          src={src}
          autoPlay={i === 0}
          loop
          muted
          playsInline
          preload={i < 3 ? 'auto' : 'metadata'}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            opacity: i === 0 ? 1 : 0,
            transform: 'scale(1)',
            transformOrigin: 'center',
            transition: 'opacity 140ms linear, transform 200ms linear',
            willChange: 'opacity, transform',
          }}
        />
      ))}

      {/* Sparkle layer — twinkling stars over every clip */}
      <div className="sparkle-layer pointer-events-none absolute inset-0" />

      {/* Vignette for text readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.75) 100%)',
        }}
      />
    </div>
  );
}
