import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { PROCESS_STEPS } from '../../data/siteData';
import { SPRING_MAGNETIC } from '../../lib/motion';
import { ScrollReveal, SplitTextReveal } from '../MotionPrimitives';

const MILESTONE_THRESHOLDS = [0.05, 0.45, 0.85] as const;

export function ProcessSection() {
  const processRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSteps, setActiveSteps] = useState<[boolean, boolean, boolean]>(
    prefersReducedMotion ? [true, true, true] : [false, false, false]
  );

  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ['start 75%', 'end 45%'],
  });

  const smoothLine = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothLine, 'change', (latest) => {
    if (prefersReducedMotion) return;
    setActiveSteps((prev) => {
      const next: [boolean, boolean, boolean] = [
        prev[0] || latest >= MILESTONE_THRESHOLDS[0],
        prev[1] || latest >= MILESTONE_THRESHOLDS[1],
        prev[2] || latest >= MILESTONE_THRESHOLDS[2],
      ];
      if (
        next[0] === prev[0] &&
        next[1] === prev[1] &&
        next[2] === prev[2]
      ) {
        return prev;
      }
      return next;
    });
  });

  return (
    <ScrollReveal className="border-b border-[#E1DDD1] bg-[#EEF2EC] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
            Our Process
          </span>
          <h2 className="heading-section mx-auto mt-3 max-w-[18ch] font-extrabold text-[#0E2E22]">
            <SplitTextReveal
              segments={[
                { text: 'From Nature to' },
                { text: 'Nutrition', italic: true, accent: true },
              ]}
            />
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-[#4E5B54]">
            A disciplined three-stage workflow turning farm harvests and
            food-processing by-products into dependable nutrition.
          </p>
        </div>

        <div ref={processRef} className="relative mt-16">
          {/* Desktop Horizontal Connecting Track Scrubbed Live With Scroll */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-0.5 overflow-hidden bg-[#E1DDD1] lg:block"
          >
            <motion.div
              style={{
                scaleX: prefersReducedMotion ? 1 : smoothLine,
                transformOrigin: 'left',
              }}
              className="h-full w-full bg-gradient-to-r from-[#1F6B43] via-[#C98A2B] to-[#0E2E22]"
            />
          </div>

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {PROCESS_STEPS.map((item, idx) => {
              const isReached = prefersReducedMotion || activeSteps[idx];
              return (
                <div
                  key={item.step}
                  className={`flex h-full flex-col rounded-2xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)] ${
                    isReached
                      ? 'border-[#1F6B43]/40 shadow-sm'
                      : 'border-[#E1DDD1]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <motion.span
                      animate={
                        isReached
                          ? { scale: [1, 1.08, 1] }
                          : { scale: 1 }
                      }
                      transition={SPRING_MAGNETIC}
                      className={`font-mono-tech tabular-nums inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 text-lg font-medium transition-colors duration-300 ${
                        isReached
                          ? 'border-[#C98A2B] bg-[#0E2E22] text-[#C98A2B]'
                          : 'border-[#E1DDD1] bg-[#F8F6F0] text-[#4E5B54]'
                      }`}
                    >
                      {item.step}
                    </motion.span>
                    <span
                      className={`font-mono-tech rounded-full border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                        isReached
                          ? 'border-[#1F6B43]/30 bg-[#EEF2EC] text-[#1F6B43]'
                          : 'border-[#E1DDD1] bg-[#F8F6F0] text-[#4E5B54]'
                      }`}
                    >
                      Stage {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#0E2E22]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#1F6B43]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5B54]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
