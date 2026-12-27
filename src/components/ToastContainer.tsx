import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { useAppUI, type ToastMessage } from '../context/AppUIContext';
import { DURATION, EASE_CINEMATIC, EASE_EXIT } from '../lib/motion';

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onDismiss(toast.id);
    }, DURATION.toastHoldMs);
    return () => window.clearTimeout(timer);
  }, [onDismiss, toast.id]);

  return (
    <motion.div
      layout
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: DURATION.toast, ease: EASE_CINEMATIC },
      }}
      exit={{
        opacity: 0,
        y: 12,
        scale: 0.96,
        transition: { duration: 0.18, ease: EASE_EXIT },
      }}
      className="relative w-80 overflow-hidden rounded-xl border border-[#E1DDD1] bg-white shadow-xl"
    >
      <div className="flex items-start gap-3 p-4">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#0E2E22]">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 text-xs text-[#4E5B54]">{toast.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          className="rounded-md p-1 text-[#4E5B54] transition-colors hover:bg-[#F8F6F0] hover:text-[#141D19]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{
          duration: DURATION.toastHoldMs / 1000,
          ease: 'linear',
        }}
        style={{ transformOrigin: 'left' }}
        className="h-1 w-full bg-[#C98A2B]"
      />
    </motion.div>
  );
}

export function ToastContainer() {
  const { toasts, dismissToast } = useAppUI();

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastItem toast={toast} onDismiss={dismissToast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
