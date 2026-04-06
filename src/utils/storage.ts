import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const storage = {
    async getItem(key: string): Promise<string | null> {
        if (isWeb) {
            return localStorage.getItem(key);
        }
        try {
            const AsyncStorage = require('@react-native-async-storage/async-storage').default;
            return await AsyncStorage.getItem(key);
        } catch (error) {
            console.error('Erro no AsyncStorage:', error);
            return null;
        }
    },

    async setItem(key: string, value: string): Promise<void> {
        if (isWeb) {
            localStorage.setItem(key, value);
            return;
        }
        try {
            const AsyncStorage = require('@react-native-async-storage/async-storage').default;
            return await AsyncStorage.setItem(key, value);
        } catch (error) {
            console.error('Erro no AsyncStorage:', error);
        }
    },

    async removeItem(key: string): Promise<void> {
        if (isWeb) {
            localStorage.removeItem(key);
            return;
        }
        try {
            const AsyncStorage = require('@react-native-async-storage/async-storage').default;
            return await AsyncStorage.removeItem(key);
        } catch (error) {
            console.error('Erro no AsyncStorage:', error);
        }
    },
};