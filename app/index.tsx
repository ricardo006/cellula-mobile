import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../src/utils/colors';
import { storage } from '../src/utils/storage';

type UserRole = 'pastor' | 'leader' | 'member' | 'disciple' | 'visitor' | 'none';

interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    cellIds?: string[];
    leaderOfIds?: string[];
    churchId?: string;
    isLoggedIn: boolean;
}

export default function Index() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUserStatus();
    }, []);

    const checkUserStatus = async () => {
        try {
            const token = await storage.getItem('@auth_token');

            if (!token) {
                router.replace('/auth/welcome');
                return;
            }

            const user = await fetchUserFromToken(token);

            const hasCell = user.cellIds && user.cellIds.length > 0;
            const hasLeaderOf = user.leaderOfIds && user.leaderOfIds.length > 0;

            if (!hasCell && !hasLeaderOf && user.role !== 'pastor') {
                router.replace('/visitor/search');
                return;
            }

            switch (user.role) {
                case 'pastor':
                    router.replace('/pastor/dashboard');
                    break;
                case 'leader':
                    router.replace('/leader/home');
                    break;
                case 'member':
                    router.replace(`/cell/${user.cellIds?.[0]}`);
                    break;
                case 'disciple':
                    router.replace('/disciple/home');
                    break;
                default:
                    router.replace('/visitor/search');
            }

        } catch (error) {
            console.error('Erro ao verificar usuário:', error);
            router.replace('/auth/welcome');
        } finally {
            setLoading(false);
        }
    };

    // Simulação - substitua pela API real
    const fetchUserFromToken = async (token: string): Promise<User> => {
        return {
            id: '1',
            name: 'Visitante',
            email: 'visitante@email.com',
            role: 'visitor', // MUDE: 'pastor', 'leader', 'member', 'disciple', 'visitor'
            cellIds: [],
            leaderOfIds: [],
            isLoggedIn: true,
        };
    };

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return null;
}