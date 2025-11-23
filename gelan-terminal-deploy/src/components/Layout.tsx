import React from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Wrench, Package, Settings, LogOut, Bell, Search, Menu, Users, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: ClipboardList, label: 'Work Orders', path: '/work-orders' },
        { icon: Wrench, label: 'Maintenance History', path: '/maintenance' },
        { icon: Package, label: 'Spare Parts', path: '/inventory' },
    ];

    // Only show Settings and Users to Admins
    if (user?.role === 'admin') {
        navItems.push(
            { icon: Users, label: 'User Management', path: '/users' },
            { icon: Settings, label: 'Settings', path: '/settings' }
        );
    }

    const handleLogout = () => {
        logout();
        navigate('/'); // In a real app, this would go to login
    };

    const getPageTitle = () => {
        const current = navItems.find(item => item.path === location.pathname);
        return current ? current.label : 'Gelan Terminal';
    };

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <aside className="sidebar hidden md:flex flex-col h-full p-4">
                <div className="flex items-center gap-3 px-2 mb-8 mt-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                        GT
                    </div>
                    <div>
                        <h1 className="font-bold text-lg leading-tight">Gelan Terminal</h1>
                        <p className="text-xs text-gray-500">Maintenance System</p>
                    </div>
                </div>

                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto pt-4 border-t border-border">
                    <div className="px-4 py-2 mb-2">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Current User</p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-sm font-medium text-gray-700">{user?.name || 'Guest'}</span>
                        </div>
                        <span className="text-xs text-gray-500 capitalize">{user?.role || 'Visitor'}</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="sidebar-link w-full text-danger hover:bg-red-50 hover:text-danger"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
                            <Menu size={20} />
                        </button>
                        <h2 className="text-lg font-semibold">{getPageTitle()}</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary w-64"
                            />
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-full relative">
                            <Bell size={20} className="text-gray-500" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-border">
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                                {user?.name.charAt(0) || 'G'}
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-medium">{user?.name || 'Guest'}</p>
                                <p className="text-xs text-gray-500 capitalize">{user?.role || 'Visitor'}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
