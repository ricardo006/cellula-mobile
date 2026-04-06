import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter, useSegments } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockCells } from '../../../src/mock/mockData';

const GREEN = '#0B7A2F';

type TabKey = 'index' | 'roteiro';

const TABS: { key: TabKey; icon: string; label: string }[] = [
    { key: 'index', icon: 'home', label: 'Home' },
    { key: 'roteiro', icon: 'list', label: 'Roteiro' },
];

export default function CellLayout() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const segments = useSegments();
    const insets = useSafeAreaInsets();

    const cell = mockCells.find(c => c.id === id) ?? mockCells[0];

    // Último segmento determina a aba ativa
    const lastSegment = segments[segments.length - 1] as TabKey;
    const activeTab: TabKey = lastSegment === 'roteiro' ? 'roteiro' : 'index';

    return (
        <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
            {/* Header global */}
            <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={22} color="#1E293B" />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <View style={styles.headerAvatar}>
                        <Ionicons name="person" size={16} color="#94A3B8" />
                    </View>
                    <Text style={styles.headerName}>{cell.name}</Text>
                </View>
                <TouchableOpacity>
                    <Ionicons name="notifications-outline" size={22} color="#1E293B" />
                </TouchableOpacity>
            </View>

            {/* Conteúdo da rota */}
            <View style={{ flex: 1 }}>
                <Stack screenOptions={{ headerShown: false }} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 14,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    backBtn: { padding: 4 },
    headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    headerAvatar: {
        width: 30, height: 30, borderRadius: 15,
        backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center',
    },
    headerName: { fontSize: 16, fontWeight: '700', color: '#1E293B' },

    tabBar: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 8,
    },
    tabItem: { flex: 1, alignItems: 'center', gap: 3 },
    tabIconWrap: {
        width: 44, height: 32, borderRadius: 10,
        alignItems: 'center', justifyContent: 'center',
    },
    tabIconWrapActive: { backgroundColor: GREEN },
    tabLabel: { fontSize: 10, color: '#94A3B8', fontWeight: '500' },
    tabLabelActive: { color: GREEN, fontWeight: '700' },
});