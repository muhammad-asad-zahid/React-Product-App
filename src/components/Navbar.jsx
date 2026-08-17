import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar = ({ totalProducts = 0, currentPath = '/' }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
            P
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">StoreDesk</h1>
            <p className="text-xs text-slate-500 font-medium">Product Management</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <a
            href="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentPath === '/' 
                ? 'bg-indigo-50 text-indigo-600' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Products
            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-indigo-100 text-indigo-700 font-semibold">
              {totalProducts}
            </span>
          </a>

          <Link
            to='/add'
            className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 flex items-center gap-2 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </Link>
        </nav>

      </div>
    </header>
  );
};