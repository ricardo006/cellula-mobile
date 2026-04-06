import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
    primary: string;
    primaryDark: string;
    primaryLight: string;
    secondary: string;
    background: string;
    backgroundSecondary: string;
    backgroundTertiary: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textInverse: string;
    border: string;
    card: string;
    cardBorder: string;
    success: string;
    error: string;
    warning: string;
    info: string;
}

export const lightColors: ThemeColors = {
    // Cores principais - VERDE para light mode
    primary: '#008738',      // Verde principal
    primaryDark: '#006329',   // Verde escuro
    primaryLight: '#E8F5E9',  // Verde claro para backgrounds
    secondary: '#10b981',     // Verde secundário

    // Backgrounds
    background: '#FFFFFF',
    backgroundSecondary: '#F8FAFC',
    backgroundTertiary: '#F1F5F9',

    // Textos
    textPrimary: '#1E293B',    // Slate 800
    textSecondary: '#64748B',  // Slate 500
    textMuted: '#94A3B8',      // Slate 400
    textInverse: '#FFFFFF',    // Branco para texto sobre fundo escuro

    // Bordas e Cards
    border: '#E2E8F0',         // Slate 200
    card: '#FFFFFF',
    cardBorder: '#E2E8F0',

    // Estados
    success: '#10b981',        // Verde
    error: '#EF4444',          // Vermelho
    warning: '#F59E0B',        // Laranja/Amarelo
    info: '#3B82F6',           // Azul
};

export const darkColors: ThemeColors = {
    // Cores principais - AZUL para dark mode
    primary: '#3B82F6',        // Azul principal
    primaryDark: '#2563EB',    // Azul escuro
    primaryLight: '#1E3A8A',   // Azul muito escuro para backgrounds
    secondary: '#60A5FA',      // Azul secundário mais claro

    // Backgrounds
    background: '#0F172A',     // Slate 900
    backgroundSecondary: '#1E293B',  // Slate 800
    backgroundTertiary: '#334155',   // Slate 700

    // Textos
    textPrimary: '#F1F5F9',    // Slate 100
    textSecondary: '#CBD5E1',  // Slate 300
    textMuted: '#64748B',      // Slate 500
    textInverse: '#1E293B',    // Escuro para texto sobre fundo claro

    // Bordas e Cards
    border: '#334155',         // Slate 700
    card: '#1E293B',           // Slate 800
    cardBorder: '#334155',     // Slate 700

    // Estados
    success: '#10b981',        // Verde
    error: '#F87171',          // Vermelho claro
    warning: '#FBBF24',        // Amarelo
    info: '#3B82F6',           // Azul
};

interface ThemeContextType {
    theme: ThemeMode;
    currentTheme: 'light' | 'dark';
    colors: ThemeColors;
    setTheme: (theme: ThemeMode) => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const systemColorScheme = useColorScheme();
    const [theme, setThemeState] = useState<ThemeMode>('system');

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const savedTheme = await AsyncStorage.getItem('@theme_mode');
            if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system') {
                setThemeState(savedTheme);
            }
        } catch (error) {
            console.error('Erro ao carregar tema:', error);
        }
    };

    const setTheme = async (newTheme: ThemeMode) => {
        setThemeState(newTheme);
        await AsyncStorage.setItem('@theme_mode', newTheme);
    };

    // Determina o tema atual baseado na escolha do usuário
    const getCurrentTheme = (): 'light' | 'dark' => {
        if (theme === 'system') {
            return systemColorScheme === 'dark' ? 'dark' : 'light';
        }
        return theme;
    };

    const currentTheme = getCurrentTheme();
    const colors = currentTheme === 'light' ? lightColors : darkColors;
    const isDark = currentTheme === 'dark';

    return (
        <ThemeContext.Provider value={{ theme, currentTheme, colors, setTheme, isDark }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}