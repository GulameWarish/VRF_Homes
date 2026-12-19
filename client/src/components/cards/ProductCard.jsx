import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { getProductImages } from '../../utils/productImages';

export default function ProductCard({ product, onOpenQuote }) {
  const imgs = getProductImages(product);
  const [view, setView] = useState(imgs.defaultView);
  const activeSrc = view === 'outdoor' ? imgs.outdoor : imgs.indoor;

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] hover:border-[#0865E8]/50 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Product Image with Indoor / Outdoor Switcher */}
      <div className="relative h-56 bg-[#F7F8FA] overflow-hidden flex items-center justify-center p-4 border-b border-[#E5E7EB]">
        <img
          src={activeSrc}
          alt={`${product.name} (${view === 'outdoor' ? 'Outdoor Unit' : 'Indoor Unit'})`}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-[#101B32] text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded">
          {product.category}
        </span>

        {/* Inner / Outer Toggle */}
        <div className="absolute top-3 right-3 inline-flex rounded-md bg-white border border-[#E5E7EB] p-0.5 shadow-xs">
          <button
            type="button"
            onClick={() => setView('indoor')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
              view === 'indoor'
                ? 'bg-[#0865E8] text-white'
                : 'text-[#5B6475] hover:text-[#101B32]'
            }`}
          >
            Inner
          </button>
          <button
            type="button"
            onClick={() => setView('outdoor')}
            className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
              view === 'outdoor'
                ? 'bg-[#0865E8] text-white'
                : 'text-[#5B6475] hover:text-[#101B32]'
            }`}
          >
            Outer
          </button>
        </div>

        {/* Efficiency Tag */}
        {product.efficiencyRating && (
          <span className="absolute bottom-3 left-3 bg-[#0865E8] text-white text-[10px] font-semibold px-2 py-0.5 rounded">
            {product.efficiencyRating}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-semibold text-[#101B32] group-hover:text-[#0865E8] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-[#5B6475] mt-1.5 line-clamp-2">
            {product.description}
          </p>

          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <ul className="mt-3 space-y-1">
              {product.keyFeatures.slice(0, 2).map((feat, i) => (
                <li key={i} className="text-[11px] text-[#475569] flex items-center">
                  <Check className="w-3 h-3 text-[#0865E8] mr-1.5 shrink-0" />
                  <span className="truncate">{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Card Actions */}
        <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="text-xs font-medium text-[#101B32] hover:text-[#0865E8] flex items-center"
          >
            <span>Specs &amp; Details</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => (onOpenQuote ? onOpenQuote(product) : null)}
            className="px-3 py-1.5 rounded-md bg-[#eff6ff] hover:bg-[#0865E8] text-[#0865E8] hover:text-white text-xs font-medium transition-colors"
          >
            Request Quote
          </button>
        </div>
      </div>
    </div>
  );
}
