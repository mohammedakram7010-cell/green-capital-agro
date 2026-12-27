import type { ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  DURATION,
  EASE_CINEMATIC,
  VIEWPORT_CONFIG,
  staggerGridVariants,
  staggerItemVariants,
} from '../lib/motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  as?: 'section' | 'div';
}

/**
 * ScrollReveal: fade + y: 28 -> 0 + subtle scale: 0.97 -> 1
 */
export function ScrollReveal({
  children,
  className = '',
  id,
  delay = 0,
  as = 'section',
}: ScrollRevealProps) {
  const Component = as === 'div' ? motion.div : motion.section;
  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: DURATION.reveal,
        ease: EASE_CINEMATIC,
        delay,
      }}
    >
      {children}
    </Component>
  );
}

/**
 * Backwards-compatible alias for secondary routes
 */
export const RevealSection = ScrollReveal;

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  yRange?: [string, string];
  scaleRange?: [number, number];
  children?: ReactNode;
}

/**
 * ParallaxFrame: image inside overflow-hidden drifts vertically and gently un-zooms
 * continuously via useScroll + useTransform as user scrolls past it.
 */
export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  yRange = ['-8%', '8%'],
  scaleRange = [1.08, 1.0],
  children,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={prefersReducedMotion ? undefined : { y, scale }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}

export interface TextSegment {
  text: string;
  italic?: boolean;
  accent?: boolean;
}

interface SplitTextRevealProps {
  segments: TextSegment[];
  className?: string;
  immediate?: boolean;
  wordDelay?: number;
  baseDelay?: number;
}

/**
 * SplitTextReveal: masked word-by-word reveal out of overflow-hidden wrappers
 * (y: '110%' -> '0%', rotate: 1.5 -> 0, 0.65s, EASE_CINEMATIC, 40ms word stagger).
 */
export function SplitTextReveal({
  segments,
  className = '',
  immediate = false,
  wordDelay = 0.04,
  baseDelay = 0,
}: SplitTextRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const words = useMemo(() => {
    const out: { word: string; italic?: boolean; accent?: boolean }[] = [];
    segments.forEach((seg) => {
      seg.text
        .trim()
        .split(/\s+/)
        .forEach((w) => {
          if (w) out.push({ word: w, italic: seg.italic, accent: seg.accent });
        });
    });
    return out;
  }, [segments]);

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {words.map((item, idx) => (
          <span
            key={`${item.word}-${idx}`}
            className={`${item.italic ? 'font-serif-editorial italic font-normal' : ''} ${
              item.accent ? 'text-[#C98A2B]' : ''
            }`}
          >
            {item.word}
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((item, idx) => (
        <span
          key={`${item.word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            initial={{ y: '110%', rotate: 1.5, opacity: 0.2 }}
            animate={
              immediate ? { y: '0%', rotate: 0, opacity: 1 } : undefined
            }
            whileInView={
              immediate ? undefined : { y: '0%', rotate: 0, opacity: 1 }
            }
            viewport={immediate ? undefined : VIEWPORT_CONFIG}
            transition={{
              duration: DURATION.textWord,
              ease: EASE_CINEMATIC,
              delay: baseDelay + idx * wordDelay,
            }}
            className={`inline-block will-change-transform ${
              item.italic ? 'font-serif-editorial italic font-normal pr-[0.04em]' : ''
            } ${item.accent ? 'text-[#C98A2B]' : ''}`}
          >
            {item.word}
          </motion.span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className = '' }: StaggerGridProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={staggerGridVariants}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}

interface CountUpMetricProps {
  target: number;
  suffix?: string;
  className?: string;
}

/**
 * Accessible Count-Up Metric:
 * - Renders exact real final string in initial SSR/DOM markup via `.sr-only`
 *   and initializes visible display to the real target string so uninitialized zero placeholders never appear.
 */
export function CountUpMetric({
  target,
  suffix = '',
  className = '',
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, VIEWPORT_CONFIG);
  const prefersReducedMotion = useReducedMotion();
  const motionValue = useMotionValue(target);
  const [displayValue, setDisplayValue] = useState<string>(`${target}${suffix}`);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || prefersReducedMotion || hasAnimatedRef.current) {
      setDisplayValue(`${target}${suffix}`);
      return;
    }

    hasAnimatedRef.current = true;
    motionValue.set(0);
    setDisplayValue(`0${suffix}`);

    const controls = animate(motionValue, target, {
      duration: DURATION.countUp,
      ease: EASE_CINEMATIC,
      onUpdate: (latest) => {
        setDisplayValue(`${Math.round(latest)}${suffix}`);
      },
      onComplete: () => {
        setDisplayValue(`${target}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, motionValue, prefersReducedMotion, suffix, target]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">
        {target}
        {suffix}
      </span>
      <span aria-hidden="true">{displayValue}</span>
    </span>
  );
}

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  className?: string;
}

/**
 * Lightweight numeric tween for calculator outputs (0.6s, tabular-nums).
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatLocale = true,
  className = '',
}: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const motionValue = useMotionValue(value);
  const prevValueRef = useRef(value);
  const [display, setDisplay] = useState(() =>
    formatNumber(value, decimals, formatLocale)
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(formatNumber(value, decimals, formatLocale));
      prevValueRef.current = value;
      return;
    }

    const startVal = prevValueRef.current === value ? 0 : prevValueRef.current;
    motionValue.set(startVal);
    const controls = animate(motionValue, value, {
      duration: DURATION.calcTween,
      ease: EASE_CINEMATIC,
      onUpdate: (latest) => {
        setDisplay(formatNumber(latest, decimals, formatLocale));
      },
      onComplete: () => {
        setDisplay(formatNumber(value, decimals, formatLocale));
        prevValueRef.current = value;
      },
    });

    return () => controls.stop();
  }, [decimals, formatLocale, motionValue, prefersReducedMotion, value]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatNumber(val: number, decimals: number, formatLocale: boolean): string {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round(val * factor) / factor;
  if (!formatLocale) {
    return rounded.toFixed(decimals);
  }
  return rounded.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
