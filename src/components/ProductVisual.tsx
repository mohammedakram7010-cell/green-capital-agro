import type { ProductItem } from '../data/siteData';

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
}

/**
 * High-resolution agricultural photography frame with dark bottom scrim,
 * hover zoom physics (scale 1.06 over 500ms when inside .group card), and crisp badge.
 */
export function ProductVisual({ product, className = 'h-52' }: ProductVisualProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#E1DDD1] bg-[#0E2E22] ${className}`}
    >
      <img
        src={product.image}
        alt={product.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2E22]/70 via-[#0E2E22]/15 to-transparent"
      />
      {product.badge && (
        <span className="font-mono-tech absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-[#0E2E22]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#F8F6F0] backdrop-blur-sm">
          {product.badge}
        </span>
      )}
    </div>
  );
}
