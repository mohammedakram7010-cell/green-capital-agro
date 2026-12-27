import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const EDITORIAL_TOPICS = [
  {
    id: 'denatured-molasses',
    category: 'Circular Chemistry',
    title: 'Why Non-Fermentable Denatured Molasses Matters for Feed Mills',
    excerpt:
      'Exploring compliance, storage stability, and energy-binding efficiency in modern Indian livestock feed manufacturing.',
  },
  {
    id: 'horticulture-pomace',
    category: 'Waste-to-Wealth',
    title: 'Upcycling Fruit Peels & Tapioca Kappi Into Dairy Nutrition',
    excerpt:
      'How regional food-processing residues across Tamil Nadu can lower ration costs while reducing organic waste.',
  },
  {
    id: 'salem-turmeric-quality',
    category: 'Agri Commodities',
    title: 'Moisture Control & Traceability in Salem Turmeric Procurement',
    excerpt:
      'Practical post-harvest standards that preserve golden color and natural curcumin value for domestic and export buyers.',
  },
];

export function BlogPage() {
  return (
    <>
      <PageMeta
        title="Blog | Green Capital Agro Private Limited"
        description="Insights and technical briefs on circular agriculture, MolaSafe™ technology, and livestock nutrition from Green Capital Agro."
      />
      <PageHero
        eyebrow="Editorial & Insights"
        badge="Circular Agritech Journal"
        title="Research Notes & Industry Perspectives"
        titleSegments={[
          { text: 'Research Notes &' },
          { text: 'Perspectives', italic: true, accent: true },
        ]}
        description="Structured editorial slots prepared for Green Capital Agro's technical publications, formulation notes, and seasonal commodity updates."
        image="/images/about-turmeric-grains.jpg"
        imageAlt="Fresh Salem turmeric fingers beside golden grain kernels in woven basket"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EDITORIAL_TOPICS.map((post) => (
              <StaggerItem key={post.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
                  <div>
                    <div className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#EEF2EC] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1F6B43]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {post.category}
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-[#0E2E22]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E5B54]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E1DDD1] pt-4">
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#1F6B43] hover:text-[#0E2E22]"
                    >
                      Request Full Technical Brief
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </ScrollReveal>
    </>
  );
}
