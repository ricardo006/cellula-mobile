// app/welcome.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../src/utils/colors';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Ionicons name="people-circle" size={100} color={colors.primary} />
                <Text style={styles.title}>Agape</Text>
                <Text style={styles.subtitle}>Conectando pessoas através de células</Text>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/leader/home')}  // 🔴 MUDOU: agora é /leader/home
                >
                    <Text style={styles.buttonText}>Entrar como Líder</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.buttonSecondary]}
                    onPress={() => router.push('/member/home')}
                >
                    <Text style={styles.buttonSecondaryText}>Entrar como Membro</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.buttonVisitor]}
                    onPress={() => router.push('/visitor/search')}
                >
                    <Ionicons name="search" size={20} color="#fff" style={{ marginRight: 10 }} />
                    <Text style={styles.buttonText}>Sou Visitante (Buscar Células)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.buttonOutline]}
                    onPress={() => router.push('/plan/selection')}
                >
                    <Text style={styles.buttonOutlineText}>Assinar Plano (Igreja)</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
        justifyContent: 'space-around',
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: colors.primary,
        marginTop: 10,
    },
    subtitle: {
        fontSize: 16,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: 20,
    },
    buttonContainer: {
        width: '100%',
    },
    button: {
        backgroundColor: colors.primary,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 12,
        marginBottom: 15,
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
    },
    buttonSecondary: {
        backgroundColor: colors.secondary,
    },
    buttonVisitor: {
        backgroundColor: '#34C759',
    },
    buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.primary,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonSecondaryText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonOutlineText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
});