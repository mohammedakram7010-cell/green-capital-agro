import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ProductsShowcase } from '../components/home/ProductsShowcase';
import { AgroWasteCalculator } from '../components/home/AgroWasteCalculator';
import { useAppUI } from '../context/AppUIContext';

export function ProductsPage() {
  const { openQuoteModal } = useAppUI();

  return (
    <>
      <PageMeta
        title="Products & MolaSafe™ | Green Capital Agro Private Limited"
        description="Explore Green Capital Agro's animal feed, Salem turmeric fingers, Rice & Corn DDGS, Sugarcane Molasses, Yellow Corn, and consumer farm-fresh portfolio."
      />
      <PageHero
        eyebrow="Product Portfolio"
        badge="B2B Industrial & Consumer Lines"
        title="Science-Backed Feed, Commodities & MolaSafe™"
        titleSegments={[
          { text: 'Science-Backed Feed,' },
          { text: 'Commodities', italic: true, accent: true },
          { text: '& MolaSafe™' },
        ]}
        description="Unified product lines engineered for dairy productivity, feed mill efficiency, and compliant circular blending."
        image="/images/hero-agri-commodities.jpg"
        imageAlt="Vibrant golden Salem turmeric fingers and yellow corn maize kernels in burlap sacks"
        actions={
          <>
            <button
              type="button"
              onClick={() => openQuoteModal({ inquiryType: 'Bulk Feed' })}
              className="btn-sheen rounded-xl bg-[#C98A2B] px-5 py-3 text-sm font-bold text-[#071D14] shadow-lg shadow-black/20 transition-colors hover:bg-[#d89838]"
            >
              Request Bulk Price List
            </button>
            <Link
              to="/dealer"
              className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Become a Dealer
            </Link>
          </>
        }
      />

      <ProductsShowcase showHeader={false} />
      <AgroWasteCalculator />
    </>
  );
}
