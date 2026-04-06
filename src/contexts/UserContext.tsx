import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'member' | 'leader' | 'pastor' | 'disciple';
    cellId?: string;
}

interface UserContextType {
    user: User | null;
    hasCell: boolean | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    setUserCell: (cellId: string) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock de usuários para teste
const MOCK_USERS = {
    'user@exemplo.com': {
        id: '1',
        name: 'Usuário Teste',
        email: 'user@exemplo.com',
        role: 'member' as const,
        cellId: undefined,
    },
    'leader@exemplo.com': {
        id: '2',
        name: 'Líder Teste',
        email: 'leader@exemplo.com',
        role: 'leader' as const,
        cellId: '1',
    },
};

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [hasCell, setHasCell] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUser();
    }, []);

    useEffect(() => {
        checkUserCell();
    }, [user]);

    const loadUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('@user');
            if (storedUser) {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            }
        } catch (error) {
            console.error('Erro ao carregar usuário:', error);
        } finally {
            setLoading(false);
        }
    };

    const checkUserCell = () => {
        if (!user) {
            setHasCell(false);
            return;
        }
        setHasCell(!!user.cellId);
    };

    const login = async (email: string, password: string) => {
        setLoading(true);
        try {
            // Simular delay de rede
            await new Promise(resolve => setTimeout(resolve, 1000));

            const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS];
            if (!mockUser) {
                throw new Error('Usuário não encontrado');
            }

            // Mock de senha (qualquer senha funciona para teste)
            if (password.length < 6) {
                throw new Error('Senha inválida');
            }

            setUser(mockUser);
            await AsyncStorage.setItem('@user', JSON.stringify(mockUser));
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setUser(null);
        setHasCell(false);
        await AsyncStorage.removeItem('@user');
    };

    const register = async (name: string, email: string, password: string) => {
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            const newUser: User = {
                id: Date.now().toString(),
                name,
                email,
                role: 'member',
                cellId: undefined,
            };

            setUser(newUser);
            await AsyncStorage.setItem('@user', JSON.stringify(newUser));
        } finally {
            setLoading(false);
        }
    };

    const setUserCell = async (cellId: string) => {
        if (user) {
            const updatedUser = { ...user, cellId };
            setUser(updatedUser);
            setHasCell(true);
            await AsyncStorage.setItem('@user', JSON.stringify(updatedUser));
        }
    };

    return (
        <UserContext.Provider value={{ user, hasCell, loading, login, logout, register, setUserCell }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}