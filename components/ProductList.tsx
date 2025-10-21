
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import ProductCard from './ProductCard';

const ProductList: React.FC = () => {
  const { state } = useAppContext();

  return (
    <div>
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Our Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {state.products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </div>
  );
};

export default ProductList;
