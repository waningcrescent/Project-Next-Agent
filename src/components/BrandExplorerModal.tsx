import React, { useState } from 'react';
import { X, Search, Globe, Tag, Sparkles, Building, Check } from 'lucide-react';
import { UNILEVER_BRANDS, UNILEVER_CATEGORIES } from '../data/unileverBrands';
import { ProductCategory } from '../types';

interface BrandExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandExplorerModal: React.FC<BrandExplorerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const filteredBrands = UNILEVER_BRANDS.filter(brand => {
    const matchesCat = selectedCategory === 'All' || brand.category === selectedCategory;
    const matchesSearch = 
      brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.geographicFootprint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.primaryMarkets.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center border border-indigo-200">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-800 tracking-tight">
                Unilever Brand-Country Reference Ecosystem
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Official major brand directory for Project NEXT signal routing across 6 business divisions
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="p-4 bg-white border-b border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 text-xs rounded-full font-semibold transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Divisions ({UNILEVER_BRANDS.length})
            </button>
            {UNILEVER_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs rounded-full font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search brand, country, tagline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
            />
          </div>
        </div>

        {/* Brand Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50/50">
          {filteredBrands.map(brand => (
            <div 
              key={brand.id} 
              className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-300 transition-all hover:shadow-md shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {brand.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-1.5">
                      {brand.name}
                    </h3>
                  </div>
                </div>

                {/* Sub-categories */}
                <div className="flex flex-wrap gap-1 mb-2.5">
                  {brand.subCategories.map(sub => (
                    <span key={sub} className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 font-medium">
                      {sub}
                    </span>
                  ))}
                </div>

                {/* Tagline */}
                <div className="flex items-start space-x-1.5 mb-2.5 text-xs text-amber-800 italic bg-amber-50/60 p-2 rounded border border-amber-100">
                  <Tag className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-600" />
                  <span>"{brand.tagline}"</span>
                </div>

                {/* Geographic Footprint */}
                <div className="flex items-start space-x-1.5 text-xs text-slate-700 mb-2">
                  <Globe className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-indigo-600" />
                  <div>
                    <strong className="text-slate-500 text-[10px] uppercase block font-bold">Geographic Footprint:</strong>
                    <p className="text-[11px] text-slate-700 leading-relaxed">{brand.geographicFootprint}</p>
                  </div>
                </div>
              </div>

              {/* Primary Key Markets */}
              <div className="pt-2.5 border-t border-slate-100 mt-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">
                  Primary Anchor Markets:
                </span>
                <div className="flex flex-wrap gap-1">
                  {brand.primaryMarkets.map(m => (
                    <span key={m} className="text-[10px] bg-slate-50 text-slate-700 font-medium px-1.5 py-0.5 rounded border border-slate-200">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}

          {filteredBrands.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400 font-medium">
              No brands matching your search criteria.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filteredBrands.length} of {UNILEVER_BRANDS.length} official reference brands</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer border border-slate-200"
          >
            Close Reference Map
          </button>
        </div>

      </div>
    </div>
  );
};
