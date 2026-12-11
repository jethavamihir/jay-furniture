/**
 * Jay Furniture — Toast Notification Display Container
 */
import React from 'react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const ToastContainer = () => {
  const { toasts, removeToast } = useOrderSelection();

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isInfo = toast.type === 'info';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-lg shadow-xl border backdrop-blur-md ${
                isSuccess
                  ? 'bg-charcoal-900/95 text-ivory-50 border-gold-500/40'
                  : isInfo
                  ? 'bg-walnut-900/95 text-ivory-50 border-walnut-500/40'
                  : 'bg-red-950/95 text-red-50 border-red-500/40'
              }`}
            >
              <div className="flex items-center gap-3">
                {isSuccess && <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />}
                {isInfo && <Info className="w-5 h-5 text-ivory-300 flex-shrink-0" />}
                {!isSuccess && !isInfo && <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
                <p className="text-sm font-medium leading-snug">{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-3 p-1 rounded-md hover:bg-white/10 text-ivory-300 transition-colors"
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
