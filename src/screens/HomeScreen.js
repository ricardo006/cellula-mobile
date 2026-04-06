import { useState } from 'react';
import {
    ScrollView, StatusBar, StyleSheet,
    Text, TouchableOpacity, View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { mockCells } from '../mock/mockData';
import { colors } from '../utils/colors';

const DAYS_PT = { Domingo: 0, Segunda: 1, Terça: 2, Quarta: 3, Quinta: 4, Sexta: 5, Sábado: 6 };
const TODAY = new Date();

function getNextMeetingLabel(nextDate) {
    const d = new Date(nextDate);
    const diff = Math.ceil((d - TODAY) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Hoje!';
    if (diff === 1) return 'Amanhã';
    if (diff <= 7) return `Em ${diff} dias`;
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

function NextMeetingCard({ cell, onPress }) {
    const label = getNextMeetingLabel(cell.meeting.nextDate);
    const isToday = label === 'Hoje!';
    const activeCount = cell.members.filter(m => m.status === 'active').length;

    return (
        <TouchableOpacity style={[styles.nextCard, { backgroundColor: cell.color }]} onPress={onPress} activeOpacity={0.9}>
            <View style={styles.nextCardTop}>
                <View>
                    <Text style={styles.nextCardLabel}>Próxima Reunião</Text>
                    <Text style={styles.nextCardName}>{cell.name}</Text>
                </View>
                <View style={[styles.nextBadge, isToday && styles.nextBadgeToday]}>
                    <Text style={styles.nextBadgeText}>{label}</Text>
                </View>
            </View>

            <View style={styles.nextCardDivider} />

            <View style={styles.nextCardRow}>
                <View style={styles.nextCardInfo}>
                    <Icon name="calendar-clock" size={16} color="rgba(255,255,255,0.8)" />
                    <Text style={styles.nextCardInfoText}>
                        {cell.meeting.dayOfWeek}, {cell.meeting.time}
                    </Text>
                </View>
                <View style={styles.nextCardInfo}>
                    <Icon name="map-marker-outline" size={16} color="rgba(255,255,255,0.8)" />
                    <Text style={styles.nextCardInfoText} numberOfLines={1}>
                        {cell.meeting.address}
                    </Text>
                </View>
            </View>

            <View style={styles.nextCardFooter}>
                <Icon name="account-group-outline" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={styles.nextCardFooterText}>{activeCount} membros ativos</Text>
            </View>
        </TouchableOpacity>
    );
}

function CellCard({ cell, onPress }) {
    const active = cell.members.filter(m => m.status === 'active').length;
    const pending = cell.members.filter(m => m.status === 'pending').length;

    return (
        <TouchableOpacity style={styles.cellCard} onPress={onPress} activeOpacity={0.85}>
            <View style={[styles.cellAccent, { backgroundColor: cell.color }]} />
            <View style={styles.cellBody}>
                <View style={styles.cellTop}>
                    <View style={[styles.cellIcon, { backgroundColor: cell.color + '18' }]}>
                        <Icon name="home-heart" size={20} color={cell.color} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.cellName}>{cell.name}</Text>
                        {cell.description ? (
                            <Text style={styles.cellDescription} numberOfLines={1}>{cell.description}</Text>
                        ) : null}
                    </View>
                    <Icon name="chevron-right" size={20} color={colors.textMuted} />
                </View>

                <View style={styles.cellMeta}>
                    <View style={styles.metaChip}>
                        <Icon name="calendar-today" size={12} color={colors.textSecondary} />
                        <Text style={styles.metaText}>{cell.meeting.dayOfWeek} • {cell.meeting.time}</Text>
                    </View>
                    <View style={styles.metaChipGroup}>
                        <View style={[styles.metaChip, { backgroundColor: colors.secondary + '15' }]}>
                            <Icon name="account-check" size={12} color={colors.secondary} />
                            <Text style={[styles.metaText, { color: colors.secondary }]}>{active}</Text>
                        </View>
                        {pending > 0 && (
                            <View style={[styles.metaChip, { backgroundColor: colors.pending + '15', marginLeft: 6 }]}>
                                <Icon name="clock-outline" size={12} color={colors.pending} />
                                <Text style={[styles.metaText, { color: colors.pending }]}>{pending}</Text>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

export default function HomeScreen({ navigation }) {
    const [cells] = useState(mockCells);
    const nextCell = [...cells].sort(
        (a, b) => new Date(a.meeting.nextDate) - new Date(b.meeting.nextDate)
    )[0];

    const totalMembers = cells.reduce((s, c) => s + c.members.filter(m => m.status === 'active').length, 0);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerGreeting}>Bem-vindo 🙏</Text>
                    <Text style={styles.headerTitle}>CellulaApp</Text>
                </View>
                <View style={styles.headerStats}>
                    <Icon name="account-group" size={16} color={colors.accentLight} />
                    <Text style={styles.headerStatsText}>{totalMembers} membros</Text>
                </View>
            </View>

            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                {/* Próxima célula */}
                {nextCell && (
                    <View style={styles.section}>
                        <NextMeetingCard
                            cell={nextCell}
                            onPress={() => navigation.navigate('CellDetail', { cell: nextCell })}
                        />
                    </View>
                )}

                {/* Resumo rápido */}
                <View style={styles.statsRow}>
                    <View style={styles.statBox}>
                        <Icon name="home-variant" size={22} color={colors.primary} />
                        <Text style={styles.statValue}>{cells.length}</Text>
                        <Text style={styles.statLabel}>Células</Text>
                    </View>
                    <View style={[styles.statBox, styles.statBoxMiddle]}>
                        <Icon name="account-check" size={22} color={colors.secondary} />
                        <Text style={styles.statValue}>{totalMembers}</Text>
                        <Text style={styles.statLabel}>Ativos</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Icon name="clock-outline" size={22} color={colors.pending} />
                        <Text style={styles.statValue}>
                            {cells.reduce((s, c) => s + c.members.filter(m => m.status === 'pending').length, 0)}
                        </Text>
                        <Text style={styles.statLabel}>Pendentes</Text>
                    </View>
                </View>

                {/* Lista de células */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Suas Células</Text>
                        <Text style={styles.sectionCount}>{cells.length}</Text>
                    </View>
                    {cells.map(cell => (
                        <CellCard
                            key={cell.id}
                            cell={cell}
                            onPress={() => navigation.navigate('CellDetail', { cell })}
                        />
                    ))}
                </View>

                <View style={{ height: 24 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },

    // Header
    header: {
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingTop: 52,
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    headerGreeting: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 2 },
    headerTitle: { fontSize: 26, fontWeight: '800', color: colors.textInverse, letterSpacing: -0.5 },
    headerStats: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.12)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    headerStatsText: { color: colors.accentLight, fontSize: 13, fontWeight: '600' },

    scroll: { flex: 1 },
    section: { paddingHorizontal: 16, marginTop: 16 },

    // Next Meeting Card
    nextCard: {
        borderRadius: 18,
        padding: 18,
        marginBottom: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    nextCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    nextCardLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 4 },
    nextCardName: { fontSize: 22, fontWeight: '800', color: '#fff' },
    nextBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
    nextBadgeToday: { backgroundColor: colors.accent },
    nextBadgeText: { color: '#fff', fontWeight: '700', fontSize: 12 },
    nextCardDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 14 },
    nextCardRow: { gap: 8 },
    nextCardInfo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    nextCardInfoText: { color: 'rgba(255,255,255,0.85)', fontSize: 14, flex: 1 },
    nextCardFooter: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 14, opacity: 0.7 },
    nextCardFooterText: { color: '#fff', fontSize: 12 },

    // Stats row
    statsRow: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 14,
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statBox: { flex: 1, alignItems: 'center', gap: 4 },
    statBoxMiddle: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.border },
    statValue: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
    statLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '500' },

    // Section
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
    sectionTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
    sectionCount: {
        backgroundColor: colors.primaryLight + '18',
        color: colors.primaryLight,
        fontWeight: '700',
        fontSize: 12,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 12,
    },

    // Cell Card
    cellCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        marginBottom: 10,
        flexDirection: 'row',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    cellAccent: { width: 4 },
    cellBody: { flex: 1, padding: 14 },
    cellTop: { flexDirection: 'row', alignItems: 'center' },
    cellIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    cellName: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
    cellDescription: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
    cellMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
    metaChipGroup: { flexDirection: 'row' },
    metaChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: colors.surfaceAlt,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    metaText: { fontSize: 11, color: colors.textSecondary, fontWeight: '600' },
});