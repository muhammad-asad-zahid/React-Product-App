import React, { useContext } from 'react';
import { SearchBar } from '../components/SearchBar';
import { ProductGrid } from '../components/ProductGrid';
import { ProductCard } from '../components/ProductCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { Navbar } from '../components/Navbar';
import { usePorduct } from '../ContextApi/productApi/ProductProvider';




export const ProductListPage = ({ 
 
  onEdit
   
}) => {
      const { products , isLoading, onViewDetails , onDelete} = usePorduct()
      
  return ( 
    <>
      <Navbar/>

   
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* 1. Dynamic Search Bar Component */}
      {/* <SearchBar 
        searchTerm={searchTerm} 
        onSearchChange={onSearchChange} 
        resultCount={products.length} 
      /> */}

      {/* 2. Loading State Handling */}
      {isLoading ? (
        <ProductGrid>
          {[...Array(8)].map((_, index) => (
            <LoadingSkeleton key={index} />
          ))}
        </ProductGrid>
      ) : products.length === 0 ? (
        
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500 font-medium">No products found matching your search.</p>
        </div>

      ) : (

        /* 3. Responsive Grid Component rendering individual Cards */
        <ProductGrid>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ProductGrid>

      )}
    </main>
     </>
  );
};