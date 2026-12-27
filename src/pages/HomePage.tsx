import { PageMeta } from '../components/PageMeta';
import { HeroSection } from '../components/home/HeroSection';
import { AgroWasteCalculator } from '../components/home/AgroWasteCalculator';
import { AboutSection } from '../components/home/AboutSection';
import { ProductsShowcase } from '../components/home/ProductsShowcase';
import { WhyChooseSection } from '../components/home/WhyChooseSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { MarqueeTicker } from '../components/home/MarqueeTicker';
import { TrustMetricsSection } from '../components/home/TrustMetricsSection';

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Green Capital Agro Private Limited | MolaSafe™ & Circular Agritech"
        description="Feeding Health, Growing Trust. Green Capital Agro Private Limited builds circular-agritech nutrition, compounded animal feed, Salem turmeric, and MolaSafe™ IPR-protected denatured molasses."
      />
      <HeroSection />
      <AgroWasteCalculator />
      <AboutSection />
      <ProductsShowcase />
      <WhyChooseSection />
      <ProcessSection />
      <MarqueeTicker />
      <TrustMetricsSection />
    </>
  );
}
