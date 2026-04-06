// app/visitor/search.tsx — Tela de busca melhorada para visitantes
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
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import CellMapView from '../../components/map/CellMapView';
import { colors } from '../../src/utils/colors';

const { width } = Dimensions.get('window');
const RADAR_SIZE = width * 0.72;
const GREEN = '#0B7A2F';
const GREEN_LIGHT = '#D1FAE5';

interface Cell {
    id: string;
    name: string;
    distance: string;
    address: string;
    day: string;
    time: string;
    icon: keyof typeof Ionicons.glyphMap;
    members: number;
    latitude: number;
    longitude: number;
    tags: string[];
}

const MOCK_CELLS: Cell[] = [
    { id: '1', name: 'Célula Videira', distance: '800m', address: 'Rua das Flores, 123', day: 'Ter', time: '20:00', icon: 'home-outline', members: 12, latitude: -16.6869, longitude: -49.2648, tags: ['Jovens', 'Adoração'] },
    { id: '2', name: 'Comunhão Ágape', distance: '1.2km', address: 'Av. Central, 456', day: 'Qua', time: '19:30', icon: 'people-outline', members: 8, latitude: -16.6920, longitude: -49.2580, tags: ['Famílias'] },
    { id: '3', name: 'Jardim de Oração', distance: '2.5km', address: 'Rua da Paz, 789', day: 'Sex', time: '20:00', icon: 'leaf-outline', members: 15, latitude: -16.6800, longitude: -49.2700, tags: ['Intercessão'] },
];

const FILTERS = ['Todos', 'Perto de mim', 'Jovens', 'Famílias', 'Intercessão'];

const RadarAnimation = ({ isSearching }: { isSearching: boolean }) => {
    const pulse1 = useRef(new Animated.Value(0)).current;
    const pulse2 = useRef(new Animated.Value(0)).current;
    const pulse3 = useRef(new Animated.Value(0)).current;
    const orbit1 = useRef(new Animated.Value(0)).current;
    const orbit2 = useRef(new Animated.Value(0)).current;
    const pulseLoop = useRef<Animated.CompositeAnimation | null>(null);
    const orbitLoop = useRef<Animated.CompositeAnimation | null>(null);

    useEffect(() => {
        if (isSearching) {
            const createPulse = (anim: Animated.Value, delay: number) =>
                Animated.loop(Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(anim, { toValue: 1, duration: 1800, easing: Easing.out(Easing.ease), useNativeDriver: true }),
                    Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: true }),
                ]));
            pulseLoop.current = Animated.parallel([createPulse(pulse1, 0), createPulse(pulse2, 600), createPulse(pulse3, 1200)]);
            pulseLoop.current.start();
            orbitLoop.current = Animated.loop(Animated.parallel([
                Animated.timing(orbit1, { toValue: 1, duration: 4000, easing: Easing.linear, useNativeDriver: true }),
                Animated.timing(orbit2, { toValue: -1, duration: 6000, easing: Easing.linear, useNativeDriver: true }),
            ]));
            orbitLoop.current.start();
        } else {
            pulseLoop.current?.stop(); orbitLoop.current?.stop();
            pulse1.setValue(0); pulse2.setValue(0); pulse3.setValue(0);
        }
        return () => { pulseLoop.current?.stop(); orbitLoop.current?.stop(); };
    }, [isSearching]);

    const spin1 = orbit1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spin2 = orbit2.interpolate({ inputRange: [-1, 0], outputRange: ['-360deg', '0deg'] });
    const makePulse = (anim: Animated.Value, size: number) => ({
        position: 'absolute' as const, width: size, height: size, borderRadius: size / 2,
        borderWidth: 1.5, borderColor: colors.secondary,
        opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.45, 0] }),
        transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.15] }) }],
    });
    const O1R = RADAR_SIZE * 0.3, O2R = RADAR_SIZE * 0.45, DOT = 10;

    return (
        <View style={{ width: RADAR_SIZE, height: RADAR_SIZE, alignItems: 'center', justifyContent: 'center' }}>
            {[0.35, 0.6, 0.88].map((s, i) => (
                <View key={i} style={[styles.radarRing, { width: RADAR_SIZE * s, height: RADAR_SIZE * s, borderRadius: RADAR_SIZE * s / 2 }]} />
            ))}
            {isSearching && <>
                <Animated.View style={makePulse(pulse1, RADAR_SIZE * 0.95)} />
                <Animated.View style={makePulse(pulse2, RADAR_SIZE * 0.95)} />
                <Animated.View style={makePulse(pulse3, RADAR_SIZE * 0.95)} />
                <Animated.View style={{ position: 'absolute', width: O1R * 2, height: O1R * 2, transform: [{ rotate: spin1 }] }}>
                    <View style={{ position: 'absolute', width: DOT, height: DOT, borderRadius: DOT / 2, backgroundColor: '#2563EB', top: 0, left: O1R - DOT / 2 }} />
                </Animated.View>
                <Animated.View style={{ position: 'absolute', width: O2R * 2, height: O2R * 2, transform: [{ rotate: spin2 }] }}>
                    <View style={{ position: 'absolute', width: DOT, height: DOT, borderRadius: DOT / 2, backgroundColor: GREEN, top: 0, left: O2R - DOT / 2 }} />
                </Animated.View>
            </>}
            <View style={styles.radarCenter}>
                <Ionicons name="locate" size={30} color="#fff" />
            </View>
        </View>
    );
};

export default function VisitorSearchScreen() {
    const router = useRouter();
    const [phase, setPhase] = useState<'idle' | 'searching' | 'found'>('idle');
    const [cells, setCells] = useState<Cell[]>([]);
    const [search, setSearch] = useState('');
    const [activeFilter, setActiveFilter] = useState('Todos');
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
        }, 3000);
    };

    const reset = () => {
        listFade.setValue(0); listSlide.setValue(30);
        setCells([]); setPhase('idle'); setSearch('');
    };

    const filtered = cells.filter(c =>
        (search === '' || c.name.toLowerCase().includes(search.toLowerCase())) &&
        (activeFilter === 'Todos' || c.tags.includes(activeFilter) || (activeFilter === 'Perto de mim' && parseFloat(c.distance) < 2))
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Descubra células</Text>
                </View>
                <TouchableOpacity style={styles.feedBtn} onPress={() => router.push('/visitor/feed' as any)}>
                    <Ionicons name="images-outline" size={20} color={GREEN} />
                    <Text style={styles.feedBtnText}>Feed</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {phase !== 'found' && (
                    <>
                        <Text style={styles.pageTitle}>Descobrir Células</Text>
                        <Text style={styles.pageSubtitle}>Encontre o seu lugar de comunhão</Text>
                        <View style={styles.radarWrapper}>
                            <RadarAnimation isSearching={phase === 'searching'} />
                        </View>
                        {phase === 'idle' && (
                            <TouchableOpacity style={styles.searchBtn} onPress={startSearch}>
                                <Ionicons name="search" size={18} color="#fff" style={{ marginRight: 8 }} />
                                <Text style={styles.searchBtnText}>Buscar Células Próximas</Text>
                            </TouchableOpacity>
                        )}
                        {phase === 'searching' && (
                            <Text style={styles.searchingLabel}>Buscando células próximas...</Text>
                        )}
                    </>
                )}

                {phase === 'found' && (
                    <Animated.View style={{ opacity: listFade, transform: [{ translateY: listSlide }], width: '100%' }}>
                        {/* Search bar */}
                        <View style={styles.searchBar}>
                            <Ionicons name="search-outline" size={18} color={colors.textMuted} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Buscar por nome..."
                                placeholderTextColor={colors.textMuted}
                                value={search}
                                onChangeText={setSearch}
                            />
                            {search !== '' && (
                                <TouchableOpacity onPress={() => setSearch('')}>
                                    <Ionicons name="close-circle" size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            )}
                        </View>

                        {/* Filtros */}
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll} contentContainerStyle={styles.filtersContent}>
                            {FILTERS.map(f => (
                                <TouchableOpacity key={f}
                                    style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                                    onPress={() => setActiveFilter(f)}>
                                    <Text style={[styles.filterChipText, activeFilter === f && styles.filterChipTextActive]}>{f}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        {/* Header da lista */}
                        <View style={styles.listHeader}>
                            <Text style={styles.listTitle}>Células Próximas</Text>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{filtered.length} encontradas</Text>
                            </View>
                        </View>

                        {/* Cards */}
                        {filtered.map(cell => (
                            <TouchableOpacity key={cell.id} style={styles.cellCard}
                                onPress={() => router.push(`/cell/${cell.id}` as any)} activeOpacity={0.75}>
                                <View style={styles.cellIconBox}>
                                    <Ionicons name={cell.icon} size={22} color={GREEN} />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.cellName}>{cell.name}</Text>
                                    <View style={styles.cellMeta}>
                                        <Ionicons name="location-outline" size={12} color={colors.textMuted} />
                                        <Text style={styles.cellMetaText}>{cell.distance}</Text>
                                        <Ionicons name="time-outline" size={12} color={colors.textMuted} style={{ marginLeft: 8 }} />
                                        <Text style={styles.cellMetaText}>{cell.day}, {cell.time}</Text>
                                        <Ionicons name="people-outline" size={12} color={colors.textMuted} style={{ marginLeft: 8 }} />
                                        <Text style={styles.cellMetaText}>{cell.members}</Text>
                                    </View>
                                    <View style={styles.tagsRow}>
                                        {cell.tags.map(t => (
                                            <View key={t} style={styles.tag}>
                                                <Text style={styles.tagText}>{t}</Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                                <View style={styles.cellArrow}>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                                </View>
                            </TouchableOpacity>
                        ))}

                        {/* Mapa */}
                        <CellMapView cells={cells} />

                        {/* Botão buscar novamente */}
                        <TouchableOpacity style={styles.retryBtn} onPress={reset}>
                            <Text style={styles.retryText}>Buscar novamente</Text>
                        </TouchableOpacity>

                        {/* CTA cadastro */}
                        <View style={styles.ctaCard}>
                            <Ionicons name="people-circle-outline" size={32} color={GREEN} />
                            <View style={{ flex: 1, marginLeft: 12 }}>
                                <Text style={styles.ctaTitle}>Já tem uma conta?</Text>
                                <Text style={styles.ctaSub}>Entre para ver sua célula completa</Text>
                            </View>
                            <TouchableOpacity style={styles.ctaBtn} onPress={() => router.push('/auth/login')}>
                                <Text style={styles.ctaBtnText}>Entrar</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
    headerGreeting: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
    headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
    feedBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: GREEN_LIGHT, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
    feedBtnText: { fontSize: 13, fontWeight: '700', color: GREEN },
    scroll: { padding: 20, alignItems: 'center' },
    pageTitle: { fontSize: 26, fontWeight: '800', color: '#111', marginTop: 4, textAlign: 'center' },
    pageSubtitle: { fontSize: 14, color: '#6b7280', marginTop: 4, textAlign: 'center', marginBottom: 4 },
    radarWrapper: { marginTop: 20, marginBottom: 28, alignItems: 'center', justifyContent: 'center' },
    radarRing: { position: 'absolute', borderWidth: 1, borderColor: 'rgba(16,185,129,0.22)', backgroundColor: 'rgba(16,185,129,0.03)' },
    radarCenter: { width: 78, height: 78, borderRadius: 39, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', elevation: 10 },
    searchBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: GREEN, paddingVertical: 15, paddingHorizontal: 32, borderRadius: 50, elevation: 6, marginBottom: 20 },
    searchBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
    searchingLabel: { fontSize: 15, color: '#6b7280', marginBottom: 20, fontStyle: 'italic' },
    searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: '#F1F5F9', gap: 10, width: '100%', marginBottom: 12 },
    searchInput: { flex: 1, fontSize: 14, color: colors.textPrimary },
    filtersScroll: { width: '100%', marginBottom: 16 },
    filtersContent: { gap: 8, paddingRight: 4 },
    filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0' },
    filterChipActive: { backgroundColor: GREEN, borderColor: GREEN },
    filterChipText: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
    filterChipTextActive: { color: '#fff', fontWeight: '700' },
    listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: 14 },
    listTitle: { fontSize: 18, fontWeight: '800', color: '#111' },
    badge: { backgroundColor: GREEN_LIGHT, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 50 },
    badgeText: { fontSize: 12, fontWeight: '700', color: GREEN },
    cellCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9', elevation: 1 },
    cellIconBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    cellName: { fontSize: 15, fontWeight: '700', color: '#111', marginBottom: 4 },
    cellMeta: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 8 },
    cellMetaText: { fontSize: 12, color: '#6b7280' },
    tagsRow: { flexDirection: 'row', gap: 6 },
    tag: { backgroundColor: '#F1F5F9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
    tagText: { fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
    cellArrow: { backgroundColor: '#F1F5F9', width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    retryBtn: { marginTop: 4, padding: 14, alignItems: 'center' },
    retryText: { color: GREEN, fontWeight: '600', fontSize: 14 },
    ctaCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: GREEN_LIGHT, borderRadius: 18, padding: 16, marginTop: 8, width: '100%' },
    ctaTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
    ctaSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
    ctaBtn: { backgroundColor: GREEN, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
    ctaBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});