import React, { useEffect, useState } from 'react';
import { Plus, Filter, Clock, CheckCircle, AlertTriangle, DollarSign } from 'lucide-react';
import { WorkOrder, WorkOrderService, WorkOrderStatus } from '../services/workOrders';

export default function WorkOrders() {
    const [orders, setOrders] = useState<WorkOrder[]>([]);
    const [filter, setFilter] = useState<WorkOrderStatus | 'all'>('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setIsLoading(true);
        const data = await WorkOrderService.getAll();
        setOrders(data);
        setIsLoading(false);
    };

    const getStatusColor = (status: WorkOrderStatus) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'in-progress': return 'bg-blue-100 text-blue-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'cancelled': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'critical': return 'text-red-600 font-bold';
            case 'high': return 'text-orange-600 font-semibold';
            case 'medium': return 'text-blue-600';
            default: return 'text-gray-600';
        }
    };

    const calculateTotalCost = (order: WorkOrder) => {
        return order.costs.reduce((sum, cost) => sum + cost.amount, 0);
    };

    const filteredOrders = filter === 'all'
        ? orders
        : orders.filter(o => o.status === filter);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">Work Orders</h2>
                    <p className="text-gray-500">Manage maintenance tasks and costs</p>
                </div>
                <button className="btn btn-primary flex items-center gap-2">
                    <Plus size={18} />
                    New Work Order
                </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
                {['all', 'pending', 'in-progress', 'completed'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${filter === f
                                ? 'bg-primary text-white'
                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            <div className="grid gap-4">
                {isLoading ? (
                    <div className="text-center py-12 text-gray-500">Loading work orders...</div>
                ) : filteredOrders.map((order) => (
                    <div key={order.id} className="card p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="font-mono text-sm text-gray-500">{order.id}</span>
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                        {order.status.replace('-', ' ').toUpperCase()}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{order.title}</h3>
                                <p className="text-sm text-gray-600 mt-1">
                                    Equipment: <span className="font-semibold">{order.equipmentId}</span>
                                </p>
                            </div>
                            <div className="text-right">
                                <div className={`text-sm ${getPriorityColor(order.priority)} uppercase tracking-wider`}>
                                    {order.priority} Priority
                                </div>
                                <div className="text-sm text-gray-500 mt-1">
                                    Due: {order.dueDate ? new Date(order.dueDate).toLocaleDateString() : 'No due date'}
                                </div>
                            </div>
                        </div>

                        <p className="text-gray-600 mb-4 text-sm">{order.description}</p>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex gap-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Clock size={16} />
                                    <span>Created {new Date(order.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <CheckCircle size={16} />
                                    <span>Assigned to: {order.assignedTo || 'Unassigned'}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 font-semibold text-gray-900">
                                <DollarSign size={16} className="text-green-600" />
                                <span>${calculateTotalCost(order).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
