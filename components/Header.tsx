
import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { ShoppingCartIcon, UserCircleIcon, TruckIcon, CogIcon } from './Icons';

const Header: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const [isAdmin, setIsAdmin] = useState(false);

    const cartItemCount = state.cart.reduce((count, item) => count + item.quantity, 0);

    const handleViewChange = (view: 'store' | 'admin') => {
        setIsAdmin(view === 'admin');
        dispatch({ type: 'SET_VIEW', payload: view });
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                <div 
                    className="flex items-center gap-2 cursor-pointer" 
                    onClick={() => handleViewChange('store')}
                >
                    <svg className="h-8 w-8 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="7" y1="7" x2="7.01" y2="7"></line>
                        <line x1="11" y1="7" x2="11.01" y2="7"></line>
                        <line x1="15" y1="7" x2="15.01" y2="7"></line>
                        <line x1="7" y1="11" x2="7.01" y2="11"></line>
                        <line x1="11" y1="11" x2="11.01" y2="11"></line>
                        <line x1="15" y1="11" x2="15.01" y2="11"></line>
                        <line x1="7" y1="15" x2="15" y2="15"></line>
                    </svg>
                    <h1 className="text-2xl font-bold text-slate-800">Calc-U-Later</h1>
                </div>

                <div className="flex items-center space-x-4 md:space-x-6">
                    <button 
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: 'track' })}
                        className="flex items-center space-x-2 text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        <TruckIcon className="w-6 h-6" />
                        <span className="hidden md:inline">Track Order</span>
                    </button>
                    <button
                        onClick={() => dispatch({ type: 'SET_VIEW', payload: 'cart' })}
                        className="relative flex items-center space-x-2 text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        <ShoppingCartIcon className="w-6 h-6" />
                        <span className="hidden md:inline">Cart</span>
                        {cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                    <div className="flex items-center p-1 bg-slate-200 rounded-full">
                        <button
                            onClick={() => handleViewChange('store')}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${!isAdmin ? 'bg-white text-indigo-600 shadow' : 'text-slate-600'}`}
                        >
                            <UserCircleIcon className="w-5 h-5 inline-block md:hidden" />
                            <span className="hidden md:inline">Customer</span>
                        </button>
                        <button
                            onClick={() => handleViewChange('admin')}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${isAdmin ? 'bg-white text-indigo-600 shadow' : 'text-slate-600'}`}
                        >
                           <CogIcon className="w-5 h-5 inline-block md:hidden" />
                            <span className="hidden md:inline">Admin</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
