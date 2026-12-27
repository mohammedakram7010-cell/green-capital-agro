import { MARQUEE_ITEMS } from '../../data/siteData';

export function MarqueeTicker() {
  return (
    <section
      aria-label="Core capabilities highlight ticker"
      className="border-b border-[#E1DDD1] bg-[#0E2E22] py-4.5 text-[#F8F6F0]"
    >
      <div className="marquee-viewport mx-auto max-w-full">
        <div className="marquee-track items-center">
          <div className="flex shrink-0 items-center gap-6 px-3">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-6 whitespace-nowrap font-display text-sm font-bold tracking-tight text-[#F8F6F0]/90 sm:text-base"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#C98A2B]"
                />
              </span>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center gap-6 px-3"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`dup-${item}`}
                className="inline-flex items-center gap-6 whitespace-nowrap font-display text-sm font-bold tracking-tight text-[#F8F6F0]/90 sm:text-base"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C98A2B]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
