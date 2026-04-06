import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../../src/utils/colors';

const GREEN = '#0B7A2F';

interface Comment {
    id: string;
    authorName: string;
    authorAvatar: string;
    text: string;
    timeAgo: string;
    likes: number;
}

interface CommentsModalProps {
    visible: boolean;
    onClose: () => void;
    postId: string;
    comments: Comment[];
    onAddComment: (postId: string, comment: string) => void;
}

const MOCK_COMMENTS: Record<string, Comment[]> = {
    p1: [
        {
            id: 'c1',
            authorName: 'Carlos Silva',
            authorAvatar: 'CS',
            text: 'Que benção! Deus está no controle de tudo 🙌',
            timeAgo: '1h',
            likes: 5,
        },
        {
            id: 'c2',
            authorName: 'Mariana Oliveira',
            authorAvatar: 'MO',
            text: 'Lindas fotos! Obrigada por compartilhar 😍',
            timeAgo: '2h',
            likes: 3,
        },
    ],
    p2: [
        {
            id: 'c3',
            authorName: 'Rafael Souza',
            authorAvatar: 'RS',
            text: 'Estudo maravilhoso! Aprendi muito 🙏',
            timeAgo: '30min',
            likes: 2,
        },
    ],
    p3: [
        {
            id: 'c4',
            authorName: 'Beatriz Lima',
            authorAvatar: 'BL',
            text: 'Que momento especial! Saudades de todos 😢',
            timeAgo: '1d',
            likes: 8,
        },
        {
            id: 'c5',
            authorName: 'Lucas Andrade',
            authorAvatar: 'LA',
            text: 'Deus é fiel! Sempre presente 🙌',
            timeAgo: '2d',
            likes: 4,
        },
    ],
    p4: [
        {
            id: 'c6',
            authorName: 'Fernanda Costa',
            authorAvatar: 'FC',
            text: 'Amei o lanche! Foi tudo muito especial 🍰',
            timeAgo: '3d',
            likes: 12,
        },
    ],
};

export default function CommentsModal({
    visible,
    onClose,
    postId,
    comments,
    onAddComment
}: CommentsModalProps) {
    const [newComment, setNewComment] = useState('');
    const [localComments, setLocalComments] = useState<Comment[]>(
        comments || MOCK_COMMENTS[postId] || []
    );

    const handleSendComment = () => {
        if (newComment.trim()) {
            const comment: Comment = {
                id: Date.now().toString(),
                authorName: 'Você',
                authorAvatar: 'Vc',
                text: newComment.trim(),
                timeAgo: 'Agora',
                likes: 0,
            };
            setLocalComments([comment, ...localComments]);
            onAddComment(postId, newComment);
            setNewComment('');
        }
    };

    const renderComment = ({ item }: { item: Comment }) => (
        <View style={styles.commentItem}>
            <View style={styles.commentAvatar}>
                <Text style={styles.commentAvatarText}>{item.authorAvatar}</Text>
            </View>
            <View style={styles.commentContent}>
                <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>{item.authorName}</Text>
                    <Text style={styles.commentTime}>{item.timeAgo}</Text>
                </View>
                <Text style={styles.commentText}>{item.text}</Text>
                <View style={styles.commentActions}>
                    <TouchableOpacity>
                        <Text style={styles.commentActionText}>Curtir</Text>
                    </TouchableOpacity>
                    <Text style={styles.commentDot}>•</Text>
                    <TouchableOpacity>
                        <Text style={styles.commentActionText}>Responder</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity style={styles.commentLikeBtn}>
                <Ionicons name="heart-outline" size={16} color={colors.textMuted} />
                <Text style={styles.commentLikeCount}>{item.likes}</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={false}
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Comentários</Text>
                    <View style={{ width: 24 }} />
                </View>

                <FlatList
                    data={localComments}
                    keyExtractor={item => item.id}
                    renderItem={renderComment}
                    contentContainerStyle={styles.commentsList}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <View style={styles.emptyState}>
                            <Ionicons name="chatbubbles-outline" size={48} color={colors.textMuted} />
                            <Text style={styles.emptyText}>Nenhum comentário ainda</Text>
                            <Text style={styles.emptySubtext}>Seja o primeiro a comentar!</Text>
                        </View>
                    )}
                />

                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Adicione um comentário..."
                            placeholderTextColor={colors.textMuted}
                            value={newComment}
                            onChangeText={setNewComment}
                            multiline
                            maxLength={500}
                        />
                        <TouchableOpacity
                            style={[styles.sendButton, !newComment.trim() && styles.sendButtonDisabled]}
                            onPress={handleSendComment}
                            disabled={!newComment.trim()}
                        >
                            <Ionicons
                                name="send"
                                size={20}
                                color={newComment.trim() ? GREEN : colors.textMuted}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Platform.OS === 'ios' ? 56 : 40,
        paddingHorizontal: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        backgroundColor: '#fff',
    },
    closeButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#111',
    },
    commentsList: {
        padding: 16,
        paddingBottom: 80,
    },
    commentItem: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 10,
    },
    commentAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: GREEN + '20',
        alignItems: 'center',
        justifyContent: 'center',
    },
    commentAvatarText: {
        fontSize: 12,
        fontWeight: '700',
        color: GREEN,
    },
    commentContent: {
        flex: 1,
    },
    commentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    commentAuthor: {
        fontSize: 13,
        fontWeight: '700',
        color: '#111',
    },
    commentTime: {
        fontSize: 11,
        color: colors.textMuted,
    },
    commentText: {
        fontSize: 14,
        color: '#333',
        lineHeight: 18,
        marginBottom: 6,
    },
    commentActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    commentActionText: {
        fontSize: 12,
        color: colors.textMuted,
        fontWeight: '500',
    },
    commentDot: {
        fontSize: 12,
        color: colors.textMuted,
    },
    commentLikeBtn: {
        alignItems: 'center',
        gap: 2,
    },
    commentLikeCount: {
        fontSize: 10,
        color: colors.textMuted,
    },
    inputContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        padding: 12,
        paddingBottom: Platform.OS === 'ios' ? 30 : 12,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: '#F1F5F9',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        gap: 8,
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        maxHeight: 80,
        paddingTop: 8,
        paddingBottom: 8,
    },
    sendButton: {
        padding: 6,
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    emptySubtext: {
        fontSize: 14,
        color: colors.textMuted,
    },
});