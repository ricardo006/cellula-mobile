import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../utils/colors';

import CellDetailScreen from '../screens/CellDetailScreen';
import HomeScreen from '../screens/HomeScreen';
import InviteScreen from '../screens/Invitescreen';
import MembersScreen from '../screens/MembersScreen';
import PlanSelectionScreen from '../screens/PlanSelectionScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: colors.textInverse,
                headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            }}
        >
            <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CellDetail" component={CellDetailScreen} options={{ title: 'Célula', headerBackTitleVisible: false }} />
            <Stack.Screen name="Members" component={MembersScreen} options={{ title: 'Membros', headerBackTitleVisible: false }} />
            <Stack.Screen name="Invite" component={InviteScreen} options={{ title: 'Convidar', headerBackTitleVisible: false }} />
        </Stack.Navigator>
    );
}

function PlansStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: colors.textInverse,
                headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            }}
        >
            <Stack.Screen name="PlansMain" component={PlanSelectionScreen} options={{ title: 'Planos' }} />
        </Stack.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: colors.surface,
                        borderTopColor: colors.border,
                        borderTopWidth: 1,
                        height: 62,
                        paddingBottom: 8,
                        paddingTop: 6,
                    },
                    tabBarActiveTintColor: colors.primary,
                    tabBarInactiveTintColor: colors.textMuted,
                    tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
                    tabBarIcon: ({ color, size }) => {
                        let iconName;
                        if (route.name === 'Início') iconName = 'home-variant';
                        else if (route.name === 'Planos') iconName = 'crown';
                        return <Icon name={iconName} size={size} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Início" component={HomeStack} />
                <Tab.Screen name="Planos" component={PlansStack} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}