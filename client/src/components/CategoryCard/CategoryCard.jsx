/**
 * Jay Furniture — Modern Minimalist Category Card (Matching Reference Aesthetics)
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative flex flex-col rounded-3xl overflow-hidden bg-white border border-sand-200/80 p-4 shadow-soft-card hover:shadow-luxury-hover hover:border-charcoal-900/30 transition-all duration-300"
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-sand-100 mb-4">
        <img
          src={category.image_url}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
          loading="lazy"
        />
        
        {/* Floating Arrow Action */}
        <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-charcoal-950 flex items-center justify-center shadow-md group-hover:bg-charcoal-900 group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Title & Description */}
      <div className="space-y-1 px-1">
        <h3 className="font-bold text-base text-charcoal-900 group-hover:text-gold-600 transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-charcoal-500 line-clamp-2 leading-relaxed font-light">
          {category.description}
        </p>
      </div>
    </Link>
  );
};

export default CategoryCard;
