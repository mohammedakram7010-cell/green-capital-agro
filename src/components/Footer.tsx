import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useAppUI } from '../context/AppUIContext';
import { isValidEmail, subscribeNewsletter } from '../lib/api';
import { BrandMark } from './BrandMark';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Invest', to: '/invest' },
  { label: 'Dealer', to: '/dealer' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useAppUI();
  const location = useLocation();

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setEmailError('Enter a valid email address.');
      return;
    }

    setEmailError('');
    setIsSubmitting(true);

    try {
      const res = await subscribeNewsletter({
        email: trimmed,
        sourcePage: location.pathname,
        honeypot,
      });

      if (!res.ok) {
        setEmailError(res.error ?? 'Subscription failed. Please try again.');
        return;
      }

      setEmail('');
      if (res.alreadySubscribed) {
        showToast(
          "You're already subscribed!",
          `${trimmed} is already on our circular agritech mailing list.`
        );
      } else {
        showToast(
          'Subscribed to Circular Agritech Updates',
          `Updates will be sent to ${trimmed}.`
        );
      }
    } catch (err) {
      setEmailError(
        err instanceof Error
          ? err.message
          : 'Unable to subscribe right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-[#E1DDD1] bg-[#0E2E22] text-[#F8F6F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <StaggerGrid className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <StaggerItem className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-10 w-10" inverted />
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {COMPANY_INFO.shortName}
                </p>
                <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
                  Feeding Health, Growing Trust
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F6F0]/75">
              Headquartered in Salem, Tamil Nadu, {COMPANY_INFO.legalName}{' '}
              builds circular-agritech value chains—converting agro-waste into
              high-nutrition animal feed and IPR-protected MolaSafe™ solutions.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://greencapitalagro.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Green Capital Agro official website"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F8F6F0]/80 transition-colors hover:border-[#C98A2B] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
              <Link
                to="/videos"
                aria-label="Green Capital Agro videos"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F8F6F0]/80 transition-colors hover:border-[#C98A2B] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                aria-label="Connect with Green Capital Agro"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F8F6F0]/80 transition-colors hover:border-[#C98A2B] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </StaggerItem>

          <StaggerItem className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 sm:grid-cols-1">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#F8F6F0]/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
              Verified Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F8F6F0]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A2B]" />
                <span className="leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C98A2B]" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-tech tabular-nums transition-colors hover:text-white"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C98A2B]" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98A2B]">
              Stay Informed
            </h3>
            <p className="mt-4 text-sm text-[#F8F6F0]/75">
              Receive seasonal commodity briefs, MolaSafe™ updates, and circular
              agritech insights.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-4 space-y-2.5">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="Enter your work email"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[#C98A2B] focus:bg-white/15 focus:outline-none"
                />
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-sheen group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C98A2B] px-4 py-2.5 text-sm font-semibold text-[#0E2E22] transition-colors hover:bg-[#d89838] disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  {!isSubmitting && (
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  )}
                </motion.button>
              </div>
              {emailError && (
                <p className="text-xs font-medium text-[#F4A261]" role="alert">
                  {emailError}
                </p>
              )}
            </form>
          </StaggerItem>
        </StaggerGrid>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#F8F6F0]/70 sm:flex-row sm:items-center">
          <p>{COMPANY_INFO.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
