import { useState } from 'react';
import {
    Alert, FlatList, StatusBar, StyleSheet,
    Text, TouchableOpacity, View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../utils/colors';

export default function MembersScreen({ route, navigation }) {
    const { cellName, initialMembers, cellColor } = route.params;
    const [members, setMembers] = useState(initialMembers);

    const active = members.filter(m => m.status === 'active').length;
    const pending = members.filter(m => m.status === 'pending').length;

    const handleRemove = (member) => {
        Alert.alert(
            'Remover membro',
            `Remover ${member.name} da célula?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Remover', style: 'destructive',
                    onPress: () => {
                        setMembers(prev => prev.filter(m => m.id !== member.id));
                    },
                },
            ]
        );
    };

    const renderMember = ({ item }) => {
        const initials = item.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
        const isLeader = item.role === 'leader';
        const isActive = item.status === 'active';

        return (
            <View style={styles.memberCard}>
                <View style={[styles.avatar, { backgroundColor: isLeader ? colors.accent : (cellColor || colors.primaryLight) }]}>
                    <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{item.name}</Text>
                        {isLeader && (
                            <Icon name="crown" size={14} color={colors.accent} style={{ marginLeft: 6 }} />
                        )}
                    </View>
                    <Text style={styles.email}>{item.email}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: isActive ? colors.secondary + '18' : colors.pending + '18' }]}>
                    <Text style={[styles.badgeText, { color: isActive ? colors.secondary : colors.pending }]}>
                        {isActive ? 'Ativo' : 'Pendente'}
                    </Text>
                </View>
                {!isLeader && (
                    <TouchableOpacity onPress={() => handleRemove(item)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Icon name="trash-can-outline" size={18} color={colors.danger} />
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={cellColor || colors.primary} />
            <View style={[styles.header, { backgroundColor: cellColor || colors.primary }]}>
                <Text style={styles.headerTitle}>{cellName}</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statPill}>
                        <Icon name="account-check" size={13} color={colors.secondary} />
                        <Text style={[styles.statText, { color: colors.secondary }]}>{active} ativos</Text>
                    </View>
                    {pending > 0 && (
                        <View style={styles.statPill}>
                            <Icon name="clock-outline" size={13} color={colors.pending} />
                            <Text style={[styles.statText, { color: colors.pending }]}>{pending} pendentes</Text>
                        </View>
                    )}
                </View>
            </View>

            <FlatList
                data={members}
                keyExtractor={item => item.id}
                renderItem={renderMember}
                contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Icon name="account-off-outline" size={48} color={colors.textMuted} />
                        <Text style={styles.emptyText}>Nenhum membro ainda</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { paddingTop: 16, paddingBottom: 20, paddingHorizontal: 20 },
    headerTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 10 },
    statsRow: { flexDirection: 'row', gap: 8 },
    statPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statText: { fontSize: 12, fontWeight: '700' },
    memberCard: {
        backgroundColor: colors.surface,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: { color: '#fff', fontWeight: '800', fontSize: 15 },
    nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
    name: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
    email: { fontSize: 12, color: colors.textMuted },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: { fontSize: 11, fontWeight: '700' },
    empty: { alignItems: 'center', marginTop: 60, gap: 12 },
    emptyText: { fontSize: 16, color: colors.textMuted },
});