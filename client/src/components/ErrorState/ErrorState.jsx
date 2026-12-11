/**
 * Jay Furniture — Error & Empty State Display
 */
import React from 'react';
import { AlertTriangle, RefreshCw, PackageX, Home, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ErrorState = ({
  title = "We're unable to load furniture right now.",
  message = "Please check your network connection or try refreshing the page.",
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl border border-beige-200 shadow-sm max-w-lg mx-auto my-12">
      <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center mb-5 text-gold-600">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-serif text-charcoal-900 mb-2 font-medium">{title}</h3>
      <p className="text-charcoal-500 text-sm mb-6 leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export const EmptyState = ({
  title = "No furniture found matching your filters.",
  message = "Try clearing some of your search filters or explore our featured collections.",
  actionText = "Reset All Filters",
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white/60 backdrop-blur-sm rounded-xl border border-beige-200/80 shadow-sm max-w-lg mx-auto my-12">
      <div className="w-16 h-16 rounded-full bg-ivory-200 flex items-center justify-center mb-5 text-charcoal-600">
        <PackageX className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-serif text-charcoal-900 mb-2 font-medium">{title}</h3>
      <p className="text-charcoal-500 text-sm mb-6 leading-relaxed">{message}</p>
      {onAction ? (
        <button
          onClick={onAction}
          className="btn-primary"
        >
          {actionText}
        </button>
      ) : (
        <Link to="/products" className="btn-primary flex items-center gap-2">
          <ShoppingBag className="w-4 h-4" />
          <span>Explore All Furniture</span>
        </Link>
      )}
    </div>
  );
};

export default { ErrorState, EmptyState };
