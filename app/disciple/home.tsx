// app/disciple/home.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../src/utils/colors';

const MENU_ITEMS = [
    { icon: 'book-outline' as const, label: 'Plano de Leitura', desc: 'Seu progresso diário', route: null },
    { icon: 'people-outline' as const, label: 'Minha Célula', desc: 'Ver grupos e encontros', route: null },
    { icon: 'calendar-outline' as const, label: 'Próximo Encontro', desc: 'Qui, 19:30 — Sala B', route: null },
    { icon: 'chatbubble-outline' as const, label: 'Pedidos de Oração', desc: 'Compartilhe e ore', route: null },
];

export default function DiscipleHomeScreen() {
    const router = useRouter();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Olá, Discípulo 👋</Text>
                    <Text style={styles.subtitle}>Continue sua jornada de fé</Text>
                </View>
                <TouchableOpacity style={styles.avatarBtn}>
                    <Ionicons name="person-circle-outline" size={44} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Ionicons name="flame" size={28} color="#f59e0b" />
                <View style={{ marginLeft: 14, flex: 1 }}>
                    <Text style={styles.cardTitle}>7 dias seguidos</Text>
                    <Text style={styles.cardSub}>Continue sua sequência de leitura!</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Acesso rápido</Text>

            {MENU_ITEMS.map((item, i) => (
                <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.75}>
                    <View style={styles.menuIcon}>
                        <Ionicons name={item.icon} size={22} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        <Text style={styles.menuDesc}>{item.desc}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: 24, paddingTop: 60 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
    greeting: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
    subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
    avatarBtn: { padding: 2 },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff7ed', borderWidth: 1, borderColor: '#fed7aa', borderRadius: 16, padding: 18, marginBottom: 28 },
    cardTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
    cardSub: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 14 },
    menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
    menuIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#eff6ff', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
    menuLabel: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
    menuDesc: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});