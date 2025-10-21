
import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import type { Product } from '../types';

const AdminProductForm: React.FC = () => {
    const { dispatch } = useAppContext();
    const [product, setProduct] = useState<Omit<Product, 'id'>>({
        name: '',
        price: 0,
        description: '',
        imageUrl: '',
        stock: 0,
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: name === 'price' || name === 'stock' ? parseFloat(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: 'ADD_PRODUCT', payload: { ...product, imageUrl: product.imageUrl || `https://picsum.photos/seed/${Date.now()}/400/400` } });
        setProduct({ name: '', price: 0, description: '', imageUrl: '', stock: 0 });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">Add a New Product</h3>
            {submitted && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">Product added successfully!</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">Product Name</label>
                    <input type="text" name="name" id="name" value={product.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label htmlFor="price" className="block text-sm font-medium text-slate-700">Price</label>
                    <input type="number" name="price" id="price" value={product.price} onChange={handleChange} required step="0.01" min="0" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label htmlFor="stock" className="block text-sm font-medium text-slate-700">Stock Quantity</label>
                    <input type="number" name="stock" id="stock" value={product.stock} onChange={handleChange} required min="0" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                 <div>
                    <label htmlFor="imageUrl" className="block text-sm font-medium text-slate-700">Image URL (Optional)</label>
                    <input type="text" name="imageUrl" id="imageUrl" value={product.imageUrl} onChange={handleChange} placeholder="https://picsum.photos/seed/..." className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700">Description</label>
                    <textarea name="description" id="description" value={product.description} onChange={handleChange} required rows={4} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">Add Product</button>
            </form>
        </div>
    );
};

export default AdminProductForm;
