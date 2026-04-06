import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView, StatusBar, StyleSheet,
    Text, TouchableOpacity, View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Cell, mockCells } from '../../src/mock/mockData';
import { colors } from '../../src/utils/colors';

export default function HomeScreen() {
    const router = useRouter();
    const [cells] = useState<Cell[]>(mockCells);

    const handleCellPress = (cellId: string) => {
        console.log('Navegando para célula ID:', cellId);
        router.push(`/cell/${cellId}`);
    }

    return (
        <SafeAreaView style={styles.container}>

            {/* Header como na imagem */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.appName}>Agape</Text>
                    <Text style={styles.greeting}>Good Morning, Leader</Text>
                    <Text style={styles.subGreeting}>Ready for your cell groups today?</Text>
                </View>
                <TouchableOpacity style={styles.avatarButton}>
                    <View style={styles.avatar}>
                        <Icon name="account-circle" size={44} color={colors.primary} />
                    </View>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scroll}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Suas Células Section */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Suas Células</Text>
                        <TouchableOpacity onPress={() => router.push('/leader/cells')}>
                            <Text style={styles.viewAllLink}>Ver Todas</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Card Célula Graça */}
                    <TouchableOpacity
                        style={[styles.cellCard, { backgroundColor: '#E6F4EA' }]}
                        onPress={() => handleCellPress(cells[0]?.id)}
                    >
                        <View style={styles.cellTop}>
                            <View>
                                <Text style={styles.cellName}>Célula Graça</Text>
                                <View style={styles.memberContainer}>
                                    <Icon name="account-group" size={14} color="#6b807b" />
                                    <Text style={styles.memberCount}>12 membros</Text>
                                </View>
                            </View>
                            <View style={styles.iconCircle}>
                                <Icon name="hand-heart" size={18} color='#6b807b' />
                            </View>
                        </View>
                        <View style={styles.meetingBox}>
                            <View style={styles.dot} />
                            <View>
                                <Text style={styles.nextMeetingLabel}>PRÓXIMA CÉLULA</Text>
                                <Text style={styles.meetingTime}>Hoje, 19:30</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Card Célula Vida */}
                    <TouchableOpacity
                        style={[styles.cellCard, { backgroundColor: '#E8EEF9' }]}
                        onPress={() => handleCellPress(cells[1]?.id)}
                    >
                        <View style={styles.cellTop}>
                            <View>
                                <Text style={styles.cellName}>Célula Vida</Text>
                                <View style={styles.memberContainer}>
                                    <Icon name="account-group" size={14} color="#6B7280" />
                                    <Text style={styles.memberCount}>8 membros</Text>
                                </View>
                            </View>
                            <View style={[styles.iconCircle, { backgroundColor: '#DCE7FB' }]}>
                                <Icon name="leaf" size={18} color="#3B82F6" />
                            </View>
                        </View>
                        <View style={styles.meetingBox}>
                            <View style={[styles.dot, { backgroundColor: '#3B82F6' }]} />
                            <View>
                                <Text style={styles.nextMeetingLabel}>PRÓXIMA CÉLULA</Text>
                                <Text style={styles.meetingTime}>Thursday, 20:00</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Pending Tasks Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pending Tasks</Text>

                    {/* Task 1 */}
                    <View style={styles.taskCard}>
                        <View style={[styles.taskIconCircle, { backgroundColor: '#FEE2E2' }]}>
                            <Icon name="alert" size={18} color="#DC2626" />
                        </View>
                        <View style={styles.taskContent}>
                            <Text style={styles.taskTitle}>Attendance report missing</Text>
                            <Text style={styles.taskSubtitle}>Célula Graça - Last week</Text>
                        </View>
                        <TouchableOpacity style={styles.taskButtonSoft}>
                            <Text style={styles.taskButtonTextGreen}>Fix Now</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Task 2 */}
                    <View style={styles.taskCard}>
                        <View style={[styles.taskIconCircle, { backgroundColor: '#DCFCE7' }]}>
                            <Icon name="account-plus" size={18} color="#16A34A" />
                        </View>
                        <View style={styles.taskContent}>
                            <Text style={styles.taskTitle}>3 New member requests</Text>
                            <Text style={styles.taskSubtitle}>
                                Review pending visitors for Célula Vida
                            </Text>
                        </View>
                        <TouchableOpacity style={styles.taskButtonSoft}>
                            <Text style={styles.taskButtonTextGreen}>Review</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* New Invitation Button */}
                <TouchableOpacity
                    style={styles.inviteButton}
                    onPress={() => Alert.alert('Convite', 'Funcionalidade em desenvolvimento')}
                >
                    <Icon name="plus-circle-outline" size={20} color="#FFFFFF" />
                    <Text style={styles.inviteButtonText}>New Invitation</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        marginTop: 26,
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    appName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.primary,
        marginBottom: 8,
    },
    greeting: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    subGreeting: {
        fontSize: 13,
        color: '#888888',
    },
    avatarButton: {
        padding: 4,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        marginBottom: 8,
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    viewAllLink: {
        fontSize: 14,
        color: colors.primary,
        fontWeight: '500',
    },
    cellCard: {
        borderRadius: 20,
        padding: 16,
        marginBottom: 14,
    },
    cellTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    meetingBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 12,
        gap: 10,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#22C55E',
    },
    nextMeetingLabel: {
        fontSize: 10,
        color: '#6B7280',
        fontWeight: '700',
        letterSpacing: 1,
    },
    meetingTime: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    cellName: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    memberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    memberCount: {
        fontSize: 13,
        color: '#888888',
    },
    taskCard: {
        backgroundColor: '#edeef0',
        borderRadius: 18,
        padding: 14,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    taskIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
    },
    taskSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    taskButtonSoft: {
        backgroundColor: '#E5E7EB',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 14,
    },
    taskButtonTextGreen: {
        color: '#166534',
        fontWeight: '600',
        fontSize: 12,
    },
    inviteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0B7A2F',
        marginHorizontal: 20,
        marginTop: 20,
        paddingVertical: 16,
        borderRadius: 28,
        gap: 10,
    },
    inviteButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 16,
    },
});