import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { mockCells } from '../../../src/mock/mockData';
import { colors } from '../../../src/utils/colors';

const GREEN = '#0B7A2F';
const GREEN_LIGHT = '#D1FAE5';

interface Member {
    id: string;
    name: string;
    role: string;
}

interface Momento {
    id: string;
    nome: string;
    descricao: string;
    icon: keyof typeof Ionicons.glyphMap;
    membroId: string | null;
    membroNome: string | null;
    ordem: number;
}

// Os 7 momentos da célula com ícones CORRETOS do Ionicons
const MOMENTOS_PADRAO: Momento[] = [
    { id: '1', nome: 'Oração Inicial', descricao: 'Abertura espiritual e entrega do encontro', icon: 'heart-outline', membroId: null, membroNome: null, ordem: 1 },
    { id: '2', nome: 'Versículo de Abertura', descricao: 'Leitura e meditação da Palavra', icon: 'book-outline', membroId: null, membroNome: null, ordem: 2 },
    { id: '3', nome: 'Quebra-gelo', descricao: 'Dinâmica de integração', icon: 'happy-outline', membroId: null, membroNome: null, ordem: 3 },
    { id: '4', nome: 'Louvor', descricao: 'Momento de adoração', icon: 'musical-notes-outline', membroId: null, membroNome: null, ordem: 4 },
    { id: '5', nome: 'Palavra', descricao: 'Estudo e ensino bíblico', icon: 'chatbubble-outline', membroId: null, membroNome: null, ordem: 5 },
    { id: '6', nome: 'Oração pelo Lanche', descricao: 'Gratidão pela provisão', icon: 'restaurant-outline', membroId: null, membroNome: null, ordem: 6 },
    { id: '7', nome: 'Lanche', descricao: 'Comunhão e confraternização', icon: 'cafe-outline', membroId: null, membroNome: null, ordem: 7 },
];

export default function FuncoesScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const cell = mockCells.find(c => c.id === id) ?? mockCells[0];

    const membros: Member[] = cell.members.map(m => ({
        id: m.id,
        name: m.name,
        role: m.role,
    }));

    const [momentos, setMomentos] = useState<Momento[]>(MOMENTOS_PADRAO);
    const [reordering, setReordering] = useState(false);

    const moveItem = (index: number, direction: 'up' | 'down') => {
        const newItems = [...momentos];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newItems.length) return;

        [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];

        newItems.forEach((item, idx) => { item.ordem = idx + 1; });

        setMomentos(newItems);
    };

    const handleAtribuir = (momentoId: string, membro: Member) => {
        setMomentos(prev => prev.map(m =>
            m.id === momentoId
                ? { ...m, membroId: membro.id, membroNome: membro.name }
                : m
        ));
    };

    const handleRemover = (momentoId: string) => {
        setMomentos(prev => prev.map(m =>
            m.id === momentoId
                ? { ...m, membroId: null, membroNome: null }
                : m
        ));
    };

    const salvarOrdem = () => {
        Alert.alert('Ordem salva!', 'A ordem dos momentos foi atualizada.');
        setReordering(false);
    };

    const estatisticas = {
        atribuidos: momentos.filter(m => m.membroId).length,
        total: momentos.length,
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Header */}
                <View style={styles.headerRow}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
                    </TouchableOpacity>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.pageTitle}>Distribuição de Funções</Text>
                        <Text style={styles.pageSubtitle}>Atribua responsabilidades para cada momento da célula.</Text>
                    </View>
                </View>

                {/* Botão Reordenar */}
                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.actionBtnGray]}
                        onPress={() => setReordering(!reordering)}
                    >
                        <Ionicons name="reorder-three-outline" size={18} color={colors.textSecondary} />
                        <Text style={styles.actionBtnGrayText}>
                            {reordering ? 'Cancelar' : 'Reordenar Momentos'}
                        </Text>
                    </TouchableOpacity>

                    {reordering && (
                        <TouchableOpacity
                            style={[styles.actionBtn, styles.actionBtnGreen]}
                            onPress={salvarOrdem}
                        >
                            <Ionicons name="checkmark" size={18} color="#fff" />
                            <Text style={styles.actionBtnGreenText}>Salvar Ordem</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Lista dos momentos */}
                <Text style={styles.sectionTitle}>Momentos da Célula</Text>
                <Text style={styles.sectionSubtitle}>
                    A ordem atual define o fluxo do encontro. Reorganize conforme necessário.
                </Text>

                {momentos.map((momento, index) => (
                    <View key={momento.id} style={styles.momentoCard}>
                        <View style={styles.momentoHeader}>
                            <View style={styles.ordemBadge}>
                                <Text style={styles.ordemNumero}>{momento.ordem}</Text>
                            </View>
                            <View style={styles.momentoIcon}>
                                <Ionicons name={momento.icon} size={22} color={GREEN} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.momentoNome}>{momento.nome}</Text>
                                <Text style={styles.momentoDescricao}>{momento.descricao}</Text>
                            </View>
                            {reordering && (
                                <View style={styles.reorderControls}>
                                    <TouchableOpacity
                                        style={[styles.reorderBtn, index === 0 && styles.reorderBtnDisabled]}
                                        onPress={() => moveItem(index, 'up')}
                                        disabled={index === 0}
                                    >
                                        <Ionicons name="chevron-up" size={16} color={index === 0 ? '#CBD5E1' : GREEN} />
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[styles.reorderBtn, index === momentos.length - 1 && styles.reorderBtnDisabled]}
                                        onPress={() => moveItem(index, 'down')}
                                        disabled={index === momentos.length - 1}
                                    >
                                        <Ionicons name="chevron-down" size={16} color={index === momentos.length - 1 ? '#CBD5E1' : GREEN} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>

                        {/* Atribuição de responsável */}
                        <View style={styles.atribuicaoSection}>
                            <Text style={styles.atribuicaoLabel}>Responsável:</Text>
                            {momento.membroNome ? (
                                <View style={styles.membroAtribuido}>
                                    <Ionicons name="person-circle" size={18} color={GREEN} />
                                    <Text style={styles.membroAtribuidoNome}>{momento.membroNome}</Text>
                                    <TouchableOpacity onPress={() => handleRemover(momento.id)}>
                                        <Ionicons name="close-circle" size={18} color={colors.danger} />
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <View style={styles.atribuirContainer}>
                                    <Text style={styles.naoAtribuido}>Ninguém atribuído</Text>
                                    <View style={styles.membrosLista}>
                                        {membros.map((membro) => (
                                            <TouchableOpacity
                                                key={membro.id}
                                                style={styles.membroOption}
                                                onPress={() => handleAtribuir(momento.id, membro)}
                                            >
                                                <Text style={styles.membroOptionText}>{membro.name}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </View>
                    </View>
                ))}

                {/* Resumo */}
                <View style={styles.resumoCard}>
                    <Ionicons name="checkmark-circle" size={24} color={GREEN} />
                    <Text style={styles.resumoText}>
                        {estatisticas.atribuidos} de {estatisticas.total} momentos atribuídos
                    </Text>
                </View>

                {/* Versículo */}
                <View style={styles.verseCard}>
                    <Ionicons name="book-outline" size={20} color="#a7f3d0" />
                    <Text style={styles.verseText}>
                        "Servindo uns aos outros com amor, cada um use o seu dom."
                    </Text>
                    <Text style={styles.verseRef}>1 Pedro 4:10</Text>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scroll: {
        padding: 20,
        paddingBottom: 80,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    backButton: {
        padding: 4,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    pageSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        gap: 8,
        flex: 1,
    },
    actionBtnGray: {
        backgroundColor: '#F1F5F9',
    },
    actionBtnGrayText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    actionBtnGreen: {
        backgroundColor: GREEN,
    },
    actionBtnGreenText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#fff',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    sectionSubtitle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginBottom: 16,
    },
    momentoCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    momentoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    ordemBadge: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: GREEN_LIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ordemNumero: {
        fontSize: 13,
        fontWeight: '800',
        color: GREEN,
    },
    momentoIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: GREEN_LIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    momentoNome: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 2,
    },
    momentoDescricao: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    reorderControls: {
        gap: 4,
    },
    reorderBtn: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: GREEN_LIGHT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    reorderBtnDisabled: {
        backgroundColor: '#F1F5F9',
    },
    atribuicaoSection: {
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 12,
        marginTop: 4,
    },
    atribuicaoLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textMuted,
        marginBottom: 8,
    },
    membroAtribuido: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: GREEN_LIGHT,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
        gap: 8,
    },
    membroAtribuidoNome: {
        fontSize: 14,
        fontWeight: '500',
        color: GREEN,
        flex: 1,
    },
    naoAtribuido: {
        fontSize: 13,
        color: colors.textMuted,
        marginBottom: 8,
    },
    atribuirContainer: {
        marginTop: 4,
    },
    membrosLista: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    membroOption: {
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    membroOptionText: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    resumoCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    resumoText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    verseCard: {
        backgroundColor: '#1a3a2a',
        borderRadius: 16,
        padding: 20,
        marginTop: 16,
        alignItems: 'center',
    },
    verseText: {
        color: '#a7f3d0',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 4,
        fontStyle: 'italic',
    },
    verseRef: {
        color: '#6ee7b7',
        fontSize: 12,
        textAlign: 'center',
    },
});