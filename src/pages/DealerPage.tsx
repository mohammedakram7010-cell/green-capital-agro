import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Handshake,
  Loader2,
  MapPin,
  PackageCheck,
  Send,
  TrendingUp,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { useAppUI } from '../context/AppUIContext';
import {
  isValidEmail,
  isValidPhone,
  submitDealerApplication,
} from '../lib/api';
import {
  ScrollReveal,
  SplitTextReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const DEALER_BENEFITS = [
  {
    icon: PackageCheck,
    title: 'Consistent Year-Round Dispatch',
    desc: 'Scheduled stock availability across compounded cattle feed, molasses blends, and regional agri inputs from Salem.',
  },
  {
    icon: Handshake,
    title: 'Territory Support & Margin Discipline',
    desc: 'Structured distributor pricing and dedicated territory coordination built for long-term dealer profitability.',
  },
  {
    icon: TrendingUp,
    title: 'High-Retention Dairy & Farm Demand',
    desc: 'MolaSafe™-enriched palatable rations help your dairy and poultry customers observe reliable milk and herd performance.',
  },
];

export function DealerPage() {
  const { showToast } = useAppUI();
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('Tamil Nadu');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [monthlyCapacity, setMonthlyCapacity] = useState('10–25 MT / month');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter the contact person name.');
      return;
    }
    if (district.trim().length < 2) {
      setError('Please enter your district.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !isValidEmail(email)) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await submitDealerApplication({
        fullName: name,
        businessName,
        district,
        state: stateName,
        phone,
        email,
        expectedMonthlyVolume: monthlyCapacity,
        notes,
        honeypot,
      });

      if (!res.ok) {
        setError(res.error ?? 'Failed to submit application. Please try again.');
        return;
      }

      setSubmitted(true);
      showToast(
        'Dealer Application Submitted',
        `Our Salem territory team received ${name}'s application.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit dealer application.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Become a Dealer | Green Capital Agro Private Limited"
        description="Partner with Green Capital Agro Private Limited as an authorized regional dealer for compounded animal feed and MolaSafe™ agri-products."
      />
      <PageHero
        eyebrow="Dealer Network"
        badge="Regional Distributorship"
        title="Grow With an Authorized Green Capital Agro Dealership"
        titleSegments={[
          { text: 'Grow With an Authorized' },
          { text: 'Dealership', italic: true, accent: true },
        ]}
        description="Join our distribution network supplying dairy cooperatives, farms, and agri-retailers with trusted feed and MolaSafe™ solutions."
        image="/images/about-farm-rows.jpg"
        imageAlt="Verdant sustainable agricultural rows in morning Tamil Nadu sunlight"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
                Partnership Benefits
              </span>
              <h2 className="heading-section mt-3 max-w-[18ch] font-extrabold text-[#0E2E22]">
                <SplitTextReveal
                  segments={[
                    { text: 'Built for Feed' },
                    { text: 'Distributors', italic: true, accent: true },
                  ]}
                />
              </h2>

              <StaggerGrid className="mt-8 space-y-4">
                {DEALER_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={item.title}>
                      <div className="group flex items-start gap-4 rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1F6B43]/40">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0E2E22] text-[#C98A2B] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#0E2E22]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#4E5B54]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-[var(--shadow-editorial)] sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0E2E22]">
                  Dealer Onboarding Application
                </h2>
                <p className="mt-1 text-sm text-[#4E5B54]">
                  Share your territory and warehouse capacity to receive our
                  dealer onboarding kit.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-[#1F6B43]/30 bg-[#EEF2EC] p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
                    <h3 className="mt-3 font-display text-lg font-bold text-[#0E2E22]">
                      Application Logged
                    </h3>
                    <p className="mt-1 text-sm text-[#4E5B54]">
                      Thank you, {name}. We have saved your dealership interest
                      for {district}, {stateName}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
                          htmlFor="dealer-name"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Contact Person *
                        </label>
                        <input
                          id="dealer-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dealer-biz"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Firm / Store Name
                        </label>
                        <input
                          id="dealer-biz"
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="Agro Traders"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dealer-district"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          District *
                        </label>
                        <div className="relative">
                          <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#4E5B54]" />
                          <input
                            id="dealer-district"
                            type="text"
                            required
                            value={district}
                            onChange={(e) => setDistrict(e.target.value)}
                            placeholder="e.g. Salem"
                            className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 py-2.5 pl-9 pr-3.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="dealer-state"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          State
                        </label>
                        <input
                          id="dealer-state"
                          type="text"
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="Tamil Nadu"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dealer-phone"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="dealer-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="dealer-email"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="dealer-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="dealer@store.com"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="dealer-capacity"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Estimated Monthly Offtake
                      </label>
                      <select
                        id="dealer-capacity"
                        value={monthlyCapacity}
                        onChange={(e) => setMonthlyCapacity(e.target.value)}
                        className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                      >
                        <option>Under 10 MT / month</option>
                        <option>10–25 MT / month</option>
                        <option>25–50 MT / month</option>
                        <option>50+ MT / month</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="dealer-notes"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Storage &amp; Territory Notes
                      </label>
                      <textarea
                        id="dealer-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Godown capacity, current dairy/poultry feed brands handled..."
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
                      className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F6B43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22] disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {isSubmitting
                        ? 'Submitting...'
                        : 'Submit Dealer Application'}
                    </motion.button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
