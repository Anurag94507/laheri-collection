import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Each variant is a different way of arriving on screen. All of them play once,
// when the block scrolls into view, and none of them run under reduced motion.
const VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 36, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  mask: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    show: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.93, y: 28 },
    show: { opacity: 1, scale: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -46 },
    show: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 46 },
    show: { opacity: 1, x: 0 },
  },
};

/**
 * Scroll reveal. `variant` picks the entrance: "up" (rise + de-blur),
 * "mask" (curtain wipe), "zoom" (settle forward), "left" / "right" (slide in).
 * With `prefers-reduced-motion` the content is rendered immediately and never moves.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 36,
  variant = 'up',
  duration = 0.7,
  className = '',
  as = 'div',
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const frames = VARIANTS[variant] || VARIANTS.up;
  const hidden = variant === 'up' ? { ...frames.hidden, y } : frames.hidden;

  return (
    <Tag
      initial={hidden}
      whileInView={frames.show}
      viewport={{ once: true, margin: '0px 0px -70px 0px' }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}
