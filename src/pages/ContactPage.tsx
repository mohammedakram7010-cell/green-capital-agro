import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY_INFO } from '../data/siteData';
import { useAppUI } from '../context/AppUIContext';
import {
  isValidEmail,
  isValidPhone,
  submitContactInquiry,
  type ContactInquiryKind,
} from '../lib/api';
import { ScrollReveal } from '../components/MotionPrimitives';

const INQUIRY_OPTIONS: { label: string; value: ContactInquiryKind }[] = [
  { label: 'Bulk Feed', value: 'bulk_feed' },
  { label: 'MolaSafe™', value: 'molasafe_formulation' },
  { label: 'Investor', value: 'investor' },
  { label: 'Dealer', value: 'dealer' },
  { label: 'General', value: 'general' },
];

export function ContactPage() {
  const { showToast } = useAppUI();
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] =
    useState<ContactInquiryKind>('bulk_feed');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedLabel =
    INQUIRY_OPTIONS.find((o) => o.value === inquiryType)?.label ?? 'Inquiry';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 3) {
      setError('Please include a brief note about your inquiry.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const res = await submitContactInquiry({
        inquiryType,
        fullName: name,
        organization,
        email,
        phone,
        message,
        sourcePage: '/contact',
        honeypot,
      });

      if (!res.ok) {
        setError(res.error ?? 'Failed to submit inquiry. Please try again.');
        return;
      }

      setSubmitted(true);
      showToast(
        'Message Sent',
        `Your ${selectedLabel} inquiry has been saved for our Salem desk.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit message right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us | Green Capital Agro Private Limited"
        description="Contact Green Capital Agro Private Limited in Salem, Tamil Nadu for bulk animal feed, MolaSafe™ formulations, dealership, or investor inquiries."
      />
      <PageHero
        eyebrow="Contact Us"
        badge="Salem, Tamil Nadu HQ"
        title="Connect With Green Capital Agro"
        titleSegments={[
          { text: 'Connect With' },
          { text: 'Green Capital Agro', italic: true, accent: true },
        ]}
        description="Reach our commercial, formulation, and partnership teams directly for quotes, technical specs, or investment conversations."
        image="/images/hero-agri-commodities.jpg"
        imageAlt="Salem turmeric fingers and golden yellow corn kernels in morning light"
      />

      <ScrollReveal className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#E1DDD1] bg-white p-7 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-xl font-bold text-[#0E2E22]">
                  Headquarters &amp; Direct Desk
                </h2>
                <p className="mt-1.5 text-sm text-[#4E5B54]">
                  {COMPANY_INFO.legalName}
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
                    <div>
                      <p className="font-semibold text-[#0E2E22]">Address</p>
                      <p className="mt-0.5 text-[#4E5B54]">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
                    <div>
                      <p className="font-semibold text-[#0E2E22]">Phone</p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-mono-tech tabular-nums mt-0.5 block font-medium text-[#1F6B43] hover:underline"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
                    <div>
                      <p className="font-semibold text-[#0E2E22]">Email</p>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="mt-0.5 block break-all font-medium text-[#1F6B43] hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C98A2B]" />
                    <div>
                      <p className="font-semibold text-[#0E2E22]">
                        Business Hours
                      </p>
                      <p className="mt-0.5 text-[#4E5B54]">
                        Monday – Saturday, 9:30 AM – 6:30 PM IST
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-[var(--shadow-editorial)] sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#0E2E22]">
                  Send an Inquiry
                </h2>
                <p className="mt-1 text-sm text-[#4E5B54]">
                  Select your inquiry category so your message routes to the
                  right team.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl border border-[#1F6B43]/30 bg-[#EEF2EC] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#1F6B43]" />
                    <h3 className="mt-3 font-display text-xl font-bold text-[#0E2E22]">
                      Thank You, {name}
                    </h3>
                    <p className="mt-2 text-sm text-[#4E5B54]">
                      Your <strong>{selectedLabel}</strong> inquiry has been
                      saved. We will respond via {email} or{' '}
                      <span className="font-mono-tech tabular-nums">{phone}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="mt-5 rounded-xl bg-[#0E2E22] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F6B43]"
                    >
                      Send Another Inquiry
                    </button>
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

                    <div>
                      <span className="font-mono-tech mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#0E2E22]">
                        Inquiry Type
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                        {INQUIRY_OPTIONS.map((option) => {
                          const active = inquiryType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setInquiryType(option.value)}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                                active
                                  ? 'border-[#0E2E22] bg-[#0E2E22] text-white'
                                  : 'border-[#E1DDD1] bg-[#F8F6F0] text-[#141D19] hover:border-[#1F6B43]/40'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Company / Farm
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Optional organization"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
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
                          htmlFor="contact-email"
                          className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                        >
                          Work or Personal Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/60 px-3.5 py-2.5 text-sm focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1 block text-xs font-semibold text-[#0E2E22]"
                      >
                        Requirements &amp; Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your tonnage requirement, by-product stream, dealership region, or investment interest..."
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
                      className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#1F6B43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22] disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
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
