import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { buildLookbook } from '../data/lookbook.js';
import { IconArrowLeft, IconArrowRight } from './Icons.jsx';

const EASE = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 5600;
const SWIPE_MIN = 42;

// Where each look sits relative to the active one. The active look is centred
// and sharp; its neighbours sit behind it, smaller, softer and slightly faded.
const SLOTS = {
  '-1': { x: '-24%', scale: 0.64, opacity: 0.5, filter: 'blur(1.5px) saturate(0.72)' },
  0: { x: '0%', scale: 1, opacity: 1, filter: 'blur(0px) saturate(1)' },
  1: { x: '24%', scale: 0.64, opacity: 0.5, filter: 'blur(1.5px) saturate(0.72)' },
  2: { x: '0%', scale: 0.5, opacity: 0, filter: 'blur(4px) saturate(0.7)' },
};

/**
 * Cursor-driven lookbook hero, in the spirit of the reference hero section:
 * move the cursor left and right across the stage, swipe on a touch screen, or
 * use the arrows and dots to turn through the looks. The left rail always shows
 * the pieces in the current look and links straight to each product.
 */
export default function LookbookHero({ products = [] }) {
  const reduce = useReducedMotion();
  const { looks } = useMemo(() => buildLookbook(products), [products]);
  const total = looks.length;
  const [index, setIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const swipe = useRef(null);
  const zone = useRef(0);

  const active = looks[index] || looks[0];

  const goTo = useCallback(
    (next) => {
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  const step = useCallback(
    (direction) => {
      setInteracted(true);
      setIndex((current) => (current + direction + total) % total);
    },
    [total]
  );

  // Autoplay only while the hero is on screen.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Turn the look gently until the shopper takes over.
  useEffect(() => {
    if (reduce || interacted || !inView) return undefined;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setIndex((current) => (current + 1) % total);
      }
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [reduce, interacted, inView, total]);

  const handleMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const ratio = Math.min(0.999, Math.max(0, (event.clientX - rect.left) / rect.width));
    const next = Math.min(total - 1, Math.floor(ratio * total));
    if (next === zone.current) return;
    zone.current = next;
    setInteracted(true);
    setIndex(next);
  };

  const handleLeave = () => {
    zone.current = -1;
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    swipe.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || event.pointerType === 'mouse') return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    step(dx < 0 ? 1 : -1);
  };

  const slotFor = (lookIndex) => {
    const delta = (lookIndex - index + total) % total;
    if (delta === 0) return 0;
    if (delta === 1) return 1;
    if (delta === total - 1) return -1;
    return 2;
  };

  const fade = { duration: reduce ? 0 : 0.35, ease: EASE };
  const slide = { duration: reduce ? 0 : 0.88, ease: EASE };

  return (
    <section
      ref={sectionRef}
      aria-label="Laheri Collection lookbook"
      className="lookbook-hero relative isolate overflow-hidden border-b border-ink/10 text-ink"
    >
      <h1 className="sr-only">Laheri Collection — menswear for every occasion</h1>
      <div className="relative mx-auto flex h-[calc(100svh-100px)] min-h-[560px] max-h-[860px] w-full max-w-[1600px] flex-col sm:h-[calc(100svh-110px)] sm:min-h-[620px] lg:min-h-[680px]">
        {/* Top editorial line */}
        <div className="relative z-30 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-6 lg:px-10">
          <div className="hidden w-[92px] flex-none md:block lg:w-[112px]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-ink/50">
              The lookbook · 2026
            </p>
            <p className="mt-1.5 hidden max-w-[300px] font-display text-[15px] italic leading-snug text-ink/60 lg:block">
              Four looks from the shop floor, styled for the season.
            </p>
          </div>
          <div className="flex-none text-right">
            <p className="font-display text-[15px] italic leading-tight text-ink/70 sm:text-[20px]">
              Autumn / Winter 2026
            </p>
            <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-ink/45 sm:text-[9px]">
              Move ↔ to change the look
            </p>
          </div>
        </div>

        {/* Stage */}
        <div
          ref={stageRef}
          onPointerMove={handleMove}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
          onPointerLeave={handleLeave}
          className="relative z-10 min-h-0 flex-1 touch-pan-y select-none"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[26vw] font-black leading-none tracking-[-0.05em] text-ink/[0.055] lg:left-[56%]"
          >
            LAHERI
          </span>

          {/* In-this-look rail */}
          <aside className="absolute bottom-2 left-5 top-3 z-30 hidden w-[86px] flex-col md:flex lg:left-9 lg:w-[100px]">
            <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-ink/40">
              In this look
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={fade}
                className="mt-3 space-y-3"
              >
                {active.pieces.map((piece, pieceIndex) => (
                  <motion.li
                    key={piece.id}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.42,
                      delay: reduce ? 0 : 0.08 + pieceIndex * 0.06,
                      ease: EASE,
                    }}
                  >
                    <Link
                      to={piece.href}
                      className="group block"
                      aria-label={`View ${piece.name}`}
                    >
                      <span className="block aspect-[4/5] overflow-hidden rounded-[2px] bg-[#e2d7c7] shadow-[0_12px_24px_-20px_rgba(25,22,18,0.55)]">
                        <img
                          src={piece.image}
                          alt={piece.alt || piece.name}
                          width="160"
                          height="200"
                          loading="eager"
                          decoding="async"
                          draggable="false"
                          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                        />
                      </span>
                      <span className="mt-1.5 flex items-start justify-between gap-1 text-[8px] font-semibold uppercase leading-[1.3] tracking-[0.12em] text-ink/55 transition group-hover:text-ink">
                        <span className="line-clamp-2">{piece.name}</span>
                        <IconArrowRight size={9} className="mt-0.5 flex-none" />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </aside>

          {/* Look cards */}
          <div className="absolute inset-0 ml-0 md:ml-[120px] lg:ml-[148px]">
            {looks.map((look, lookIndex) => {
              const slot = slotFor(lookIndex);
              const state = SLOTS[slot];
              const isActive = slot === 0;
              return (
                <motion.div
                  key={look.id}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{
                    x: state.x,
                    scale: state.scale,
                    opacity: state.opacity,
                    filter: state.filter,
                  }}
                  transition={slide}
                  style={{ zIndex: isActive ? 20 : slot === 2 ? 5 : 10 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="relative aspect-[4/5] h-[78%] max-h-[420px] sm:h-[80%] sm:max-h-[540px] md:h-[82%] md:max-h-[600px] lg:h-[86%] lg:max-h-[660px]">
                    <div className="h-full w-full overflow-hidden rounded-[3px] bg-[#d8ccbc] shadow-[0_40px_80px_-46px_rgba(25,22,18,0.62)] ring-1 ring-ink/10">
                      <img
                        src={look.hero}
                        alt={isActive ? look.alt : ''}
                        width="900"
                        height="1100"
                        fetchPriority={lookIndex === 0 ? 'high' : 'auto'}
                        loading="eager"
                        decoding="async"
                        draggable="false"
                        style={{ objectPosition: look.focus }}
                        className={`h-full w-full object-cover ${isActive ? 'lookbook-breathe' : ''}`}
                      />
                    </div>
                    {isActive && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[3px] ring-1 ring-inset ring-cream/20"
                        />
                        <span className="absolute left-3 top-3 bg-cream/95 px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.22em] text-ink sm:left-4 sm:top-4">
                          Look {look.number}
                        </span>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom controls */}
        <div className="relative z-30 px-5 pb-[76px] sm:px-8 md:pb-[88px] lg:px-10 lg:pb-6">
          <div className="flex items-end justify-between gap-3 sm:gap-4 lg:pr-[130px]">
            <div className="min-w-0 md:ml-[120px] lg:ml-[148px]">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={active.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-gold hover:text-ink sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[10px] sm:tracking-[0.2em]"
                >
                  <span className="sm:hidden">Shop look</span>
                  <span className="hidden sm:inline">Shop the look</span>
                  <IconArrowRight size={13} className="transition group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/collections"
                  className="hidden rounded-full border border-ink/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/65 transition hover:border-ink hover:text-ink sm:inline-flex"
                >
                  All collections
                </Link>
              </div>
              <div className="mt-3.5 flex items-center gap-2 md:hidden" aria-label="Choose a look">
                {looks.map((look, dotIndex) => (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => {
                      setInteracted(true);
                      goTo(dotIndex);
                    }}
                    aria-label={`Show look ${look.number}: ${look.title}`}
                    aria-pressed={dotIndex === index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      dotIndex === index ? 'w-7 bg-ink' : 'w-3 bg-ink/20 hover:bg-ink/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-none items-end gap-3 sm:gap-6">
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous look"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <IconArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next look"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <IconArrowRight size={15} />
                </button>
              </div>

              <div className="min-w-0 text-right">
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-ink/45">
                  Look {active.number} / 0{total}
                </p>
                <div className="relative mt-0.5 h-[25px] overflow-hidden sm:h-[36px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={active.id}
                      initial={reduce ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.42,
                        ease: EASE,
                      }}
                      className="whitespace-nowrap font-display text-[18px] italic leading-[1.25] text-ink sm:text-[30px] sm:leading-[1.1]"
                    >
                      {active.title}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
