import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { buildLookbook } from '../data/lookbook.js';
import { IconArrowRight } from './Icons.jsx';

// Scroll windows for the three chapters of the pinned story.
// 0 – 0.26 is the opening: giant split "LAH / ERI" letters and the model
// zooming out of a close crop into the full look. After that each chapter
// slides its pieces and captions in, then hands over to the next look.
const WINDOWS = [
  { start: 0.24, end: 0.55 },
  { start: 0.55, end: 0.78 },
  { start: 0.78, end: 1.12 },
];

const BAR_RANGES = [
  [0, 0.55],
  [0.55, 0.78],
  [0.78, 1],
];

const MODELS = [
  {
    oIn: [0, 0.5, 0.56, 1],
    oOut: [1, 1, 0, 0],
    xIn: [0, 0.5, 0.56],
    xOut: [0, 0, -80],
    sIn: [0, 0.26, 0.5, 0.56],
    sOut: [1, 1, 1.02, 0.96],
  },
  {
    oIn: [0, 0.5, 0.56, 0.73, 0.79, 1],
    oOut: [0, 0, 1, 1, 0, 0],
    xIn: [0.5, 0.56, 0.73, 0.79],
    xOut: [80, 0, 0, -80],
    sIn: [0.5, 0.56, 0.73, 0.79],
    sOut: [0.95, 1, 1.02, 0.96],
  },
  {
    oIn: [0, 0.73, 0.79, 1],
    oOut: [0, 0, 1, 1],
    xIn: [0.73, 0.79, 1],
    xOut: [80, 0, 0],
    sIn: [0.73, 0.79, 1],
    sOut: [0.95, 1, 1.03],
  },
];

// Four floating pieces per chapter: two on the left, two on the right.
// The lower-left piece stays off mobile so the caption has clean air.
const CARDS = [
  {
    className:
      'left-[3%] top-[25%] w-[72px] sm:left-[8%] sm:top-[23%] sm:w-[98px] lg:left-[15%] lg:top-[21%] lg:w-[130px]',
    base: -6,
    dir: -1,
    arch: true,
  },
  {
    className:
      'left-[8%] bottom-[25%] hidden w-[90px] sm:block sm:w-[96px] lg:left-[17%] lg:w-[114px]',
    base: 5,
    dir: -1,
    arch: false,
  },
  {
    className:
      'right-[3%] top-[24%] w-[88px] sm:right-[7%] sm:top-[21%] sm:w-[112px] lg:right-[15%] lg:top-[19%] lg:w-[144px]',
    base: 4,
    dir: 1,
    arch: false,
  },
  {
    className:
      'right-[5%] bottom-[26%] w-[68px] sm:right-[9%] sm:bottom-[24%] sm:w-[92px] lg:right-[17%] lg:w-[114px]',
    base: -4,
    dir: 1,
    arch: true,
  },
];

function StoryModel({ progress, look, spec, introScale, active }) {
  const opacity = useTransform(progress, spec.oIn, spec.oOut);
  const x = useTransform(progress, spec.xIn, spec.xOut);
  const scale = useTransform(progress, spec.sIn, spec.sOut);

  return (
    <motion.div
      aria-hidden={!active}
      style={{ opacity, x }}
      className="pointer-events-none absolute inset-0 flex items-end justify-center lg:pr-[190px] xl:pr-[220px]"
    >
      <motion.div
        style={{ scale: introScale }}
        className="relative aspect-[4/5] h-[58%] max-h-[300px] origin-top will-change-transform sm:h-[86%] sm:max-h-[520px] lg:h-[98%] lg:max-h-[650px]"
      >
        <motion.div
          style={{ scale }}
          className="h-full w-full origin-bottom overflow-hidden rounded-[4px] bg-[#d8ccbc] shadow-[0_44px_90px_-50px_rgba(25,22,18,0.65)] ring-1 ring-ink/10"
        >
          <img
            src={look.hero}
            alt={look.alt}
            width="900"
            height="1100"
            loading={active ? 'eager' : 'lazy'}
            decoding="async"
            draggable="false"
            style={{ objectPosition: look.focus }}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[4px] ring-1 ring-inset ring-cream/20"
        />
      </motion.div>
    </motion.div>
  );
}

function FloatingPiece({ progress, item, index, win, pos, active }) {
  const enter = win.start - 0.06;
  const settle = win.start + 0.015;
  const exit = win.end - 0.05;
  const gone = win.end - 0.005;

  const x = useTransform(
    progress,
    [enter, settle, exit, gone],
    [pos.dir * 160, 0, 0, pos.dir * -44]
  );
  const y = useTransform(progress, [win.start, win.end], [26 + index * 6, -24 - index * 4]);
  const opacity = useTransform(progress, [enter, settle, exit, gone], [0, 1, 1, 0]);
  const rotate = useTransform(
    progress,
    [enter, settle, win.end],
    [pos.base + pos.dir * 10, pos.base, pos.base + pos.dir * 2]
  );
  const scale = useTransform(progress, [enter, settle, win.end], [0.82, 1, 1.04]);

  return (
    <motion.div
      aria-hidden={!active}
      style={{ x, y, opacity, rotate, scale, pointerEvents: active ? 'auto' : 'none' }}
      className={`absolute z-30 ${pos.className}`}
    >
      <Link
        to={item.href}
        tabIndex={active ? 0 : -1}
        aria-label={`View ${item.name}`}
        className="group block outline-offset-4"
      >
        <div
          style={{ animationDuration: `${5.4 + index * 0.7}s`, animationDelay: `${index * 0.4}s` }}
          className={`animate-float overflow-hidden bg-[#e5dbcc] shadow-[0_26px_48px_-32px_rgba(25,22,18,0.62)] ring-1 ring-ink/10 ${
            pos.arch ? 'rounded-b-[4px] rounded-t-[999px]' : 'rounded-[4px]'
          }`}
        >
          <img
            src={item.image}
            alt={item.alt || item.name}
            width="400"
            height="500"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 88px, 144px"
          />
        </div>
        <p className="mt-1.5 hidden text-[8px] font-semibold uppercase leading-[1.35] tracking-[0.14em] text-ink/55 sm:block">
          {item.name}
        </p>
      </Link>
    </motion.div>
  );
}

function StoryGhost({ progress, word, win }) {
  const opacity = useTransform(
    progress,
    [win.start - 0.05, win.start + 0.02, win.end - 0.045, win.end - 0.005],
    [0, 1, 1, 0]
  );
  const x = useTransform(progress, [win.start - 0.05, win.end], ['-4vw', '4vw']);
  const scale = useTransform(progress, [win.start - 0.05, win.end], [1.08, 0.94]);

  return (
    <motion.span
      aria-hidden="true"
      style={{
        opacity,
        x,
        scale,
        fontSize: word.length > 7 ? 'clamp(3.6rem, 15vw, 15rem)' : 'clamp(4.4rem, 21vw, 21rem)',
      }}
      className="pointer-events-none absolute inset-x-0 top-[39%] z-[5] select-none whitespace-nowrap text-center font-display font-black leading-[0.8] tracking-[-0.05em] text-ink/[0.08] sm:top-[41%]"
    >
      {word}
    </motion.span>
  );
}

function StoryCaption({ progress, chapter, win, active }) {
  const enter = win.start - 0.035;
  const settle = win.start + 0.015;
  const exit = win.end - 0.045;
  const gone = win.end - 0.005;
  const opacity = useTransform(progress, [enter, settle, exit, gone], [0, 1, 1, 0]);
  const y = useTransform(progress, [enter, settle], [22, 0]);
  const lead = chapter.pieces[0];

  return (
    <motion.div
      aria-hidden={!active}
      style={{ opacity, y, pointerEvents: active ? 'auto' : 'none' }}
      className="absolute bottom-[92px] left-5 right-5 z-50 flex items-end justify-between gap-4 sm:left-8 sm:right-8 md:bottom-[96px] md:left-[92px] lg:bottom-[104px] lg:left-[96px] lg:right-8 xl:right-10"
    >
      <div className="min-w-0 max-w-[72%] sm:max-w-[42%] lg:w-[170px] lg:max-w-none xl:w-[200px]">
        <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-ink/55 sm:text-[10px] sm:tracking-[0.26em]">
          {chapter.caption}
        </p>
        <Link
          to={chapter.href}
          tabIndex={active ? 0 : -1}
          className="group mt-1.5 flex w-full items-start gap-2 font-display text-[19px] italic leading-[1.12] text-ink transition hover:text-gold-dark sm:text-[25px]"
        >
          <span className="min-w-0">{lead?.name || chapter.title}</span>
          <IconArrowRight size={14} className="mt-1.5 flex-none transition group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="hidden max-w-[200px] text-right lg:block xl:max-w-[230px]">
        <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.24em] text-ink/80">
          {chapter.note}
        </p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-ink/45">{chapter.description}</p>
      </div>
    </motion.div>
  );
}

function StoryBar({ progress, from, to }) {
  const scaleX = useTransform(progress, [from, to], [0, 1]);
  return (
    <span className="relative block h-[2px] w-8 overflow-hidden bg-ink/15">
      <motion.span style={{ scaleX }} className="absolute inset-0 origin-left bg-ink" />
    </span>
  );
}

function StaticStory({ story }) {
  return (
    <section aria-label="Lookbook" className="border-b border-ink/10 bg-[#EFE6D8] py-14 sm:py-20">
      <div className="container-x">
        <p className="eyebrow-line">The lookbook</p>
        <h2 className="mt-3 display-lg">Three looks, one shop</h2>
        <div className="mt-10 space-y-14">
          {story.map((chapter) => (
            <article
              key={chapter.id}
              className="grid gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-center"
            >
              <img
                src={chapter.hero}
                alt={chapter.alt}
                width="900"
                height="1100"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: chapter.focus }}
                className="aspect-[4/5] w-full max-w-[360px] rounded-[4px] object-cover"
              />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/50">
                  {chapter.caption}
                </p>
                <h3 className="mt-2 font-display text-[28px] leading-tight sm:text-[34px]">
                  {chapter.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                  {chapter.description}
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {chapter.pieces.map((piece) => (
                    <li key={piece.id}>
                      <Link to={piece.href} className="group block">
                        <span className="block aspect-[4/5] overflow-hidden rounded-[3px] bg-[#e2d7c7]">
                          <img
                            src={piece.image}
                            alt={piece.alt || piece.name}
                            width="300"
                            height="375"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </span>
                        <span className="mt-1.5 block text-[9px] font-semibold uppercase leading-snug tracking-[0.12em] text-ink/55 group-hover:text-ink">
                          {piece.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to={chapter.href} className="btn-navy btn-sm mt-6">
                  Shop the look <IconArrowRight size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Pinned scroll story, in the spirit of the reference scroll hero: the page
 * holds this view while three looks turn over it. Giant split letters frame
 * the opening, the model zooms from a close crop to the full look, then
 * garment pieces drift in from both sides while the captions change.
 *
 * The section never hijacks scrolling — it is a tall block with a sticky
 * viewport, so normal wheel, touch and keyboard scrolling all keep working.
 */
export default function ScrollLookbook({ products = [] }) {
  const reduce = useReducedMotion();
  const { story } = useMemo(() => buildLookbook(products), [products]);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const [chapter, setChapter] = useState(0);
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const onChange = () => setCompact(query.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next =
      value < WINDOWS[1].start - 0.015 ? 0 : value < WINDOWS[2].start - 0.015 ? 1 : 2;
    setChapter((current) => (current === next ? current : next));
  });

  const introScale = useTransform(scrollYProgress, [0, 0.26], [compact ? 1.36 : 1.6, 1]);
  const lettersOpacity = useTransform(scrollYProgress, [0, 0.13, 0.24], [1, 1, 0]);
  const leftX = useTransform(scrollYProgress, [0, 0.24], ['0vw', '-7vw']);
  const rightX = useTransform(scrollYProgress, [0, 0.24], ['0vw', '7vw']);
  const lettersScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.05]);

  if (reduce) return <StaticStory story={story} />;

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll-driven lookbook: three looks from Laheri Collection"
      className="story-section relative border-b border-ink/10 bg-[#EFE6D8]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden text-ink">
        <div aria-hidden="true" className="story-wash pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[46%] h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light/15 blur-3xl"
        />

        {/* Giant word behind each chapter */}
        {story.map((item, index) => (
          <StoryGhost key={item.id} progress={scrollYProgress} word={item.ghost} win={WINDOWS[index]} />
        ))}

        {/* Split brand letters for the opening */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: lettersOpacity, x: leftX, scale: lettersScale }}
          className="pointer-events-none absolute left-0 top-[30%] z-10 origin-left select-none font-display text-[34vw] font-black leading-[0.72] tracking-[-0.07em] text-ink sm:top-[35%] sm:text-[31vw] lg:text-[28vw] xl:text-[26vw]"
        >
          LAH
        </motion.span>
        <motion.span
          aria-hidden="true"
          style={{ opacity: lettersOpacity, x: rightX, scale: lettersScale }}
          className="pointer-events-none absolute right-0 top-[30%] z-10 origin-right select-none font-display text-[34vw] font-black leading-[0.72] tracking-[-0.07em] text-ink sm:top-[35%] sm:text-[31vw] lg:text-[28vw] xl:text-[26vw]"
        >
          ERI
        </motion.span>

        {/* Model stage */}
        <div className="absolute inset-x-0 bottom-[150px] top-[106px] z-20 sm:bottom-[76px] sm:top-[116px]">
          {story.map((item, index) => (
            <StoryModel
              key={item.id}
              progress={scrollYProgress}
              look={item}
              spec={MODELS[index]}
              introScale={introScale}
              active={chapter === index}
            />
          ))}
        </div>

        {/* Floating pieces */}
        {story.map((item, index) => (
          <div key={item.id}>
            {item.pieces.map((piece, pieceIndex) => (
              <FloatingPiece
                key={piece.id}
                progress={scrollYProgress}
                item={piece}
                index={pieceIndex}
                win={WINDOWS[index]}
                pos={CARDS[pieceIndex]}
                active={chapter === index}
              />
            ))}
          </div>
        ))}

        {/* Top labels */}
        <div className="pointer-events-none absolute inset-x-5 top-[116px] z-40 flex items-start justify-between gap-4 text-[8px] font-semibold uppercase tracking-[0.24em] text-ink/50 sm:inset-x-8 sm:top-[126px] sm:text-[9px] sm:tracking-[0.26em] lg:inset-x-10">
          <p>
            <span className="sm:hidden">The lookbook</span>
            <span className="hidden sm:inline">The scroll edit</span>
          </p>
          <p className="flex items-center gap-2.5">
            <span className="sm:hidden">Scroll to turn</span>
            <span className="hidden sm:inline">Scroll to turn the look</span>
            <span className="story-cue" aria-hidden="true" />
          </p>
        </div>

        {/* Captions */}
        {story.map((item, index) => (
          <StoryCaption
            key={item.id}
            progress={scrollYProgress}
            chapter={item}
            win={WINDOWS[index]}
            active={chapter === index}
          />
        ))}

        {/* Chapter progress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-9 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1.5 sm:flex"
        >
          {BAR_RANGES.map(([from, to], index) => (
            <StoryBar key={index} progress={scrollYProgress} from={from} to={to} />
          ))}
        </div>
      </div>
    </section>
  );
}
