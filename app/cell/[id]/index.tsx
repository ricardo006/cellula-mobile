import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView, StyleSheet,
    Text,
    TouchableOpacity, View
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { mockCells } from '../../../src/mock/mockData';
import { colors } from '../../../src/utils/colors';
import EditMeetingModal from './EditMeetingModal';

const GREEN = '#0B7A2F';
const GREEN_LIGHT = '#D1FAE5';
const GREEN_MED = '#10B981';

type Tab = 'home' | 'tasks' | 'members' | 'profile';

interface Member {
    id: string;
    name: string;
    role: string;
}

interface Momento {
    id: string;
    nome: string;
    descricao: string;
    icon: string;
    membros: { id: string; nome: string }[];
    ordem: number;
}

// Os 7 momentos da célula
const MOMENTOS_PADRAO: Momento[] = [
    { id: '1', nome: 'Oração Inicial', descricao: 'Abertura espiritual e entrega do encontro', icon: 'heart-outline', membros: [], ordem: 1 },
    { id: '2', nome: 'Versículo de Abertura', descricao: 'Leitura e meditação da Palavra', icon: 'book-outline', membros: [], ordem: 2 },
    { id: '3', nome: 'Quebra-gelo', descricao: 'Dinâmica de integração', icon: 'happy-outline', membros: [], ordem: 3 },
    { id: '4', nome: 'Louvor', descricao: 'Momento de adoração', icon: 'musical-notes-outline', membros: [], ordem: 4 },
    { id: '5', nome: 'Palavra', descricao: 'Estudo e ensino bíblico', icon: 'chatbubble-outline', membros: [], ordem: 5 },
    { id: '6', nome: 'Oração pelo Lanche', descricao: 'Gratidão pela provisão', icon: 'restaurant-outline', membros: [], ordem: 6 },
    { id: '7', nome: 'Lanche', descricao: 'Comunhão e confraternização', icon: 'cafe-outline', membros: [], ordem: 7 },
];

const STORAGE_KEY = '@funcoes_cell_';
const SETTINGS_STORAGE_KEY = '@cell_settings_';

export default function CellHomeScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<Tab>('home');
    const [reordering, setReordering] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);

    const cell = mockCells.find(c => c.id === id) ?? mockCells[0];
    const activeMembers = cell.members.filter(m => m.status === 'active').length;

    const [cellSettings, setCellSettings] = useState({
        dayOfWeek: cell.meeting.dayOfWeek,
        time: cell.meeting.time,
        address: cell.meeting.address,
    });

    const membros: Member[] = cell.members.map(m => ({
        id: m.id,
        name: m.name,
        role: m.role,
    }));

    const [momentos, setMomentos] = useState<Momento[]>(MOMENTOS_PADRAO);

    useEffect(() => {
        loadSavedFuncoes();
        loadSavedSettings();
    }, [id]);

    const loadSavedFuncoes = async () => {
        try {
            const saved = await AsyncStorage.getItem(`${STORAGE_KEY}${id}`);
            if (saved) {
                setMomentos(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Erro ao carregar funções:', error);
        }
    };

    const loadSavedSettings = async () => {
        try {
            const saved = await AsyncStorage.getItem(`${SETTINGS_STORAGE_KEY}${id}`);
            if (saved) {
                setCellSettings(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Erro ao carregar configurações:', error);
        }
    };

    const saveFuncoes = async (novosMomentos: Momento[]) => {
        try {
            await AsyncStorage.setItem(`${STORAGE_KEY}${id}`, JSON.stringify(novosMomentos));
        } catch (error) {
            console.error('Erro ao salvar funções:', error);
        }
    };

    const saveSetting = async (campo: string, valor: string) => {
        try {
            const novosSettings = { ...cellSettings, [campo]: valor };
            setCellSettings(novosSettings);
            await AsyncStorage.setItem(`${SETTINGS_STORAGE_KEY}${id}`, JSON.stringify(novosSettings));
        } catch (error) {
            console.error('Erro ao salvar configuração:', error);
        }
    };

    const handleSaveMeeting = (data: { dayOfWeek: string; time: string; address: string }) => {
        saveSetting('dayOfWeek', data.dayOfWeek);
        saveSetting('time', data.time);
        saveSetting('address', data.address);
        Alert.alert('Sucesso', 'Informações da célula atualizadas!');
    };

    const toggleMembro = (momentoId: string, membro: Member) => {
        const novosMomentos = momentos.map(m => {
            if (m.id === momentoId) {
                const jaAtribuido = m.membros.some(mm => mm.id === membro.id);
                if (jaAtribuido) {
                    return { ...m, membros: m.membros.filter(mm => mm.id !== membro.id) };
                } else {
                    return { ...m, membros: [...m.membros, { id: membro.id, nome: membro.name }] };
                }
            }
            return m;
        });
        setMomentos(novosMomentos);
        saveFuncoes(novosMomentos);
    };

    const moveItem = (index: number, direction: 'up' | 'down') => {
        const newItems = [...momentos];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newItems.length) return;

        [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
        newItems.forEach((item, idx) => { item.ordem = idx + 1; });

        setMomentos(newItems);
        saveFuncoes(newItems);
    };

    const salvarTudo = () => {
        saveFuncoes(momentos);
        Alert.alert('Sucesso!', 'As funções foram salvas com sucesso.');
    };

    const totalAtribuidos = momentos.reduce((acc, m) => acc + m.membros.length, 0);
    const totalMomentos = momentos.length;
    const momentosAtribuidos = momentos.filter(m => m.membros.length > 0).length;
    const progressoRoteiro = totalMomentos > 0 ? (momentosAtribuidos / totalMomentos) * 100 : 0;
    const funcoesPendentes = momentos.filter(m => m.membros.length === 0).length;
    const funcoesPendentesNomes = momentos.filter(m => m.membros.length === 0).map(m => m.nome).join(', ');

    const renderHome = () => (
        <>
            <View style={styles.meetingCard}>
                <View style={styles.meetingTop}>
                    <Text style={styles.meetingLabel}>PRÓXIMO ENCONTRO</Text>
                    <View style={styles.activeBadge}>
                        <Text style={styles.activeBadgeText}>Ativa</Text>
                    </View>
                </View>

                <Text style={styles.meetingTime}>Today, {cellSettings.time}</Text>

                <View style={styles.meetingRow}>
                    <Ionicons name="location-outline" size={14} color="#a7f3d0" />
                    <Text style={styles.meetingAddress}>{cellSettings.address}</Text>
                </View>

                <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>Roteiro:</Text>
                        <Text style={styles.progressCount}>{momentosAtribuidos}/{totalMomentos} Concluído</Text>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${progressoRoteiro}%` }]} />
                    </View>
                    <Text style={styles.progressPercent}>{Math.round(progressoRoteiro)}%</Text>
                </View>

                {/* Funções com badges horizontais */}
                <View style={styles.functionsSection}>
                    <View style={styles.functionsHeader}>
                        <Ionicons name="flash-outline" size={16} color="#a7f3d0" />
                        <Text style={styles.functionsTitle}>Funções</Text>
                    </View>

                    {funcoesPendentes > 0 ? (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.badgesScrollView}
                            contentContainerStyle={styles.badgesContainer}
                        >
                            {funcoesPendentesNomes?.split(',').map((funcao, index) => (
                                <View key={index} style={styles.functionBadge}>
                                    <Text style={styles.functionBadgeText}>{funcao.trim()}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    ) : (
                        <View style={styles.allFunctionsDoneBadge}>
                            <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                            <Text style={styles.allFunctionsDone}>Todas as funções atribuídas!</Text>
                        </View>
                    )}
                </View>
            </View>

            <View style={styles.quickActions}>
                <TouchableOpacity style={styles.quickBtn} onPress={() => Alert.alert('Presença', 'Em breve')}>
                    <View style={styles.quickIcon}>
                        <Ionicons name="checkmark-circle-outline" size={22} color={GREEN} />
                    </View>
                    <Text style={styles.quickLabel}>Presença</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickBtn} onPress={() => setActiveTab('tasks')}>
                    <View style={styles.quickIcon}>
                        <Ionicons name="add-circle-outline" size={22} color={GREEN} />
                    </View>
                    <Text style={styles.quickLabel}>Nova Tarefa</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickBtn} onPress={() => Alert.alert('Avisos', 'Em breve')}>
                    <View style={styles.quickIcon}>
                        <Ionicons name="megaphone-outline" size={22} color={GREEN} />
                    </View>
                    <Text style={styles.quickLabel}>Avisos</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Ionicons name="people-outline" size={20} color={colors.info} />
                    <Text style={styles.statNumber}>{activeMembers}</Text>
                    <Text style={styles.statLabel}>Membros</Text>
                </View>
                <View style={styles.statCard}>
                    <Ionicons name="bar-chart-outline" size={20} color={GREEN_MED} />
                    <Text style={styles.statNumber}>85%</Text>
                    <Text style={styles.statLabel}>Presença Média</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Estudo da Semana</Text>
            <TouchableOpacity style={styles.studyCard}
                onPress={() => router.push(`/cell/${id}/roteiro` as any)}
                activeOpacity={0.85}>
                <View style={styles.studyOverlay}>
                    <Text style={styles.studySerie}>SÉRIE ATUAL</Text>
                    <Text style={styles.studyTitle}>O Caminho da Videira</Text>
                    <View style={styles.studyVerseRow}>
                        <Ionicons name="book-outline" size={13} color="#a7f3d0" />
                        <Text style={styles.studyVerse}>João 15:1-8</Text>
                    </View>
                </View>
                <View style={styles.roteiroChip}>
                    <Ionicons name="list-outline" size={14} color={GREEN} />
                    <Text style={styles.roteiroChipText}>Ver roteiro</Text>
                </View>
            </TouchableOpacity>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Tarefas Recentes</Text>
                <TouchableOpacity onPress={() => setActiveTab('tasks')}>
                    <Text style={styles.verTodas}>Ver todas</Text>
                </TouchableOpacity>
            </View>

            {funcoesPendentes > 0 && (
                <View style={styles.taskRow}>
                    <View style={styles.taskIconBox}>
                        <Ionicons name="alert-circle-outline" size={18} color={GREEN} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.taskName}>Funções pendentes</Text>
                        <Text style={styles.taskAssignee}>{funcoesPendentesNomes}</Text>
                    </View>
                    <TouchableOpacity onPress={() => setActiveTab('tasks')}>
                        <Ionicons name="arrow-forward" size={18} color={GREEN} />
                    </TouchableOpacity>
                </View>
            )}

            {[
                { icon: 'fast-food-outline', label: 'Levar bolo', assignee: 'Ricardo', done: false },
                { icon: 'heart-outline', label: 'Preparar oração', assignee: 'Beatriz', done: false },
            ].map((t, i) => (
                <View key={i} style={styles.taskRow}>
                    <View style={styles.taskIconBox}>
                        <Ionicons name={t.icon} size={18} color={GREEN} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.taskName}>{t.label}</Text>
                        <Text style={styles.taskAssignee}>Atribuído a {t.assignee}</Text>
                    </View>
                    <View style={[styles.taskCheck, t.done && styles.taskCheckDone]}>
                        {t.done && <Ionicons name="checkmark" size={12} color="#fff" />}
                    </View>
                </View>
            ))}
        </>
    );

    const renderTasks = () => (
        <>
            <View style={styles.tasksHeaderContainer}>
                <Text style={styles.sectionTitle}>Distribuição de Funções</Text>
                <Text style={styles.sectionSubtitle}>
                    <Ionicons name="people-outline" size={12} color={colors.textSecondary} /> {totalAtribuidos} atribuições • <Ionicons name="list-outline" size={12} color={colors.textSecondary} /> {momentos.length} momentos
                </Text>
                <View style={styles.headerButtonsRow}>
                    <TouchableOpacity
                        style={[styles.headerBtn, reordering && styles.headerBtnActive]}
                        onPress={() => setReordering(!reordering)}
                    >
                        <Ionicons name="swap-vertical-outline" size={14} color={reordering ? GREEN : '#fff'} />
                        <Text style={[styles.headerBtnText, reordering && styles.headerBtnTextActive]}>Reordenar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerBtn} onPress={salvarTudo}>
                        <Ionicons name="save-outline" size={14} color="#fff" />
                        <Text style={styles.headerBtnText}>Salvar</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {momentos.sort((a, b) => a.ordem - b.ordem).map((momento, index) => (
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
                                    disabled={index === 0}>
                                    <Ionicons name="chevron-up" size={16} color={index === 0 ? '#CBD5E1' : GREEN} />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.reorderBtn, index === momentos.length - 1 && styles.reorderBtnDisabled]}
                                    onPress={() => moveItem(index, 'down')}
                                    disabled={index === momentos.length - 1}>
                                    <Ionicons name="chevron-down" size={16} color={index === momentos.length - 1 ? '#CBD5E1' : GREEN} />
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <View style={styles.atribuicaoSection}>
                        <Text style={styles.atribuicaoLabel}>
                            <Ionicons name="people-outline" size={12} color={colors.textMuted} /> Responsáveis:
                        </Text>
                        <View style={styles.membrosAtribuidos}>
                            {momento.membros.length > 0 ? (
                                momento.membros.map(m => (
                                    <View key={m.id} style={styles.membroTag}>
                                        <Ionicons name="person-circle" size={14} color={GREEN} />
                                        <Text style={styles.membroTagText}>{m.nome}</Text>
                                        <TouchableOpacity onPress={() => toggleMembro(momento.id, { id: m.id, name: m.nome, role: 'member' })}>
                                            <Ionicons name="close-circle" size={14} color={GREEN} />
                                        </TouchableOpacity>
                                    </View>
                                ))
                            ) : (
                                <Text style={styles.naoAtribuido}>
                                    <Ionicons name="alert-circle-outline" size={12} color={colors.textMuted} /> Ninguém atribuído
                                </Text>
                            )}
                        </View>
                        <View style={styles.membrosLista}>
                            {membros.map((membro) => (
                                <TouchableOpacity
                                    key={membro.id}
                                    style={[
                                        styles.membroOption,
                                        momento.membros.some(m => m.id === membro.id) && styles.membroOptionSelected
                                    ]}
                                    onPress={() => toggleMembro(momento.id, membro)}>
                                    <Text style={[
                                        styles.membroOptionText,
                                        momento.membros.some(m => m.id === membro.id) && styles.membroOptionTextSelected
                                    ]}>{membro.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            ))}
        </>
    );

    const renderMembers = () => (
        <>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Membros</Text>
                <TouchableOpacity style={styles.inviteBtn}>
                    <Ionicons name="person-add-outline" size={14} color="#fff" />
                    <Text style={styles.inviteBtnText}>Convidar</Text>
                </TouchableOpacity>
            </View>
            {cell.members.map((m) => (
                <View key={m.id} style={styles.memberRow}>
                    <View style={styles.memberAvatar}>
                        <Text style={styles.memberAvatarText}>{m.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</Text>
                        {m.role === 'leader' && (
                            <View style={styles.leaderDot}>
                                <Ionicons name="star" size={8} color="#fff" />
                            </View>
                        )}
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.memberName}>{m.name}</Text>
                        <View style={styles.memberBadgeRow}>
                            <View style={[styles.roleBadge, m.role === 'leader' && { backgroundColor: GREEN_LIGHT }]}>
                                <Text style={[styles.roleText, m.role === 'leader' && { color: GREEN }]}>
                                    {m.role === 'leader' ? 'LÍDER' : m.role === 'trainee' ? 'TRAINEE' : 'MEMBRO'}
                                </Text>
                            </View>
                            <View style={[styles.statusDot, { backgroundColor: m.status === 'active' ? GREEN_MED : '#F59E0B' }]} />
                            <Text style={styles.memberStatus}>{m.status === 'active' ? 'Ativo' : 'Pendente'}</Text>
                        </View>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                </View>
            ))}
        </>
    );

    const renderProfile = () => {
        const camposPerfil = [
            {
                key: 'meeting',
                icon: 'calendar-outline',
                label: 'Dia e Horário',
                value: `${cellSettings.dayOfWeek} às ${cellSettings.time}`,
                editavel: true,
                onEdit: () => setEditModalVisible(true)
            },
            {
                key: 'address',
                icon: 'location-outline',
                label: 'Endereço',
                value: cellSettings.address,
                editavel: true,
                onEdit: () => setEditModalVisible(true)
            },
            {
                key: 'members',
                icon: 'people-outline',
                label: 'Membros ativos',
                value: `${activeMembers}`,
                editavel: false
            },
        ];

        return (
            <>
                <View style={styles.profileCard}>
                    <View style={styles.profileAvatar}>
                        <Ionicons name="people" size={36} color={GREEN} />
                    </View>
                    <Text style={styles.profileName}>{cell.name}</Text>
                    <Text style={styles.profileDesc}>{cell.description}</Text>
                </View>

                {camposPerfil.map((campo, i) => (
                    <View key={i} style={styles.profileRow}>
                        <View style={styles.profileRowIcon}>
                            <Ionicons name={campo.icon} size={18} color={GREEN} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.profileRowLabel}>{campo.label}</Text>
                            <Text style={styles.profileRowValue}>{campo.value}</Text>
                        </View>
                        {campo.editavel && (
                            <TouchableOpacity
                                style={styles.editIconBtn}
                                onPress={campo.onEdit}
                            >
                                <Ionicons name="create-outline" size={18} color={GREEN} />
                            </TouchableOpacity>
                        )}
                    </View>
                ))}

                <EditMeetingModal
                    visible={editModalVisible}
                    onClose={() => setEditModalVisible(false)}
                    onSave={handleSaveMeeting}
                    initialData={{
                        dayOfWeek: cellSettings.dayOfWeek,
                        time: cellSettings.time,
                        address: cellSettings.address,
                    }}
                />
            </>
        );
    };

    const INNER_TABS: { key: Tab; label: string }[] = [
        { key: 'home', label: 'Home' },
        { key: 'tasks', label: 'Funções' },
        { key: 'members', label: 'Membros' },
        { key: 'profile', label: 'Perfil' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
            <View style={styles.innerTabBar}>
                {INNER_TABS.map((t) => {
                    const active = activeTab === t.key;
                    return (
                        <TouchableOpacity key={t.key} style={styles.innerTabItem} onPress={() => setActiveTab(t.key)}>
                            <Text style={[styles.innerTabLabel, active && styles.innerTabLabelActive]}>
                                {t.label}
                            </Text>
                            {active && <View style={styles.innerTabUnderline} />}
                        </TouchableOpacity>
                    );
                })}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {activeTab === 'home' && renderHome()}
                {activeTab === 'tasks' && renderTasks()}
                {activeTab === 'members' && renderMembers()}
                {activeTab === 'profile' && renderProfile()}
                <View style={{ height: 24 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    innerTabBar: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 20, margin: 12, marginBottom: 0, overflow: 'hidden' },
    innerTabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
    innerTabLabel: { fontSize: 12, fontWeight: '500', color: '#94A3B8' },
    innerTabLabelActive: { color: GREEN, fontWeight: '700' },
    innerTabUnderline: { position: 'absolute', bottom: 0, left: 8, right: 8, height: 2, backgroundColor: GREEN, borderRadius: 1 },

    scroll: { padding: 14 },

    meetingCard: { backgroundColor: GREEN, borderRadius: 30, padding: 20, marginBottom: 20 },
    meetingTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
    meetingLabel: { fontSize: 11, fontWeight: '700', color: '#a7f3d0', letterSpacing: 1 },
    activeBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
    activeBadgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
    meetingTime: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 8 },
    meetingRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    meetingAddress: { fontSize: 13, color: '#a7f3d0' },

    progressContainer: { marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)' },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    progressLabel: { fontSize: 12, fontWeight: '600', color: '#a7f3d0' },
    progressCount: { fontSize: 12, fontWeight: '600', color: '#a7f3d0' },
    progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: '#fff', borderRadius: 3 },
    progressPercent: { fontSize: 10, color: '#a7f3d0', marginTop: 6, textAlign: 'right' },
    pendingFunctionsContainer: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)' },
    pendingFunctionsLabel: { fontSize: 12, fontWeight: '600', color: '#a7f3d0', marginBottom: 4 },
    pendingFunctionsText: { fontSize: 13, color: '#fff', fontWeight: '500' },
    allFunctionsDone: { fontSize: 13, color: '#a7f3d0', fontWeight: '500' },

    functionsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    functionsSection: {
        marginTop: 8,
        paddingTop: 16,
        borderTopColor: 'rgba(255,255,255,0.08)',
    },
    functionsTitle: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '600',
    },
    badgesScrollView: {
        flexGrow: 0,
    },
    badgesContainer: {
        gap: 8,
        paddingRight: 16,
    },

    functionBadge: {
        backgroundColor: 'rgba(167, 243, 208, 0.12)',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(167, 243, 208, 0.25)',
    },
    functionBadgeText: {
        color: '#a7f3d0',
        fontSize: 12,
        fontWeight: '500',
    },
    allFunctionsDoneBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
    },

    quickActions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    quickBtn: { alignItems: 'center', flex: 1 },
    quickIcon: { width: 52, height: 52, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 6, elevation: 2 },
    quickLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },

    statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', gap: 6, elevation: 1 },
    statNumber: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
    statLabel: { fontSize: 12, color: colors.textSecondary },
    statusDot: { width: 10, height: 10, borderRadius: 5 },

    sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.textPrimary, marginBottom: 4 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
    verTodas: { fontSize: 13, color: GREEN, fontWeight: '600' },

    studyCard: { height: 140, borderRadius: 20, backgroundColor: '#1a3a2a', overflow: 'hidden', marginBottom: 24, justifyContent: 'flex-end' },
    studyOverlay: { padding: 16 },
    studySerie: { fontSize: 10, color: '#a7f3d0', fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
    studyTitle: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 6 },
    studyVerseRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    studyVerse: { fontSize: 12, color: '#a7f3d0' },
    roteiroChip: { position: 'absolute', top: 12, right: 12, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fff', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
    roteiroChipText: { fontSize: 12, fontWeight: '700', color: GREEN },

    taskRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' },
    taskIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' },
    taskName: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
    taskAssignee: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
    taskCheck: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
    taskCheckDone: { backgroundColor: GREEN, borderColor: GREEN },

    tasksHeaderContainer: { marginBottom: 16 },
    headerButtonsRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 8 },
    headerBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: GREEN, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    headerBtnActive: { backgroundColor: '#F1F5F9' },
    headerBtnText: { fontSize: 12, fontWeight: '600', color: '#fff' },
    headerBtnTextActive: { color: GREEN },
    sectionSubtitle: { fontSize: 12, color: colors.textSecondary, marginBottom: 8 },

    momentoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9' },
    momentoHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
    ordemBadge: { width: 28, height: 28, borderRadius: 8, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
    ordemNumero: { fontSize: 13, fontWeight: '800', color: GREEN },
    momentoIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
    momentoNome: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
    momentoDescricao: { fontSize: 12, color: colors.textSecondary },
    reorderControls: { gap: 4 },
    reorderBtn: { width: 28, height: 28, borderRadius: 8, backgroundColor: GREEN_LIGHT, alignItems: 'center', justifyContent: 'center' },
    reorderBtnDisabled: { backgroundColor: '#F1F5F9' },

    atribuicaoSection: { borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 12, marginTop: 4 },
    atribuicaoLabel: { fontSize: 12, fontWeight: '600', color: colors.textMuted, marginBottom: 8 },
    membrosAtribuidos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
    membroTag: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: GREEN_LIGHT, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16 },
    membroTagText: { fontSize: 12, fontWeight: '500', color: GREEN },
    naoAtribuido: { fontSize: 12, color: colors.textMuted, marginBottom: 12 },
    membrosLista: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    membroOption: { backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    membroOptionSelected: { backgroundColor: GREEN },
    membroOptionText: { fontSize: 13, color: colors.textSecondary },
    membroOptionTextSelected: { color: '#fff', fontWeight: '500' },

    memberRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12, borderWidth: 1, borderColor: '#F1F5F9' },
    memberAvatar: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center', position: 'relative', },
    memberAvatarText: { fontSize: 16, fontWeight: '600', color: GREEN },

    leaderDot: { position: 'absolute', bottom: -2, right: -2, width: 16, height: 16, borderRadius: 8, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
    memberName: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
    memberBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
    roleBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
    roleText: { fontSize: 10, fontWeight: '600' },
    memberStatus: { fontSize: 10, color: colors.textSecondary },

    profileCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#F1F5F9' },
    profileAvatar: { width: 72, height: 72, borderRadius: 20, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    profileName: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginBottom: 4 },
    profileDesc: { fontSize: 13, color: colors.textSecondary, textAlign: 'center' },
    profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9' },
    profileRowIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#D1FAE5', alignItems: 'center', justifyContent: 'center' },
    profileRowLabel: { fontSize: 12, fontWeight: '600', color: colors.textMuted },
    profileRowValue: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
    editIconBtn: { padding: 6 },
    inviteBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: GREEN, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    inviteBtnText: { fontSize: 12, fontWeight: '600', color: '#fff' },
});
