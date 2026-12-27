import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, Package, Users, X } from 'lucide-react';
import { useAppUI } from '../context/AppUIContext';
import { backdropVariants, drawerVariants } from '../lib/motion';
import { ProductVisual } from './ProductVisual';

export function ProductQuickViewDrawer() {
  const { quickViewProduct, closeQuickView, openQuoteModal } = useAppUI();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!quickViewProduct) return;
    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeQuickView, quickViewProduct]);

  const handleRequestQuote = () => {
    if (!quickViewProduct) return;
    const isMolasafe = quickViewProduct.id.includes('molasses');
    const productName = quickViewProduct.name;
    const productSlug = quickViewProduct.id;
    closeQuickView();
    openQuoteModal({
      inquiryType: isMolasafe ? 'MolaSafe™ Formulation' : 'Bulk Feed',
      productSlug,
      productName,
    });
  };

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            key="quickview-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#0E2E22]/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            key="quickview-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quickview-title"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E1DDD1] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E1DDD1] bg-[#F8F6F0] px-6 py-4">
              <div>
                <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
                  {quickViewProduct.category}
                </p>
                <h2
                  id="quickview-title"
                  className="mt-0.5 text-lg font-bold text-[#0E2E22]"
                >
                  {quickViewProduct.name}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeQuickView}
                aria-label="Close product details"
                className="rounded-lg p-1.5 text-[#4E5B54] transition-colors hover:bg-[#E1DDD1]/60 hover:text-[#141D19]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <ProductVisual product={quickViewProduct} className="h-52" />

              <div>
                <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#4E5B54]">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#141D19]">
                  {quickViewProduct.shortDesc}
                </p>
              </div>

              <div className="rounded-xl border border-[#E1DDD1] bg-[#F8F6F0] p-4">
                <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#0E2E22]">
                  Key Specifications
                </h3>
                <dl className="mt-3 space-y-2.5">
                  {quickViewProduct.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 border-b border-[#E1DDD1]/70 pb-2 text-sm last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#4E5B54]">{spec.label}</dt>
                      <dd className="font-semibold text-[#0E2E22]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  <div>
                    <p className="font-semibold text-[#0E2E22]">
                      Intended Buyers
                    </p>
                    <p className="text-[#4E5B54]">
                      {quickViewProduct.intendedBuyers.join(' • ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  <div>
                    <p className="font-semibold text-[#0E2E22]">
                      Packaging Options
                    </p>
                    <p className="text-[#4E5B54]">{quickViewProduct.packaging}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  <div>
                    <p className="font-semibold text-[#0E2E22]">
                      Sourcing &amp; Dispatch
                    </p>
                    <p className="text-[#4E5B54]">{quickViewProduct.origin}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E1DDD1] bg-[#F8F6F0] px-6 py-4">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleRequestQuote}
                className="btn-sheen group flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F6B43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22]"
              >
                Request Wholesale Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
