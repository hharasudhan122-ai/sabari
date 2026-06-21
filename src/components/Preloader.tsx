import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100 && !isComplete) {
      // Animate counter
      gsap.to(counterRef.current, {
        duration: 0.3,
        scale: 1.2,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(counterRef.current, {
            duration: 0.2,
            scale: 1,
          });
        },
      });

      // Wait a moment then fade out
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 800);
      }, 400);
    }
  }, [progress, isComplete, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-dark-950"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-[100px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
          </div>

          {/* Logo/Brand */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h1
              className="font-heading text-4xl md:text-5xl text-white mb-8 tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Wisdom
            </motion.h1>

            {/* Progress bar container */}
            <div className="relative w-48 h-[2px] bg-dark-700 rounded-full overflow-hidden mb-4">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent-gold to-accent-blue"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Percentage counter */}
            <div className="flex items-center justify-center space-x-1">
              <span
                ref={counterRef}
                className="font-body text-lg text-white/80 tabular-nums"
              >
                {Math.min(Math.round(progress), 100)}
              </span>
              <span className="font-body text-lg text-white/40">%</span>
            </div>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            className="absolute top-10 left-10 w-2 h-2 rounded-full bg-accent-gold/30"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-20 right-20 w-1.5 h-1.5 rounded-full bg-accent-blue/30"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-16 left-20 w-1 h-1 rounded-full bg-white/30"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          <motion.div
            className="absolute bottom-24 right-16 w-1.5 h-1.5 rounded-full bg-accent-gold/30"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
