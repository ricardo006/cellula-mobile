import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import CellMapView from '../../components/map/CellMapView';
import { colors } from '../../src/utils/colors';

const { width } = Dimensions.get('window');
const RADAR_SIZE = width * 0.78;

interface Cell {
    id: string;
    name: string;
    distance: string;
    address: string;
    day: string;
    time: string;
    icon: keyof typeof Ionicons.glyphMap;
    latitude: number;
    longitude: number;
}

const MOCK_CELLS: Cell[] = [
    {
        id: '1',
        name: 'Célula Videira',
        distance: '800m',
        address: 'Rua das Flores, 123',
        day: 'Ter',
        time: '20:00',
        icon: 'home-outline',
        latitude: -16.6869,
        longitude: -49.2648,
    },
    {
        id: '2',
        name: 'Comunhão Ágape',
        distance: '1.2km',
        address: 'Av. Central, 456',
        day: 'Qua',
        time: '19:30',
        icon: 'people-outline',
        latitude: -16.6920,
        longitude: -49.2580,
    },
    {
        id: '3',
        name: 'Jardim de Oração',
        distance: '2.5km',
        address: 'Rua da Paz, 789',
        day: 'Sex',
        time: '20:00',
        icon: 'leaf-outline',
        latitude: -16.6800,
        longitude: -49.2700,
    },
];

// --- Radar ---
const RadarAnimation = ({ isSearching }: { isSearching: boolean }) => {
    const pulse1 = useRef(new Animated.Value(0)).current;
    const pulse2 = useRef(new Animated.Value(0)).current;
    const pulse3 = useRef(new Animated.Value(0)).current;
    const orbit1Rotation = useRef(new Animated.Value(0)).current;
    const orbit2Rotation = useRef(new Animated.Value(0)).current;

    const pulseLoop = useRef<Animated.CompositeAnimation | null>(null);
    const orbitLoop = useRef<Animated.CompositeAnimation | null>(null);

    useEffect(() => {
        if (isSearching) {
            const createPulse = (anim: Animated.Value, delay: number) =>
                Animated.loop(
                    Animated.sequence([
                        Animated.delay(delay),
                        Animated.timing(anim, {
                            toValue: 1,
                            duration: 1800,
                            easing: Easing.out(Easing.ease),
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: true }),
                    ])
                );

            pulseLoop.current = Animated.parallel([
                createPulse(pulse1, 0),
                createPulse(pulse2, 600),
                createPulse(pulse3, 1200),
            ]);
            pulseLoop.current.start();

            orbitLoop.current = Animated.loop(
                Animated.parallel([
                    Animated.timing(orbit1Rotation, {
                        toValue: 1,
                        duration: 4000,
                        easing: Easing.linear,
                        useNativeDriver: true,
                    }),
                    Animated.timing(orbit2Rotation, {
                        toValue: -1,
                        duration: 6000,
                        easing: Easing.linear,
                        useNativeDriver: true,
                    }),
                ])
            );
            orbitLoop.current.start();
        } else {
            pulseLoop.current?.stop();
            orbitLoop.current?.stop();
            pulse1.setValue(0);
            pulse2.setValue(0);
            pulse3.setValue(0);
        }
        return () => {
            pulseLoop.current?.stop();
            orbitLoop.current?.stop();
        };
    }, [isSearching]);

    const spin1 = orbit1Rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });
    const spin2 = orbit2Rotation.interpolate({
        inputRange: [-1, 0],
        outputRange: ['-360deg', '0deg'],
    });

    const makePulseStyle = (anim: Animated.Value, size: number) => ({
        position: 'absolute' as const,
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 1.5,
        borderColor: colors.secondary,
        opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.5, 0] }),
        transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.15] }) }],
    });

    const ORBIT1_R = RADAR_SIZE * 0.3;
    const ORBIT2_R = RADAR_SIZE * 0.45;
    const DOT = 10;

    return (
        <View style={[styles.radar, { width: RADAR_SIZE, height: RADAR_SIZE }]}>
            <View style={[styles.radarRing, { width: RADAR_SIZE * 0.35, height: RADAR_SIZE * 0.35, borderRadius: RADAR_SIZE * 0.175 }]} />
            <View style={[styles.radarRing, { width: RADAR_SIZE * 0.6, height: RADAR_SIZE * 0.6, borderRadius: RADAR_SIZE * 0.3 }]} />
            <View style={[styles.radarRing, { width: RADAR_SIZE * 0.88, height: RADAR_SIZE * 0.88, borderRadius: RADAR_SIZE * 0.44 }]} />

            {isSearching && (
                <>
                    <Animated.View style={makePulseStyle(pulse1, RADAR_SIZE * 0.95)} />
                    <Animated.View style={makePulseStyle(pulse2, RADAR_SIZE * 0.95)} />
                    <Animated.View style={makePulseStyle(pulse3, RADAR_SIZE * 0.95)} />
                </>
            )}

            {isSearching && (
                <Animated.View style={{ position: 'absolute', width: ORBIT1_R * 2, height: ORBIT1_R * 2, transform: [{ rotate: spin1 }] }}>
                    <View style={{ position: 'absolute', width: DOT, height: DOT, borderRadius: DOT / 2, backgroundColor: '#2563EB', top: 0, left: ORBIT1_R - DOT / 2 }} />
                </Animated.View>
            )}

            {isSearching && (
                <Animated.View style={{ position: 'absolute', width: ORBIT2_R * 2, height: ORBIT2_R * 2, transform: [{ rotate: spin2 }] }}>
                    <View style={{ position: 'absolute', width: DOT, height: DOT, borderRadius: DOT / 2, backgroundColor: '#065f46', top: 0, left: ORBIT2_R - DOT / 2 }} />
                </Animated.View>
            )}

            <TouchableOpacity activeOpacity={0.85} style={styles.centerButton} onPress={() => { }}>
                <View style={styles.centerInner}>
                    <Ionicons name="locate" size={32} color="#fff" />
                </View>
            </TouchableOpacity>
        </View>
    );
};

// --- Cell Card ---
const CellCard = ({ item, onPress }: { item: Cell; onPress: () => void }) => (
    <TouchableOpacity style={styles.cellCard} onPress={onPress} activeOpacity={0.75}>
        <View style={styles.cellIconBox}>
            <Ionicons name={item.icon} size={22} color={colors.secondary} />
        </View>
        <View style={styles.cellInfo}>
            <Text style={styles.cellName}>{item.name}</Text>
            <View style={styles.cellMeta}>
                <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
                <Text style={styles.cellMetaText}>{item.distance}</Text>
                <Ionicons name="time-outline" size={12} color={colors.textSecondary} style={{ marginLeft: 8 }} />
                <Text style={styles.cellMetaText}>{item.day}, {item.time}</Text>
            </View>
        </View>
        <View style={styles.cellArrow}>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
        </View>
    </TouchableOpacity>
);

// --- Tela principal ---
export default function VisitorSearchScreen() {
    const router = useRouter();
    const [phase, setPhase] = useState<'idle' | 'searching' | 'found'>('idle');
    const [cells, setCells] = useState<Cell[]>([]);

    const listFade = useRef(new Animated.Value(0)).current;
    const listSlide = useRef(new Animated.Value(30)).current;

    const startSearch = () => {
        setPhase('searching');
        setTimeout(() => {
            setCells(MOCK_CELLS);
            setPhase('found');
            Animated.parallel([
                Animated.timing(listFade, { toValue: 1, duration: 500, useNativeDriver: true }),
                Animated.timing(listSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
            ]).start();
        }, 3500);
    };

    const reset = () => {
        listFade.setValue(0);
        listSlide.setValue(30);
        setCells([]);
        setPhase('idle');
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={22} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Descobrir Células</Text>
                <TouchableOpacity style={styles.avatarBtn}>
                    <Ionicons name="person-circle-outline" size={36} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.pageTitle}>Descobrir Células</Text>
                <Text style={styles.pageSubtitle}>Encontre o seu lugar de comunhão</Text>

                <View style={styles.radarWrapper}>
                    <RadarAnimation isSearching={phase === 'searching'} />
                </View>

                {phase === 'idle' && (
                    <TouchableOpacity style={styles.searchBtn} onPress={startSearch} activeOpacity={0.85}>
                        <Text style={styles.searchBtnText}>Buscar Células Próximas</Text>
                    </TouchableOpacity>
                )}

                {phase === 'searching' && (
                    <Text style={styles.searchingLabel}>Buscando células próximas...</Text>
                )}

                {phase === 'found' && (
                    <Animated.View style={{ opacity: listFade, transform: [{ translateY: listSlide }], width: '100%' }}>
                        <View style={styles.listHeader}>
                            <Text style={styles.listTitle}>Células Próximas</Text>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{cells.length} Encontradas</Text>
                            </View>
                        </View>

                        {cells.map((cell) => (
                            <CellCard
                                key={cell.id}
                                item={cell}
                                onPress={() => router.push(`/cell/${cell.id}`)}
                            />
                        ))}

                        <CellMapView cells={cells} />

                        <TouchableOpacity style={styles.retryBtn} onPress={reset}>
                            <Text style={styles.retryText}>Buscar novamente</Text>
                        </TouchableOpacity>
                    </Animated.View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f4f7f6' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 56,
        paddingHorizontal: 20,
        paddingBottom: 12,
        backgroundColor: '#f4f7f6',
    },
    backBtn: { padding: 4 },
    headerTitle: { fontSize: 16, fontWeight: '700', color: colors.primary },
    avatarBtn: { padding: 2 },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center' },
    pageTitle: { fontSize: 26, fontWeight: '800', color: '#111', marginTop: 8, textAlign: 'center' },
    pageSubtitle: { fontSize: 14, color: '#6b7280', marginTop: 4, textAlign: 'center' },
    radarWrapper: { marginTop: 24, marginBottom: 28, alignItems: 'center', justifyContent: 'center' },
    radar: { alignItems: 'center', justifyContent: 'center' },
    radarRing: {
        position: 'absolute',
        borderWidth: 1,
        borderColor: 'rgba(16,185,129,0.25)',
        backgroundColor: 'rgba(16,185,129,0.04)',
    },
    centerButton: { zIndex: 10 },
    centerInner: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.secondary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.45,
        shadowRadius: 14,
        elevation: 12,
    },
    searchBtn: {
        backgroundColor: colors.secondary,
        paddingVertical: 15,
        paddingHorizontal: 36,
        borderRadius: 50,
        shadowColor: colors.secondary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
        marginBottom: 24,
    },
    searchBtnText: { color: '#fff', fontWeight: '700', fontSize: 15, letterSpacing: 0.3 },
    searchingLabel: { fontSize: 15, color: '#6b7280', marginBottom: 24, fontStyle: 'italic' },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginBottom: 14,
    },
    listTitle: { fontSize: 18, fontWeight: '800', color: '#111' },
    badge: { backgroundColor: '#d1fae5', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 50 },
    badgeText: { fontSize: 12, fontWeight: '700', color: colors.secondary },
    cellCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        width: '100%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    cellIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#ecfdf5',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    cellInfo: { flex: 1 },
    cellName: { fontSize: 15, fontWeight: '700', color: '#111', marginBottom: 4 },
    cellMeta: { flexDirection: 'row', alignItems: 'center', gap: 3 },
    cellMetaText: { fontSize: 12, color: '#6b7280' },
    cellArrow: {
        backgroundColor: '#f3f4f6',
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    retryBtn: { marginTop: 8, padding: 14, alignItems: 'center' },
    retryText: { color: colors.secondary, fontWeight: '600', fontSize: 14 },
});