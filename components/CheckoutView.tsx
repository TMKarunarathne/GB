
import React, { useState } from 'react';
import type { CustomerDetails } from '../types';
import { useAppContext } from '../hooks/useAppContext';

const CheckoutView: React.FC = () => {
    const { dispatch } = useAppContext();
    const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
        name: '',
        email: '',
        address: '',
    });
    
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setCustomerDetails({ ...customerDetails, [e.target.name]: e.target.value });
    };
    
    const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: 'PLACE_ORDER', payload: { customer: customerDetails } });
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Checkout</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
                <div>
                    <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                            <input type="text" id="name" name="name" value={customerDetails.name} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                            <input type="email" id="email" name="email" value={customerDetails.email} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-slate-700">Shipping Address</label>
                            <textarea id="address" name="address" value={customerDetails.address} onChange={handleInputChange} required rows={3} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4">Payment Details (Simulated)</h3>
                    <div className="space-y-4">
                         <div>
                            <label htmlFor="number" className="block text-sm font-medium text-slate-700">Card Number</label>
                            <input type="text" id="number" name="number" placeholder="xxxx xxxx xxxx xxxx" value={cardDetails.number} onChange={handleCardInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label htmlFor="expiry" className="block text-sm font-medium text-slate-700">Expiry (MM/YY)</label>
                                <input type="text" id="expiry" name="expiry" placeholder="MM/YY" value={cardDetails.expiry} onChange={handleCardInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                            </div>
                             <div>
                                <label htmlFor="cvc" className="block text-sm font-medium text-slate-700">CVC</label>
                                <input type="text" id="cvc" name="cvc" placeholder="123" value={cardDetails.cvc} onChange={handleCardInputChange} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
                    Place Order
                </button>
            </form>
        </div>
    );
};

export default CheckoutView;
