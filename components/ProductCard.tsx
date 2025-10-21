
import React from 'react';
import type { Product } from '../types';
import { useAppContext } from '../hooks/useAppContext';
import { PlusCircleIcon } from './Icons';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { dispatch } = useAppContext();
    
    const handleAddToCart = () => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    };

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col">
            <img src={product.imageUrl} alt={product.name} className="w-full h-56 object-cover" />
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{product.name}</h3>
                <p className="text-slate-600 flex-grow mb-4">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                    <p className="text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</p>
                    {product.stock > 0 ? (
                        <button
                            onClick={handleAddToCart}
                            className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-colors transform hover:scale-105"
                        >
                            <PlusCircleIcon className="w-5 h-5" />
                            Add to Cart
                        </button>
                    ) : (
                         <span className="bg-slate-200 text-slate-500 font-semibold py-2 px-4 rounded-lg cursor-not-allowed">
                            Out of Stock
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
