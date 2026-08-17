import React from 'react';
import { usePorduct } from '../ContextApi/productApi/ProductProvider';

export const ProductDetailsCard = ({  onBack, onEdit}) => {
    const {detailedProduct , onDelete} =   usePorduct()
    console.log(detailedProduct);
    
  return (
    <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      
      {/* Back Button Bar */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <button
          onClick={onBack}
          className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Product Catalog
        </button>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Product Media Display */}
        <div className="bg-slate-100 rounded-xl overflow-hidden aspect-square border border-slate-200">
          <img
            src={detailedProduct.thumbnail || detailedProduct.image || 'https://via.placeholder.com/400'}
            alt={detailedProduct.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Information Panel */}
        <div className="space-y-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-1">
              {detailedProduct.category || 'Uncategorized'}
            </span>
            <h1 className="text-2xl font-bold text-slate-900">{detailedProduct.title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-extrabold text-slate-900">${detailedProduct.price}</span>
            {detailedProduct.rating && (
              <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-md text-xs font-bold flex items-center gap-1">
                ★ {detailedProduct.rating}
              </span>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
            {detailedProduct.description || 'No detailed description available.'}
          </p>

          {/* Details Action Suite */}
          <div className="pt-6 flex items-center gap-3">
            <button
              onClick={() => onEdit(detailedProduct.id)}
              className="flex-1 py-2.5 px-4 rounded-xl font-medium text-sm bg-amber-500 hover:bg-amber-600 text-white transition-colors flex items-center justify-center gap-2"
            >
              Edit Item
            </button>
            <button
              onClick={() => onDelete(detailedProduct.id)}
              className="py-2.5 px-4 rounded-xl font-medium text-sm border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};