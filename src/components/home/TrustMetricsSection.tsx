import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Briefcase, Handshake, PhoneCall } from 'lucide-react';
import { HOMEPAGE_IMAGES, TRUST_METRICS } from '../../data/siteData';
import {
  CountUpMetric,
  ScrollReveal,
  SplitTextReveal,
} from '../MotionPrimitives';

export function TrustMetricsSection() {
  const { experienceYears, coreProductLines, annualCapacity } = TRUST_METRICS;
  const bannerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Mid-Page Farm Banner Scrub Zoom & Vertical Pan
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.0]);
  const bannerY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={bannerRef} className="relative overflow-hidden bg-[#0E2E22] py-24 text-white lg:py-32">
      {/* Full-Width Mid-Page Farm Pasture Backdrop with Scrub Zoom */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { scale: bannerScale, y: bannerY }
        }
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={HOMEPAGE_IMAGES.bannerPasture}
          alt={HOMEPAGE_IMAGES.bannerPastureAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Multi-Stop Dark Forest Scrim for Strong Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E2E22]/90 via-[#0E2E22]/78 to-[#0E2E22]/94"
      />

      <ScrollReveal as="div" className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
            Scale &amp; Credibility
          </span>
          <h2 className="heading-section mx-auto mt-3 max-w-[22ch] font-extrabold text-white">
            <SplitTextReveal
              segments={[
                { text: 'Trusted Partner in Agriculture for' },
                { text: 'Over 25 Years', italic: true, accent: true },
              ]}
            />
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-[#F8F6F0]/82">
            Combining decades of Tamil Nadu agri-commodity expertise with
            investor-ready circular manufacturing.
          </p>
        </div>

        {/* Glass Metric Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/18 bg-white/10 p-7 backdrop-blur-md">
            <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8D5BA]">
              Verified Heritage
            </p>
            <p className="font-mono-tech mt-3 text-4xl font-medium text-white sm:text-5xl">
              <CountUpMetric
                target={experienceYears.value}
                suffix={experienceYears.suffix}
              />
            </p>
            <h3 className="mt-2 font-display text-base font-bold text-white">
              {experienceYears.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#F8F6F0]/75">
              {experienceYears.note}
            </p>
          </div>

          <div className="rounded-2xl border border-white/18 bg-white/10 p-7 backdrop-blur-md">
            <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8D5BA]">
              Portfolio Breadth
            </p>
            <p className="font-mono-tech mt-3 text-4xl font-medium text-white sm:text-5xl">
              <CountUpMetric
                target={coreProductLines.value}
                suffix={coreProductLines.suffix}
              />
            </p>
            <h3 className="mt-2 font-display text-base font-bold text-white">
              {coreProductLines.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#F8F6F0]/75">
              {coreProductLines.note}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C98A2B]/45 bg-[#0E2E22]/75 p-7 backdrop-blur-md">
            <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
              Investor Disclosure
            </p>
            <p className="mt-3 font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              {annualCapacity.tonsFeed !== null ? (
                <CountUpMetric target={annualCapacity.tonsFeed} suffix=" MT" />
              ) : (
                annualCapacity.fallbackText
              )}
            </p>
            <h3 className="mt-2 font-display text-base font-bold text-white">
              {annualCapacity.label}
            </h3>
            <p className="mt-1.5 text-sm text-[#F8F6F0]/75">
              {annualCapacity.note}
            </p>
          </div>
        </div>

        {/* Dual Conversion CTA Band */}
        <div className="mt-12 rounded-2xl border border-white/20 bg-[#0E2E22]/80 p-7 backdrop-blur-lg sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
                Partner With Green Capital Agro
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Scale Circular Nutrition or Explore Investment
              </h3>
              <p className="mt-2 text-sm text-[#F8F6F0]/80">
                Connect directly with our Salem leadership for investor decks,
                regional dealership territories, or bulk MolaSafe™ procurement.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  to="/invest"
                  className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-[#C98A2B] px-5 py-3 text-sm font-bold text-[#0E2E22] transition-colors hover:bg-[#d89838]"
                >
                  <Briefcase className="h-4 w-4" />
                  Explore Investment Opportunity
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  to="/dealer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <Handshake className="h-4 w-4 text-[#C98A2B]" />
                  Become a Dealer
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-[#F8F6F0] transition-colors hover:bg-white/10"
                >
                  <PhoneCall className="h-4 w-4" />
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
