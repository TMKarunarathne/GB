
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import type { Order } from '../types';
import { OrderStatus } from '../types';

const OrderStatusSelector: React.FC<{ order: Order }> = ({ order }) => {
    const { dispatch } = useAppContext();
    
    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch({
            type: 'UPDATE_ORDER_STATUS',
            payload: { orderId: order.id, status: e.target.value as OrderStatus }
        });
    };
    
    const statusColor = {
        [OrderStatus.Pending]: "bg-yellow-200 border-yellow-500",
        [OrderStatus.Shipped]: "bg-blue-200 border-blue-500",
        [OrderStatus.Delivered]: "bg-green-200 border-green-500",
        [OrderStatus.Cancelled]: "bg-red-200 border-red-500",
    };

    return (
        <select value={order.status} onChange={handleStatusChange} className={`p-1 rounded border-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${statusColor[order.status]}`}>
            {Object.values(OrderStatus).map(status => (
                <option key={status} value={status}>{status}</option>
            ))}
        </select>
    );
};


const AdminOrderList: React.FC = () => {
    const { state } = useAppContext();

    if (state.orders.length === 0) {
        return <div className="text-center p-8 bg-white rounded-lg shadow-md"><p className="text-slate-600">No orders have been placed yet.</p></div>
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
            <table className="w-full text-left">
                <thead className="border-b-2 border-slate-200">
                    <tr>
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Total</th>
                        <th className="p-3">Items</th>
                        <th className="p-3 text-center">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {state.orders.map(order => (
                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="p-3 font-mono text-indigo-600">{order.id}</td>
                            <td className="p-3">{new Date(order.date).toLocaleDateString()}</td>
                            <td className="p-3">
                                <div>{order.customer.name}</div>
                                <div className="text-sm text-slate-500">{order.customer.email}</div>
                            </td>
                            <td className="p-3 font-semibold">${order.total.toFixed(2)}</td>
                            <td className="p-3">
                                {order.items.map(item => (
                                    <div key={item.id} className="text-sm">{item.name} x {item.quantity}</div>
                                ))}
                            </td>
                            <td className="p-3 text-center">
                               <OrderStatusSelector order={order} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminOrderList;
