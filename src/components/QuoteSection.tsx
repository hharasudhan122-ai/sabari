import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, SpaceSceneType } from '../data/quotes';
import QuoteCard from './QuoteCard';
import SpaceBackground from './SpaceBackground';
import { quoteVideos } from '../data/quoteVideos';

gsap.registerPlugin(ScrollTrigger);

interface QuoteSectionProps {
  quotes: Quote[];
  onQuoteChange: (index: number, scene: SpaceSceneType) => void;
}

export default function QuoteSection({ quotes, onQuoteChange }: QuoteSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleQuote, setVisibleQuote] = useState(0);

  // Continuous 0..1 scroll progress across the whole quote section, fed into the
  // 3D background as a mutable ref (not React state) so the WebGL canvas never
  // re-renders on scroll -- the camera/journey reads this every frame instead,
  // which is what makes the background fly continuously rather than jump-cutting.
  const progressRef = useRef(0);

  useEffect(() => {
    if (quotes.length === 0) return;

    const ctx = gsap.context(() => {
      // One ScrollTrigger spanning the entire quote section drives progressRef
      // continuously as the user scrolls -- this replaces the old per-quote
      // onEnter/onEnterBack scene swap, which caused the hard cuts.
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });

      // Still track which quote card is centered, purely for the text/card
      // fade in QuoteCard -- this no longer touches the 3D scene at all.
      quotes.forEach((quote, index) => {
        ScrollTrigger.create({
          trigger: `#quote-${index}`,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            setVisibleQuote(index);
            onQuoteChange(index, quote.spaceScene);
          },
          onEnterBack: () => {
            setVisibleQuote(index);
            onQuoteChange(index, quote.spaceScene);
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [quotes, onQuoteChange]);

  if (quotes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center">
          <p className="font-body text-xl text-white/60 mb-4">No quotes found</p>
          <p className="font-body text-sm text-white/40">
            Add quotes to the quotes.ts file to see them here
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Single persistent 3D background -- the camera flies continuously through
          one connected space as progressRef updates on scroll. */}
      {/* One unique video per quote, indexed by position. Falls back to an
          empty array (handled gracefully by SpaceBackground) if no .mp4
          files have been downloaded into src/assets/quote-videos/ yet. */}
      <SpaceBackground
        videos={
          quoteVideos.length > 0
            ? quotes.map((_, i) => quoteVideos[i % quoteVideos.length])
            : []
        }
        progressRef={progressRef}
      />

      {/* Quote sections */}
      <div ref={containerRef} className="relative z-10">
        {quotes.map((quote, index) => (
          <section
            key={quote.id}
            id={`quote-${index}`}
            className="min-h-screen flex items-center justify-center py-20"
          >
            <QuoteCard
              quote={quote}
              index={index}
              isVisible={index === visibleQuote}
            />
          </section>
        ))}
      </div>
    </>
  );
}
