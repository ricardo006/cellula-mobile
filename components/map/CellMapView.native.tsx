import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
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
        <TouchableOpacity style={styles.mapContainer} activeOpacity={0.9}>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: cells[0]?.latitude ?? -16.6869,
                    longitude: cells[0]?.longitude ?? -49.2648,
                    latitudeDelta: 0.08,
                    longitudeDelta: 0.08,
                }}
                scrollEnabled={false}
                zoomEnabled={false}
                pitchEnabled={false}
                rotateEnabled={false}
            >
                {cells.map((cell) => (
                    <Marker
                        key={cell.id}
                        coordinate={{ latitude: cell.latitude, longitude: cell.longitude }}
                        title={cell.name}
                        pinColor={colors.primary}
                    />
                ))}
            </MapView>
            <View style={styles.mapOverlay}>
                <Ionicons name="map-outline" size={18} color="#fff" />
                <Text style={styles.mapOverlayText}>Ver no mapa interativo</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    mapContainer: {
        width: '100%',
        height: 180,
        borderRadius: 20,
        overflow: 'hidden',
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: '#d1d5db',
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    mapOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.42)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        gap: 6,
    },
    mapOverlayText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
});