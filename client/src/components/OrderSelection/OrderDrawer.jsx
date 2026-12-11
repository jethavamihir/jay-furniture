/**
 * Jay Furniture — Slide-over Multi-Product Order Drawer (Custom Quote Mode)
 */
import React from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, ShoppingBag, ArrowRight } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { Link } from 'react-router-dom';

export const OrderDrawer = () => {
  const {
    selectedItems,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    updateQuantity,
    clearSelection,
    totalQuantity,
    openWhatsAppModal,
  } = useOrderSelection();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal-950/70 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-ivory-50 text-charcoal-900 shadow-2xl flex flex-col border-l border-beige-300">
          
          {/* Header */}
          <div className="p-6 bg-charcoal-900 text-white flex items-center justify-between border-b border-gold-500/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gold-500/20 text-gold-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold tracking-wide text-ivory-50">
                  Enquiry Selection
                </h3>
                <p className="text-xs text-ivory-300">
                  {totalQuantity} {totalQuantity === 1 ? 'Design Unit' : 'Design Units'} for Custom Quote
                </p>
              </div>
            </div>

            <button
              onClick={closeDrawer}
              className="p-2 rounded-lg text-ivory-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {selectedItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-beige-200 flex items-center justify-center text-charcoal-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-lg font-bold text-charcoal-800">Your selection is empty</h4>
                <p className="text-xs text-charcoal-500 max-w-xs">
                  Browse our wardrobes, beds, dressing tables, sofas, and dining sets to build your bespoke enquiry.
                </p>
                <Link
                  to="/products"
                  onClick={closeDrawer}
                  className="btn-primary text-xs py-3 px-6 rounded-md"
                >
                  Explore Catalog
                </Link>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center pb-2 border-b border-beige-200">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                    Selected Items ({selectedItems.length})
                  </span>
                  <button
                    onClick={clearSelection}
                    className="text-xs text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedItems.map((item) => {
                    const product = item.product || item;
                    const image = product.images?.[0]?.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80';

                    return (
                      <div
                        key={product.id}
                        className="flex gap-4 p-3.5 bg-white rounded-xl border border-beige-200 shadow-sm"
                      >
                        {/* Thumbnail */}
                        <img
                          src={image}
                          alt={product.name}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0 bg-ivory-100"
                        />

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h5 className="font-serif text-sm font-bold text-charcoal-900 line-clamp-1">
                                {product.name}
                              </h5>
                              <button
                                onClick={() => removeItem(product.id)}
                                className="text-charcoal-400 hover:text-red-600 p-1 transition-colors"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-[11px] text-charcoal-500 font-mono">
                              SKU: {product.sku}
                            </p>
                            <p className="text-[11px] text-walnut-600 font-medium mt-0.5">
                              {product.material || product.category_name}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-beige-100">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-beige-300 rounded-md bg-ivory-50">
                              <button
                                onClick={() => updateQuantity(product.id, (item.quantity || 1) - 1)}
                                className="p-1 text-charcoal-600 hover:bg-beige-200 transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-bold text-charcoal-900">
                                {item.quantity || 1}
                              </span>
                              <button
                                onClick={() => updateQuantity(product.id, (item.quantity || 1) + 1)}
                                className="p-1 text-charcoal-600 hover:bg-beige-200 transition-colors"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-[11px] font-semibold text-gold-600 uppercase">
                              Custom Quote
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Footer Summary & Action */}
          {selectedItems.length > 0 && (
            <div className="p-6 bg-white border-t border-beige-200 space-y-4">
              <div className="space-y-1.5 text-xs text-charcoal-600">
                <div className="flex justify-between">
                  <span>Total Designs</span>
                  <span className="font-semibold text-charcoal-900">{selectedItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Units</span>
                  <span className="font-semibold text-charcoal-900">{totalQuantity}</span>
                </div>
                <p className="text-[11px] text-charcoal-500 pt-2 border-t border-beige-200 leading-relaxed">
                  *Jay Furniture's master design team will share customized room quotations, wood swatches, and delivery estimates directly on WhatsApp.
                </p>
              </div>

              <button
                onClick={() => {
                  closeDrawer();
                  openWhatsAppModal();
                }}
                className="w-full btn-whatsapp py-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Continue to WhatsApp Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OrderDrawer;
