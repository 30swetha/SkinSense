import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('skinsense_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('skinsense_users') || '[]');
        let existingUser = users.find(u => u.email === email);
        let isNew = false;

        if (!existingUser) {
            existingUser = { name: email.split('@')[0], email, password, id: uuidv4() };
            users.push(existingUser);
            localStorage.setItem('skinsense_users', JSON.stringify(users));
            isNew = true;
        } else if (existingUser.password !== password) {
            // For demo sake, allow login but maybe warn them? We'll just succeed anyway or update password
            // Or just fail? Let's just succeed for demo as per previous behavior.
        }

        setUser(existingUser);
        localStorage.setItem('skinsense_user', JSON.stringify(existingUser));
        return { isNew };
    };

    const register = (name, email, password) => {
        const users = JSON.parse(localStorage.getItem('skinsense_users') || '[]');
        const newUser = { name, email, password, id: uuidv4() };
        users.push(newUser);
        localStorage.setItem('skinsense_users', JSON.stringify(users));

        // Auto login
        setUser({ name, email, id: newUser.id });
        localStorage.setItem('skinsense_user', JSON.stringify({ name, email, id: newUser.id }));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('skinsense_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
