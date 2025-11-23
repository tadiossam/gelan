import React, { useState } from 'react';
import { useAuth, Role } from '../context/AuthContext';
import { UserPlus, Trash2, Shield, ShieldAlert } from 'lucide-react';

export default function Users() {
    const { users, addUser, deleteUser, user: currentUser } = useAuth();
    const [isAdding, setIsAdding] = useState(false);
    const [newName, setNewName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newRole, setNewRole] = useState<Role>('read-only');

    if (currentUser?.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-gray-500">
                <ShieldAlert size={48} className="mb-4 text-red-500" />
                <h2 className="text-xl font-bold text-gray-900">Access Denied</h2>
                <p>You do not have permission to view this page.</p>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newName && newEmail) {
            addUser(newName, newEmail, newRole);
            setNewName('');
            setNewEmail('');
            setNewRole('read-only');
            setIsAdding(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold">User Management</h2>
                    <p className="text-gray-500">Manage access and roles</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="btn btn-primary flex items-center gap-2"
                >
                    <UserPlus size={18} />
                    Add User
                </button>
            </div>

            {isAdding && (
                <div className="card p-6 bg-gray-50 border-primary/20">
                    <h3 className="font-bold mb-4">Add New User</h3>
                    <form onSubmit={handleSubmit} className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="input w-full"
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                                className="input w-full"
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                        <div className="w-48">
                            <label className="block text-sm font-medium mb-1">Role</label>
                            <select
                                value={newRole}
                                onChange={(e) => setNewRole(e.target.value as Role)}
                                className="input w-full"
                            >
                                <option value="read-only">Read Only</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Save</button>
                        <button
                            type="button"
                            onClick={() => setIsAdding(false)}
                            className="btn btn-outline"
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}

            <div className="card overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left p-4 font-medium text-gray-500">Name</th>
                            <th className="text-left p-4 font-medium text-gray-500">Email</th>
                            <th className="text-left p-4 font-medium text-gray-500">Role</th>
                            <th className="text-right p-4 font-medium text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                                <td className="p-4 font-medium">{u.name}</td>
                                <td className="p-4 text-gray-600">{u.email}</td>
                                <td className="p-4">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin'
                                            ? 'bg-purple-100 text-purple-800'
                                            : 'bg-blue-100 text-blue-800'
                                        }`}>
                                        <Shield size={12} />
                                        {u.role === 'admin' ? 'Admin' : 'Read Only'}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    {u.id !== currentUser?.id && (
                                        <button
                                            onClick={() => deleteUser(u.id)}
                                            className="text-red-400 hover:text-red-600 p-1"
                                            title="Delete User"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
