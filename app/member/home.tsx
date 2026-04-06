import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/utils/colors';

export default function MemberHomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Minha Célula</Text>
            <Text style={styles.subtitle}>Você é um MEMBRO</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
    title: { fontSize: 24, fontWeight: 'bold', color: colors.primary },
    subtitle: { fontSize: 16, color: colors.textSecondary, marginTop: 10 },
});