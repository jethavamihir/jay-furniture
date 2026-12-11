/**
 * Jay Furniture — Multi-Product Order Selection Context
 */
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const OrderSelectionContext = createContext(null);

const STORAGE_KEY = 'jay_furniture_selected_order';

export const OrderSelectionProvider = ({ children }) => {
  const [selectedItems, setSelectedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedItems));
    } catch (e) {
      console.error('Failed to save order selection to localStorage:', e);
    }
  }, [selectedItems]);

  // Toast Notification helper
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Check if product is in selection
  const isItemSelected = (productId) => {
    return selectedItems.some(item => (item.product?.id || item.id) === productId);
  };

  // Add Item to selection
  const addItem = (product, quantity = 1, variant = null) => {
    setSelectedItems(prev => {
      const existingIndex = prev.findIndex(item => (item.product?.id || item.id) === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity = Math.max(1, (updated[existingIndex].quantity || 1) + quantity);
        if (variant) updated[existingIndex].selectedVariant = variant;
        addToast(`Updated quantity for "${product.name}" in your order`, 'info');
        return updated;
      } else {
        addToast(`Added "${product.name}" to your order selection`, 'success');
        return [
          ...prev,
          {
            id: product.id,
            product,
            quantity: Math.max(1, quantity),
            selectedVariant: variant || product.finish || product.color || null,
            addedAt: new Date().toISOString()
          }
        ];
      }
    });
  };

  // Toggle selection for quick checkboxes
  const toggleItem = (product) => {
    if (isItemSelected(product.id)) {
      removeItem(product.id);
    } else {
      addItem(product, 1);
    }
  };

  // Remove Item
  const removeItem = (productId) => {
    setSelectedItems(prev => {
      const itemToRemove = prev.find(item => (item.product?.id || item.id) === productId);
      const updated = prev.filter(item => (item.product?.id || item.id) !== productId);
      if (itemToRemove) {
        addToast(`Removed "${itemToRemove.product?.name || 'Item'}" from order`, 'info');
      }
      return updated;
    });
  };

  // Update Quantity
  const updateQuantity = (productId, quantity) => {
    const newQty = parseInt(quantity, 10);
    if (isNaN(newQty) || newQty <= 0) {
      removeItem(productId);
      return;
    }
    setSelectedItems(prev =>
      prev.map(item =>
        (item.product?.id || item.id) === productId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  // Clear Selection
  const clearSelection = () => {
    if (selectedItems.length > 0) {
      setSelectedItems([]);
      addToast('Order selection cleared', 'info');
    }
  };

  // Select all visible products on a page
  const selectAllVisible = (products) => {
    if (!products || products.length === 0) return;
    let addedCount = 0;
    setSelectedItems(prev => {
      const updated = [...prev];
      products.forEach(p => {
        const exists = updated.some(item => (item.product?.id || item.id) === p.id);
        if (!exists) {
          updated.push({
            id: p.id,
            product: p,
            quantity: 1,
            selectedVariant: p.finish || p.color || null,
            addedAt: new Date().toISOString()
          });
          addedCount++;
        }
      });
      return updated;
    });
    if (addedCount > 0) {
      addToast(`Added ${addedCount} products to your order selection`, 'success');
    } else {
      addToast('All visible products are already selected', 'info');
    }
  };

  // Summary Computations
  const totalQuantity = useMemo(() => {
    return selectedItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }, [selectedItems]);

  const totalAmount = useMemo(() => {
    return selectedItems.reduce((sum, item) => {
      const price = item.product?.discount_price || item.product?.price || 0;
      return sum + (price * (item.quantity || 1));
    }, 0);
  }, [selectedItems]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen(prev => !prev);

  const openWhatsAppModal = () => setIsWhatsAppModalOpen(true);
  const closeWhatsAppModal = () => setIsWhatsAppModalOpen(false);

  const value = {
    selectedItems,
    itemCount: selectedItems.length,
    totalQuantity,
    totalAmount,
    isItemSelected,
    addItem,
    removeItem,
    updateQuantity,
    toggleItem,
    clearSelection,
    selectAllVisible,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    toggleDrawer,
    isWhatsAppModalOpen,
    openWhatsAppModal,
    closeWhatsAppModal,
    toasts,
    addToast,
    removeToast
  };

  return (
    <OrderSelectionContext.Provider value={value}>
      {children}
    </OrderSelectionContext.Provider>
  );
};

export const useOrderSelection = () => {
  const context = useContext(OrderSelectionContext);
  if (!context) {
    throw new Error('useOrderSelection must be used within an OrderSelectionProvider');
  }
  return context;
};
