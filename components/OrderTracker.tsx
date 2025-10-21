
import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import type { Order } from '../types';

const OrderStatusPill: React.FC<{ status: Order['status'] }> = ({ status }) => {
    const statusClasses = {
        Pending: 'bg-yellow-100 text-yellow-800',
        Shipped: 'bg-blue-100 text-blue-800',
        Delivered: 'bg-green-100 text-green-800',
        Cancelled: 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusClasses[status]}`}>
            {status}
        </span>
    );
};

const OrderTracker: React.FC = () => {
    const { state } = useAppContext();
    const [orderId, setOrderId] = useState('');
    const [foundOrder, setFoundOrder] = useState<Order | null>(null);
    const [error, setError] = useState('');

    const handleTrackOrder = (e: React.FormEvent) => {
        e.preventDefault();
        const order = state.orders.find(o => o.id === orderId.trim());
        if (order) {
            setFoundOrder(order);
            setError('');
        } else {
            setFoundOrder(null);
            setError('Order not found. Please check the ID and try again.');
        }
    };
    
    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Track Your Order</h2>
            <div className="bg-white rounded-lg shadow-md p-8">
                <form onSubmit={handleTrackOrder} className="flex gap-4">
                    <input
                        type="text"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="Enter your Order ID (e.g., ORD-123456789)"
                        className="flex-grow p-3 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button type="submit" className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
                        Track
                    </button>
                </form>

                {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                
                {foundOrder && (
                    <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-200 animate-fade-in">
                        <h3 className="text-xl font-semibold mb-4">Order Details</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="font-medium text-slate-600">Order ID:</span>
                                <span className="font-mono">{foundOrder.id}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="font-medium text-slate-600">Order Date:</span>
                                <span>{new Date(foundOrder.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-slate-600">Status:</span>
                                <OrderStatusPill status={foundOrder.status} />
                            </div>
                            <div className="pt-4 border-t">
                                <p className="font-medium text-slate-600">Items:</p>
                                <ul className="list-disc list-inside mt-2 ml-4 text-slate-700">
                                    {foundOrder.items.map(item => <li key={item.id}>{item.name} x {item.quantity}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderTracker;
