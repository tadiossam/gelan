import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'admin' | 'read-only';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
}

interface AuthContextType {
    user: User | null;
    users: User[];
    login: (email: string) => boolean;
    logout: () => void;
    addUser: (name: string, email: string, role: Role) => void;
    deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock initial users
const INITIAL_USERS: User[] = [
    { id: '1', name: 'Tadios', email: 'tadios@gelan.com', role: 'admin' },
    { id: '2', name: 'Guest Observer', email: 'guest@gelan.com', role: 'read-only' },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null); // Start logged out
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);

    const login = (email: string): boolean => {
        const foundUser = users.find(u => u.email === email);
        if (foundUser) {
            setUser(foundUser);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    const addUser = (name: string, email: string, role: Role) => {
        const newUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            email,
            role,
        };
        setUsers([...users, newUser]);
    };

    const deleteUser = (id: string) => {
        setUsers(users.filter(u => u.id !== id));
    };

    return (
        <AuthContext.Provider value={{ user, users, login, logout, addUser, deleteUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
