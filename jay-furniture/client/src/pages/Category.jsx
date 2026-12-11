/**
 * Jay Furniture — Dynamic Category Showcase Page
 */
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import { ChevronRight, Sparkles, MessageSquare } from 'lucide-react';
import api from '../services/api';
import { openWhatsApp, buildCustomDesignMessage } from '../utils/whatsapp';

export const Category = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const loadCategoryData = async () => {
      try {
        setLoading(true);
        const [catData, prodData] = await Promise.all([
          api.getCategoryBySlug(slug),
          api.getProducts({ category: slug, limit: 20 })
        ]);
        setCategory(catData);
        setProducts(prodData.products || []);
      } catch (err) {
        console.error('Error loading category data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCategoryData();
  }, [slug]);

  const categoryName = category?.name || slug?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const categoryImage = category?.image_url || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80';

  return (
    <div className="pb-24 space-y-12">
      
      {/* Category Hero Banner */}
      <div className="relative pt-32 pb-20 bg-charcoal-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={categoryImage}
            alt={categoryName}
            className="w-full h-full object-cover filter brightness-[0.4] scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-xs text-ivory-300 font-medium">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="hover:text-gold-400">Furniture</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gold-300 font-bold">{categoryName}</span>
          </nav>

          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-400">
              Curated Collection
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mt-1">
              {categoryName}
            </h1>
            <p className="text-sm sm:text-base text-ivory-200 mt-3 font-light leading-relaxed">
              {category?.description || `Explore our bespoke ${categoryName.toLowerCase()} furniture designs, engineered with seasoned hardwoods and precision fittings.`}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-beige-200">
          <div>
            <h2 className="text-xl font-serif font-bold text-charcoal-900">
              {categoryName} Catalog
            </h2>
            <p className="text-xs text-charcoal-500">
              Select multiple designs to submit an enquiry or order directly on WhatsApp.
            </p>
          </div>

          <button
            onClick={() => openWhatsApp(buildCustomDesignMessage())}
            className="btn-whatsapp text-xs py-2.5 px-4 rounded-md flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Custom Dimension Enquiry</span>
          </button>
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          showBatchSelect={true}
          columns={4}
        />
      </div>

    </div>
  );
};

export default Category;
