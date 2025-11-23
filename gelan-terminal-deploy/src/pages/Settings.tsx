import React, { useState } from 'react';
import { Save, CheckCircle, AlertCircle, Link as LinkIcon } from 'lucide-react';
import { DevelonService } from '../services/develon';

export default function Settings() {
    const [username, setUsername] = useState('');
    const [apiKey, setApiKey] = useState('');
    const [isConnecting, setIsConnecting] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState('');

    const handleConnect = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsConnecting(true);
        setError('');

        try {
            const success = await DevelonService.connect(username, apiKey);
            if (success) {
                setIsConnected(true);
            } else {
                setError('Invalid credentials. Please check your Develon account details.');
            }
        } catch (err) {
            setError('Connection failed. Please try again.');
        } finally {
            setIsConnecting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold">Settings</h2>
                <p className="text-gray-500">Manage application integrations and preferences</p>
            </div>

            <div className="card p-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                        <LinkIcon size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">Develon Fleet Integration</h3>
                        <p className="text-sm text-gray-500">Connect your My Develon account to sync telematics data</p>
                    </div>
                </div>

                {isConnected ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 text-green-700">
                        <CheckCircle size={20} />
                        <div>
                            <p className="font-medium">Successfully Connected</p>
                            <p className="text-sm opacity-90">Syncing data for 3 active units</p>
                        </div>
                        <button
                            onClick={() => setIsConnected(false)}
                            className="ml-auto text-sm font-medium hover:underline"
                        >
                            Disconnect
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleConnect} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Develon Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
                                placeholder="e.g. Tadios"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                API Key / Password
                            </label>
                            <input
                                type="password"
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
                                placeholder="Enter your API key or password"
                                required
                            />
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-danger text-sm">
                                <AlertCircle size={16} />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isConnecting}
                                className="btn btn-primary w-full sm:w-auto min-w-[120px]"
                            >
                                {isConnecting ? 'Connecting...' : 'Connect Account'}
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <div className="card p-6 opacity-60 pointer-events-none">
                <h3 className="text-lg font-bold mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">Maintenance Alerts</p>
                            <p className="text-sm text-gray-500">Receive emails when maintenance is due</p>
                        </div>
                        <div className="w-10 h-6 bg-primary rounded-full relative">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">Low Stock Warnings</p>
                            <p className="text-sm text-gray-500">Notify when parts inventory is low</p>
                        </div>
                        <div className="w-10 h-6 bg-gray-200 rounded-full relative">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
