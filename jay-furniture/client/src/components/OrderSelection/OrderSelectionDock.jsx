/**
 * Jay Furniture — Sticky Floating Multi-Product Order Dock (Custom Quote Mode)
 */
import React from 'react';
import { ShoppingBag, MessageSquare, ChevronUp, Sparkles } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { motion, AnimatePresence } from 'framer-motion';

export const OrderSelectionDock = () => {
  const {
    itemCount,
    totalQuantity,
    openDrawer,
    openWhatsAppModal,
  } = useOrderSelection();

  if (itemCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="fixed bottom-6 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="glass-dark text-white rounded-2xl p-4 sm:p-5 shadow-2xl border border-gold-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-xl">
            
            {/* Left summary details */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/30">
                <ShoppingBag className="w-6 h-6" />
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[11px] font-bold text-charcoal-950 shadow-sm">
                  {totalQuantity}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
                    Enquiry Selection
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                </div>
                <div className="text-base sm:text-lg font-bold font-serif text-ivory-50">
                  {itemCount} {itemCount === 1 ? 'Design' : 'Designs'} ({totalQuantity} {totalQuantity === 1 ? 'Unit' : 'Units'}) Selected
                </div>
              </div>
            </div>

            {/* Right Action buttons */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={openDrawer}
                className="flex-1 sm:flex-none px-4 py-3 rounded-lg border border-white/20 hover:border-gold-400 text-xs uppercase tracking-wider font-semibold text-ivory-100 hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View Selection</span>
                <ChevronUp className="w-4 h-4" />
              </button>

              <button
                onClick={openWhatsAppModal}
                className="flex-1 sm:flex-none px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs uppercase tracking-wider font-bold shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Enquire on WhatsApp</span>
              </button>
            </div>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OrderSelectionDock;
