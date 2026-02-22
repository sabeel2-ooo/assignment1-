import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { email, role: 'customer' | 'manager' }

    const login = (email, password) => {
        console.log('Login triggered:', email);
        // Simple mock logic
        if (email.includes('manager')) {
            setUser({ email, role: 'manager', name: 'Mr. Manager' });
        } else {
            setUser({ email, role: 'customer', name: 'John Doe' });
        }
    };

    const register = (email, password, role) => {
        console.log('Register triggered:', email, role);
        setUser({ email, role, name: 'New User' });
    };

    const logout = () => {
        console.log('Logout triggered');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
