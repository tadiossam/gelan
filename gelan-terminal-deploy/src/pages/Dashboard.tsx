import React, { useEffect, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle, Clock, Radio } from 'lucide-react';
import { DevelonService, TelematicsData } from '../services/develon';

export default function Dashboard() {
    const [telematics, setTelematics] = useState<TelematicsData[]>([]);

    useEffect(() => {
        const loadData = async () => {
            const data = await DevelonService.getFleetStatus();
            setTelematics(data);
        };
        loadData();
        // Poll every 5 seconds
        const interval = setInterval(loadData, 5000);
        return () => clearInterval(interval);
    }, []);

    const stats = [
        { label: 'Total Equipment', value: '42', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Operational', value: '35', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'In Maintenance', value: '4', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
        { label: 'Critical Repair', value: '3', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
    ];

    const recentActivity = [
        { id: 1, type: 'maintenance', equipment: 'Dozer DZ-0264', desc: 'Routine oil change completed', time: '2 hours ago' },
        { id: 2, type: 'repair', equipment: 'Excavator EX-0102', desc: 'Hydraulic leak reported', time: '4 hours ago' },
        { id: 3, type: 'inspection', equipment: 'Wheel Loader WL-0056', desc: 'Daily inspection passed', time: '5 hours ago' },
        { id: 4, type: 'maintenance', equipment: 'Grader GR-0089', desc: 'Scheduled service started', time: '1 day ago' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">Dashboard Overview</h2>
                    <p className="text-gray-500">Real-time status of fleet operations</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                    <Radio size={14} className="animate-pulse" />
                    <span className="font-medium">Develon Link Active</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="card p-6 flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Live Telematics Widget */}
            <div className="card p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Activity size={20} className="text-primary" />
                    Live Telematics Feed
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {telematics.map((unit) => (
                        <div key={unit.equipmentId} className="border border-border rounded-lg p-4">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-bold">{unit.equipmentId}</span>
                                <span className={`w-2 h-2 rounded-full ${unit.status === 'active' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Engine Hours:</span>
                                    <span className="font-mono">{unit.engineHours.toLocaleString()} h</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fuel Level:</span>
                                    <span className="font-mono">{Math.round(unit.fuelLevel)}%</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>GPS:</span>
                                    <span className="font-mono text-xs">{unit.latitude.toFixed(4)}, {unit.longitude.toFixed(4)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {telematics.length === 0 && (
                        <div className="col-span-3 text-center py-8 text-gray-400">
                            Connecting to Develon Satellite Network...
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 card p-6">
                    <h3 className="font-bold text-lg mb-4">Maintenance Trends</h3>
                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                        {[65, 45, 75, 55, 85, 60, 70, 50, 80, 65, 75, 90].map((h, i) => (
                            <div key={i} className="w-full bg-blue-100 rounded-t-sm relative group">
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm transition-all duration-500 group-hover:bg-primary-hover"
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                        <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                </div>

                <div className="card p-6">
                    <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
                    <div className="space-y-6">
                        {recentActivity.map((item) => (
                            <div key={item.id} className="flex gap-3">
                                <div className="mt-1">
                                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{item.equipment}</p>
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                    <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 btn btn-outline text-sm">View All Activity</button>
                </div>
            </div>
        </div>
    );
}
