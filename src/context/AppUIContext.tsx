import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ProductItem } from '../data/siteData';

export type InquiryType =
  | 'General'
  | 'Bulk Feed'
  | 'MolaSafe™ Formulation'
  | 'Investor'
  | 'Dealer';

export interface QuotePrefill {
  inquiryType?: InquiryType;
  productSlug?: string;
  productName?: string;
  byProductLabel?: string;
  quantityKg?: number;
  estimatedOutputKg?: number;
  estimatedValueMinInr?: number;
  estimatedValueMaxInr?: number;
  notes?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface AppUIContextValue {
  isQuoteModalOpen: boolean;
  quotePrefill: QuotePrefill;
  openQuoteModal: (prefill?: QuotePrefill) => void;
  closeQuoteModal: () => void;
  quickViewProduct: ProductItem | null;
  openQuickView: (product: ProductItem) => void;
  closeQuickView: () => void;
  toasts: ToastMessage[];
  showToast: (title: string, description?: string) => void;
  dismissToast: (id: string) => void;
}

const AppUIContext = createContext<AppUIContextValue | null>(null);

export function AppUIProvider({ children }: { children: ReactNode }) {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>({});
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const restoreFocus = useCallback(() => {
    const el = lastFocusRef.current;
    if (el && typeof el.focus === 'function') {
      requestAnimationFrame(() => el.focus());
    }
    lastFocusRef.current = null;
  }, []);

  const openQuoteModal = useCallback((prefill: QuotePrefill = {}) => {
    if (!lastFocusRef.current && document.activeElement instanceof HTMLElement) {
      lastFocusRef.current = document.activeElement;
    }
    setQuotePrefill(prefill);
    setIsQuoteModalOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsQuoteModalOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const openQuickView = useCallback((product: ProductItem) => {
    if (!lastFocusRef.current && document.activeElement instanceof HTMLElement) {
      lastFocusRef.current = document.activeElement;
    }
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
    restoreFocus();
  }, [restoreFocus]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((title: string, description?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, description }]);
  }, []);

  useEffect(() => {
    const locked = isQuoteModalOpen || quickViewProduct !== null;
    if (!locked) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isQuoteModalOpen, quickViewProduct]);

  return (
    <AppUIContext.Provider
      value={{
        isQuoteModalOpen,
        quotePrefill,
        openQuoteModal,
        closeQuoteModal,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppUIContext.Provider>
  );
}

export function useAppUI() {
  const ctx = useContext(AppUIContext);
  if (!ctx) {
    throw new Error('useAppUI must be used inside AppUIProvider');
  }
  return ctx;
}
