import { supabase } from './supabase';
import {
  FAQ_ITEMS,
  PRODUCTS_LIST,
  type FaqItem,
  type ProductItem,
  type ProductSpec,
} from '../data/siteData';

export type ContactInquiryKind =
  | 'general'
  | 'investor'
  | 'dealer'
  | 'bulk_feed'
  | 'molasafe_formulation';

export interface VideoBriefingItem {
  id: string;
  title: string;
  category: 'molasafe' | 'factory' | 'farmer_stories';
  tag: string;
  duration: string;
  image: string;
  imageAlt: string;
  videoUrl: string | null;
  summary: string;
}

export const STATIC_VIDEOS: VideoBriefingItem[] = [
  {
    id: 'molasafe-overview',
    tag: 'Technology Briefing',
    category: 'molasafe',
    title: 'Inside MolaSafe™: Non-Fermentable Denatured Molasses',
    summary:
      'Overview of how IPR-protected MolaSafe™ eliminates fermentation risks and enables permit-free blending in animal feed and fertilizer.',
    image: '/images/product-molasses.jpg',
    imageAlt: 'Sugarcane molasses pouring smoothly into clean glass vessel',
    duration: 'Briefing Slot',
    videoUrl: null,
  },
  {
    id: 'circular-feed-process',
    tag: 'Manufacturing',
    category: 'factory',
    title: 'From Agro-Waste By-Products to Balanced Cattle Rations',
    summary:
      'Walkthrough of raw residue intake, moisture stabilization, and precision pelleting in Salem, Tamil Nadu.',
    image: '/images/product-cattle-feed.jpg',
    imageAlt: 'Pelleted compounded animal feed in stainless steel scoop',
    duration: 'Plant Walkthrough Slot',
    videoUrl: null,
  },
  {
    id: 'salem-turmeric-sourcing',
    tag: 'Commodity Quality',
    category: 'farmer_stories',
    title: 'Salem Turmeric & Grain Screening Standards',
    summary:
      'How farm-gate procurement and lot-level moisture testing protect domestic and export buyers.',
    image: '/images/product-turmeric.jpg',
    imageAlt: 'Salem turmeric fingers with deep saffron-orange interior',
    duration: 'Quality Slot',
    videoUrl: null,
  },
];

export interface ApiSubmitResult {
  ok: boolean;
  alreadySubscribed?: boolean;
  error?: string;
}

function assertBackendConfigured(): void {
  if (!supabase) {
    throw new Error(
      'Backend service is not configured. Please check environment settings or contact us directly.'
    );
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^0-9+]/g, '');
  return digits.length >= 6 && digits.length <= 20;
}

export async function submitContactInquiry(payload: {
  inquiryType: ContactInquiryKind;
  fullName: string;
  organization?: string;
  email: string;
  phone: string;
  message: string;
  sourcePage?: string;
  honeypot?: string;
}): Promise<ApiSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }
  assertBackendConfigured();

  const { error } = await supabase!.from('contact_inquiries').insert({
    inquiry_type: payload.inquiryType,
    full_name: payload.fullName.trim(),
    organization: payload.organization?.trim() || null,
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    message: payload.message.trim(),
    source_page: payload.sourcePage ?? '/contact',
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function submitQuoteRequest(payload: {
  productSlug?: string;
  productName?: string;
  byProduct?: string;
  quantityKg?: number;
  estimatedOutputKg?: number;
  estimatedValueMinInr?: number;
  estimatedValueMaxInr?: number;
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  notes?: string;
  honeypot?: string;
}): Promise<ApiSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }
  assertBackendConfigured();

  const { error } = await supabase!.from('quote_requests').insert({
    product_slug: payload.productSlug?.trim() || null,
    product_name: payload.productName?.trim() || null,
    by_product: payload.byProduct?.trim() || null,
    quantity_kg: payload.quantityKg ?? null,
    estimated_output_kg: payload.estimatedOutputKg ?? null,
    estimated_value_min_inr: payload.estimatedValueMinInr ?? null,
    estimated_value_max_inr: payload.estimatedValueMaxInr ?? null,
    full_name: payload.fullName.trim(),
    company_name: payload.companyName?.trim() || null,
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    notes: payload.notes?.trim() || null,
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function submitInvestorInquiry(payload: {
  fullName: string;
  email: string;
  phone: string;
  organization?: string;
  investorType?: string;
  focusArea?: string;
  message?: string;
  honeypot?: string;
}): Promise<ApiSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }
  assertBackendConfigured();

  const { error } = await supabase!.from('investor_inquiries').insert({
    full_name: payload.fullName.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    organization: payload.organization?.trim() || null,
    investor_type: payload.investorType?.trim() || null,
    focus_area: payload.focusArea?.trim() || null,
    message: payload.message?.trim() || null,
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function submitDealerApplication(payload: {
  fullName: string;
  businessName?: string;
  district: string;
  state?: string;
  phone: string;
  email?: string;
  expectedMonthlyVolume?: string;
  notes?: string;
  honeypot?: string;
}): Promise<ApiSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }
  assertBackendConfigured();

  const { error } = await supabase!.from('dealer_applications').insert({
    full_name: payload.fullName.trim(),
    business_name: payload.businessName?.trim() || null,
    district: payload.district.trim(),
    state: payload.state?.trim() || null,
    phone: payload.phone.trim(),
    email: payload.email?.trim() ? payload.email.trim().toLowerCase() : null,
    expected_monthly_volume: payload.expectedMonthlyVolume?.trim() || null,
    notes: payload.notes?.trim() || null,
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function subscribeNewsletter(payload: {
  email: string;
  sourcePage?: string;
  honeypot?: string;
}): Promise<ApiSubmitResult> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }
  assertBackendConfigured();

  const { error } = await supabase!.from('newsletter_subscribers').insert({
    email: payload.email.trim().toLowerCase(),
    source_page: payload.sourcePage ?? '/',
  });

  if (error) {
    if (error.code === '23505') {
      return { ok: true, alreadySubscribed: true };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Non-blocking telemetry log for completed Agro-Waste Value Calculator runs.
 */
export async function logCalculatorSubmission(payload: {
  byProduct: string;
  quantityKg: number;
  estimatedOutputKg: number;
  estimatedValueMinInr: number;
  estimatedValueMaxInr: number;
  wasteDivertedKg: number;
}): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('calculator_submissions').insert({
      by_product: payload.byProduct,
      quantity_kg: payload.quantityKg,
      estimated_output_kg: payload.estimatedOutputKg,
      estimated_value_min_inr: payload.estimatedValueMinInr,
      estimated_value_max_inr: payload.estimatedValueMaxInr,
      waste_diverted_kg: payload.wasteDivertedKg,
    });
  } catch {
    // Non-blocking: calculator UX never stalls if offline
  }
}

export async function fetchProducts(): Promise<ProductItem[]> {
  if (!supabase) return PRODUCTS_LIST;
  try {
    const { data, error } = await supabase
      .from('products')
      .select(
        'slug, category, name, short_description, use_case, image_url, target_buyer, sort_order, is_featured'
      )
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return PRODUCTS_LIST;
    }

    const staticBySlug = new Map(PRODUCTS_LIST.map((p) => [p.id, p]));
    return data.map((row) => {
      const local = staticBySlug.get(row.slug);
      if (local) {
        return {
          ...local,
          name: row.name,
          tab: row.category,
          shortDesc: row.short_description,
          image: row.image_url || local.image,
        };
      }
      const specs: ProductSpec[] = row.use_case
        .split('|')
        .map((part, idx) => ({
          label: idx === 0 ? 'Specification' : idx === 1 ? 'Profile' : 'Standard',
          value: part.trim(),
        }))
        .filter((s) => s.value.length > 0);

      return {
        id: row.slug,
        name: row.name,
        tab: row.category,
        category:
          row.category === 'industrial'
            ? 'Industrial Commodity'
            : 'Consumer Portfolio',
        badge: row.is_featured ? 'Featured' : undefined,
        shortDesc: row.short_description,
        intendedBuyers: row.target_buyer
          .split(',')
          .map((b) => b.trim())
          .filter(Boolean),
        origin: 'Salem, Tamil Nadu',
        packaging: 'Standard B2B & Retail Packs',
        specs,
        image: row.image_url,
        imageAlt: row.name,
      };
    });
  } catch {
    return PRODUCTS_LIST;
  }
}

const VIDEO_TAG_MAP: Record<VideoBriefingItem['category'], string> = {
  molasafe: 'Technology Briefing',
  factory: 'Manufacturing',
  farmer_stories: 'Commodity Quality',
};

export async function fetchVideos(): Promise<VideoBriefingItem[]> {
  if (!supabase) return STATIC_VIDEOS;
  try {
    const { data, error } = await supabase
      .from('videos')
      .select(
        'id, title, category, duration_label, thumbnail_url, video_url, summary, sort_order'
      )
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return STATIC_VIDEOS;
    }

    return data.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      tag: VIDEO_TAG_MAP[row.category] ?? 'Briefing',
      duration: row.duration_label,
      image: row.thumbnail_url,
      imageAlt: row.title,
      videoUrl: row.video_url,
      summary: row.summary,
    }));
  } catch {
    return STATIC_VIDEOS;
  }
}

export async function fetchFaqs(): Promise<FaqItem[]> {
  if (!supabase) return FAQ_ITEMS;
  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('id, question, answer, category, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return FAQ_ITEMS;
    }

    return data.map((row) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      category: row.category,
    }));
  } catch {
    return FAQ_ITEMS;
  }
}
