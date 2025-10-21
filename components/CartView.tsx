
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import type { CartItem } from '../types';
import { TrashIcon } from './Icons';

const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => {
    const { dispatch } = useAppContext();
    
    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const quantity = parseInt(e.target.value, 10);
        if (!isNaN(quantity)) {
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity } });
        }
    };

    const handleRemove = () => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: { id: item.id } });
    };

    return (
        <div className="flex items-center py-4 border-b border-slate-200">
            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
            <div className="flex-grow ml-4">
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-slate-500">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-4">
                <input
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    onChange={handleQuantityChange}
                    className="w-16 p-2 border rounded-md text-center"
                />
                <p className="w-24 text-right font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={handleRemove} className="text-slate-400 hover:text-red-500 transition-colors">
                    <TrashIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

const CartView: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    if (state.cart.length === 0) {
        return (
            <div className="text-center p-12 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
                <p className="text-slate-600 mb-6">Looks like you haven't added any calculators yet.</p>
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'store' })}
                    className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Your Shopping Cart</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
                <div>
                    {state.cart.map(item => <CartItemRow key={item.id} item={item} />)}
                </div>
                <div className="mt-6 flex justify-end">
                    <div className="w-full max-w-sm space-y-2">
                        <div className="flex justify-between">
                            <span className="text-slate-600">Subtotal</span>
                            <span className="font-semibold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-600">Tax (8%)</span>
                            <span className="font-semibold">${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold pt-2 border-t mt-2">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'checkout' })}
                            className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors mt-4"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartView;
