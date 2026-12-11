/**
 * Jay Furniture — Product Grid Component
 */
import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { ProductGridSkeleton } from '../Loading/LoadingSkeleton';
import { EmptyState } from '../ErrorState/ErrorState';
import { CheckSquare, LayoutGrid, List } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';

export const ProductGrid = ({
  products = [],
  loading = false,
  onResetFilters,
  showBatchSelect = true,
  columns = 4,
}) => {
  const { selectAllVisible } = useOrderSelection();

  if (loading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        title="No furniture items found."
        message="Try adjusting your filters, searching for a different keyword, or explore our collections."
        onAction={onResetFilters}
      />
    );
  }

  const gridColsClass = columns === 3
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <div className="space-y-4">
      
      {/* Batch Select Helper Header */}
      {showBatchSelect && (
        <div className="flex items-center justify-between py-2 border-b border-beige-200 text-xs text-charcoal-500">
          <span>Showing <strong className="text-charcoal-900">{products.length}</strong> crafted designs</span>
          
          <button
            onClick={() => selectAllVisible(products)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ivory-100 hover:bg-gold-50 text-charcoal-800 border border-beige-300 font-medium transition-colors"
          >
            <CheckSquare className="w-3.5 h-3.5 text-gold-600" />
            <span>Select All Visible</span>
          </button>
        </div>
      )}

      {/* Grid */}
      <div className={`grid ${gridColsClass} gap-6`}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
