import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye, Layers } from 'lucide-react';
import {
  PRODUCTS_LIST,
  type ProductItem,
  type ProductTabId,
} from '../../data/siteData';
import { useAppUI } from '../../context/AppUIContext';
import { fetchProducts } from '../../lib/api';
import {
  SPRING_MAGNETIC,
  productCardItemVariants,
  productTabGridVariants,
} from '../../lib/motion';
import { ScrollReveal, SplitTextReveal } from '../MotionPrimitives';
import { ProductVisual } from '../ProductVisual';

const TABS: { id: ProductTabId; label: string; subtitle: string }[] = [
  {
    id: 'industrial',
    label: 'Animal Feed & Industrial Commodities',
    subtitle: 'B2B Core',
  },
  {
    id: 'consumer',
    label: 'Consumer & Farm-Fresh Portfolio',
    subtitle: 'Farm-to-Market',
  },
];

export function ProductsShowcase({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<ProductTabId>('industrial');
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS_LIST);
  const { openQuickView, openQuoteModal } = useAppUI();

  useEffect(() => {
    let active = true;
    fetchProducts().then((rows) => {
      if (active) setProducts(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = products.filter(
    (product) => product.tab === activeTab
  );

  return (
    <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1F6B43]/25 bg-[#EEF2EC] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
              <Layers className="h-3.5 w-3.5" />
              Unified Product Portfolio
            </span>
            <h2 className="heading-section mx-auto mt-4 max-w-[20ch] font-extrabold text-[#0E2E22]">
              <SplitTextReveal
                segments={[
                  { text: 'Our Primary Nutritious' },
                  { text: 'Products', italic: true, accent: true },
                ]}
              />
            </h2>
            <p className="mx-auto mt-4 max-w-[56ch] text-base leading-relaxed text-[#4E5B54]">
              Explore industrial feed commodities and farm-fresh lines. Select
              any card to inspect specifications and request a wholesale quote.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex flex-col gap-1.5 rounded-2xl border border-[#E1DDD1] bg-white p-1.5 shadow-xs sm:flex-row"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-xl px-5 py-2.5 text-left text-sm font-semibold transition-colors sm:text-center ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#4E5B54] hover:text-[#0E2E22]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProductTab"
                      transition={SPRING_MAGNETIC}
                      className="absolute inset-0 rounded-xl bg-[#0E2E22]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono-tech hidden rounded-md px-1.5 py-0.5 text-[10px] font-medium uppercase sm:inline-block ${
                        isSelected
                          ? 'bg-[#C98A2B] text-[#0E2E22]'
                          : 'bg-[#EEF2EC] text-[#4E5B54]'
                      }`}
                    >
                      {tab.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              variants={productTabGridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                activeTab === 'industrial'
                  ? 'lg:grid-cols-3'
                  : 'lg:grid-cols-3 xl:grid-cols-4'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={() => openQuickView(product)}
                  onQuote={() =>
                    openQuoteModal({
                      inquiryType: product.id.includes('molasses')
                        ? 'MolaSafe™ Formulation'
                        : 'Bulk Feed',
                      productSlug: product.id,
                      productName: product.name,
                    })
                  }
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </ScrollReveal>
  );
}

function ProductCard({
  product,
  onInspect,
  onQuote,
}: {
  product: ProductItem;
  onInspect: () => void;
  onQuote: () => void;
}) {
  return (
    <motion.article
      variants={productCardItemVariants}
      className="group flex flex-col justify-between rounded-2xl border border-[#E1DDD1] bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1F6B43]/40 hover:shadow-[var(--shadow-editorial)]"
    >
      <div>
        <button
          type="button"
          onClick={onInspect}
          className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={`Inspect ${product.name} specifications`}
        >
          <ProductVisual product={product} className="h-52" />
        </button>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#1F6B43]">
            {product.category}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#0E2E22]">
          <button
            type="button"
            onClick={onInspect}
            className="text-left transition-colors hover:text-[#1F6B43]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#4E5B54]">
          {product.shortDesc}
        </p>

        <dl className="mt-4 space-y-1.5 border-t border-[#E1DDD1]/80 pt-3 text-xs">
          {product.specs.slice(0, 2).map((spec) => (
            <div key={spec.label} className="flex items-center justify-between gap-2">
              <dt className="text-[#4E5B54]">{spec.label}</dt>
              <dd className="font-semibold text-[#141D19]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 flex items-center gap-2.5 pt-2">
        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={onInspect}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E1DDD1] bg-[#F8F6F0] px-3.5 py-2.5 text-xs font-semibold text-[#0E2E22] transition-colors hover:border-[#1F6B43]/40 hover:bg-white"
        >
          <Eye className="h-3.5 w-3.5 text-[#1F6B43]" />
          Quick View
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={onQuote}
          className="btn-sheen group/btn inline-flex items-center justify-center gap-1 rounded-xl bg-[#1F6B43] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0E2E22]"
        >
          Quote
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </motion.button>
      </div>
    </motion.article>
  );
}
