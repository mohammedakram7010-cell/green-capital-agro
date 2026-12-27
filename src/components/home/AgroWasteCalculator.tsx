import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Leaf,
  Loader2,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  ILLUSTRATIVE_DEFAULTS_REPLACE_WITH_LAB_DATA,
  calculateAgroWasteValue,
  type ByProductId,
  type CalculationResult,
} from '../../data/calculatorConfig';
import { useAppUI } from '../../context/AppUIContext';
import { logCalculatorSubmission } from '../../lib/api';
import { DURATION, EASE_CINEMATIC, EASE_EXIT } from '../../lib/motion';
import {
  AnimatedNumber,
  ScrollReveal,
  SplitTextReveal,
} from '../MotionPrimitives';

export function AgroWasteCalculator() {
  const [byProductId, setByProductId] = useState<ByProductId>('tomato-skins');
  const [quantityInput, setQuantityInput] = useState<string>('1000');
  const [validationError, setValidationError] = useState<string>('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [calcRunKey, setCalcRunKey] = useState<number>(0);
  const [ringPulse, setRingPulse] = useState<boolean>(false);
  const [isComputing, setIsComputing] = useState<boolean>(false);

  const selectRef = useRef<HTMLSelectElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openQuoteModal } = useAppUI();

  const handleTryItNow = () => {
    const section = document.getElementById('calculator');
    if (section) {
      section.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
    requestAnimationFrame(() => {
      selectRef.current?.focus();
      setRingPulse(true);
      window.setTimeout(() => setRingPulse(false), 700);
    });
  };

  const commitCalculation = (computed: CalculationResult) => {
    setResult(computed);
    setCalcRunKey((k) => k + 1);
    // Non-blocking telemetry log to Supabase
    void logCalculatorSubmission({
      byProduct: computed.byProduct.label,
      quantityKg: computed.inputKg,
      estimatedOutputKg: computed.recoveredBlendKg,
      estimatedValueMinInr: computed.estimatedValueMinInr,
      estimatedValueMaxInr: computed.estimatedValueMaxInr,
      wasteDivertedKg: computed.divertedWasteKg,
    });
  };

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number(quantityInput);
    if (!quantityInput.trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setValidationError('Please enter a positive quantity in kg (e.g., 500).');
      return;
    }
    if (parsed > 10_000_000) {
      setValidationError('Maximum single simulation is 10,000,000 kg (10,000 MT).');
      return;
    }

    const computed = calculateAgroWasteValue(byProductId, parsed);
    if (!computed) {
      setValidationError('Unable to model this selection. Please check inputs.');
      return;
    }

    setValidationError('');
    if (prefersReducedMotion) {
      commitCalculation(computed);
      return;
    }

    setIsComputing(true);
    window.setTimeout(() => {
      setIsComputing(false);
      commitCalculation(computed);
    }, 250);
  };

  const handleReset = () => {
    setByProductId('tomato-skins');
    setQuantityInput('');
    setValidationError('');
    setResult(null);
  };

  return (
    <ScrollReveal
      id="calculator"
      className="border-b border-[#E1DDD1] bg-[#F8F6F0] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#1F6B43]/25 bg-[#EEF2EC] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F6B43]">
              <Calculator className="h-3.5 w-3.5" />
              Circular Modeling
            </span>

            <h2 className="heading-section mt-4 max-w-[18ch] font-extrabold text-[#0E2E22]">
              <SplitTextReveal
                segments={[
                  { text: 'Agro-Waste Value' },
                  { text: 'Calculator', italic: true, accent: true },
                ]}
              />
            </h2>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#4E5B54]">
              Estimate how food-processing peels, crop residues, and fermentation
              by-products transform into stabilized feed blends and circular
              value using{' '}
              <strong className="font-semibold text-[#0E2E22]">
                MolaSafe™
              </strong>
              .
            </p>

            <ul className="mt-7 space-y-3.5 border-t border-[#E1DDD1] pt-6">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F6B43]/12 text-[#1F6B43]">
                  <Leaf className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm font-medium text-[#141D19]">
                  Eco-friendly waste utilization
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1F6B43]/12 text-[#1F6B43]">
                  <TrendingUp className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm font-medium text-[#141D19]">
                  Boost farmer income through circular economy
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C98A2B]/15 text-[#C98A2B]">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm font-medium text-[#141D19]">
                  Instant scenario modeling powered by MolaSafe™
                </span>
              </li>
            </ul>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleTryItNow}
              className="btn-sheen group mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0E2E22] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F6B43]"
            >
              Try It Now
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E1DDD1] bg-white p-6 shadow-[var(--shadow-editorial)] sm:p-8">
              <form onSubmit={handleCalculate} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="calc-byproduct"
                      className="font-mono-tech mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#0E2E22]"
                    >
                      By-product
                    </label>
                    <select
                      ref={selectRef}
                      id="calc-byproduct"
                      value={byProductId}
                      onChange={(e) =>
                        setByProductId(e.target.value as ByProductId)
                      }
                      className={`w-full rounded-xl border bg-[#F8F6F0]/70 px-3.5 py-3 text-sm font-medium text-[#141D19] transition-all duration-200 focus:border-[#1F6B43] focus:bg-white focus:outline-none ${
                        ringPulse
                          ? 'border-[#1F6B43] ring-4 ring-[#1F6B43]/25'
                          : 'border-[#E1DDD1]'
                      }`}
                    >
                      {ILLUSTRATIVE_DEFAULTS_REPLACE_WITH_LAB_DATA.map(
                        (item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-quantity"
                      className="font-mono-tech mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#0E2E22]"
                    >
                      Quantity (kg)
                    </label>
                    <input
                      id="calc-quantity"
                      type="number"
                      min={1}
                      max={10000000}
                      step="any"
                      value={quantityInput}
                      onChange={(e) => {
                        setQuantityInput(e.target.value);
                        if (validationError) setValidationError('');
                      }}
                      placeholder="e.g. 1000"
                      className="font-mono-tech tabular-nums w-full rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/70 px-3.5 py-3 text-sm font-medium text-[#141D19] focus:border-[#1F6B43] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {validationError && (
                  <p className="text-xs font-semibold text-red-700" role="alert">
                    {validationError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isComputing}
                    className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#1F6B43] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E2E22] disabled:opacity-80"
                  >
                    {isComputing ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#C98A2B]" />
                    ) : (
                      <Calculator className="h-4 w-4" />
                    )}
                    {isComputing ? 'Modeling...' : 'Calculate'}
                  </motion.button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E1DDD1] bg-white px-4 py-3 text-sm font-medium text-[#4E5B54] transition-colors hover:bg-[#F8F6F0] hover:text-[#141D19]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>
                </div>
              </form>

              <div className="mt-6 border-t border-[#E1DDD1] pt-6">
                <AnimatePresence mode="wait">
                  {!result ? (
                    <motion.div
                      key="calc-empty"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.25, ease: EASE_CINEMATIC },
                      }}
                      exit={{
                        opacity: 0,
                        y: -6,
                        transition: { duration: 0.16, ease: EASE_EXIT },
                      }}
                      className="rounded-xl border border-dashed border-[#E1DDD1] bg-[#EEF2EC]/55 px-5 py-9 text-center"
                    >
                      <p className="text-sm font-medium text-[#4E5B54]">
                        Enter your by-product and quantity to estimate circular
                        value.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`calc-result-${calcRunKey}`}
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          duration: DURATION.calcReveal,
                          ease: EASE_CINEMATIC,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.98,
                        transition: { duration: 0.18, ease: EASE_EXIT },
                      }}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                        <div className="rounded-xl border border-[#E1DDD1] bg-[#F8F6F0] p-4">
                          <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.15em] text-[#4E5B54]">
                            MolaSafe™ Output
                          </p>
                          <p className="font-mono-tech mt-1.5 text-2xl font-medium text-[#0E2E22]">
                            <AnimatedNumber
                              value={result.recoveredBlendKg}
                              decimals={result.recoveredBlendKg % 1 === 0 ? 0 : 1}
                              suffix=" kg"
                            />
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#C98A2B]/40 bg-[#C98A2B]/10 p-4">
                          <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.15em] text-[#4E5B54]">
                            Estimated Value (₹)
                          </p>
                          <p className="font-mono-tech mt-1.5 text-xl font-medium text-[#0E2E22] sm:text-2xl">
                            <AnimatedNumber
                              value={result.estimatedValueMinInr}
                              prefix="₹"
                            />
                            {' – '}
                            <AnimatedNumber
                              value={result.estimatedValueMaxInr}
                              prefix="₹"
                            />
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#1F6B43]/30 bg-[#EEF2EC] p-4">
                          <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.15em] text-[#4E5B54]">
                            Waste Diverted
                          </p>
                          <p className="font-mono-tech mt-1.5 text-2xl font-medium text-[#1F6B43]">
                            <AnimatedNumber
                              value={result.divertedWasteKg}
                              decimals={result.divertedWasteKg % 1 === 0 ? 0 : 1}
                              suffix=" kg"
                            />
                            <span className="ml-1.5 text-xs font-medium text-[#0E2E22]">
                              ({result.divertedPct}%)
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#E1DDD1] bg-[#F8F6F0]/70 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#0E2E22]">
                          <span>
                            Raw Input ({result.inputKg.toLocaleString('en-IN')} kg{' '}
                            {result.byProduct.label})
                          </span>
                          <span className="font-mono-tech tabular-nums text-[#1F6B43]">
                            {result.recoveryRatioPct}% Stabilized Yield
                          </span>
                        </div>

                        <div className="mt-3 space-y-2">
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E1DDD1]">
                            <div className="h-full w-full rounded-full bg-[#0E2E22]/25" />
                          </div>
                          <div className="h-3 w-full overflow-hidden rounded-full bg-[#E1DDD1]">
                            <motion.div
                              key={`bar-${calcRunKey}`}
                              initial={{ scaleX: 0 }}
                              animate={{
                                scaleX: result.recoveryRatioPct / 100,
                              }}
                              transition={{
                                duration: DURATION.calcBar,
                                ease: EASE_CINEMATIC,
                                delay: 0.1,
                              }}
                              style={{ transformOrigin: 'left' }}
                              className="h-full w-full rounded-full bg-gradient-to-r from-[#1F6B43] to-[#C98A2B]"
                            />
                          </div>
                        </div>

                        <p className="mt-3 flex items-start gap-2 text-xs text-[#4E5B54]">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F6B43]" />
                          <span>{result.byProduct.formulationNote}</span>
                        </p>
                      </div>

                      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                        <p className="max-w-md text-[11px] leading-relaxed text-[#4E5B54]">
                          Illustrative estimate based on configurable model
                          assumptions. Request a lab assessment for exact yields.
                        </p>

                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            openQuoteModal({
                              inquiryType: 'MolaSafe™ Formulation',
                              byProductLabel: result.byProduct.label,
                              quantityKg: result.inputKg,
                              estimatedOutputKg: result.recoveredBlendKg,
                              estimatedValueMinInr: result.estimatedValueMinInr,
                              estimatedValueMaxInr: result.estimatedValueMaxInr,
                            })
                          }
                          className="btn-sheen group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C98A2B] px-4 py-2.5 text-xs font-bold text-[#0E2E22] transition-colors hover:bg-[#d89838]"
                        >
                          Request Custom Formulation Quote
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
