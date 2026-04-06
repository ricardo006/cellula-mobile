// Fallback / Web version — sem react-native-maps
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/utils/colors';

interface Cell {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
}

interface Props {
    cells: Cell[];
}

export default function CellMapView({ cells }: Props) {
    return (
        <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={32} color={colors.primary} />
            <Text style={styles.mapPlaceholderText}>Mapa disponível no aplicativo mobile</Text>
            <Text style={styles.mapPlaceholderSubtext}>
                {cells.length} {cells.length === 1 ? 'célula encontrada' : 'células encontradas'} próximas a você
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    mapPlaceholder: {
        width: '100%',
        height: 180,
        borderRadius: 20,
        backgroundColor: '#ecfdf5',
        borderWidth: 1,
        borderColor: '#a7f3d0',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 8,
    },
    mapPlaceholderText: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 12,
        fontWeight: '500',
    },
    mapPlaceholderSubtext: {
        fontSize: 12,
        color: colors.textMuted,
        marginTop: 4,
    },
});