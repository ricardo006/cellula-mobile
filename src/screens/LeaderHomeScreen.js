import { mockCells } from '@/src/mock/mockData';
import { colors } from '@/src/utils/colors';
import { useState } from 'react';
import {
    Modal,
    ScrollView, StatusBar, StyleSheet,
    Text,
    TextInput,
    TouchableOpacity, View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function LeaderHomeScreen({ user }) {
    const [cells] = useState(mockCells.filter(c => c.leaderId === user.id || (c.traineeIds && c.traineeIds.includes(user.id))));
    const [showMeetingModal, setShowMeetingModal] = useState(false);
    const [selectedCell, setSelectedCell] = useState(null);
    const [meetingOrder, setMeetingOrder] = useState({});

    const pendingTasks = [
        { id: '1', title: 'Relatório de presença pendente', cell: 'Célula Graça', description: 'Semana passada', type: 'attendance' },
        { id: '2', title: '3 novos pedidos de membro', cell: 'Célula Vida', description: 'Revisar visitantes pendentes', type: 'requests' }
    ];

    const defineMeetingOrder = (cell) => {
        setSelectedCell(cell);
        setShowMeetingModal(true);
    };

    const saveMeetingOrder = () => {
        console.log('Ordem da reunião salva:', { cellId: selectedCell?.id, ...meetingOrder });
        setShowMeetingModal(false);
        // Aqui você salvaria no backend
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.appName}>Agape</Text>
                    <Text style={styles.greeting}>Good Morning, {user.name}</Text>
                    <Text style={styles.subGreeting}>Ready for your cell groups today?</Text>
                </View>
                <TouchableOpacity style={styles.profileButton}>
                    <Icon name="account-circle" size={40} color={colors.accentLight} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
                {/* Suas Células */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Suas Células</Text>
                        <TouchableOpacity>
                            <Text style={styles.viewAll}>Ver Todas</Text>
                        </TouchableOpacity>
                    </View>

                    {cells.map(cell => (
                        <View key={cell.id} style={styles.cellCard}>
                            <View style={styles.cellHeader}>
                                <Text style={styles.cellName}>{cell.name}</Text>
                                <Text style={styles.memberCount}>👥 {cell.members.length} members</Text>
                            </View>

                            <View style={styles.meetingInfo}>
                                <Text style={styles.nextMeetingLabel}>NEXT MEETING</Text>
                                <Text style={styles.meetingDateTime}>
                                    {cell.meeting.dayOfWeek === new Date().toLocaleDateString('pt-BR', { weekday: 'long' })
                                        ? 'Today' : cell.meeting.dayOfWeek}, {cell.meeting.time}
                                </Text>
                            </View>

                            <TouchableOpacity
                                style={styles.defineOrderButton}
                                onPress={() => defineMeetingOrder(cell)}
                            >
                                <Icon name="calendar-edit" size={16} color={colors.primary} />
                                <Text style={styles.defineOrderText}>Definir Ordem da Reunião</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Pending Tasks */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pending Tasks</Text>

                    {pendingTasks.map(task => (
                        <View key={task.id} style={styles.taskCard}>
                            <View style={styles.taskHeader}>
                                <Icon name="alert-circle" size={20} color={colors.warning} />
                                <Text style={styles.taskTitle}>{task.title}</Text>
                            </View>
                            <Text style={styles.taskDescription}>
                                {task.cell} - {task.description}
                            </Text>
                            <TouchableOpacity style={styles.taskButton}>
                                <Text style={styles.taskButtonText}>
                                    {task.type === 'attendance' ? 'Fix Now' : 'Review'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* New Invitation Button */}
                <TouchableOpacity style={styles.inviteButton}>
                    <Icon name="email-plus" size={20} color={colors.primary} />
                    <Text style={styles.inviteButtonText}>New Invitation</Text>
                </TouchableOpacity>

                <View style={{ height: 80 }} />
            </ScrollView>

            {/* Modal para definir ordem da reunião */}
            <Modal
                visible={showMeetingModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowMeetingModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Definir Ordem da Reunião</Text>
                        <Text style={styles.modalSubtitle}>{selectedCell?.name}</Text>

                        <ScrollView>
                            {/* Oração Inicial */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>🙏 Oração Inicial</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Quem vai liderar?"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, prayer: { leaderId: text } })}
                                />
                            </View>

                            {/* Louvor */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>🎵 Louvor</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Música e líder"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, worship: { leaderId: text, song: text } })}
                                />
                            </View>

                            {/* Quebra Gelo */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>❄️ Quebra Gelo</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Atividade"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, iceBreaker: { leaderId: text, activity: text } })}
                                />
                            </View>

                            {/* Palavra */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>📖 Palavra (Líder)</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Tema"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, word: { leaderId: user.id, topic: text } })}
                                />
                            </View>

                            {/* Oração pelo Lanche */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>🍽️ Oração pelo Lanche</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Quem vai orar?"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, prayerForMeal: { leaderId: text } })}
                                />
                            </View>

                            {/* Quem leva o Lanche */}
                            <View style={styles.orderItem}>
                                <Text style={styles.orderLabel}>🍪 Quem leva o Lanche</Text>
                                <TextInput
                                    style={styles.orderInput}
                                    placeholder="Nome do membro"
                                    onChangeText={(text) => setMeetingOrder({ ...meetingOrder, snack: { memberId: text, item: text } })}
                                />
                            </View>
                        </ScrollView>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setShowMeetingModal(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.modalButton, styles.saveButton]}
                                onPress={saveMeetingOrder}
                            >
                                <Text style={styles.saveButtonText}>Salvar Ordem</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="home" size={24} color={colors.primary} />
                    <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="view-grid" size={24} color={colors.textMuted} />
                    <Text style={styles.navText}>Cells</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="clipboard-list" size={24} color={colors.textMuted} />
                    <Text style={styles.navText}>Tasks</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="account" size={24} color={colors.textMuted} />
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: {
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingTop: 52,
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    appName: { fontSize: 20, fontWeight: 'bold', color: colors.accentLight, marginBottom: 4 },
    greeting: { fontSize: 24, fontWeight: 'bold', color: colors.textInverse },
    subGreeting: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
    profileButton: { padding: 4 },
    scroll: { flex: 1 },
    section: { paddingHorizontal: 16, marginTop: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary },
    viewAll: { fontSize: 14, color: colors.primary, fontWeight: '600' },
    cellCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    cellHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    cellName: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary },
    memberCount: { fontSize: 14, color: colors.textSecondary },
    meetingInfo: { marginBottom: 12 },
    nextMeetingLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600', letterSpacing: 0.5 },
    meetingDateTime: { fontSize: 16, fontWeight: '600', color: colors.textPrimary, marginTop: 2 },
    defineOrderButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary + '10',
        paddingVertical: 10,
        borderRadius: 12,
        gap: 8,
        marginTop: 8,
    },
    defineOrderText: { color: colors.primary, fontWeight: '600', fontSize: 14 },
    taskCard: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 3,
        borderLeftColor: colors.warning,
    },
    taskHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
    taskTitle: { fontSize: 15, fontWeight: '600', color: colors.textPrimary, flex: 1 },
    taskDescription: { fontSize: 13, color: colors.textSecondary, marginBottom: 12 },
    taskButton: {
        backgroundColor: colors.warning,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    taskButtonText: { color: '#fff', fontWeight: '600', fontSize: 12 },
    inviteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.surface,
        marginHorizontal: 16,
        marginTop: 16,
        padding: 16,
        borderRadius: 12,
        gap: 8,
        borderWidth: 1,
        borderColor: colors.primary,
        borderStyle: 'dashed',
    },
    inviteButtonText: { color: colors.primary, fontWeight: '600' },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        backgroundColor: colors.surface,
        paddingVertical: 12,
        paddingBottom: 24,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    navItem: { flex: 1, alignItems: 'center', gap: 4 },
    navText: { fontSize: 11, color: colors.textMuted },
    navTextActive: { color: colors.primary, fontWeight: '600' },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        maxHeight: '80%',
    },
    modalTitle: { fontSize: 20, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 4 },
    modalSubtitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 20 },
    orderItem: { marginBottom: 16 },
    orderLabel: { fontSize: 14, fontWeight: '600', color: colors.textPrimary, marginBottom: 8 },
    orderInput: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        backgroundColor: colors.background,
    },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
    modalButton: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
    cancelButton: { backgroundColor: colors.border },
    cancelButtonText: { color: colors.textSecondary, fontWeight: '600' },
    saveButton: { backgroundColor: colors.primary },
    saveButtonText: { color: '#fff', fontWeight: '600' },
});