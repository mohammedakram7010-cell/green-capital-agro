import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { HERO_SLIDES } from '../../data/siteData';
import { DURATION, EASE_CINEMATIC, EASE_EXIT } from '../../lib/motion';
import { SplitTextReveal } from '../MotionPrimitives';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const elapsedMsRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  // Hero Parallax & Depth (useScroll + useTransform)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const isPaused =
    isHovered ||
    isFocusedInside ||
    isTabHidden ||
    isManuallyPaused ||
    Boolean(prefersReducedMotion);

  const goToSlide = useCallback((nextIdx: number) => {
    const normalized =
      ((nextIdx % HERO_SLIDES.length) + HERO_SLIDES.length) %
      HERO_SLIDES.length;
    setHasSwitched(true);
    setActiveIndex(normalized);
    elapsedMsRef.current = 0;
    lastTickRef.current = null;
    setProgress(0);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    const onVisChange = () => {
      setIsTabHidden(document.hidden);
      lastTickRef.current = null;
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  useEffect(() => {
    if (isPaused) {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const step = (now: number) => {
      if (lastTickRef.current !== null) {
        elapsedMsRef.current += now - lastTickRef.current;
      }
      lastTickRef.current = now;

      const ratio = Math.min(
        1,
        elapsedMsRef.current / DURATION.heroAutoAdvanceMs
      );
      setProgress(ratio);

      if (elapsedMsRef.current >= DURATION.heroAutoAdvanceMs) {
        elapsedMsRef.current = 0;
        lastTickRef.current = null;
        setProgress(0);
        setHasSwitched(true);
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeIndex, isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const isFirstSlide = activeIndex === 0;

  return (
    <section
      ref={heroRef}
      aria-roledescription="carousel"
      aria-label="Green Capital Agro Highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusedInside(true)}
      onBlurCapture={(e) => {
        if (
          heroRef.current &&
          !heroRef.current.contains(e.relatedTarget as Node | null)
        ) {
          setIsFocusedInside(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') nextSlide();
        else if (e.key === 'ArrowLeft') prevSlide();
      }}
      className="relative min-h-[700px] overflow-hidden bg-[#061A12] text-[#F8F6F0] lg:min-h-[780px]"
    >
      {/* Full-Bleed Parallax Agricultural Photography */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            initial={
              prefersReducedMotion
                ? false
                : hasSwitched
                  ? { opacity: 0, scale: 1.07 }
                  : { opacity: 1, scale: 1.05 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{
              opacity: { duration: DURATION.heroEnter, ease: EASE_CINEMATIC },
              scale: { duration: 1.2, ease: EASE_CINEMATIC },
            }}
            className="h-full w-full object-cover brightness-[1.03] contrast-[1.06] saturate-[1.1]"
          />
        </AnimatePresence>
      </motion.div>

      {/* Directional High-Contrast Editorial Scrim + Top-Edge Navbar Safeguard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(5, 20, 14, 0.88) 0%, rgba(5, 20, 14, 0.64) 40%, rgba(5, 20, 14, 0.20) 74%, rgba(5, 20, 14, 0.28) 100%), linear-gradient(180deg, rgba(5, 20, 14, 0.55) 0%, rgba(5, 20, 14, 0) 24%, rgba(5, 20, 14, 0) 72%, rgba(5, 20, 14, 0.88) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061A12]/65 via-[#061A12]/20 to-transparent"
      />

      {/* Foreground Content with Subtle Lift Parallax */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={hasSwitched ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -10,
              transition: { duration: DURATION.heroExit, ease: EASE_EXIT },
            }}
            className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              {/* Ambient Floating IPR Pill */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [-5, 5, -5] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-[#C98A2B]/45 bg-[#0E2E22]/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4D08A] backdrop-blur-md"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C98A2B]" />
                <span>{currentSlide.badge}</span>
              </motion.div>

              <p className="font-mono-tech mt-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8D5BA]">
                {currentSlide.eyebrow}
              </p>

              {/* Single Active Semantic <h1> on Slide 1; Slides 2 & 3 use identical visual <h2> */}
              {isFirstSlide ? (
                <h1 className="heading-hero mt-3 max-w-[18ch] font-extrabold text-white">
                  <SplitTextReveal
                    segments={currentSlide.headlineSegments}
                    immediate
                    wordDelay={0.04}
                  />
                </h1>
              ) : (
                <h2 className="heading-hero mt-3 max-w-[18ch] font-extrabold text-white">
                  <SplitTextReveal
                    segments={currentSlide.headlineSegments}
                    immediate
                    wordDelay={0.055}
                  />
                </h2>
              )}

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: EASE_CINEMATIC,
                    delay: 0.16,
                  },
                }}
                className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#F8F6F0]/88 sm:text-lg"
              >
                {currentSlide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: EASE_CINEMATIC,
                    delay: 0.24,
                  },
                }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <motion.div whileTap={{ scale: 0.97 }}>
                  <Link
                    to={currentSlide.primaryCta.to}
                    className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-[#C98A2B] px-6 py-3.5 text-sm font-bold text-[#0E2E22] shadow-lg shadow-black/20 transition-colors hover:bg-[#d89838]"
                  >
                    {currentSlide.primaryCta.label}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                <motion.div whileTap={{ scale: 0.97 }}>
                  <Link
                    to={currentSlide.secondaryCta.to}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#0E2E22]/55 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/55 hover:bg-[#0E2E22]/80"
                  >
                    {currentSlide.secondaryCta.label}
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Translucent Editorial Glass Card */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.55,
                    ease: EASE_CINEMATIC,
                    delay: 0.18,
                  },
                }}
                className="rounded-2xl border border-white/20 bg-[#0E2E22]/70 p-6 shadow-2xl backdrop-blur-lg"
              >
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
                      {currentSlide.statLabel}
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {currentSlide.statValue}
                    </p>
                  </div>
                  <span className="font-mono-tech tabular-nums rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-[#F8F6F0]">
                    0{activeIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {currentSlide.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-[#F8F6F0]/92"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A2B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3.5 text-xs text-[#F8F6F0]/75">
                  <span className="font-mono-tech uppercase tracking-[0.12em]">
                    Salem, Tamil Nadu
                  </span>
                  <a
                    href="#calculator"
                    className="font-semibold text-[#C98A2B] underline-offset-4 hover:underline"
                  >
                    Estimate Waste Value ↓
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Controls Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Hero slides"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.headline}`}
                  onClick={() => goToSlide(index)}
                  className={`relative h-2 overflow-hidden rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-14 bg-white/25'
                      : 'w-2.5 bg-white/30 hover:bg-white/55'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      style={{
                        transform: `scaleX(${prefersReducedMotion ? 1 : progress})`,
                        transformOrigin: 'left',
                      }}
                      className="block h-full w-full rounded-full bg-[#C98A2B]"
                    />
                  )}
                </button>
              );
            })}
            <span className="font-mono-tech ml-2 text-[11px] uppercase tracking-[0.14em] text-[#F8F6F0]/70">
              {isPaused ? 'Paused' : 'Live'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsManuallyPaused((p) => !p)}
              aria-label={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-[#0E2E22]/60 text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              {isManuallyPaused ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-[#0E2E22]/60 text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-[#0E2E22]/60 text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Bottom Edge Auto-Advance Progress Line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10"
      >
        <div
          style={{
            transform: `scaleX(${prefersReducedMotion ? 1 : progress})`,
            transformOrigin: 'left',
          }}
          className="h-full w-full bg-[#C98A2B]"
        />
      </div>
    </section>
  );
}
