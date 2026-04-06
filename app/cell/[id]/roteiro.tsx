// app/cell/[id]/roteiro.tsx — Roteiro do Encontro
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
    Alert, Animated, ScrollView, StyleSheet,
    Text, TouchableOpacity, View,
} from 'react-native';
import { mockCells } from '../../../src/mock/mockData';
import { colors } from '../../../src/utils/colors';

const GREEN = '#0B7A2F';
const GREEN_LIGHT = '#D1FAE5';

interface RoteiroItem {
    id: string;
    title: string;
    description: string;
    duration: number;
}

const DEFAULT_ROTEIRO: RoteiroItem[] = [
    { id: '1', title: 'Oração Inicial', description: 'Momento de entrega e recepção do Espírito.', duration: 10 },
    { id: '2', title: 'Versículo de Abertura', description: 'Salmos 133:1 – Oh! quão bom e quão suave é...', duration: 5 },
    { id: '3', title: 'Quebra-gelo', description: 'Dinâmica: "O que te faz sorrir hoje?"', duration: 10 },
    { id: '4', title: 'Louvor', description: 'Seleção de 2 hinos congregacionais.', duration: 15 },
    { id: '5', title: 'Palavra', description: 'Estudo central sobre o Fruto do Espírito.', duration: 30 },
    { id: '6', title: 'Oração pelo Lanche', description: 'Gratidão pela provisão e mãos que prepararam.', duration: 5 },
    { id: '7', title: 'Lanche', description: 'Momento de comer.', duration: 20 },
];

const PENDING_TASKS = [
    { id: 't1', label: 'Confirmar lanche', done: true },
    { id: 't2', label: 'Enviar roteiro em PDF', done: false },
    { id: 't3', label: 'Preparar quebra-gelo', done: false },
];

export default function RoteiroScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter(); // <-- IMPORTANTE: declarar o router
    const cell = mockCells.find(c => c.id === id) ?? mockCells[0];

    const [items, setItems] = useState<RoteiroItem[]>(DEFAULT_ROTEIRO);
    const [saved, setSaved] = useState(true);
    const [reordering, setReordering] = useState(false);
    const [tasks, setTasks] = useState(PENDING_TASKS);

    const saveScale = useRef(new Animated.Value(1)).current;

    const totalMinutes = items.reduce((acc, i) => acc + i.duration, 0);
    const doneTasks = tasks.filter(t => t.done).length;
    const presenca = 92;
    const saude = 82;

    const moveItem = (index: number, direction: 'up' | 'down') => {
        const newItems = [...items];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newItems.length) return;
        [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
        setItems(newItems);
        setSaved(false);
    };

    const handleSave = () => {
        Animated.sequence([
            Animated.timing(saveScale, { toValue: 0.92, duration: 80, useNativeDriver: true }),
            Animated.timing(saveScale, { toValue: 1, duration: 120, useNativeDriver: true }),
        ]).start();
        setSaved(true);
        Alert.alert('Roteiro salvo!', 'A ordem do encontro foi salva com sucesso.');
    };

    const toggleTask = (taskId: string) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, done: !t.done } : t));
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Header com botão de funções */}
                <View style={styles.headerRow}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.pageTitle}>Roteiro do Encontro</Text>
                        <Text style={styles.pageSubtitle}>Defina a harmonia e ordem da nossa comunhão.</Text>
                    </View>
                </View>

                {/* Ações */}
                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.actionBtnGray]}
                        onPress={() => setReordering(!reordering)}
                    >
                        <Ionicons name="reorder-three-outline" size={18} color={colors.textSecondary} />
                        <Text style={styles.actionBtnGrayText}>{reordering ? 'Concluir' : 'Reorganizar Roteiro'}</Text>
                    </TouchableOpacity>

                    <Animated.View style={{ transform: [{ scale: saveScale }], flex: 1 }}>
                        <TouchableOpacity
                            style={[styles.actionBtn, styles.actionBtnGreen, saved && { backgroundColor: '#059669' }]}
                            onPress={handleSave}
                        >
                            <Ionicons name="save-outline" size={18} color="#fff" />
                            <Text style={styles.actionBtnGreenText}>{saved ? 'Salvo' : 'Salvar Ordem'}</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </View>

                {/* Lista do roteiro */}
                {items.map((item, index) => (
                    <View key={item.id} style={[styles.roteiroItem, index === 5 && styles.roteiroItemDash]}>
                        <View style={styles.dragHandle}>
                            <Ionicons name="ellipsis-vertical" size={14} color="#CBD5E1" />
                            <Ionicons name="ellipsis-vertical" size={14} color="#CBD5E1" style={{ marginLeft: -6 }} />
                        </View>
                        <View style={styles.stepBadge}>
                            <Text style={styles.stepNumber}>{index + 1}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
                            <Text style={styles.itemDuration}>{item.duration} min</Text>
                        </View>
                        {reordering ? (
                            <View style={styles.reorderControls}>
                                <TouchableOpacity
                                    style={[styles.reorderBtn, index === 0 && styles.reorderBtnDisabled]}
                                    onPress={() => moveItem(index, 'up')} disabled={index === 0}>
                                    <Ionicons name="chevron-up" size={16} color={index === 0 ? '#CBD5E1' : GREEN} />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.reorderBtn, index === items.length - 1 && styles.reorderBtnDisabled]}
                                    onPress={() => moveItem(index, 'down')} disabled={index === items.length - 1}>
                                    <Ionicons name="chevron-down" size={16} color={index === items.length - 1 ? '#CBD5E1' : GREEN} />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity style={styles.optionsBtn}>
                                <Ionicons name="ellipsis-vertical" size={18} color={colors.textMuted} />
                            </TouchableOpacity>
                        )}
                    </View>
                ))}

                <View style={styles.totalRow}>
                    <Ionicons name="time-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.totalText}>Duração total estimada: {totalMinutes} min</Text>
                </View>

                {/* Saúde da Célula */}
                <View style={styles.saudeCard}>
                    <Text style={styles.saudeTitle}>Saúde da Célula</Text>
                    <View style={styles.saudeRow}>
                        <View style={styles.gaugeOuter}>
                            <Text style={styles.gaugeText}>{saude}%</Text>
                        </View>
                        <View style={{ flex: 1, marginLeft: 16 }}>
                            <Text style={styles.saudeMembros}>
                                <Text style={styles.saudeMembrosNum}>{cell.members.length} </Text>Membros
                            </Text>
                            <Text style={styles.saudeSubtitle}>Frequência média em alta</Text>
                        </View>
                    </View>
                    <View style={styles.saudeStats}>
                        <View style={styles.saudeStat}>
                            <Text style={styles.saudeStatLabel}>Presença</Text>
                            <Text style={styles.saudeStatValue}>{presenca}%</Text>
                        </View>
                        <View style={styles.saudeDivider} />
                        <View style={styles.saudeStat}>
                            <Text style={styles.saudeStatLabel}>Tarefas</Text>
                            <Text style={styles.saudeStatValue}>{doneTasks}/{tasks.length}</Text>
                        </View>
                    </View>
                </View>

                {/* Tarefas pendentes */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Tarefas Pendentes</Text>
                    <TouchableOpacity><Text style={styles.verTudo}>VER TUDO</Text></TouchableOpacity>
                </View>
                {tasks.map((task) => (
                    <TouchableOpacity key={task.id} style={styles.taskRow} onPress={() => toggleTask(task.id)}>
                        <View style={[styles.taskCheck, task.done && styles.taskCheckDone]}>
                            {task.done && <Ionicons name="checkmark" size={12} color="#fff" />}
                        </View>
                        <Text style={[styles.taskLabel, task.done && styles.taskLabelDone]}>{task.label}</Text>
                    </TouchableOpacity>
                ))}

                {/* Versículo */}
                <View style={styles.verseCard}>
                    <Text style={styles.verseText}>"Onde dois ou três estiverem reunidos..."</Text>
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>

            {/* FAB principal */}
            <TouchableOpacity style={styles.fab}
                onPress={() => Alert.alert('Novo item', 'Adicionar momento ao roteiro')}>
                <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity>

            {/* FAB de Funções */}
            <TouchableOpacity
                style={styles.fabFuncoes}
                onPress={() => router.push(`/cell/${id}/funcoes`)}
            >
                <Ionicons name="people" size={24} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    scroll: { padding: 20, paddingBottom: 80 },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    funcoesButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 6,
    },
    funcoesButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: colors.primary,
    },
    pageTitle: { fontSize: 28, fontWeight: '900', color: colors.textPrimary, marginBottom: 4 },
    pageSubtitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 20 },
    actionRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, gap: 8, flex: 1 },
    actionBtnGray: { backgroundColor: '#F1F5F9', flex: 1.2 },
    actionBtnGrayText: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
    actionBtnGreen: { backgroundColor: GREEN },
    actionBtnGreenText: { fontSize: 13, fontWeight: '700', color: '#fff' },
    roteiroItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#F1F5F9', gap: 10 },
    roteiroItemDash: { borderColor: '#BBF7D0', borderWidth: 1.5, borderStyle: 'dashed' },
    dragHandle: { flexDirection: 'row', marginRight: -4 },
    stepBadge: { width: 28, height: 28, borderRadius: 8, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
    stepNumber: { fontSize: 13, fontWeight: '800', color: GREEN },
    itemTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
    itemDesc: { fontSize: 12, color: colors.textSecondary, lineHeight: 17 },
    itemDuration: { fontSize: 11, color: colors.textMuted, marginTop: 4, fontWeight: '500' },
    reorderControls: { gap: 4 },
    reorderBtn: { width: 28, height: 28, borderRadius: 8, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
    reorderBtnDisabled: { backgroundColor: '#F1F5F9' },
    optionsBtn: { padding: 4 },
    totalRow: { flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center', marginBottom: 24, marginTop: 4 },
    totalText: { fontSize: 12, color: colors.textMuted },
    saudeCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: '#F1F5F9' },
    saudeTitle: { fontSize: 16, fontWeight: '800', color: GREEN, marginBottom: 16 },
    saudeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    gaugeOuter: { width: 70, height: 70, borderRadius: 35, borderWidth: 5, borderColor: GREEN_LIGHT, borderTopColor: GREEN, alignItems: 'center', justifyContent: 'center' },
    gaugeText: { fontSize: 16, fontWeight: '800', color: GREEN },
    saudeMembros: { fontSize: 15, color: colors.textSecondary },
    saudeMembrosNum: { fontSize: 22, fontWeight: '900', color: colors.textPrimary },
    saudeSubtitle: { fontSize: 12, color: colors.textMuted, marginTop: 4 },
    saudeStats: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 14 },
    saudeStat: { flex: 1, alignItems: 'center' },
    saudeDivider: { width: 1, backgroundColor: '#F1F5F9' },
    saudeStatLabel: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
    saudeStatValue: { fontSize: 20, fontWeight: '800', color: GREEN },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
    verTudo: { fontSize: 11, fontWeight: '700', color: GREEN, letterSpacing: 0.5 },
    taskRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' },
    taskCheck: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: '#CBD5E1', alignItems: 'center', justifyContent: 'center' },
    taskCheckDone: { backgroundColor: GREEN, borderColor: GREEN },
    taskLabel: { fontSize: 14, color: colors.textPrimary, fontWeight: '500' },
    taskLabelDone: { textDecorationLine: 'line-through', color: colors.textMuted },
    verseCard: { backgroundColor: '#1a3a2a', borderRadius: 20, padding: 24, marginTop: 8, alignItems: 'center', minHeight: 90, justifyContent: 'center' },
    verseText: { color: '#a7f3d0', fontSize: 15, fontStyle: 'italic', textAlign: 'center', lineHeight: 22 },
    fab: { position: 'absolute', bottom: 28, right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center', elevation: 10 },
    fabFuncoes: { position: 'absolute', bottom: 28, right: 100, width: 50, height: 50, borderRadius: 25, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', elevation: 8 },
});