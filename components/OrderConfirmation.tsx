
import React from 'react';
import type { Order } from '../types';
import { useAppContext } from '../hooks/useAppContext';

interface OrderConfirmationProps {
    order: Order;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ order }) => {
    const { dispatch } = useAppContext();

    if (!order) {
        return (
            <div className="text-center p-12 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold mb-4 text-red-600">Order Not Found</h2>
                <p className="text-slate-600 mb-6">We couldn't find the details of your last order.</p>
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'store' })}
                    className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Back to Store
                </button>
            </div>
        );
    }
    
    return (
        <div className="max-w-2xl mx-auto text-center p-8 md:p-12 bg-white rounded-lg shadow-xl">
            <svg className="w-16 h-16 mx-auto text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-3xl font-bold mt-4">Thank you for your order!</h2>
            <p className="text-slate-600 mt-2">Your order has been placed successfully. A confirmation email has been sent to {order.customer.email}.</p>
            
            <div className="mt-8 text-left bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                <p className="flex justify-between">
                    <span className="font-medium">Order Number:</span>
                    <span className="font-mono text-indigo-600">{order.id}</span>
                </p>
                <p className="flex justify-between mt-2">
                    <span className="font-medium">Order Total:</span>
                    <span className="font-bold">${order.total.toFixed(2)}</span>
                </p>
                <p className="mt-4 font-medium">Items Ordered:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-slate-700">
                    {order.items.map(item => (
                        <li key={item.id}>{item.name} (x{item.quantity})</li>
                    ))}
                </ul>
            </div>
             <div className="mt-6">
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'track' })}
                    className="bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-slate-800 transition-colors mr-4"
                >
                    Track Your Order
                </button>
                <button
                    onClick={() => dispatch({ type: 'SET_VIEW', payload: 'store' })}
                    className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default OrderConfirmation;
