import {
  Coins,
  Headset,
  Milk,
  ShieldCheck,
  Sprout,
  Wheat,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS, type PillarItem } from '../../data/siteData';
import {
  ScrollReveal,
  SplitTextReveal,
  StaggerGrid,
  StaggerItem,
} from '../MotionPrimitives';

const ICON_MAP: Record<PillarItem['iconName'], typeof Wheat> = {
  wheat: Wheat,
  'shield-check': ShieldCheck,
  milk: Milk,
  coins: Coins,
  sprout: Sprout,
  headset: Headset,
};

export function WhyChooseSection() {
  return (
    <ScrollReveal className="border-b border-[#E1DDD1] bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
            Why Choose Us
          </span>
          <h2 className="heading-section mx-auto mt-3 max-w-[20ch] font-extrabold text-[#0E2E22]">
            <SplitTextReveal
              segments={[
                { text: 'Engineered for' },
                { text: 'Dairy & Industrial', italic: true, accent: true },
                { text: 'Reliability' },
              ]}
            />
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-[#4E5B54]">
            Six operational pillars separating science-backed circular nutrition
            from commodity guesswork.
          </p>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <StaggerItem key={pillar.id}>
                <div className="group h-full rounded-2xl border border-[#E1DDD1] bg-[#EEF2EC]/55 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1F6B43]/40 hover:bg-white hover:shadow-[var(--shadow-card)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0E2E22] text-[#C98A2B] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:rotate-6">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0E2E22]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5B54]">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </ScrollReveal>
  );
}
