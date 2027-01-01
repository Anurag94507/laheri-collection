import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const CONTAINER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.02 } },
};

const ITEM = {
  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
};

const WORD = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.72, ease: EASE } },
};

/**
 * Section heading with a scroll entrance: the eyebrow, each word of the
 * title and the description arrive in a short stagger. Static under reduced
 * motion.
 */
export default function SectionHead({ eyebrow, title, description, align = 'left', action }) {
  const reduce = useReducedMotion();
  const centered = align === 'center';
  const words = String(title || '').split(' ').filter(Boolean);

  const wrapClass = `mb-9 flex flex-col gap-4 ${
    centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
  }`;

  if (reduce) {
    return (
      <div className={wrapClass}>
        <div className="max-w-2xl">
          {eyebrow && <p className="eyebrow-line">{eyebrow}</p>}
          <h2 className="mt-2.5 display-lg">{title}</h2>
          {description && (
            <p className={`mt-3 max-w-xl text-[13px] leading-relaxed text-ink/55 ${centered ? 'mx-auto' : ''}`}>
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
    );
  }

  const viewport = { once: true, margin: '0px 0px -70px 0px' };

  return (
    <motion.div
      className={wrapClass}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={CONTAINER}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <motion.p variants={ITEM} className={centered ? 'eyebrow' : 'eyebrow-line'}>
            {eyebrow}
          </motion.p>
        )}
        <motion.h2 variants={CONTAINER} className="mt-2.5 display-lg">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] align-bottom"
            >
              <motion.span variants={WORD} className="inline-block">
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        {description && (
          <motion.p
            variants={ITEM}
            className={`mt-3 max-w-xl text-[13px] leading-relaxed text-ink/55 ${centered ? 'mx-auto' : ''}`}
          >
            {description}
          </motion.p>
        )}
      </div>
      {action && (
        <motion.div variants={ITEM}>{action}</motion.div>
      )}
    </motion.div>
  );
}
