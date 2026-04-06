import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/utils/colors';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary },
});