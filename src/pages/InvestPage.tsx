import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileCheck2,
  Layers,
  Loader2,
  Send,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY_INFO } from '../data/siteData';
import { useAppUI } from '../context/AppUIContext';
import {
  isValidEmail,
  isValidPhone,
  submitInvestorInquiry,
} from '../lib/api';
import {
  ScrollReveal,
  SplitTextReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const THESIS_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Proprietary MolaSafe™ IPR Moat',
    desc: "India's first IPR-protected denatured molasses—non-fermentable and permit-free, removing regulatory friction across feed, fertilizer, and industrial users.",
  },
  {
    icon: Sprout,
    title: 'Low-Cost Agro-Waste Feedstock Economics',
    desc: 'Abundant fruit pomace, paddy straw, and tapioca kappi from Tamil Nadu processing clusters convert into high-margin nutrition blends.',
  },
  {
    icon: Layers,
    title: 'Established 25+ Year Trading Foundation',
    desc: 'Built atop decades of Salem commodity procurement, trusted farmer networks, and active feed-mill buyer relationships.',
  },
  {
    icon: BarChart3,
    title: 'Scalable Multi-Channel Demand',
    desc: 'Recurring demand across commercial dairy, poultry integrators, organic fertilizer blenders, and regional agri dealerships.',
  },
];

export function InvestPage() {
  const { showToast } = useAppUI();
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [investorType, setInvestorType] = useState('Institutional / VC');
  const [focusArea, setFocusArea] = useState('MolaSafe™ Scale-Up & Capex');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = () => {
    const el = document.getElementById('investor-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await submitInvestorInquiry({
        fullName,
        email,
        phone,
        organization,
        investorType,
        focusArea,
        message,
        honeypot,
      });

      if (!res.ok) {
        setError(res.error ?? 'Failed to log investor inquiry.');
        return;
      }

      setSubmitted(true);
      showToast(
        'Investor Inquiry Received',
        'Our leadership team will share the deck & data room details.'
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit investor inquiry right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Invest | Green Capital Agro Private Limited"
        description="Investor overview for Green Capital Agro Private Limited — scaling MolaSafe™ IPR circular agritech and animal nutrition manufacturing."
      />
      <PageHero
        eyebrow="Investor Relations"
        badge="Circular Climate-Tech • IPR-Backed"
        title="Invest in India's Circular Agro-Nutrition Infrastructure"
        titleSegments={[
          { text: "Invest in India's" },
          { text: 'Circular', italic: true, accent: true },
          { text: 'Agro-Nutrition Infrastructure' },
        ]}
        description={`${COMPANY_INFO.legalName} combines patented denatured molasses technology with established B2B feed and agri-commodity execution.`}
        image="/images/hero-farmland-aerial.jpg"
        imageAlt="Aerial sunrise view of lush terraced circular farmland across South India"
        actions={
          <>
            <button
              type="button"
              onClick={scrollToForm}
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#C98A2B] px-5 py-3 text-sm font-bold text-[#071D14] shadow-lg shadow-black/20 transition-colors hover:bg-[#d89838]"
            >
              Request Investor Deck
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Schedule Leadership Call
            </Link>
          </>
        }
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
              Investment Thesis
            </span>
            <h2 className="heading-section mt-3 max-w-[20ch] font-extrabold text-[#0E2E22]">
              <SplitTextReveal
                segments={[
                  { text: 'Why Green Capital Agro' },
                  { text: 'Scales', italic: true, accent: true },
                ]}
              />
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-[#4E5B54]">
              Focused unit economics grounded in real commodity cashflows and
              defensible circular-chemistry intellectual property.
            </p>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {THESIS_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="group h-full rounded-2xl border border-[#E1DDD1] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1F6B43]/40 hover:shadow-[var(--shadow-card)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E2E22] text-[#C98A2B] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0E2E22]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E5B54]">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Dedicated Investor Inquiry Form */}
          <div
            id="investor-form"
            className="mt-14 grid grid-cols-1 gap-8 rounded-2xl border border-[#E1DDD1] bg-white p-7 shadow-[var(--shadow-editorial)] lg:grid-cols-12 lg:p-10"
          >
            <div className="lg:col-span-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2EC] text-[#1F6B43]">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0E2E22]">
                Investor Deck &amp; Data Room Access
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5B54]">
                Audited plant throughput, unit economics, and MolaSafe™ IPR
                filings are shared directly with accredited investors and
                strategic partners.
              </p>
              <p className="mt-4 text-xs text-[#4E5B54]">
                Direct leadership desk:{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-tech font-semibold text-[#1F6B43]"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-xl border border-[#1F6B43]/30 bg-[#EEF2EC] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
                  <h4 className="mt-3 font-display text-lg font-bold text-[#0E2E22]">
                    Investor Inquiry Logged
                  </h4>
                  <p className="mt-1 text-sm text-[#4E5B54]">
                    Thank you, {fullName}. Our founder desk will send data room
                    access details to {email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inv-name"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inv-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inv-org"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Fund / Family Office / Firm
                      </label>
                      <input
                        id="inv-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Organization"
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inv-email"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inv-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="partner@fund.com"
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inv-phone"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inv-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inv-type"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Investor Profile
                      </label>
                      <select
                        id="inv-type"
                        value={investorType}
                        onChange={(e) => setInvestorType(e.target.value)}
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      >
                        <option>Institutional / VC</option>
                        <option>Angel / Family Office</option>
                        <option>Strategic Corporate Partner</option>
                        <option>Climate / Impact Fund</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inv-focus"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Primary Focus
                      </label>
                      <select
                        id="inv-focus"
                        value={focusArea}
                        onChange={(e) => setFocusArea(e.target.value)}
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      >
                        <option>MolaSafe™ Scale-Up &amp; Capex</option>
                        <option>Equity / Seed &amp; Growth Round</option>
                        <option>Strategic Offtake &amp; JV</option>
                        <option>Working Capital / Trade Finance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inv-msg"
                      className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                    >
                      Notes (Optional)
                    </label>
                    <textarea
                      id="inv-msg"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Typical ticket size, thesis focus, or preferred meeting window..."
                      className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {error}
                    </p>
                  )}

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#0E2E22] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F6B43] disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {isSubmitting ? 'Submitting...' : 'Request Data Room Access'}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
