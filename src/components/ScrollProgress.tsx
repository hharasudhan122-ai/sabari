import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="progress-indicator"
      style={{ scaleX }}
    />
  );
}

export function ScrollPercentage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50 glass rounded-full px-4 py-2 font-body text-xs text-white/60 tabular-nums"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2 }}
    >
      <motion.span>{smoothProgress.get() * 100}</motion.span>
      % scrolled
    </motion.div>
  );
}
