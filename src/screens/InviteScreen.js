import { useState } from 'react';
import {
    Alert, KeyboardAvoidingView, Platform, ScrollView,
    StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../utils/colors';

export default function InviteScreen({ route, navigation }) {
    const { cell } = route.params;
    const [email, setEmail] = useState('');
    const [invitedList, setInvitedList] = useState([]);
    const [loading, setLoading] = useState(false);

    const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

    const handleInvite = () => {
        if (!isValidEmail(email)) {
            Alert.alert('E-mail inválido', 'Digite um endereço de e-mail válido.');
            return;
        }
        if (invitedList.includes(email)) {
            Alert.alert('Já adicionado', 'Esse e-mail já está na fila de convites.');
            return;
        }
        setInvitedList(prev => [...prev, email]);
        setEmail('');
    };

    const handleSend = () => {
        if (invitedList.length === 0) {
            Alert.alert('Lista vazia', 'Adicione pelo menos um e-mail antes de enviar.');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert(
                'Convites enviados! 🎉',
                `${invitedList.length} convite(s) enviado(s) para ${cell.name}.`,
                [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
        }, 1200);
    };

    const removeFromList = (e) => {
        setInvitedList(prev => prev.filter(x => x !== e));
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={styles.container}>
                {/* Hero */}
                <View style={[styles.hero, { backgroundColor: cell.color }]}>
                    <Icon name="email-fast-outline" size={36} color="#fff" style={{ marginBottom: 8 }} />
                    <Text style={styles.heroTitle}>Convidar membros</Text>
                    <Text style={styles.heroSub}>{cell.name}</Text>
                </View>

                <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
                    <View style={styles.section}>
                        <Text style={styles.label}>E-mail do membro</Text>
                        <View style={styles.inputRow}>
                            <View style={styles.inputWrapper}>
                                <Icon name="email-outline" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="exemplo@email.com"
                                    placeholderTextColor={colors.textMuted}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    returnKeyType="done"
                                    onSubmitEditing={handleInvite}
                                />
                            </View>
                            <TouchableOpacity style={styles.addBtn} onPress={handleInvite}>
                                <Icon name="plus" size={22} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {invitedList.length > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.label}>
                                Fila de convites ({invitedList.length})
                            </Text>
                            {invitedList.map((e, i) => (
                                <View key={i} style={styles.emailChip}>
                                    <Icon name="account-outline" size={16} color={colors.primary} />
                                    <Text style={styles.chipEmail}>{e}</Text>
                                    <TouchableOpacity onPress={() => removeFromList(e)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                                        <Icon name="close-circle" size={18} color={colors.textMuted} />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    )}

                    <View style={styles.infoBox}>
                        <Icon name="information-outline" size={16} color={colors.info} />
                        <Text style={styles.infoText}>
                            Os convidados receberão um e-mail com link para criar uma conta e se juntar à célula.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.sendBtn, loading && { opacity: 0.7 }]}
                        onPress={handleSend}
                        disabled={loading}
                    >
                        <Icon name="send" size={18} color="#fff" />
                        <Text style={styles.sendBtnText}>
                            {loading ? 'Enviando...' : `Enviar ${invitedList.length > 0 ? `(${invitedList.length})` : ''} convite${invitedList.length !== 1 ? 's' : ''}`}
                        </Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    hero: {
        paddingTop: 20,
        paddingBottom: 28,
        alignItems: 'center',
    },
    heroTitle: { fontSize: 22, fontWeight: '800', color: '#fff' },
    heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 4 },

    scroll: { flex: 1 },
    section: {
        backgroundColor: colors.surface,
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    label: { fontSize: 13, fontWeight: '700', color: colors.textSecondary, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 },

    inputRow: { flexDirection: 'row', gap: 10 },
    inputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceAlt,
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    input: { flex: 1, fontSize: 15, color: colors.textPrimary, paddingVertical: 12 },
    addBtn: {
        width: 46,
        height: 46,
        borderRadius: 12,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },

    emailChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.backgroundAlt,
        borderRadius: 10,
        padding: 10,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    chipEmail: { flex: 1, fontSize: 14, color: colors.textPrimary },

    infoBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginHorizontal: 16,
        marginTop: 14,
        backgroundColor: colors.info + '12',
        borderRadius: 12,
        padding: 12,
    },
    infoText: { flex: 1, fontSize: 13, color: colors.info, lineHeight: 18 },

    sendBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: colors.secondary,
        marginHorizontal: 16,
        marginTop: 20,
        borderRadius: 14,
        paddingVertical: 16,
        shadowColor: colors.secondary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    sendBtnText: { fontSize: 16, fontWeight: '800', color: '#fff' },
});