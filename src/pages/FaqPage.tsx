import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { FAQ_ITEMS, type FaqItem } from '../data/siteData';
import { fetchFaqs } from '../lib/api';
import {
  DURATION,
  EASE_CINEMATIC,
  EASE_EXIT,
  SPRING_MAGNETIC,
} from '../lib/motion';
import { ScrollReveal } from '../components/MotionPrimitives';

export function FaqPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>(FAQ_ITEMS);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    let active = true;
    fetchFaqs().then((rows) => {
      if (active && rows.length > 0) {
        setFaqs(rows);
        setOpenId(rows[0].id);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <PageMeta
        title="FAQ | Green Capital Agro Private Limited"
        description="Frequently asked questions on MolaSafe™ permit-free denatured molasses, Agro-Waste Value Calculator, bulk feed orders, and dealerships."
      />
      <PageHero
        eyebrow="Frequently Asked Questions"
        badge="MolaSafe™ • Orders • Partnerships"
        title="Answers for Feed Buyers, Partners & Investors"
        titleSegments={[
          { text: 'Answers for' },
          { text: 'Buyers & Partners', italic: true, accent: true },
        ]}
        description="Clarity on our IPR-protected MolaSafe™ formulation, permit-free blending compliance, dispatch logistics, and dealer onboarding."
        image="/images/hero-molasses-field.jpg"
        imageAlt="Golden-hour Tamil Nadu sugarcane stalks with warm amber molasses lighting"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-3.5">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#E1DDD1] bg-white shadow-2xs transition-colors"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#EEF2EC]/45"
                    >
                      <div>
                        <span className="font-mono-tech block text-[11px] font-medium uppercase tracking-[0.14em] text-[#1F6B43]">
                          {item.category}
                        </span>
                        <span className="mt-1 block font-display text-base font-bold text-[#0E2E22] sm:text-lg">
                          {item.question}
                        </span>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={SPRING_MAGNETIC}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2EC] text-[#0E2E22]"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: {
                            height: {
                              duration: DURATION.accordion,
                              ease: EASE_CINEMATIC,
                            },
                            opacity: {
                              duration: 0.22,
                              ease: EASE_CINEMATIC,
                              delay: 0.04,
                            },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: {
                              duration: 0.22,
                              ease: EASE_EXIT,
                            },
                            opacity: { duration: 0.14, ease: EASE_EXIT },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E1DDD1]/70 px-6 py-5 text-sm leading-relaxed text-[#4E5B54]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-xs sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0E2E22]">
                Still have a technical or commercial question?
              </h2>
              <p className="mt-1 text-sm text-[#4E5B54]">
                Speak directly with our Salem formulation and sales team.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn-sheen inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1F6B43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
