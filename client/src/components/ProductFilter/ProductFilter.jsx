/**
 * Jay Furniture — Product Filter & Search Component (Category, Material, and Keyword Focused)
 */
import React from 'react';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';

export const ProductFilter = ({
  filters,
  categories = [],
  onFilterChange,
  onResetFilters,
}) => {
  const materials = [
    'All Materials',
    'Teak',
    'Walnut',
    'Sheesham',
    'Oak',
    'Velvet',
    'Bouclé',
    'Marble',
    'Quartz',
    'Glass',
    'Steel'
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured & Popular' },
    { value: 'name_asc', label: 'Alphabetical: A to Z' },
    { value: 'rating_desc', label: 'Highest Customer Rating' }
  ];

  return (
    <div className="bg-white rounded-xl border border-beige-200 p-6 shadow-sm space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-beige-200">
        <div className="flex items-center gap-2 text-charcoal-900 font-serif font-bold text-lg">
          <SlidersHorizontal className="w-5 h-5 text-gold-600" />
          <span>Filter Furniture</span>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-xs text-charcoal-500 hover:text-gold-600 font-medium transition-colors"
          title="Reset all filters"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Search Input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
          Search Catalog
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search wardrobe, bed, dressing, sofa..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-beige-300 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 bg-ivory-50/50"
          />
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Sort By Dropdown */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
          Sort By
        </label>
        <select
          value={filters.sort || 'featured'}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          aria-label="Sort products by"
          className="w-full px-3 py-2.5 rounded-lg border border-beige-300 text-sm focus:outline-none focus:border-gold-500 bg-white font-medium"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Categories */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
          Category
        </label>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <button
            onClick={() => onFilterChange('category', '')}
            className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              !filters.category
                ? 'bg-charcoal-900 text-white font-semibold'
                : 'text-charcoal-600 hover:bg-beige-100'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => onFilterChange('category', cat.slug)}
              className={`w-full text-left px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filters.category === cat.slug
                  ? 'bg-charcoal-900 text-white font-semibold'
                  : 'text-charcoal-600 hover:bg-beige-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Material Filter */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
          Primary Material
        </label>
        <select
          value={filters.material || ''}
          onChange={(e) => onFilterChange('material', e.target.value === 'All Materials' ? '' : e.target.value)}
          aria-label="Filter by primary material"
          className="w-full px-3 py-2.5 rounded-lg border border-beige-300 text-sm focus:outline-none focus:border-gold-500 bg-white"
        >
          {materials.map((mat) => (
            <option key={mat} value={mat === 'All Materials' ? '' : mat}>
              {mat}
            </option>
          ))}
        </select>
      </div>

      {/* Customization Status */}
      <div className="pt-2 border-t border-beige-200">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-charcoal-700">
          <input
            type="checkbox"
            checked={filters.stockStatus === 'in_stock'}
            onChange={(e) => onFilterChange('stockStatus', e.target.checked ? 'in_stock' : '')}
            className="w-4 h-4 rounded text-gold-600 focus:ring-gold-500 border-beige-300 accent-gold-500"
          />
          <span className="font-medium">Showroom Ready Pieces Only</span>
        </label>
      </div>

    </div>
  );
};

export default ProductFilter;
