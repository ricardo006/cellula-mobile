import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../../src/utils/colors';

export default function VerifyEmailScreen() {
    const router = useRouter();
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const inputs = useRef<(TextInput | null)[]>([]);

    const handleChange = (text: string, index: number) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);
        if (text && index < 5) inputs.current[index + 1]?.focus();
    };

    const handleVerify = () => {
        router.replace('/welcome');
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.back} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={22} color={colors.primary} />
            </TouchableOpacity>

            <View style={styles.iconWrap}>
                <Ionicons name="mail" size={48} color={colors.primary} />
            </View>

            <Text style={styles.title}>Verifique seu e-mail</Text>
            <Text style={styles.subtitle}>
                Enviamos um código de 6 dígitos para o seu e-mail. Digite-o abaixo para confirmar sua conta.
            </Text>

            <View style={styles.codeRow}>
                {code.map((digit, i) => (
                    <TextInput
                        key={i}
                        ref={(ref) => { inputs.current[i] = ref; }}
                        style={[styles.codeInput, digit ? styles.codeInputFilled : null]}
                        value={digit}
                        onChangeText={(t) => handleChange(t.slice(-1), i)}
                        keyboardType="numeric"
                        maxLength={1}
                        textAlign="center"
                    />
                ))}
            </View>

            <TouchableOpacity style={styles.btnPrimary} onPress={handleVerify}>
                <Text style={styles.btnPrimaryText}>Verificar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resendBtn}>
                <Text style={styles.resendText}>Não recebeu? <Text style={styles.resendLink}>Reenviar código</Text></Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 28, paddingTop: 60 },
    back: { marginBottom: 32, alignSelf: 'flex-start', padding: 4 },
    iconWrap: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#eff6ff', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 24 },
    title: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, textAlign: 'center', marginBottom: 10 },
    subtitle: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: 40 },
    codeRow: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 36 },
    codeInput: { width: 48, height: 56, borderRadius: 12, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, fontSize: 22, fontWeight: '700', color: colors.textPrimary },
    codeInputFilled: { borderColor: colors.primary, backgroundColor: '#eff6ff' },
    btnPrimary: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    resendBtn: { alignItems: 'center', marginTop: 24 },
    resendText: { color: colors.textSecondary, fontSize: 14 },
    resendLink: { color: colors.primary, fontWeight: '700' },
});