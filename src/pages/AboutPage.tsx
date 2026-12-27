import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Factory, Leaf, MapPin } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import {
  ABOUT_COMMODITY_TAGS,
  COMPANY_INFO,
  HOMEPAGE_IMAGES,
} from '../data/siteData';
import {
  ParallaxFrame,
  ScrollReveal,
  SplitTextReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ProcessSection } from '../components/home/ProcessSection';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | Green Capital Agro Private Limited"
        description="Incorporated in 2020 and built on 25+ years of agricultural expertise in Salem, Tamil Nadu. Learn about Green Capital Agro and MolaSafe™."
      />
      <PageHero
        eyebrow="About Company"
        badge="Est. 2020 • 25+ Years Industry Heritage"
        title="Feeding Health, Growing Trust Across Circular Agriculture"
        titleSegments={[
          { text: 'Feeding Health, Growing' },
          { text: 'Trust', italic: true, accent: true },
          { text: 'Across Circular Agriculture' },
        ]}
        description={`${COMPANY_INFO.legalName} bridges Tamil Nadu's agricultural heartland with industrial feed science and IPR-protected circular-economy innovation.`}
        image={HOMEPAGE_IMAGES.bannerPasture}
        imageAlt={HOMEPAGE_IMAGES.bannerPastureAlt}
        actions={
          <>
            <Link
              to="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#C98A2B] px-5 py-3 text-sm font-bold text-[#071D14] shadow-lg shadow-black/20 transition-colors hover:bg-[#d89838]"
            >
              Connect With Leadership
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Explore Products
            </Link>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/20 bg-[#071D14]/60 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 border-b border-white/15 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C98A2B] text-[#071D14]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C98A2B]">
                  Salem Heritage
                </p>
                <p className="text-base font-bold text-white">
                  25+ Years Domain Expertise
                </p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div>
                <dt className="font-mono-tech uppercase tracking-[0.12em] text-white/65">
                  Incorporated
                </dt>
                <dd className="font-mono-tech mt-1 text-lg font-medium text-white">
                  2020
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech uppercase tracking-[0.12em] text-white/65">
                  Flagship IPR
                </dt>
                <dd className="mt-1 text-lg font-bold text-[#F4D08A]">
                  MolaSafe™
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
                Our Story
              </span>
              <h2 className="heading-section mt-3 max-w-[20ch] font-extrabold text-[#0E2E22]">
                <SplitTextReveal
                  segments={[
                    { text: 'Transforming Waste into' },
                    { text: 'Wealth', italic: true, accent: true },
                    { text: 'from Salem' },
                  ]}
                />
              </h2>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#4E5B54]">
                Incorporated in 2020, Green Capital Agro Private Limited is
                anchored by more than 25 years of hands-on experience in
                value-added agricultural commodities, compounded animal feed
                manufacturing, and farm-to-industry consulting.
              </p>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4E5B54]">
                Recognizing the dual challenge of agro-processing waste disposal
                and rising livestock feed costs, we developed{' '}
                <strong className="font-semibold text-[#0E2E22]">
                  MolaSafe™
                </strong>
                —India&apos;s first IPR-protected denatured molasses engineered
                to be stable, safe, and non-fermentable for compliant industrial
                and feed blending.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {ABOUT_COMMODITY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#E1DDD1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#0E2E22] shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <ParallaxFrame
                src={HOMEPAGE_IMAGES.aboutFront}
                alt={HOMEPAGE_IMAGES.aboutFrontAlt}
                className="aspect-[16/10] w-full rounded-2xl border border-white shadow-[var(--shadow-editorial)]"
              />

              <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StaggerItem>
                  <div className="h-full rounded-2xl border border-[#E1DDD1] bg-white/85 p-5 shadow-xs backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                    <Factory className="h-5 w-5 text-[#1F6B43]" />
                    <h3 className="mt-3 font-display text-sm font-bold text-[#0E2E22]">
                      Feed Manufacturing
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E5B54]">
                      Compounded cattle feed, DDGS, maize &amp; MolaSafe™ blends.
                    </p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="h-full rounded-2xl border border-[#E1DDD1] bg-white/85 p-5 shadow-xs backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                    <Leaf className="h-5 w-5 text-[#1F6B43]" />
                    <h3 className="mt-3 font-display text-sm font-bold text-[#0E2E22]">
                      Circular Farmers
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E5B54]">
                      Converting fruit peels, straw &amp; kappi into farm income.
                    </p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="h-full rounded-2xl border border-[#E1DDD1] bg-white/85 p-5 shadow-xs backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                    <MapPin className="h-5 w-5 text-[#C98A2B]" />
                    <h3 className="mt-3 font-display text-sm font-bold text-[#0E2E22]">
                      Salem HQ
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E5B54]">
                      Leigh Bazar, Arisipalayam, Salem – 636009, TN.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ProcessSection />
    </>
  );
}
