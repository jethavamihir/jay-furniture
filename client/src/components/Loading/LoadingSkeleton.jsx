/**
 * Jay Furniture — Skeleton Loaders for Fluid UI
 */
import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg border border-beige-200 overflow-hidden animate-pulse">
      <div className="w-full aspect-[4/3] bg-beige-200/70" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-3 w-20 bg-beige-200 rounded" />
          <div className="h-3 w-12 bg-beige-200 rounded" />
        </div>
        <div className="h-5 w-3/4 bg-beige-300 rounded" />
        <div className="h-3 w-full bg-beige-200 rounded" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-6 w-28 bg-beige-300 rounded" />
          <div className="h-8 w-24 bg-beige-200 rounded" />
        </div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const CategoryCardSkeleton = () => {
  return (
    <div className="relative aspect-[3/4] rounded-lg bg-beige-200 animate-pulse overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 to-transparent" />
      <div className="absolute bottom-6 left-6 right-6 space-y-2">
        <div className="h-6 w-3/4 bg-beige-300 rounded" />
        <div className="h-4 w-1/2 bg-beige-300/70 rounded" />
      </div>
    </div>
  );
};

export default {
  ProductCardSkeleton,
  ProductGridSkeleton,
  CategoryCardSkeleton,
};
