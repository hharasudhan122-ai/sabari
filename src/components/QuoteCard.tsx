import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Copy, Share2, Check } from 'lucide-react';
import { Quote } from '../data/quotes';
import { useApp } from '../contexts/AppContext';

// Accent colors that work well with space scenes
const accentColors = [
  { primary: '#4A90E2', secondary: '#2E5A8F', accent: '#88ccff' },
  { primary: '#D4AF37', secondary: '#CD9F5A', accent: '#ffcc88' },
  { primary: '#50C878', secondary: '#2A6D4E', accent: '#88ffaa' },
  { primary: '#FF6B6B', secondary: '#CC5555', accent: '#ffaacc' },
  { primary: '#9B59B6', secondary: '#7D3C98', accent: '#ddaaff' },
];

interface QuoteCardProps {
  quote: Quote;
  index: number;
  isVisible: boolean;
}

export default function QuoteCard({ quote, index, isVisible }: QuoteCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [copied, setCopied] = useState(false);
  const { toggleFavorite, isFavorite } = useApp();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const isFav = isFavorite(quote.id);
  // Use quote id to pick consistent accent color for each quote
  const theme = accentColors[quote.id % accentColors.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 8;
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 8;

    setTilt({ rotateX, rotateY });
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleCopy = async () => {
    const text = `"${quote.text}" - ${quote.author}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const text = `"${quote.text}" - ${quote.author}`;
    if (navigator.share) {
      await navigator.share({
        title: 'Inspirational Quote',
        text,
      });
    } else {
      handleCopy();
    }
  };

  const handleFavorite = () => {
    toggleFavorite(quote.id);
  };

  return (
    <motion.div
      ref={cardRef}
      className="quote-card relative w-full max-w-4xl mx-auto px-6 py-12"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0.9,
        filter: isVisible ? 'blur(0px)' : 'blur(10px)',
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        perspective: '1000px',
      }}
    >
      {/* Card container with 3D effect */}
      <motion.div
        className="quote-card-inner relative glass glass-hover border-glow rounded-2xl p-8 md:p-12 lg:p-16 overflow-hidden"
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Glow reflection following cursor */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.08), transparent 50%)`,
          }}
        />

        {/* Accent gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${theme.accent}15, transparent 70%)`,
          }}
        />

        {/* Quote content */}
        <div className="relative z-10">
          {/* Quote mark */}
          <div
            className="absolute -top-4 -left-2 text-6xl font-heading opacity-20"
            style={{ color: theme.accent }}
          >
            "
          </div>

          {/* Quote text */}
          <blockquote className="font-quote text-quote text-white/90 mb-8 leading-relaxed relative z-10">
            {quote.text}
          </blockquote>

          {/* Decorative divider */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="h-[1px] flex-1"
              style={{
                background: `linear-gradient(to right, transparent, ${theme.accent}40, transparent)`,
              }}
            />
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: theme.accent, boxShadow: `0 0 10px ${theme.accent}60` }}
            />
            <div
              className="h-[1px] flex-1"
              style={{
                background: `linear-gradient(to right, transparent, ${theme.accent}40, transparent)`,
              }}
            />
          </div>

          {/* Author */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-heading"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                  boxShadow: `0 4px 20px ${theme.primary}40`,
                }}
              >
                {quote.author.charAt(0)}
              </div>
              <div>
                <p className="font-body text-author text-white/80">{quote.author}</p>
                <p className="font-body text-xs text-white/40 uppercase tracking-widest">
                  {quote.category}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handleCopy}
                className="interactive p-3 rounded-full glass transition-all hover:bg-white/10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="Copy quote"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-white/60" />
                )}
              </motion.button>

              <motion.button
                onClick={handleShare}
                className="interactive p-3 rounded-full glass transition-all hover:bg-white/10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="Share quote"
              >
                <Share2 className="w-4 h-4 text-white/60" />
              </motion.button>

              <motion.button
                onClick={handleFavorite}
                className={`interactive p-3 rounded-full glass transition-all ${
                  isFav ? 'bg-red-500/20' : 'hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={isFav ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
                title={isFav ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart
                  className={`w-4 h-4 ${isFav ? 'text-red-400 fill-red-400' : 'text-white/60'}`}
                />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Shadow reflection */}
        <div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-xl opacity-30"
          style={{ background: theme.accent }}
        />
      </motion.div>

      {/* Quote number */}
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 font-heading text-8xl text-white/5 select-none">
        {String(index + 1).padStart(2, '0')}
      </div>
    </motion.div>
  );
}
