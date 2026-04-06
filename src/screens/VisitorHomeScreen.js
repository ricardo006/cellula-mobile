// app/screens/VisitorHomeScreen.tsx
import { colors } from '@/src/utils/colors';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function VisitorHomeScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.appName}>Agape</Text>
                <Text style={styles.title}>Bem-vindo!</Text>
                <Text style={styles.subtitle}>Encontre uma célula perto de você</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.infoCard}>
                    <Icon name="home-heart" size={48} color={colors.primary} />
                    <Text style={styles.infoTitle}>Você não está em nenhuma célula ainda</Text>
                    <Text style={styles.infoText}>
                        Células são pequenos grupos que se reúnem para crescer espiritualmente juntos.
                    </Text>
                </View>

                <TouchableOpacity style={styles.findButton}>
                    <Icon name="magnify" size={20} color="#fff" />
                    <Text style={styles.findButtonText}>Encontrar uma Célula</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.inviteButton}>
                    <Text style={styles.inviteButtonText}>Tenho um código de convite</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { backgroundColor: colors.primary, padding: 20, paddingTop: 52, alignItems: 'center' },
    appName: { fontSize: 28, fontWeight: 'bold', color: colors.accentLight, marginBottom: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)' },
    content: { flex: 1, justifyContent: 'center', padding: 20 },
    infoCard: { backgroundColor: colors.surface, borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 24 },
    infoTitle: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary, marginTop: 16, textAlign: 'center' },
    infoText: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', marginTop: 8 },
    findButton: { flexDirection: 'row', backgroundColor: colors.primary, padding: 16, borderRadius: 12, justifyContent: 'center', gap: 8, marginBottom: 12 },
    findButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    inviteButton: { padding: 16, borderRadius: 12, alignItems: 'center' },
    inviteButtonText: { color: colors.primary, fontWeight: '600' },
});