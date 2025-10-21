
import React from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import OrderConfirmation from './components/OrderConfirmation';
import AdminDashboard from './components/AdminDashboard';
import OrderTracker from './components/OrderTracker';
import { useAppContext } from './hooks/useAppContext';
import type { Order } from './types';

const AppContent: React.FC = () => {
    const { state, dispatch } = useAppContext();

    const renderView = () => {
        switch (state.currentView) {
            case 'store':
                return <ProductList />;
            case 'cart':
                return <CartView />;
            case 'checkout':
                return <CheckoutView />;
            case 'confirmation':
                return <OrderConfirmation order={state.lastOrder as Order} />;
            case 'admin':
                return <AdminDashboard />;
            case 'track':
                return <OrderTracker />;
            default:
                return <ProductList />;
        }
    };

    return (
        <div className="min-h-screen font-sans text-slate-800">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {renderView()}
            </main>
            <footer className="text-center py-4 text-slate-500 text-sm border-t border-slate-200 mt-8">
                <p>Calc-U-Later Store &copy; 2024</p>
                <p className="mt-1 text-xs text-slate-400">Disclaimer: This is a demo application for portfolio purposes. No real products, payments, or data storage.</p>
            </footer>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;
