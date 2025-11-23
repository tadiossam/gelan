import React from 'react';
import { Clock, AlertCircle, CheckCircle2, MoreVertical } from 'lucide-react';

interface MaintenanceCardProps {
    id: string;
    equipmentName: string;
    model: string;
    status: 'operational' | 'maintenance' | 'repair';
    lastMaintenance: string;
    nextDue: string;
    image: string;
}

export default function MaintenanceCard({
    id,
    equipmentName,
    model,
    status,
    lastMaintenance,
    nextDue,
    image
}: MaintenanceCardProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'operational': return 'badge-success';
            case 'maintenance': return 'badge-warning';
            case 'repair': return 'badge-danger';
            default: return 'badge-neutral';
        }
    };

    return (
        <div className="card group">
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={equipmentName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                    <span className={`badge ${getStatusColor(status)} shadow-sm`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                </div>
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-semibold text-lg">{equipmentName}</h3>
                        <p className="text-sm text-gray-500">{model} • {id}</p>
                    </div>
                    <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                        <MoreVertical size={18} />
                    </button>
                </div>

                <div className="space-y-2 mt-4">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                            <CheckCircle2 size={16} />
                            <span>Last Service</span>
                        </div>
                        <span className="font-medium">{lastMaintenance}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                            <Clock size={16} />
                            <span>Next Due</span>
                        </div>
                        <span className="font-medium">{nextDue}</span>
                    </div>
                </div>

                <button className="w-full mt-4 btn btn-outline text-sm">
                    View Details
                </button>
            </div>
        </div>
    );
}
