import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { AppearanceOption } from '../../components/AppearanceOption';
import { ThemeMode, useTheme } from '../../src/contexts/ThemeContext';
import { useUser } from '../../src/contexts/UserContext';

export default function ProfileScreen() {
    const router = useRouter();
    const { colors, theme, setTheme, isDark } = useTheme();
    const { user, logout, hasCell } = useUser();
    const [showAppearance, setShowAppearance] = useState(false);

    // Dados do usuário (mock - substituir pelos dados reais)
    const userData = {
        name: 'Ricardo Santos',
        role: 'Líder',
        cellName: 'Célula Videira',
        daysInCommunity: 1248,
        tasksCompleted: 84,
        meetingsAttended: 156,
        nextMeeting: {
            day: 'Quinta',
            time: '19:30'
        }
    };

    const handleLogout = async () => {
        await logout();
        router.replace('/auth/welcome');
    };

    const handleThemeChange = (newTheme: ThemeMode) => {
        setTheme(newTheme);
        setShowAppearance(false);
    };

    const menuItems = [
        {
            icon: 'create-outline',
            title: 'Editar Perfil',
            onPress: () => console.log('Editar Perfil'),
        },
        {
            icon: 'notifications-outline',
            title: 'Notificações',
            onPress: () => console.log('Notificações'),
        },
        {
            icon: 'color-palette-outline',
            title: 'Aparência',
            subtitle: theme === 'light' ? 'Claro' : theme === 'dark' ? 'Escuro' : 'Sistema',
            onPress: () => setShowAppearance(true),
        },
        {
            icon: 'help-circle-outline',
            title: 'Ajuda e Suporte',
            onPress: () => console.log('Ajuda e Suporte'),
        },
        {
            icon: 'log-out-outline',
            title: 'Sair',
            onPress: handleLogout,
            textColor: '#EF4444',
            iconColor: '#EF4444',
        },
    ];

    // Estilos dinâmicos baseados no tema
    const dynamicStyles = {
        avatar: {
            ...styles.avatar,
            backgroundColor: isDark ? '#1E1E1E' : '#fff',
            borderColor: isDark ? '#27272A' : '#fff',
        },
        avatarText: {
            ...styles.avatarText,
            color: colors.primary,
        },
        editAvatar: {
            ...styles.editAvatar,
            backgroundColor: isDark ? '#1E1E1E' : '#fff',
            borderColor: colors.primary,
        },
        userName: {
            ...styles.userName,
            color: '#fff',
        },
        userRole: {
            ...styles.userRole,
            color: '#fff',
        },
        menuContainer: {
            ...styles.menuContainer,
            borderColor: colors.border,

        },
        statCard: {
            ...styles.statCard,
            backgroundColor: colors.card,
            borderColor: colors.border,
        },
        section: {
            ...styles.section,
            backgroundColor: colors.card,
            borderColor: colors.border,
        },
        infoLabel: {
            ...styles.infoLabel,
            color: colors.textSecondary,
        },
        infoValue: {
            ...styles.infoValue,
            color: colors.textPrimary,
        },
        sectionTitle: {
            ...styles.sectionTitle,
            color: colors.textPrimary,
        },
        statValue: {
            ...styles.statValue,
            color: colors.textPrimary,
        },
        statLabel: {
            ...styles.statLabel,
            color: colors.textSecondary,
        },
        cellButton: {
            ...styles.cellButton,
            backgroundColor: colors.primary + '10',
        },
        cellButtonText: {
            ...styles.cellButtonText,
            color: colors.primary,
        },
        menuItem: {
            ...styles.menuItem,
            backgroundColor: colors.card,
            borderColor: colors.border,
        },
        menuTitle: {
            ...styles.menuTitle,
            color: colors.textPrimary,
        },
        menuSubtitle: {
            ...styles.menuSubtitle,
            color: colors.textSecondary,
        },
        versionText: {
            ...styles.versionText,
            color: colors.textMuted,
        },
        modalOverlay: {
            ...styles.modalOverlay,
            backgroundColor: isDark ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.5)',
        },
        modalContent: {
            ...styles.modalContent,
            backgroundColor: colors.background,
        },
        modalTitle: {
            ...styles.modalTitle,
            color: colors.textPrimary,
        },
    };

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: colors.background }]}
            showsVerticalScrollIndicator={false}
        >
            {/* Header com Avatar e Nome */}
            <View style={[styles.header, { backgroundColor: colors.primary }]}>
                <View style={styles.avatarContainer}>
                    <View style={dynamicStyles.avatar}>
                        <Text style={dynamicStyles.avatarText}>
                            {userData.name.split(' ').map(n => n[0]).join('')}
                        </Text>
                    </View>
                    <TouchableOpacity style={dynamicStyles.editAvatar}>
                        <Ionicons name="camera" size={16} color="#fff" />
                    </TouchableOpacity>
                </View>
                <Text style={dynamicStyles.userName}>{userData.name}</Text>
                <Text style={dynamicStyles.userRole}>
                    {userData.role} - {userData.cellName}
                </Text>
            </View>

            {/* Cards de Estatísticas */}
            <View style={styles.statsContainer}>
                <View style={dynamicStyles.statCard}>
                    <Ionicons name="calendar-outline" size={24} color={colors.primary} />
                    <Text style={dynamicStyles.statValue}>{userData.daysInCommunity}</Text>
                    <Text style={dynamicStyles.statLabel}>Dias na Comunidade</Text>
                </View>

                <View style={dynamicStyles.statCard}>
                    <Ionicons name="checkmark-done-outline" size={24} color={colors.primary} />
                    <Text style={dynamicStyles.statValue}>{userData.tasksCompleted}</Text>
                    <Text style={dynamicStyles.statLabel}>Tarefas Concluídas</Text>
                </View>

                <View style={dynamicStyles.statCard}>
                    <Ionicons name="people-outline" size={24} color={colors.primary} />
                    <Text style={dynamicStyles.statValue}>{userData.meetingsAttended}</Text>
                    <Text style={dynamicStyles.statLabel}>Encontros Participados</Text>
                </View>
            </View>

            {/* Informações da Célula */}
            <View style={dynamicStyles.section}>
                <Text style={dynamicStyles.sectionTitle}>Informações da Célula</Text>

                <View style={styles.infoRow}>
                    <Text style={dynamicStyles.infoLabel}>GRUPO ATIVO</Text>
                    <Text style={dynamicStyles.infoValue}>{userData.cellName}</Text>
                </View>

                <View style={[styles.infoRow, styles.lastInfoRow]}>
                    <Text style={dynamicStyles.infoLabel}>Próximo Encontro</Text>
                    <Text style={dynamicStyles.infoValue}>
                        {userData.nextMeeting.day}, {userData.nextMeeting.time}h
                    </Text>
                </View>

                <TouchableOpacity
                    style={dynamicStyles.cellButton}
                    onPress={() => router.push('/cell/1')}
                >
                    <Text style={dynamicStyles.cellButtonText}>Ver Detalhes da Célula</Text>
                    <Ionicons name="arrow-forward" size={18} color={colors.primary} />
                </TouchableOpacity>
            </View>

            {/* Menu de Opções */}
            <View style={dynamicStyles.menuContainer}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            dynamicStyles.menuItem,
                            { borderBottomWidth: index === menuItems.length - 1 ? 0 : 1 }
                        ]}
                        onPress={item.onPress}
                        activeOpacity={0.7}
                    >
                        <View style={styles.menuLeft}>
                            <Ionicons
                                name={item.icon as any}
                                size={22}
                                color={item.iconColor || colors.textSecondary}
                            />
                            <View>
                                <Text style={dynamicStyles.menuTitle}>{item.title}</Text>
                                {item.subtitle && (
                                    <Text style={dynamicStyles.menuSubtitle}>{item.subtitle}</Text>
                                )}
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Versão do App */}
            <View style={styles.footer}>
                <Text style={dynamicStyles.versionText}>
                    Versão 1.0.0
                </Text>
            </View>

            {/* Modal de Aparência */}
            {showAppearance && (
                <TouchableOpacity
                    style={dynamicStyles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowAppearance(false)}
                >
                    <View style={dynamicStyles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={dynamicStyles.modalTitle}>Aparência</Text>
                            <TouchableOpacity onPress={() => setShowAppearance(false)}>
                                <Ionicons name="close" size={24} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.appearanceOptions}>
                            <AppearanceOption
                                title="Claro"
                                value="light"
                                icon="sunny-outline"
                                isSelected={theme === 'light'}
                                onPress={() => handleThemeChange('light')}
                            />
                            <AppearanceOption
                                title="Escuro"
                                value="dark"
                                icon="moon-outline"
                                isSelected={theme === 'dark'}
                                onPress={() => handleThemeChange('dark')}
                            />
                            <AppearanceOption
                                title="Sistema"
                                value="system"
                                icon="phone-portrait-outline"
                                isSelected={theme === 'system'}
                                onPress={() => handleThemeChange('system')}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 32,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    avatarText: {
        fontSize: 36,
        fontWeight: '700',
    },
    editAvatar: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
    },
    userName: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    userRole: {
        fontSize: 14,
        opacity: 0.9,
    },
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginTop: 20,
        gap: 12,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: 30,
        borderWidth: 1,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    statValue: {
        fontSize: 22,
        fontWeight: '700',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 10,
        marginTop: 4,
        textAlign: 'center',
    },
    section: {
        marginHorizontal: 16,
        marginTop: 24,
        padding: 20,
        borderRadius: 30,
        borderWidth: 1,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'transparent',
    },
    lastInfoRow: {
        borderBottomWidth: 0,
    },
    infoLabel: {
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '500',
    },
    cellButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderRadius: 20,
        marginTop: 16,
    },
    cellButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
    menuContainer: {
        marginHorizontal: 16,
        marginTop: 24,
        marginBottom: 32,
        borderRadius: 30,
        overflow: 'hidden',
        borderWidth: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    menuTitle: {
        fontSize: 15,
        fontWeight: '500',
    },
    menuSubtitle: {
        fontSize: 12,
        marginTop: 2,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 32,
    },
    versionText: {
        fontSize: 12,
    },
    modalOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '85%',
        borderRadius: 24,
        padding: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
    },
    appearanceOptions: {
        justifyContent: 'space-between',
        gap: 12,
        width: '100%',
    },
});