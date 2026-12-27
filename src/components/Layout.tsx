import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { QuoteModal } from './QuoteModal';
import { ProductQuickViewDrawer } from './ProductQuickViewDrawer';
import { ToastContainer } from './ToastContainer';
import { ScrollToTopButton } from './ScrollToTopButton';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Optional Lenis smooth desktop wheel scrolling, synced cleanly with Framer Motion scroll transforms.
  // Skips on touch devices and when prefers-reduced-motion is enabled.
  useEffect(() => {
    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    if (prefersReducedMotion || isTouchDevice) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReducedMotion]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F0] text-[#141D19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0E2E22] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
      <ScrollToTopButton />
      <QuoteModal />
      <ProductQuickViewDrawer />
      <ToastContainer />
    </div>
  );
}
