import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../src/contexts/ThemeContext';
import { useUser } from '../../src/contexts/UserContext';
import { Cell, mockCells } from '../../src/mock/mockData';

export default function HomeScreen() {
    const router = useRouter();
    const { colors, isDark } = useTheme();
    const { user } = useUser();
    const [cells] = useState<Cell[]>(mockCells);

    const handleCellPress = (cellId: string) => {
        console.log('Navegando para célula ID:', cellId);
        router.push(`/cell/${cellId}`);
    };

    // Determinar saudação baseada na hora do dia
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Bom dia';
        if (hour < 18) return 'Boa tarde';
        return 'Boa noite';
    };

    const userName = user?.name?.split(' ')[0] || 'Líder';

    // Estilos dinâmicos
    const dynamicStyles = {
        container: {
            ...styles.container,
            backgroundColor: colors.backgroundSecondary,
        },
        header: {
            ...styles.header,
            borderBottomColor: colors.border,
        },
        appName: {
            ...styles.appName,
            color: colors.primary,
        },
        greeting: {
            ...styles.greeting,
            color: colors.textPrimary,
        },
        subGreeting: {
            ...styles.subGreeting,
            color: colors.textSecondary,
        },
        sectionTitle: {
            ...styles.sectionTitle,
            color: colors.textPrimary,
        },
        viewAllLink: {
            ...styles.viewAllLink,
            color: colors.primary,
        },
        cellCard: {
            ...styles.cellCard,
        },
        meetingBox: {
            ...styles.meetingBox,
            backgroundColor: isDark ? colors.backgroundSecondary : '#FFFFFF',
        },
        nextMeetingLabel: {
            ...styles.nextMeetingLabel,
            color: colors.textMuted,
        },
        meetingTime: {
            ...styles.meetingTime,
            color: colors.textPrimary,
        },
        cellName: {
            ...styles.cellName,
            color: colors.textPrimary,
        },
        memberCount: {
            ...styles.memberCount,
            color: colors.textSecondary,
        },
        taskCard: {
            ...styles.taskCard,
            backgroundColor: isDark ? colors.backgroundTertiary : '#EDEEF0',
        },
        taskTitle: {
            ...styles.taskTitle,
            color: colors.textPrimary,
        },
        taskSubtitle: {
            ...styles.taskSubtitle,
            color: colors.textSecondary,
        },
        taskButtonSoft: {
            ...styles.taskButtonSoft,
            backgroundColor: isDark ? colors.border : '#E5E7EB',
        },
        taskButtonTextGreen: {
            ...styles.taskButtonTextGreen,
            color: colors.primary,
        },
        inviteButton: {
            ...styles.inviteButton,
            backgroundColor: colors.primary,
        },
        inviteButtonText: {
            ...styles.inviteButtonText,
            color: '#FFFFFF',
        },
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.backgroundSecondary }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { borderBottomColor: colors.border }]}>
                <View>
                    <Text style={[styles.appName, { color: colors.primary }]}>Floock</Text>
                    <Text style={[styles.greeting, { color: colors.textPrimary }]}>
                        {getGreeting()}, {userName}
                    </Text>
                    <Text style={[styles.subGreeting, { color: colors.textSecondary }]}>
                        Pronto para os encontros de hoje?
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.avatarButton}
                    onPress={() => router.push('/leader/profile')}
                >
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
                        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Suas Células</Text>
                        <TouchableOpacity onPress={() => router.push('/leader/cells')}>
                            <Text style={[styles.viewAllLink, { color: colors.primary }]}>Ver Todas</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Card Célula Graça */}
                    <TouchableOpacity
                        style={[styles.cellCard, { backgroundColor: isDark ? colors.backgroundTertiary : '#E6F4EA' }]}
                        onPress={() => handleCellPress(cells[0]?.id)}
                    >
                        <View style={styles.cellTop}>
                            <View>
                                <Text style={[styles.cellName, { color: colors.textPrimary }]}>Célula Graça</Text>
                                <View style={styles.memberContainer}>
                                    <Icon name="account-group" size={14} color={colors.textSecondary} />
                                    <Text style={[styles.memberCount, { color: colors.textSecondary }]}>12 membros</Text>
                                </View>
                            </View>
                            <View style={styles.iconCircle}>
                                <Icon name="hand-heart" size={18} color={colors.primary} />
                            </View>
                        </View>
                        <View style={[styles.meetingBox, { backgroundColor: isDark ? colors.backgroundSecondary : '#FFFFFF' }]}>
                            <View style={[styles.dot, { backgroundColor: colors.success }]} />
                            <View>
                                <Text style={[styles.nextMeetingLabel, { color: colors.textMuted }]}>PRÓXIMA CÉLULA</Text>
                                <Text style={[styles.meetingTime, { color: colors.textPrimary }]}>Hoje, 19:30</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    {/* Card Célula Vida */}
                    <TouchableOpacity
                        style={[styles.cellCard, { backgroundColor: isDark ? colors.backgroundTertiary : '#E8EEF9' }]}
                        onPress={() => handleCellPress(cells[1]?.id)}
                    >
                        <View style={styles.cellTop}>
                            <View>
                                <Text style={[styles.cellName, { color: colors.textPrimary }]}>Célula Vida</Text>
                                <View style={styles.memberContainer}>
                                    <Icon name="account-group" size={14} color={colors.textSecondary} />
                                    <Text style={[styles.memberCount, { color: colors.textSecondary }]}>8 membros</Text>
                                </View>
                            </View>
                            <View style={[styles.iconCircle, { backgroundColor: isDark ? colors.primaryLight : '#DCE7FB' }]}>
                                <Icon name="leaf" size={18} color={colors.primary} />
                            </View>
                        </View>
                        <View style={[styles.meetingBox, { backgroundColor: isDark ? colors.backgroundSecondary : '#FFFFFF' }]}>
                            <View style={[styles.dot, { backgroundColor: colors.info }]} />
                            <View>
                                <Text style={[styles.nextMeetingLabel, { color: colors.textMuted }]}>PRÓXIMA CÉLULA</Text>
                                <Text style={[styles.meetingTime, { color: colors.textPrimary }]}>Quinta, 20:00</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Tarefas Pendentes Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Tarefas Pendentes</Text>

                    {/* Task 1 */}
                    <View style={[styles.taskCard, { backgroundColor: isDark ? colors.backgroundTertiary : '#EDEEF0' }]}>
                        <View style={[styles.taskIconCircle, { backgroundColor: isDark ? '#7F1D1D' : '#FEE2E2' }]}>
                            <Icon name="alert" size={18} color={colors.error} />
                        </View>
                        <View style={styles.taskContent}>
                            <Text style={[styles.taskTitle, { color: colors.textPrimary }]}>Relatório de presença pendente</Text>
                            <Text style={[styles.taskSubtitle, { color: colors.textSecondary }]}>Célula Graça - Semana passada</Text>
                        </View>
                        <TouchableOpacity style={[styles.taskButtonSoft, { backgroundColor: isDark ? colors.border : '#E5E7EB' }]}>
                            <Text style={[styles.taskButtonTextGreen, { color: colors.primary }]}>Resolver</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Task 2 */}
                    <View style={[styles.taskCard, { backgroundColor: isDark ? colors.backgroundTertiary : '#EDEEF0' }]}>
                        <View style={[styles.taskIconCircle, { backgroundColor: isDark ? '#14532D' : '#DCFCE7' }]}>
                            <Icon name="account-plus" size={18} color={colors.success} />
                        </View>
                        <View style={styles.taskContent}>
                            <Text style={[styles.taskTitle, { color: colors.textPrimary }]}>3 novas solicitações de membros</Text>
                            <Text style={[styles.taskSubtitle, { color: colors.textSecondary }]}>
                                Revisar visitantes pendentes para Célula Vida
                            </Text>
                        </View>
                        <TouchableOpacity style={[styles.taskButtonSoft, { backgroundColor: isDark ? colors.border : '#E5E7EB' }]}>
                            <Text style={[styles.taskButtonTextGreen, { color: colors.primary }]}>Revisar</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Botão Novo Convite */}
                <TouchableOpacity
                    style={[styles.inviteButton, { backgroundColor: colors.primary }]}
                    onPress={() => Alert.alert('Convite', 'Funcionalidade em desenvolvimento')}
                >
                    <Icon name="plus-circle-outline" size={20} color="#FFFFFF" />
                    <Text style={[styles.inviteButtonText, { color: '#FFFFFF' }]}>Novo Convite</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    },
    appName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    greeting: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subGreeting: {
        fontSize: 13,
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
    },
    viewAllLink: {
        fontSize: 14,
        fontWeight: '500',
    },
    cellCard: {
        borderRadius: 30,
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
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    meetingBox: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 20,
        padding: 12,
        gap: 10,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 6,
    },
    nextMeetingLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1,
    },
    meetingTime: {
        fontSize: 14,
        fontWeight: '600',
    },
    cellName: {
        fontSize: 17,
        fontWeight: '600',
    },
    memberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    memberCount: {
        fontSize: 13,
    },
    taskCard: {
        borderRadius: 30,
        padding: 14,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    taskIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    taskSubtitle: {
        fontSize: 12,
        marginTop: 2,
    },
    taskButtonSoft: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 14,
    },
    taskButtonTextGreen: {
        fontWeight: '600',
        fontSize: 12,
    },
    inviteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 42,
        paddingVertical: 16,
        borderRadius: 30,
        gap: 10,
    },
    inviteButtonText: {
        fontWeight: '600',
        fontSize: 16,
    },
});