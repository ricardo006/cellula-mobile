import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React from 'react';
import {
    Modal,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../../src/utils/colors';

const GREEN = '#0B7A2F';

interface ShareModalProps {
    visible: boolean;
    onClose: () => void;
    postId: string;
    postUrl: string;
}

export default function ShareModal({ visible, onClose, postId, postUrl }: ShareModalProps) {
    const handleShareNative = async () => {
        try {
            await Share.share({
                message: `Confira esta publicação no App de Células!\n\n${postUrl}`,
                title: 'Compartilhar publicação',
            });
            onClose();
        } catch (error) {
            console.error('Erro ao compartilhar:', error);
        }
    };

    const handleCopyLink = async () => {
        await Clipboard.setStringAsync(postUrl);
        onClose();
        alert('Link copiado para a área de transferência!');
    };

    const shareOptions = [
        {
            id: 'whatsapp',
            title: 'WhatsApp',
            icon: 'logo-whatsapp',
            color: '#25D366',
            onPress: () => {
                Share.share({
                    message: `Confira esta publicação no App de Células!\n\n${postUrl}`,
                });
                onClose();
            },
        },
        {
            id: 'instagram',
            title: 'Instagram',
            icon: 'logo-instagram',
            color: '#E4405F',
            onPress: handleShareNative,
        },
        {
            id: 'facebook',
            title: 'Facebook',
            icon: 'logo-facebook',
            color: '#1877F2',
            onPress: handleShareNative,
        },
        {
            id: 'twitter',
            title: 'Twitter/X',
            icon: 'logo-twitter',
            color: '#1DA1F2',
            onPress: handleShareNative,
        },
        {
            id: 'copy',
            title: 'Copiar link',
            icon: 'link-outline',
            color: colors.textSecondary,
            onPress: handleCopyLink,
        },
        {
            id: 'more',
            title: 'Mais opções',
            icon: 'ellipsis-horizontal',
            color: colors.textSecondary,
            onPress: handleShareNative,
        },
    ];

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.overlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Compartilhar</Text>
                            <TouchableOpacity onPress={onClose} style={styles.modalClose}>
                                <Ionicons name="close" size={24} color="#333" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.optionsGrid}>
                            {shareOptions.map(option => (
                                <TouchableOpacity
                                    key={option.id}
                                    style={styles.optionItem}
                                    onPress={option.onPress}
                                >
                                    <View style={[styles.optionIcon, { backgroundColor: option.color + '15' }]}>
                                        <Ionicons name={option.icon as any} size={28} color={option.color} />
                                    </View>
                                    <Text style={styles.optionTitle}>{option.title}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    modalContent: {
        padding: 20,
        paddingBottom: 30,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },
    modalClose: {
        padding: 4,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 20,
        marginBottom: 24,
    },
    optionItem: {
        alignItems: 'center',
        width: '22%',
    },
    optionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    optionTitle: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    cancelButton: {
        paddingVertical: 14,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textSecondary,
    },
});