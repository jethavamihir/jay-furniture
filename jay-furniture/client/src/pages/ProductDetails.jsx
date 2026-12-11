/**
 * Jay Furniture — Product Details Page (Custom Quote & Bespoke Specifications)
 */
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductGallery from '../components/ProductGallery/ProductGallery';
import ProductCard from '../components/ProductCard/ProductCard';
import { useOrderSelection } from '../context/OrderSelectionContext';
import { openWhatsApp, buildSingleProductEnquiryMessage } from '../utils/whatsapp';
import api from '../services/api';
import { Check, Plus, Minus, MessageSquare, ShieldCheck, Truck, RotateCcw, ChevronRight, Star, Sparkles, Ruler, Layers } from 'lucide-react';

export const ProductDetails = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const { isItemSelected, addItem, openWhatsAppModal } = useOrderSelection();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await api.getProductBySlug(slug);
        setProduct(data);

        if (data?.category_slug || data?.category_id) {
          const related = await api.getProducts({
            category: data.category_slug || data.category_id,
            limit: 4
          });
          setRelatedProducts(related.products?.filter(p => p.slug !== slug) || []);
        }
      } catch (err) {
        console.error('Error loading product details:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
    setQuantity(1);
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse space-y-10">
        <div className="h-4 w-48 bg-beige-200 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[4/3] bg-beige-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 bg-beige-300 rounded" />
            <div className="h-5 w-1/3 bg-beige-200 rounded" />
            <div className="h-10 w-1/2 bg-beige-300 rounded" />
            <div className="h-24 w-full bg-beige-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-36 pb-20 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-serif font-bold text-charcoal-900 mb-2">
          Furniture Design Not Found
        </h2>
        <p className="text-xs text-charcoal-500 mb-6">
          The design you are looking for might have been customized or relocated.
        </p>
        <Link to="/products" className="btn-primary text-xs rounded-md">
          Explore All Furniture
        </Link>
      </div>
    );
  }

  const selected = isItemSelected(product.id);

  const defaultSpecs = [
    { specification_name: 'Primary Material', specification_value: product.material || 'Seasoned Hardwood & Teak' },
    { specification_name: 'Color / Finish', specification_value: `${product.color || 'Natural'} / ${product.finish || 'Matte Clear'}` },
    { specification_name: 'Dimensions', specification_value: product.dimensions || 'Standard Modular Sizing (Custom Sizing Available)' },
    { specification_name: 'Warranty', specification_value: '10 Years Structural Frame Warranty' },
    { specification_name: 'Assembly', specification_value: 'Complimentary White-Glove On-site Assembly' },
    { specification_name: 'Care Instructions', specification_value: 'Wipe with soft damp microfiber cloth. Avoid harsh chemical solvents.' },
  ];

  const specifications = product.specifications && product.specifications.length > 0
    ? product.specifications
    : defaultSpecs;

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center space-x-2 text-xs text-charcoal-500 font-medium">
        <Link to="/" className="hover:text-gold-600">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-gold-600">Furniture</Link>
        {product.category_name && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/category/${product.category_slug}`} className="hover:text-gold-600">
              {product.category_name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal-900 font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Image Gallery (7 Cols) */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right Column: Information & Actions (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Category & SKU */}
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest font-semibold text-walnut-600">
              {product.category_name || 'Bespoke Furniture'}
            </span>
            <span className="font-mono text-xs text-charcoal-500 bg-ivory-100 px-2.5 py-1 rounded border border-beige-300">
              SKU: {product.sku}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-charcoal-800">
              {product.rating ? Number(product.rating).toFixed(1) : '4.9'}
            </span>
            <span className="text-xs text-charcoal-400">
              ({product.review_count || 36} verified client installations)
            </span>
          </div>

          {/* Custom Quote Highlight Card */}
          <div className="p-5 bg-ivory-100/90 rounded-xl border border-gold-500/30 flex items-center justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 text-gold-700 font-bold text-sm uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>Bespoke / Custom Quote</span>
              </div>
              <p className="text-xs text-charcoal-600 mt-1">
                Tailored according to your room floorplans & finish choices.
              </p>
            </div>
            <span className="px-3 py-1 rounded bg-charcoal-900 text-ivory-50 text-[11px] font-semibold uppercase tracking-wider">
              {product.stock_status === 'custom_size' ? 'Custom Size' : 'Made to Order'}
            </span>
          </div>

          {/* Short Description */}
          <p className="text-sm text-charcoal-600 leading-relaxed">
            {product.short_description || product.description}
          </p>

          {/* Quick Specs Overview */}
          <div className="grid grid-cols-2 gap-3 py-3 border-y border-beige-200 text-xs">
            <div>
              <span className="text-charcoal-400 block">Primary Material:</span>
              <strong className="text-charcoal-800">{product.material}</strong>
            </div>
            <div>
              <span className="text-charcoal-400 block">Dimensions:</span>
              <strong className="text-charcoal-800">{product.dimensions}</strong>
            </div>
            <div>
              <span className="text-charcoal-400 block">Finish:</span>
              <strong className="text-charcoal-800">{product.finish}</strong>
            </div>
            <div>
              <span className="text-charcoal-400 block">Status:</span>
              <strong className="text-green-700 capitalize">
                {product.stock_status?.replace(/_/g, ' ') || 'Made to Order'}
              </strong>
            </div>
          </div>

          {/* Quantity Controls & Multi-order Action */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold uppercase tracking-wider text-charcoal-700">
                Quantity
              </label>
              <div className="flex items-center border border-beige-300 rounded-lg bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2.5 text-charcoal-600 hover:bg-beige-100 transition-colors rounded-l-lg"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-charcoal-900 min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2.5 text-charcoal-600 hover:bg-beige-100 transition-colors rounded-r-lg"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  addItem(product, quantity);
                }}
                className={`flex-1 py-4 px-6 rounded-lg text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 ${
                  selected
                    ? 'bg-gold-500 text-charcoal-950 hover:bg-gold-400 ring-2 ring-gold-400/40'
                    : 'bg-charcoal-900 text-white hover:bg-charcoal-800'
                }`}
              >
                {selected ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>In Multi-Enquiry Selection (Add More)</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Select for Enquiry</span>
                  </>
                )}
              </button>

              <button
                onClick={() => openWhatsApp(buildSingleProductEnquiryMessage(product))}
                className="btn-whatsapp py-4 px-6 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Enquire on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-beige-200 text-center">
            <div className="p-3 bg-white rounded-lg border border-beige-200">
              <ShieldCheck className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-[11px] font-semibold text-charcoal-800 block">10-Yr Frame</span>
            </div>
            <div className="p-3 bg-white rounded-lg border border-beige-200">
              <Truck className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-[11px] font-semibold text-charcoal-800 block">White Glove</span>
            </div>
            <div className="p-3 bg-white rounded-lg border border-beige-200">
              <RotateCcw className="w-5 h-5 text-gold-600 mx-auto mb-1" />
              <span className="text-[11px] font-semibold text-charcoal-800 block">Custom Size</span>
            </div>
          </div>

        </div>
      </div>

      {/* Full Description & Specifications Tabular Section */}
      <div className="pt-12 border-t border-beige-300 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Long Narrative Description (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-2xl font-serif font-bold text-charcoal-900">
            Design Philosophy & Craftsmanship
          </h3>
          <div className="prose prose-stone text-sm text-charcoal-600 leading-relaxed space-y-4">
            <p>{product.description}</p>
            <p>
              Engineered with sustainable kiln-dried timber, German fittings, and hand-finished by master joiners. Every structural corner is reinforced with heavy-duty brackets to ensure absolute stability over decades of daily living.
            </p>
          </div>
        </div>

        {/* Technical Specifications Table (6 Cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-2xl font-serif font-bold text-charcoal-900">
            Technical Specifications
          </h3>
          <div className="border border-beige-300 rounded-xl overflow-hidden bg-white shadow-sm">
            <table className="w-full text-xs text-left">
              <tbody className="divide-y divide-beige-200">
                {specifications.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-ivory-50/50' : 'bg-white'}>
                    <th scope="row" className="px-5 py-3.5 font-bold text-charcoal-800 w-1/3 border-r border-beige-200">
                      {spec.specification_name}
                    </th>
                    <td className="px-5 py-3.5 text-charcoal-600 font-medium">
                      {spec.specification_value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Related Products from Same Collection */}
      {relatedProducts.length > 0 && (
        <div className="pt-16 border-t border-beige-300 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-gold-600">
                Coordinate Your Space
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-charcoal-900 mt-1">
                More from {product.category_name || 'This Collection'}
              </h3>
            </div>
            <Link
              to={`/category/${product.category_slug}`}
              className="text-xs font-bold uppercase tracking-wider text-charcoal-900 hover:text-gold-600 transition-colors"
            >
              View Collection →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetails;
