/**
 * Jay Furniture — Luxury Product Image Gallery Component
 */
import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

export const ProductGallery = ({ images = [], productName = 'Furniture' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const imageList = images && images.length > 0
    ? images
    : [{ image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80', alt_text: productName }];

  const currentImage = imageList[activeIndex] || imageList[0];

  return (
    <div className="space-y-4">
      
      {/* Main Image Container */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-ivory-100 border border-beige-200 shadow-md group">
        <img
          src={currentImage.image_url}
          alt={currentImage.alt_text || productName}
          className="w-full h-full object-cover object-center transition-all duration-500"
          loading="eager"
        />

        {/* Lightbox Trigger Button */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-charcoal-900/70 hover:bg-charcoal-900 text-white backdrop-blur-md transition-all shadow-md"
          title="View full-screen gallery"
          aria-label="View Fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Thumbnails Row */}
      {imageList.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {imageList.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                activeIndex === index
                  ? 'border-gold-500 ring-2 ring-gold-400/30'
                  : 'border-beige-200 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img.image_url}
                alt={img.alt_text || `${productName} thumbnail ${index + 1}`}
                className="w-full h-full object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center">
            <img
              src={currentImage.image_url}
              alt={productName}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="text-ivory-200 text-sm mt-4 font-light">
              {productName} — Image {activeIndex + 1} of {imageList.length}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductGallery;
