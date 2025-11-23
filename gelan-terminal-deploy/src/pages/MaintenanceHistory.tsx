import React, { useState } from 'react';
import { Filter, Download, Plus } from 'lucide-react';
import MaintenanceCard from '../components/MaintenanceCard';

const MOCK_DATA = [
    {
        id: 'DZ-0264',
        equipmentName: 'Dozer D8R',
        model: 'Caterpillar D8R',
        status: 'operational' as const,
        lastMaintenance: '2023-10-15',
        nextDue: '2023-11-15',
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'EX-0102',
        equipmentName: 'Excavator 320D',
        model: 'Caterpillar 320D',
        status: 'maintenance' as const,
        lastMaintenance: '2023-09-20',
        nextDue: '2023-10-20',
        image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'WL-0056',
        equipmentName: 'Wheel Loader 950H',
        model: 'Caterpillar 950H',
        status: 'operational' as const,
        lastMaintenance: '2023-10-01',
        nextDue: '2023-11-01',
        image: 'https://images.unsplash.com/photo-1579623879944-88432e022204?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'GR-0089',
        equipmentName: 'Motor Grader 140K',
        model: 'Caterpillar 140K',
        status: 'repair' as const,
        lastMaintenance: '2023-08-15',
        nextDue: '2023-09-15',
        image: 'https://images.unsplash.com/photo-1519003300449-424ad0405076?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'DZ-0268',
        equipmentName: 'Dozer D8T',
        model: 'Caterpillar D8T',
        status: 'operational' as const,
        lastMaintenance: '2023-10-10',
        nextDue: '2023-11-10',
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'DT-0045',
        equipmentName: 'Dump Truck 773E',
        model: 'Caterpillar 773E',
        status: 'operational' as const,
        lastMaintenance: '2023-10-05',
        nextDue: '2023-11-05',
        image: 'https://images.unsplash.com/photo-1591736632427-464879f97d02?auto=format&fit=crop&q=80&w=800'
    }
];

export default function MaintenanceHistory() {
    const [filter, setFilter] = useState('all');

    const filteredData = filter === 'all'
        ? MOCK_DATA
        : MOCK_DATA.filter(item => item.status === filter);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Maintenance History</h2>
                    <p className="text-gray-500">Manage and track equipment maintenance schedules</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn btn-outline gap-2">
                        <Download size={18} />
                        Export
                    </button>
                    <button className="btn btn-primary gap-2">
                        <Plus size={18} />
                        New Record
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {['all', 'operational', 'maintenance', 'repair'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-colors ${filter === status
                                ? 'bg-primary text-white'
                                : 'bg-white border border-border text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((item) => (
                    <MaintenanceCard key={item.id} {...item} />
                ))}
            </div>
        </div>
    );
}
