import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../../src/utils/colors';

export default function RegisterScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = () => {
        router.push('/auth/verify-email');
    };

    return (
        <>
            <Stack.Screen options={{ title: 'Criar conta' }} />
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                    {/* <TouchableOpacity style={styles.back} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={22} color={colors.primary} />
                    </TouchableOpacity> */}

                    <Text style={styles.title}>Criar conta</Text>
                    <Text style={styles.subtitle}>Junte-se à comunidade Ágape</Text>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Nome completo</Text>
                            <View style={styles.inputWrap}>
                                <Ionicons name="person-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                                <TextInput style={styles.input} placeholder="Seu nome" placeholderTextColor={colors.textMuted} value={name} onChangeText={setName} />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>E-mail</Text>
                            <View style={styles.inputWrap}>
                                <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                                <TextInput style={styles.input} placeholder="seu@email.com" placeholderTextColor={colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Senha</Text>
                            <View style={styles.inputWrap}>
                                <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                                <TextInput style={styles.input} placeholder="Mínimo 8 caracteres" placeholderTextColor={colors.textMuted} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                                    <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.btnPrimary} onPress={handleRegister}>
                            <Text style={styles.btnPrimaryText}>Criar conta</Text>
                        </TouchableOpacity>

                        <Text style={styles.terms}>
                            Ao se cadastrar você concorda com os{' '}
                            <Text style={styles.termsLink}>Termos de Uso</Text>
                            {' '}e{' '}
                            <Text style={styles.termsLink}>Política de Privacidade</Text>
                        </Text>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Já tem conta? </Text>
                        <TouchableOpacity onPress={() => router.push('/auth/login')}>
                            <Text style={styles.footerLink}>Entrar</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: colors.background, padding: 28, paddingTop: 60 },
    back: { marginBottom: 32, alignSelf: 'flex-start', padding: 4 },
    title: { fontSize: 28, fontWeight: '800', color: colors.textPrimary, marginBottom: 6 },
    subtitle: { fontSize: 15, color: colors.textSecondary, marginBottom: 36 },
    form: { gap: 16 },
    inputGroup: { gap: 6 },
    label: { fontSize: 13, fontWeight: '600', color: colors.textPrimary },
    inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14 },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, paddingVertical: 14, fontSize: 15, color: colors.textPrimary },
    eyeBtn: { padding: 4 },
    btnPrimary: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginTop: 8, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    terms: { fontSize: 12, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
    termsLink: { color: colors.primary, fontWeight: '600' },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 36 },
    footerText: { color: colors.textSecondary, fontSize: 14 },
    footerLink: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});