import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import {
  ABOUT_COMMODITY_TAGS,
  COMPANY_INFO,
  HOMEPAGE_IMAGES,
} from '../../data/siteData';
import {
  ParallaxFrame,
  ScrollReveal,
  SplitTextReveal,
} from '../MotionPrimitives';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ScrollReveal className="border-b border-[#E1DDD1] bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
              About Company
            </span>
            <h2 className="heading-section mt-3 max-w-[20ch] font-extrabold text-[#0E2E22]">
              <SplitTextReveal
                segments={[
                  { text: 'Welcome to' },
                  { text: 'Green Capital', italic: true, accent: true },
                  { text: 'Agro' },
                ]}
              />
            </h2>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#4E5B54] sm:text-lg">
              Incorporated in {COMPANY_INFO.incorporatedYear},{' '}
              <strong className="font-semibold text-[#0E2E22]">
                {COMPANY_INFO.legalName}
              </strong>{' '}
              builds on{' '}
              <strong className="font-semibold text-[#0E2E22]">
                {COMPANY_INFO.experienceYears}+ years of expertise
              </strong>{' '}
              in value-added agri products, animal feed manufacturing, and
              agricultural consulting in Salem, Tamil Nadu.
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4E5B54]">
              We deliver consistent nutrition from trusted farms to commercial
              dairy, poultry, and bio-industrial buyers while scaling
              IPR-protected{' '}
              <strong className="font-semibold text-[#0E2E22]">
                MolaSafe™
              </strong>{' '}
              technology.
            </p>

            {/* Crisp Mono Commodity Pills */}
            <div className="mt-8 border-t border-[#E1DDD1] pt-6">
              <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#4E5B54]">
                Core Traded &amp; Manufactured Commodities
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {ABOUT_COMMODITY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#E1DDD1] bg-[#F8F6F0] px-3 py-1.5 text-[11px] font-medium text-[#0E2E22]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#1F6B43] transition-colors hover:text-[#0E2E22]"
              >
                Explore Our Heritage &amp; Salem Hub
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: 2-Layer Offset Parallax Photo Collage + Floating Glass Badge */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg pb-12 pr-6 sm:pb-14 sm:pr-10">
              {/* Back Layer: Vertical Crop Rows (4:5 aspect) */}
              <ParallaxFrame
                src={HOMEPAGE_IMAGES.aboutBack}
                alt={HOMEPAGE_IMAGES.aboutBackAlt}
                yRange={['-8%', '8%']}
                scaleRange={[1.09, 1.0]}
                className="aspect-[4/5] w-[82%] rounded-2xl border border-[#E1DDD1] shadow-[var(--shadow-editorial)]"
              />

              {/* Front Offset Layer: Salem Turmeric & Grains (4:3 aspect) */}
              <div className="absolute bottom-0 right-0 w-[62%] rounded-2xl border-4 border-white shadow-2xl">
                <ParallaxFrame
                  src={HOMEPAGE_IMAGES.aboutFront}
                  alt={HOMEPAGE_IMAGES.aboutFrontAlt}
                  yRange={['6%', '-6%']}
                  scaleRange={[1.07, 1.0]}
                  className="aspect-[4/3] w-full rounded-xl"
                />
              </div>

              {/* Floating Glass 25+ Years Badge */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [-5, 5, -5] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -left-2 top-8 z-20 rounded-2xl border border-white/60 bg-white/88 px-5 py-4 shadow-xl backdrop-blur-md sm:-left-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2E22] text-[#C98A2B]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono-tech tabular-nums text-xl font-medium text-[#0E2E22]">
                      25+ Years
                    </p>
                    <p className="text-xs font-medium text-[#4E5B54]">
                      Agri &amp; Feed Expertise
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
