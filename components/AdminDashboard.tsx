
import React, { useState } from 'react';
import AdminOrderList from './AdminOrderList';
import AdminProductForm from './AdminProductForm';

type AdminTab = 'orders' | 'products';

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<AdminTab>('orders');

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">Admin Dashboard</h2>
            <div className="flex border-b border-slate-200 mb-6">
                <button 
                    onClick={() => setActiveTab('orders')}
                    className={`py-3 px-6 font-medium text-lg transition-colors ${activeTab === 'orders' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Manage Orders
                </button>
                <button 
                    onClick={() => setActiveTab('products')}
                    className={`py-3 px-6 font-medium text-lg transition-colors ${activeTab === 'products' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Add New Product
                </button>
            </div>

            <div>
                {activeTab === 'orders' ? <AdminOrderList /> : <AdminProductForm />}
            </div>
        </div>
    );
};

export default AdminDashboard;
