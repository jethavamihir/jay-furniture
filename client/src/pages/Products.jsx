/**
 * Jay Furniture — Product Catalog Page with Live Filters & Search
 */
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import ProductFilter from '../components/ProductFilter/ProductFilter';
import { SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import api from '../services/api';

export const Products = () => {
  const [searchParams] = useSearchParams();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    limit: 12,
  });

  // Filter state initialized from URL params
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    material: searchParams.get('material') || '',
    stockStatus: searchParams.get('stockStatus') || '',
    sort: searchParams.get('sort') || 'featured',
    page: parseInt(searchParams.get('page') || '1', 10),
  });

  // Load Categories once
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const cats = await api.getCategories();
        setCategories(cats || []);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCats();
  }, []);

  // Fetch Products based on current filters
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page: filters.page,
        limit: 12,
        sort: filters.sort,
        search: filters.search || undefined,
        category: filters.category || undefined,
        material: filters.material || undefined,
        stockStatus: filters.stockStatus || undefined,
      };

      const result = await api.getProducts(params);
      setProducts(result.products || []);
      if (result.pagination) {
        setPagination({
          currentPage: result.pagination.currentPage,
          totalPages: result.pagination.totalPages,
          totalCount: result.pagination.totalCount,
          limit: result.pagination.limit,
        });
      }
    } catch (err) {
      console.error('Error fetching products catalog:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchProducts]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // Reset to page 1 on filter tweak
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: '',
      material: '',
      stockStatus: '',
      sort: 'featured',
      page: 1,
    });
  };

  const activeCategoryObj = categories.find(c => c.slug === filters.category);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Page Header Banner */}
      <div className="bg-charcoal-900 text-ivory-50 rounded-2xl p-8 sm:p-12 relative overflow-hidden border border-gold-500/20 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
            {activeCategoryObj ? `Collection: ${activeCategoryObj.name}` : 'Bespoke Furniture Showroom'}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            {activeCategoryObj ? activeCategoryObj.name : 'All Furniture Collections'}
          </h1>
          <p className="text-xs sm:text-sm text-ivory-300 font-light leading-relaxed">
            {activeCategoryObj 
              ? activeCategoryObj.description 
              : 'Explore our wardrobes, beds, dressing tables, living sectionals, dining suites, and modular kitchens. Select multiple items to receive a tailored quotation on WhatsApp.'
            }
          </p>
        </div>
      </div>

      {/* Mobile Filter Toggle Button */}
      <div className="lg:hidden flex items-center justify-between bg-white p-4 rounded-xl border border-beige-200 shadow-sm">
        <div className="text-xs font-semibold text-charcoal-800">
          Showing <span className="font-bold text-charcoal-950">{pagination.totalCount}</span> Designs
        </div>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="btn-secondary py-2 px-4 text-xs flex items-center gap-2 rounded-lg"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters</span>
        </button>
      </div>

      {/* Main Content Layout (Sidebar Filters + Products Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Desktop Sidebar Filters (3 Cols) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-28">
          <ProductFilter
            filters={filters}
            categories={categories}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
          />
        </aside>

        {/* Mobile Slide-over Filters Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            <div 
              className="absolute inset-0 bg-charcoal-950/70 backdrop-blur-sm"
              onClick={() => setMobileFilterOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-xs bg-white p-6 overflow-y-auto shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-4 border-b border-beige-200 mb-6">
                    <h3 className="font-serif text-lg font-bold text-charcoal-900">Filters</h3>
                    <button
                      onClick={() => setMobileFilterOpen(false)}
                      className="p-2 text-charcoal-400 hover:text-charcoal-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <ProductFilter
                    filters={filters}
                    categories={categories}
                    onFilterChange={handleFilterChange}
                    onResetFilters={handleResetFilters}
                  />
                </div>
                <div className="pt-6 border-t border-beige-200">
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="w-full btn-primary py-3 rounded-lg text-xs font-bold"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid Column (9 Cols) */}
        <main className="lg:col-span-9 space-y-8">
          <ProductGrid
            products={products}
            loading={loading}
            totalCount={pagination.totalCount}
          />

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 pt-8 border-t border-beige-200">
              <button
                onClick={() => handleFilterChange('page', Math.max(1, filters.page - 1))}
                disabled={filters.page <= 1}
                className="p-2.5 rounded-lg border border-beige-300 text-charcoal-600 hover:bg-beige-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-1">
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => handleFilterChange('page', pageNum)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${
                      filters.page === pageNum
                        ? 'bg-charcoal-900 text-white shadow-sm'
                        : 'border border-beige-300 text-charcoal-700 hover:bg-beige-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleFilterChange('page', Math.min(pagination.totalPages, filters.page + 1))}
                disabled={filters.page >= pagination.totalPages}
                className="p-2.5 rounded-lg border border-beige-300 text-charcoal-600 hover:bg-beige-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </main>

      </div>

    </div>
  );
};

export default Products;
