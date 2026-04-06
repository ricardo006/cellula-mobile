import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function TabLayout() {
    const { colors, isDark } = useTheme();

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarShowLabel: true,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 88,
                    backgroundColor: isDark
                        ? 'rgba(18, 18, 18, 0.98)'
                        : 'rgba(255, 255, 255, 0.98)',
                    borderTopWidth: 0,
                    borderTopLeftRadius: 30,
                    borderTopRightRadius: 30,
                    shadowColor: '#263238',
                    shadowOffset: {
                        width: 0,
                        height: 2,
                    },
                    shadowOpacity: 0.08,
                    shadowRadius: 8,
                    elevation: 2,
                    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
                    paddingTop: 8,
                },
                tabBarItemStyle: {
                    borderRadius: 30,
                    marginHorizontal: 6,
                    marginVertical: 4,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '500',
                    marginTop: 4,
                    marginBottom: 2,
                },
                tabBarIconStyle: {
                    marginTop: 0,
                    marginBottom: 4,
                },
                headerStyle: {
                    backgroundColor: colors.primary,
                },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                headerShadowVisible: false,
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    headerShown: false,
                    title: 'Início',
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.activeTab,
                            focused && {
                                backgroundColor: isDark ? colors.primaryLight : colors.primary,
                                shadowRadius: 4,
                                elevation: 5,
                            }
                        ]}>
                            <Icon
                                name={focused ? "home-variant" : "home-variant-outline"}
                                size={24}
                                color={focused ? '#FFF' : colors.textSecondary}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="cells"
                options={{
                    headerShown: false,
                    title: 'Células',
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.activeTab,
                            focused && {
                                backgroundColor: isDark ? colors.primaryLight : colors.primary,
                                shadowRadius: 4,
                                elevation: 5,
                            }
                        ]}>
                            <Icon
                                name={focused ? "account-group" : "account-group-outline"}
                                size={24}
                                color={focused ? '#FFF' : colors.textSecondary}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="tasks"
                options={{
                    headerShown: false,
                    title: 'Tarefas',
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.activeTab,
                            focused && {
                                backgroundColor: isDark ? colors.primaryLight : colors.primary,
                                shadowRadius: 4,
                                elevation: 5,
                            }
                        ]}>
                            <Icon
                                name={focused ? "checklist" : "checklist"}
                                size={24}
                                color={focused ? '#FFF' : colors.textSecondary}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    headerShown: false,
                    title: 'Perfil',
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.activeTab,
                            focused && {
                                backgroundColor: isDark ? colors.primaryLight : colors.primary,
                                shadowRadius: 4,
                                elevation: 5,
                            }
                        ]}>
                            <Icon
                                name={focused ? "account-circle" : "account-circle-outline"}
                                size={24}
                                color={focused ? '#FFF' : colors.textSecondary}
                            />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    activeTab: {
        width: 60,
        height: 40,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -1,
    },
});

// Estilos adicionais para componentes que usam a tab bar
export const tabBarStyles = StyleSheet.create({
    contentContainer: {
        marginBottom: 90,
    },
    safeArea: {
        flex: 1,
        backgroundColor: 'transparent',
    },
});