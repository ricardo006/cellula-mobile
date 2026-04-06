import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../src/contexts/ThemeContext';

interface AppearanceOptionProps {
    title: string;
    value: 'light' | 'dark' | 'system';
    icon: string;
    isSelected: boolean;
    onPress: () => void;
}

export function AppearanceOption({ title, value, icon, isSelected, onPress }: AppearanceOptionProps) {
    const { colors } = useTheme();

    return (
        <TouchableOpacity
            style={[
                styles.option,
                {
                    backgroundColor: colors.card,
                    borderColor: isSelected ? colors.primary : colors.border,
                    borderWidth: isSelected ? 1 : 1,
                }
            ]}
            onPress={onPress}
        >
            <View style={styles.optionContent}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + '10' }]}>
                    <Ionicons name={icon as any} size={24} color={colors.primary} />
                </View>
                <Text style={[styles.optionTitle, { color: colors.textPrimary }]}>{title}</Text>
                {isSelected && (
                    <View style={styles.checkmark}>
                        <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    option: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 26,
        marginBottom: 12,
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '500',
        flex: 1,
    },
    checkmark: {
        position: 'absolute',
        right: 0,
    },
});