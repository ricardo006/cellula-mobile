import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../src/utils/colors';

export default function AuthWelcomeScreen() {
    const router = useRouter();

    return (
        <>
            <Stack.Screen options={{ title: 'Bem Vindo' }} />

            <View style={styles.container}>
                <View style={styles.hero}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="people" size={64} color="#fff" />
                    </View>
                    <Text style={styles.brand}>Ágape</Text>
                    <Text style={styles.tagline}>Conectando pessoas através de células</Text>
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push('/auth/login')}>
                        <Text style={styles.btnPrimaryText}>Entrar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.btnSecondary} onPress={() => router.push('/auth/register')}>
                        <Text style={styles.btnSecondaryText}>Criar conta</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.btnGhost} onPress={() => router.push('/visitor/feed')}>
                        <Ionicons name="eye-outline" size={18} color={colors.textSecondary} style={{ marginRight: 8 }} />
                        <Text style={styles.btnGhostText}>Visitante</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, justifyContent: 'space-between', paddingVertical: 60, paddingHorizontal: 28 },
    hero: { alignItems: 'center', flex: 1, justifyContent: 'center' },
    iconCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 24, shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 12 },
    brand: { fontSize: 44, fontWeight: '800', color: colors.primary, letterSpacing: -1 },
    tagline: { fontSize: 16, color: colors.textSecondary, marginTop: 8, textAlign: 'center' },
    actions: { gap: 12 },
    btnPrimary: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    btnSecondary: { backgroundColor: colors.secondary, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
    btnSecondaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    btnGhost: { backgroundColor: '#eaf0f7', borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14 },
    btnGhostText: { color: colors.textSecondary, fontSize: 14 },
});