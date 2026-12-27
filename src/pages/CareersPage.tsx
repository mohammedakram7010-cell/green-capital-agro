import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MapPin } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY_INFO } from '../data/siteData';
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const CAREER_TRACKS = [
  {
    id: 'feed-formulation',
    department: 'R&D & Formulation',
    role: 'Animal Nutrition & Feed Technologist',
    location: 'Salem, Tamil Nadu',
    summary:
      'Support ration balancing, MolaSafe™ blending trials, and lab quality verification for cattle and poultry feed lines.',
  },
  {
    id: 'supply-procurement',
    department: 'Operations & Sourcing',
    role: 'Agri-Commodity Procurement Coordinator',
    location: 'Salem & Erode Belt',
    summary:
      'Manage farm-gate and food-processor sourcing across maize, DDGS, turmeric, and circular agro-waste streams.',
  },
  {
    id: 'b2b-sales',
    department: 'Commercial Growth',
    role: 'Regional Dealer & B2B Sales Executive',
    location: 'Tamil Nadu / South India',
    summary:
      'Expand authorized dealer coverage and commercial feed mill partnerships across key dairy belts.',
  },
];

export function CareersPage() {
  return (
    <>
      <PageMeta
        title="Careers | Green Capital Agro Private Limited"
        description="Build a career in circular agritech and animal nutrition manufacturing with Green Capital Agro Private Limited in Salem, Tamil Nadu."
      />
      <PageHero
        eyebrow="Careers"
        badge="Salem, Tamil Nadu"
        title="Build the Future of Circular Agritech"
        titleSegments={[
          { text: 'Build the Future of' },
          { text: 'Circular Agritech', italic: true, accent: true },
        ]}
        description={`Join ${COMPANY_INFO.legalName} to bridge rural farm prosperity with industrial feed science and climate-smart manufacturing.`}
        image="/images/hero-farmland-aerial.jpg"
        imageAlt="Aerial sunrise view of lush terraced farmland across South India"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-extrabold text-[#0E2E22]">
              Functional Teams &amp; Expressions of Interest
            </h2>
            <p className="mt-2 text-sm text-[#4E5B54]">
              Submit your profile to our Salem hiring desk for upcoming openings
              across the functional areas below.
            </p>
          </div>

          <StaggerGrid className="space-y-4">
            {CAREER_TRACKS.map((track) => (
              <StaggerItem key={track.id}>
                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
                  <div>
                    <div className="font-mono-tech flex flex-wrap items-center gap-2.5 text-[11px] font-medium">
                      <span className="rounded-full bg-[#EEF2EC] px-2.5 py-0.5 uppercase tracking-[0.12em] text-[#1F6B43]">
                        {track.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#4E5B54]">
                        <MapPin className="h-3.5 w-3.5" />
                        {track.location}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0E2E22]">
                      {track.role}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-[#4E5B54]">
                      {track.summary}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="btn-sheen inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0E2E22] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1F6B43]"
                  >
                    <Briefcase className="h-3.5 w-3.5" />
                    Apply / Inquire
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </ScrollReveal>
    </>
  );
}
