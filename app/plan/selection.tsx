import { mockPlans } from '@/src/mock/mockData';
import { colors } from '@/src/utils/colors';
import { useRouter } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function PlanSelectionScreen() {
    const router = useRouter();

    const handleSelectPlan = (plan: any) => {
        Alert.alert(
            'Confirmar Plano',
            `Você escolheu o plano ${plan.name} por R$ ${plan.price}/mês\n\nRecursos:\n${plan.features.map((f: string) => `• ${f}`).join('\n')}`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar',
                    onPress: () => {
                        // Aqui depois virá a lógica de pagamento
                        Alert.alert('Sucesso!', `Plano ${plan.name} assinado com sucesso!`);
                        router.back();
                    }
                }
            ]
        );
    };

    const getPlanIcon = (planId: string) => {
        switch (planId) {
            case 'startup': return 'rocket';
            case 'growth': return 'trending-up';
            case 'kingdom': return 'crown';
            default: return 'star';
        }
    };

    const getPlanColor = (planId: string) => {
        switch (planId) {
            case 'startup': return colors.info;
            case 'growth': return colors.accent;
            case 'kingdom': return colors.primary;
            default: return colors.secondary;
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Icon name="arrow-left" size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.title}>Planos para sua Igreja</Text>
                <Text style={styles.subtitle}>Escolha o plano ideal para suas células</Text>
            </View>

            <FlatList
                data={mockPlans}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.planCard,
                            item.highlighted && styles.highlightedCard
                        ]}
                        onPress={() => handleSelectPlan(item)}
                    >
                        {item.highlighted && (
                            <View style={styles.popularBadge}>
                                <Text style={styles.popularText}>MAIS POPULAR</Text>
                            </View>
                        )}
                        <View style={styles.planHeader}>
                            <View style={[styles.planIcon, { backgroundColor: getPlanColor(item.id) + '15' }]}>
                                <Icon name={getPlanIcon(item.id)} size={28} color={getPlanColor(item.id)} />
                            </View>
                            <Text style={styles.planName}>{item.name}</Text>
                        </View>

                        <Text style={styles.planPrice}>
                            R$ {item.price}
                            <Text style={styles.planPeriod}>/mês</Text>
                        </Text>

                        <View style={styles.planLimit}>
                            <Icon name="account-group" size={16} color={colors.textSecondary} />
                            <Text style={styles.planLimitText}>Até {item.memberLimit === 99999 ? 'Ilimitados' : `${item.memberLimit} membros`}</Text>
                        </View>

                        <View style={styles.featuresList}>
                            {item.features.map((feature: string, index: number) => (
                                <View key={index} style={styles.featureItem}>
                                    <Icon name="check-circle" size={16} color={colors.success} />
                                    <Text style={styles.featureText}>{feature}</Text>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[styles.selectButton, { backgroundColor: getPlanColor(item.id) }]}
                            onPress={() => handleSelectPlan(item)}
                        >
                            <Text style={styles.selectButtonText}>Selecionar Plano</Text>
                            <Icon name="arrow-right" size={16} color="#fff" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 20,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    list: {
        padding: 20,
        paddingBottom: 40,
    },
    planCard: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 3,
        position: 'relative',
    },
    highlightedCard: {
        borderWidth: 2,
        borderColor: colors.accent,
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    popularBadge: {
        position: 'absolute',
        top: -12,
        right: 20,
        backgroundColor: colors.accent,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    popularText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    planHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    planIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
    },
    planName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    planPrice: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 12,
    },
    planPeriod: {
        fontSize: 14,
        fontWeight: 'normal',
        color: colors.textMuted,
    },
    planLimit: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    planLimitText: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    featuresList: {
        marginBottom: 20,
        gap: 10,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    featureText: {
        fontSize: 14,
        color: colors.textPrimary,
    },
    selectButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        borderRadius: 12,
    },
    selectButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});