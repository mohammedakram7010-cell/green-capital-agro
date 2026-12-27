import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { HOMEPAGE_IMAGES } from '../data/siteData';
import { EASE_CINEMATIC } from '../lib/motion';
import { SplitTextReveal, type TextSegment } from './MotionPrimitives';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleSegments?: TextSegment[];
  description: string;
  badge?: string;
  actions?: ReactNode;
  aside?: ReactNode;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  titleSegments,
  description,
  badge,
  actions,
  aside,
  image = HOMEPAGE_IMAGES.bannerPasture,
  imageAlt = HOMEPAGE_IMAGES.bannerPastureAlt,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[76svh] items-end overflow-hidden bg-[#061A12] text-[#F8F6F0] sm:min-h-[580px] lg:min-h-[650px]"
    >
      {/* Full-Bleed Vivid Agricultural Photo reaching top-0 behind transparent navbar */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <motion.img
          src={image}
          alt={imageAlt}
          initial={prefersReducedMotion ? false : { scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE_CINEMATIC }}
          className="h-full w-full object-cover brightness-[1.03] contrast-[1.08] saturate-[1.12]"
        />
      </motion.div>

      {/* Directional High-Contrast Scrim (left dark for white copy, right bright & vivid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(5, 20, 14, 0.86) 0%, rgba(5, 20, 14, 0.62) 38%, rgba(5, 20, 14, 0.16) 72%, rgba(5, 20, 14, 0.24) 100%), linear-gradient(180deg, rgba(5, 20, 14, 0.55) 0%, rgba(5, 20, 14, 0) 24%, rgba(5, 20, 14, 0) 72%, rgba(5, 20, 14, 0.85) 100%)',
        }}
      />

      {/* Top-Edge Legibility Safeguard Behind Transparent Floating Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#061A12]/65 via-[#061A12]/20 to-transparent"
      />

      {/* Foreground Copy & Optional Glass Aside */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-36 lg:px-8 lg:pb-20"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {badge && (
              <span className="font-mono-tech inline-flex items-center rounded-full border border-[#C98A2B]/45 bg-[#061A12]/55 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4D08A] backdrop-blur-md">
                {badge}
              </span>
            )}
            <p className="font-mono-tech mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8D5BA]">
              {eyebrow}
            </p>
            <h1 className="heading-section mt-3 max-w-[21ch] font-extrabold text-white drop-shadow-sm">
              {titleSegments ? (
                <SplitTextReveal segments={titleSegments} immediate />
              ) : (
                title
              )}
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#F8F6F0]/90 sm:text-lg">
              {description}
            </p>
            {actions && (
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </motion.div>
    </section>
  );
}
