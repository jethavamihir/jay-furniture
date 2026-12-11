/**
 * Jay Furniture — Modern Minimalist Product Card (Matching Reference Aesthetics)
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus, MessageSquare, Star, Eye, ArrowUpRight } from 'lucide-react';
import { useOrderSelection } from '../../context/OrderSelectionContext';
import { openWhatsApp, buildSingleProductEnquiryMessage } from '../../utils/whatsapp';

export const ProductCard = ({ product }) => {
  const { isItemSelected, toggleItem } = useOrderSelection();
  const selected = isItemSelected(product.id);

  const primaryImage = product.images?.[0]?.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80';
  const secondaryImage = product.images?.[1]?.image_url || primaryImage;

  return (
    <div 
      className={`group relative flex flex-col bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border transition-all duration-300 ${
        selected 
          ? 'border-gold-500 ring-2 ring-gold-400/40 shadow-lg' 
          : 'border-sand-200/80 hover:border-charcoal-900/30 shadow-soft-card hover:shadow-luxury-hover'
      }`}
    >
      {/* Image Container with Soft Background */}
      <div className="relative aspect-[4/3] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-sand-50/80 mb-3.5">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
            loading="lazy"
          />
        </Link>

        {/* Category / Status Pill */}
        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-charcoal-900 text-[10px] font-bold uppercase tracking-wider shadow-sm border border-sand-200/60">
          {product.category_name || 'Bespoke'}
        </div>

        {/* Selection Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full text-xs shadow-md transition-all ${
            selected
              ? 'bg-gold-500 text-charcoal-950 ring-2 ring-white scale-105'
              : 'bg-white/90 text-charcoal-800 hover:bg-charcoal-900 hover:text-white'
          }`}
          aria-label={selected ? 'Remove from selection' : 'Select for quote'}
          title={selected ? 'Selected' : 'Select for quote'}
        >
          {selected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Details Container */}
      <div className="flex flex-col flex-1 justify-between space-y-3">
        
        <div>
          {/* Material Subtitle & SKU */}
          <div className="flex items-center justify-between text-[11px] text-charcoal-400 mb-1">
            <span className="font-medium truncate max-w-[70%] text-charcoal-500">
              {product.material || 'Seasoned Hardwood'}
            </span>
            <span className="font-mono text-[10px] text-charcoal-400">
              {product.sku}
            </span>
          </div>

          {/* Title */}
          <Link 
            to={`/products/${product.slug}`}
            className="font-bold text-sm sm:text-base text-charcoal-900 hover:text-gold-600 transition-colors line-clamp-1 block"
          >
            {product.name}
          </Link>
        </div>

        {/* Rating & Bespoke Status */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-charcoal-800">
              {product.rating ? Number(product.rating).toFixed(1) : '4.9'}
            </span>
            <span className="text-[11px] text-charcoal-400">
              ({product.review_count || 32})
            </span>
          </div>

          <span className="text-[11px] font-bold text-charcoal-800 uppercase tracking-wider">
            Custom Quote
          </span>
        </div>

        {/* Card Actions */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-sand-200/80">
          <Link
            to={`/products/${product.slug}`}
            className="btn-secondary py-2 text-xs flex items-center justify-center gap-1 text-charcoal-800 font-semibold"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Details</span>
          </Link>

          <button
            onClick={() => openWhatsApp(buildSingleProductEnquiryMessage(product))}
            className="btn-whatsapp py-2 text-xs flex items-center justify-center gap-1 font-bold"
            title="Enquire on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>Enquire</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
