import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import { COMPANY_INFO, MORE_DROPDOWN_LINKS, NAV_LINKS } from '../data/siteData';
import {
  DURATION,
  EASE_CINEMATIC,
  SPRING_MAGNETIC,
  backdropVariants,
  drawerVariants,
  dropdownVariants,
} from '../lib/motion';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 40;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const isMoreActive = MORE_DROPDOWN_LINKS.some(
    (item) => location.pathname === item.to
  );

  const activeIndicatorTarget = hoveredPath ?? location.pathname;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${
          scrolled
            ? 'border-b border-white/15 bg-[#071D14]/65 text-white shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent text-white'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 ease-out sm:px-6 lg:px-8 ${
            scrolled ? 'h-16' : 'h-20'
          }`}
        >
          {/* Brand Logo + Mount Choreography */}
          <Link
            to="/"
            className="group flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <motion.div
              animate={{ scale: scrolled ? 0.92 : 1 }}
              transition={SPRING_MAGNETIC}
              className="shrink-0"
            >
              <BrandMark className="h-9 w-9" inverted animateDraw />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EASE_CINEMATIC, delay: 0.1 }}
              className="leading-tight"
            >
              <span className="block font-display text-base font-extrabold tracking-tight text-white drop-shadow-xs sm:text-lg">
                {COMPANY_INFO.shortName}
              </span>
              <span className="font-mono-tech block text-[10px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
                Private Limited
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation with Staggered Mount & Magnetic layoutId Underline */}
          <motion.nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredPath(null)}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.05,
                  delayChildren: 0.12,
                },
              },
            }}
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const showUnderline = activeIndicatorTarget === link.to;
              return (
                <motion.div
                  key={link.to}
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: -8 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.4, ease: EASE_CINEMATIC },
                          },
                        }
                  }
                  onMouseEnter={() => setHoveredPath(link.to)}
                  className="relative"
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        isActive
                          ? 'font-semibold text-white'
                          : 'text-white/85 hover:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                  {showUnderline && (
                    <motion.span
                      layoutId="headerNavUnderline"
                      transition={SPRING_MAGNETIC}
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[#C98A2B]"
                    />
                  )}
                </motion.div>
              );
            })}

            {/* More Dropdown (Translucent Dark Glass) */}
            <motion.div
              ref={dropdownRef}
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: -8 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.4, ease: EASE_CINEMATIC },
                      },
                    }
              }
              onMouseEnter={() => setHoveredPath('more')}
              className="relative"
            >
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  isMoreActive || moreOpen
                    ? 'font-semibold text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                More
                <motion.span
                  animate={{ rotate: moreOpen ? 180 : 0 }}
                  transition={SPRING_MAGNETIC}
                  className="inline-flex"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              {(hoveredPath === 'more' || (!hoveredPath && isMoreActive)) && (
                <motion.span
                  layoutId="headerNavUnderline"
                  transition={SPRING_MAGNETIC}
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[#C98A2B]"
                />
              )}

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    role="menu"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute right-0 mt-2.5 w-68 origin-top-right rounded-2xl border border-white/15 bg-[#092117]/80 p-2 text-white shadow-[0_16px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
                  >
                    {MORE_DROPDOWN_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className={({ isActive }) =>
                          `block rounded-xl px-3.5 py-2.5 transition-colors ${
                            isActive
                              ? 'bg-white/15 text-white'
                              : 'hover:bg-white/10'
                          }`
                        }
                      >
                        <span className="block text-sm font-semibold text-white">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-white/75">
                          {item.description}
                        </span>
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.nav>

          {/* Right Glass Phone Pill, Warm Amber CTA & Animated Hamburger-to-X */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE_CINEMATIC, delay: 0.25 }}
            className="flex items-center gap-2.5"
          >
            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#C98A2B]" />
              <span className="font-mono-tech tabular-nums">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            <motion.div whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="btn-sheen hidden rounded-xl bg-[#C98A2B] px-4 py-2.5 text-sm font-bold text-[#071D14] shadow-md shadow-black/20 transition-colors duration-200 hover:bg-[#d89838] sm:inline-flex"
              >
                Contact Us
              </Link>
            </motion.div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 lg:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <motion.line
                  x1="4"
                  x2="20"
                  animate={
                    mobileOpen
                      ? { y1: 12, y2: 12, rotate: 45 }
                      : { y1: 7, y2: 7, rotate: 0 }
                  }
                  transition={SPRING_MAGNETIC}
                  style={{ transformOrigin: '12px 12px' }}
                />
                <motion.line
                  x1="4"
                  x2="20"
                  y1="12"
                  y2="12"
                  animate={{ opacity: mobileOpen ? 0 : 1 }}
                  transition={{ duration: 0.15 }}
                />
                <motion.line
                  x1="4"
                  x2="20"
                  animate={
                    mobileOpen
                      ? { y1: 12, y2: 12, rotate: -45 }
                      : { y1: 17, y2: 17, rotate: 0 }
                  }
                  transition={SPRING_MAGNETIC}
                  style={{ transformOrigin: '12px 12px' }}
                />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Continuous 2px Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: prefersReducedMotion ? 0 : smoothProgress,
            transformOrigin: 'left',
          }}
          className="h-[2px] w-full bg-gradient-to-r from-[#C98A2B] via-[#1F6B43] to-[#C98A2B]"
        />
      </header>

      {/* Mobile Slide-Over Drawer (Translucent Dark Glass) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            <motion.div
              key="mobile-backdrop"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#05140E]/65 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.aside
              key="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-l border-white/15 bg-[#092117]/88 text-white shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-8 w-8" inverted />
                  <span className="font-display text-sm font-bold text-white">
                    {COMPANY_INFO.shortName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-lg p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </svg>
                </button>
              </div>

              <nav
                aria-label="Mobile links"
                className="flex-1 space-y-1 overflow-y-auto px-4 py-5"
              >
                {[...NAV_LINKS, ...MORE_DROPDOWN_LINKS].map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      transition: {
                        delay: 0.06 + idx * 0.045,
                        duration: DURATION.route,
                        ease: EASE_CINEMATIC,
                      },
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                          isActive
                            ? 'bg-[#C98A2B] text-[#071D14]'
                            : 'text-white/88 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="space-y-3 border-t border-white/15 bg-[#071D14]/60 p-5">
                <Link
                  to="/contact"
                  className="btn-sheen flex w-full items-center justify-center rounded-xl bg-[#C98A2B] px-4 py-3 text-sm font-bold text-[#071D14] transition-colors hover:bg-[#d89838]"
                >
                  Contact Us
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/15"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C98A2B]" />
                  <span className="font-mono-tech tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
