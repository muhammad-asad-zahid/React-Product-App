import React from 'react';
import { usePorduct } from '../ContextApi/productApi/ProductProvider';


export const ProductForm = () => {
  const {onCancel , isEditMode , initialData , onSubmit} = usePorduct()
  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          {isEditMode ? 'Edit Product Details' : 'Add New Product'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {isEditMode ? 'Update the details for this item in your dynamic catalog.' : 'Fill out the form below to register a new product item.'}
        </p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(e); }} className="space-y-5">
        
        {/* Title Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
            Product Title *
          </label>
          <input
            type="text"
            name='title'
            defaultValue={initialData.title || ''}
            required
            placeholder="e.g. Wireless Noise-Canceling Headphones"
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Price & Category Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
              Price ($) *
            </label>
            <input
              name='price'
              type="number"
              step="0.01"
              defaultValue={initialData.price || ''}
              required
              placeholder="99.99"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
              Category
            </label>
            <input
              type="text"
              name='category'
              defaultValue={initialData.category || ''}
              placeholder="e.g. Electronics"
              className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Image URL Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
            Image URL
          </label>
          <input
          name='thumbnail'
            type="url"
            defaultValue={initialData.thumbnail || ''}
            placeholder="https://images.unsplash.com/photo-..."
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Description Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">
            Description
          </label>
          <textarea
          name='description'
            rows="4"
            defaultValue={initialData.description || ''}
            placeholder="Provide a detailed product summary..."
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ></textarea>
        </div>

        {/* Actions */}
        <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 transition-colors"
          >
            {isEditMode ? 'Update Product' : 'Save Product'}
          </button>
        </div>

      </form>
    </div>
  );
};