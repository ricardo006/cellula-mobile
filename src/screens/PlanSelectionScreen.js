import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { mockPlans } from '../mock/mockData';
import { colors } from '../utils/colors';

const PLAN_ICONS = { startup: 'sprout', growth: 'rocket-launch', kingdom: 'crown' };
const PLAN_COLORS = { startup: colors.secondary, growth: colors.primary, kingdom: colors.accent };

function PlanCard({ plan, onSelect }) {
    const icon = PLAN_ICONS[plan.id] || 'star';
    const color = PLAN_COLORS[plan.id] || colors.primary;
    const isHighlighted = plan.highlighted;

    return (
        <TouchableOpacity
            style={[styles.planCard, isHighlighted && styles.planCardHighlighted]}
            onPress={() => onSelect(plan)}
            activeOpacity={0.9}
        >
            {isHighlighted && (
                <View style={styles.popularBadge}>
                    <Icon name="fire" size={11} color="#fff" />
                    <Text style={styles.popularText}>Mais popular</Text>
                </View>
            )}

            <View style={[styles.planIconWrap, { backgroundColor: color + (isHighlighted ? 'FF' : '18') }]}>
                <Icon name={icon} size={26} color={isHighlighted ? '#fff' : color} />
            </View>

            <Text style={[styles.planName, isHighlighted && styles.planNameHighlighted]}>{plan.name}</Text>

            <View style={styles.priceRow}>
                <Text style={[styles.currency, isHighlighted && styles.textWhite]}>R$</Text>
                <Text style={[styles.price, isHighlighted && styles.textWhite]}>
                    {plan.price.toFixed(2).replace('.', ',')}
                </Text>
                <Text style={[styles.period, isHighlighted && styles.textWhiteMuted]}>/mês</Text>
            </View>

            <View style={[styles.divider, isHighlighted && styles.dividerLight]} />

            <View style={styles.featuresList}>
                {plan.features.map((f, i) => (
                    <View key={i} style={styles.featureRow}>
                        <Icon
                            name="check-circle"
                            size={15}
                            color={isHighlighted ? 'rgba(255,255,255,0.85)' : colors.secondary}
                        />
                        <Text style={[styles.featureText, isHighlighted && styles.textWhiteMuted]}>{f}</Text>
                    </View>
                ))}
            </View>

            <TouchableOpacity
                style={[styles.selectBtn, isHighlighted ? styles.selectBtnWhite : { backgroundColor: color }]}
                onPress={() => onSelect(plan)}
            >
                <Text style={[styles.selectBtnText, isHighlighted && { color: colors.primary }]}>
                    Escolher plano
                </Text>
                <Icon name="arrow-right" size={16} color={isHighlighted ? colors.primary : '#fff'} />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

export default function PlanSelectionScreen({ route }) {
    const churchId = route?.params?.churchId;

    const handleSelect = (plan) => {
        Alert.alert(
            `Plano ${plan.name}`,
            `Você será redirecionado para o pagamento de R$ ${plan.price.toFixed(2).replace('.', ',')}/mês para a sua igreja.`,
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Continuar', onPress: () => { } },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Icon name="crown" size={36} color={colors.accentLight} style={{ marginBottom: 10 }} />
                    <Text style={styles.headerTitle}>Planos para sua Igreja</Text>
                    <Text style={styles.headerSub}>
                        Escolha o plano que melhor se encaixa no tamanho da sua comunidade
                    </Text>
                </View>

                {/* Planos */}
                <View style={styles.plans}>
                    {mockPlans.map(plan => (
                        <PlanCard key={plan.id} plan={plan} onSelect={handleSelect} />
                    ))}
                </View>

                {/* Garantia */}
                <View style={styles.guarantee}>
                    <Icon name="shield-check" size={20} color={colors.secondary} />
                    <Text style={styles.guaranteeText}>
                        30 dias de garantia. Cancele a qualquer momento.
                    </Text>
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },

    header: {
        backgroundColor: colors.primary,
        paddingTop: 28,
        paddingBottom: 32,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center' },
    headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 6, lineHeight: 20 },

    plans: { padding: 16, gap: 14 },

    planCard: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    planCardHighlighted: {
        backgroundColor: colors.primary,
    },

    popularBadge: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        alignItems: 'center',
        gap: 4,
        backgroundColor: colors.accent,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        marginBottom: 14,
    },
    popularText: { fontSize: 11, fontWeight: '800', color: '#fff' },

    planIconWrap: {
        width: 56,
        height: 56,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    planName: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginBottom: 8 },
    planNameHighlighted: { color: '#fff' },

    priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2, marginBottom: 14 },
    currency: { fontSize: 16, fontWeight: '700', color: colors.textSecondary },
    price: { fontSize: 34, fontWeight: '900', color: colors.textPrimary },
    period: { fontSize: 14, color: colors.textMuted },
    textWhite: { color: '#fff' },
    textWhiteMuted: { color: 'rgba(255,255,255,0.7)' },

    divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 },
    dividerLight: { backgroundColor: 'rgba(255,255,255,0.15)' },

    featuresList: { gap: 8, marginBottom: 18 },
    featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    featureText: { fontSize: 14, color: colors.textSecondary },

    selectBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        borderRadius: 12,
        paddingVertical: 14,
    },
    selectBtnWhite: { backgroundColor: '#fff' },
    selectBtnText: { fontSize: 15, fontWeight: '800', color: '#fff' },

    guarantee: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        justifyContent: 'center',
        marginHorizontal: 16,
        marginTop: 4,
        backgroundColor: colors.secondary + '12',
        borderRadius: 12,
        padding: 12,
    },
    guaranteeText: { fontSize: 13, color: colors.secondaryDark, fontWeight: '600' },
});