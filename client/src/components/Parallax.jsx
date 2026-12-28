import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Scroll-linked drift for photographs. The inner block is slightly larger
 * than its frame and travels against the scroll, so the image appears to
 * move at its own speed while it crosses the viewport. Static under reduced
 * motion.
 */
export default function Parallax({
  children,
  className = '',
  distance = 26,
  scale = 1.12,
  axis = 'y',
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const offset = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="h-full w-full"
        style={axis === 'x' ? { x: offset, scale } : { y: offset, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}
