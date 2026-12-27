import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { useAppUI, type InquiryType } from '../context/AppUIContext';
import { isValidEmail, isValidPhone, submitQuoteRequest } from '../lib/api';
import { backdropVariants, modalDialogVariants } from '../lib/motion';

const INQUIRY_TYPES: InquiryType[] = [
  'Bulk Feed',
  'MolaSafe™ Formulation',
  'Investor',
  'Dealer',
  'General',
];

export function QuoteModal() {
  const { isQuoteModalOpen, quotePrefill, closeQuoteModal, showToast } =
    useAppUI();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Bulk Feed');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isQuoteModalOpen) return;
    setSubmitted(false);
    setError('');
    setIsSubmitting(false);
    setHoneypot('');
    setInquiryType(quotePrefill.inquiryType ?? 'Bulk Feed');

    const parts: string[] = [];
    if (quotePrefill.productName) {
      parts.push(`Product interest: ${quotePrefill.productName}`);
    }
    if (quotePrefill.byProductLabel && quotePrefill.quantityKg) {
      parts.push(
        `Agro-Waste Calculator input: ${quotePrefill.quantityKg} kg of ${quotePrefill.byProductLabel}`
      );
    }
    if (quotePrefill.notes) {
      parts.push(quotePrefill.notes);
    }
    setNotes(parts.join('\n'));

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
  }, [isQuoteModalOpen, quotePrefill]);

  useEffect(() => {
    if (!isQuoteModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuoteModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeQuoteModal, isQuoteModalOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const combinedNotes = [
        inquiryType ? `Category: ${inquiryType}` : '',
        notes.trim(),
      ]
        .filter(Boolean)
        .join('\n');

      const res = await submitQuoteRequest({
        productSlug: quotePrefill.productSlug,
        productName: quotePrefill.productName,
        byProduct: quotePrefill.byProductLabel,
        quantityKg: quotePrefill.quantityKg,
        estimatedOutputKg: quotePrefill.estimatedOutputKg,
        estimatedValueMinInr: quotePrefill.estimatedValueMinInr,
        estimatedValueMaxInr: quotePrefill.estimatedValueMaxInr,
        fullName: name,
        companyName: company,
        email,
        phone,
        notes: combinedNotes,
        honeypot,
      });

      if (!res.ok) {
        setError(res.error ?? 'Unable to save quote request. Please try again.');
        return;
      }

      setSubmitted(true);
      showToast(
        'Quote request saved',
        `Our Salem team received your ${inquiryType} inquiry.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit quote request right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            key="quote-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-[#0E2E22]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            key="quote-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
            variants={modalDialogVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E1DDD1] bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[#E1DDD1] bg-[#F8F6F0] px-6 py-5">
              <div>
                <span className="font-mono-tech inline-flex items-center rounded-full bg-[#1F6B43]/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1F6B43]">
                  Green Capital Agro Desk
                </span>
                <h2
                  id="quote-modal-title"
                  className="mt-1.5 text-xl font-bold text-[#0E2E22]"
                >
                  {quotePrefill.byProductLabel
                    ? 'Request Custom Formulation Quote'
                    : 'Request Commercial Quote'}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close quote modal"
                className="rounded-lg p-1.5 text-[#4E5B54] transition-colors hover:bg-[#E1DDD1]/50 hover:text-[#141D19]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1F6B43]/12 text-[#1F6B43]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0E2E22]">
                  Inquiry Received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4E5B54]">
                  Thank you, {name}. Your {inquiryType} details have been saved
                  for our Salem commercial desk. For urgent bulk dispatch, call{' '}
                  <a
                    href="tel:+919362115762"
                    className="font-mono-tech font-semibold text-[#1F6B43] underline-offset-2 hover:underline"
                  >
                    +91 93621 15762
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={closeQuoteModal}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0E2E22] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F6B43]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {quotePrefill.byProductLabel && quotePrefill.quantityKg && (
                  <div className="rounded-xl border border-[#C98A2B]/35 bg-[#C98A2B]/10 px-4 py-3 text-xs text-[#141D19]">
                    <span className="font-semibold text-[#0E2E22]">
                      Pre-filled from Calculator:
                    </span>{' '}
                    <span className="font-mono-tech tabular-nums">
                      {quotePrefill.quantityKg.toLocaleString('en-IN')} kg
                    </span>{' '}
                    of <strong>{quotePrefill.byProductLabel}</strong>
                    {quotePrefill.estimatedOutputKg !== undefined && (
                      <>
                        {' '}
                        (est.{' '}
                        <span className="font-mono-tech tabular-nums">
                          {quotePrefill.estimatedOutputKg.toLocaleString('en-IN')} kg
                        </span>{' '}
                        blend)
                      </>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="mb-1 block text-xs font-semibold text-[#141D19]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="mb-1 block text-xs font-semibold text-[#141D19]"
                    >
                      Organization / Farm
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Feed mill, farm, or firm"
                      className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="mb-1 block text-xs font-semibold text-[#141D19]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="mb-1 block text-xs font-semibold text-[#141D19]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-type"
                    className="mb-1 block text-xs font-semibold text-[#141D19]"
                  >
                    Inquiry Category
                  </label>
                  <select
                    id="quote-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                    className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="mb-1 block text-xs font-semibold text-[#141D19]"
                  >
                    Formulation / Tonnage Details
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share required volume, delivery location, or by-product moisture profile..."
                    className="w-full rounded-xl border border-[#E1DDD1] bg-white px-3.5 py-2.5 text-sm text-[#141D19] focus:border-[#1F6B43] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 border-t border-[#E1DDD1] pt-4">
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    disabled={isSubmitting}
                    className="rounded-xl border border-[#E1DDD1] px-4 py-2.5 text-sm font-medium text-[#4E5B54] transition-colors hover:bg-[#F8F6F0] disabled:opacity-60"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#1F6B43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22] disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
