import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import MaintenanceHistory from './pages/MaintenanceHistory';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/SpareParts';
import Settings from './pages/Settings';
import Users from './pages/Users';
import Login from './pages/Login';
import WorkOrders from './pages/WorkOrders';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }>
                        <Route index element={<Dashboard />} />
                        <Route path="work-orders" element={<WorkOrders />} />
                        <Route path="maintenance" element={<MaintenanceHistory />} />
                        <Route path="inventory" element={<Inventory />} />
                        <Route path="settings" element={<Settings />} />
                        <Route path="users" element={<Users />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
