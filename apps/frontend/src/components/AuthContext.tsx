 import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
    username: string;
    password: string;
    firstName: string;
}

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => boolean;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const validLogins: User[] = [
        { username: 'admin', password: 'admin', firstName: 'Admin' },
        { username: 'jjburke', password: 'j', firstName: 'Jack' },
        { username: 'ccorpuz1', password: 'c', firstName: 'Caleb' },
        { username: 'madunn', password: 'm', firstName: 'Matt' },
        { username: 'rmgriffin', password: 'r', firstName: 'Ryan' },
        { username: 'pdo', password: 'm', firstName: 'Mai' },
        { username: 'menicolas', password: 'm', firstName: 'Michael' },
        { username: 'jrperveiler', password: 'j', firstName: 'Jack' },
        { username: 'ajsantagata', password: 'a', firstName: 'Alex' },
        { username: 'esshanbaum', password: 'e', firstName: 'Ethan' },
        { username: 'ztong', password: 'c', firstName: 'Chris' },
    ];

    const login = (username: string, password: string): boolean => {
        const matchingUser = validLogins.find(
            (user) => user.username === username && user.password === password
        );

        if (matchingUser) {
            setUser(matchingUser);
            localStorage.setItem('user', JSON.stringify(matchingUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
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
