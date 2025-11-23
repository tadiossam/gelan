import React from 'react';
import { Search, Filter, AlertCircle } from 'lucide-react';

const PARTS_DATA = [
    { id: 'P-1001', name: 'Hydraulic Filter Element', category: 'Filters', stock: 45, minStock: 10, location: 'A-12', price: '$24.50' },
    { id: 'P-1002', name: 'Engine Oil 15W-40', category: 'Fluids', stock: 120, minStock: 50, location: 'B-05', price: '$18.00' },
    { id: 'P-1003', name: 'Track Shoe Assembly', category: 'Undercarriage', stock: 8, minStock: 12, location: 'C-01', price: '$450.00' },
    { id: 'P-1004', name: 'Air Filter Primary', category: 'Filters', stock: 15, minStock: 20, location: 'A-14', price: '$32.00' },
    { id: 'P-1005', name: 'Bucket Tooth D8', category: 'GET', stock: 64, minStock: 40, location: 'D-03', price: '$85.00' },
    { id: 'P-1006', name: 'O-Ring Kit Universal', category: 'Seals', stock: 25, minStock: 5, location: 'E-02', price: '$45.00' },
];

export default function Inventory() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Spare Parts Inventory</h2>
                    <p className="text-gray-500">Track stock levels and locations</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search parts..."
                            className="pl-10 pr-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary w-64"
                        />
                    </div>
                    <button className="btn btn-outline p-2">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-border">
                            <tr>
                                <th className="px-6 py-3">Part Number</th>
                                <th className="px-6 py-3">Description</th>
                                <th className="px-6 py-3">Category</th>
                                <th className="px-6 py-3">Stock Level</th>
                                <th className="px-6 py-3">Location</th>
                                <th className="px-6 py-3">Unit Price</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {PARTS_DATA.map((part) => (
                                <tr key={part.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">{part.id}</td>
                                    <td className="px-6 py-4">{part.name}</td>
                                    <td className="px-6 py-4 text-gray-500">{part.category}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span>{part.stock}</span>
                                            {part.stock < part.minStock && (
                                                <AlertCircle size={14} className="text-danger" />
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{part.location}</td>
                                    <td className="px-6 py-4">{part.price}</td>
                                    <td className="px-6 py-4">
                                        {part.stock < part.minStock ? (
                                            <span className="badge badge-danger">Low Stock</span>
                                        ) : (
                                            <span className="badge badge-success">In Stock</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-border flex justify-between items-center text-sm text-gray-500">
                    <span>Showing 1-6 of 142 items</span>
                    <div className="flex gap-2">
                        <button className="btn btn-outline py-1 px-3 disabled:opacity-50" disabled>Previous</button>
                        <button className="btn btn-outline py-1 px-3">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
