// app/visitor/feed.tsx — Feed social das células (arquivo de fotos e publicações)
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../../src/utils/colors';

const { width } = Dimensions.get('window');
const GREEN = '#0B7A2F';
const GREEN_LIGHT = '#D1FAE5';
const CARD_W = width;

interface FeedPost {
    id: string;
    cellName: string;
    cellId: string;
    authorName: string;
    authorAvatar?: string;
    timeAgo: string;
    caption: string;
    images: string[];
    likes: number;
    comments: number;
    shares: number;
    isLiked: boolean;
    tags: string[];
}

interface CellStory {
    id: string;
    name: string;
    coverImage: string;
    lastActive: string;
    hasNewContent: boolean;
}

interface Comment {
    id: string;
    authorName: string;
    authorAvatar: string;
    text: string;
    timeAgo: string;
    likes: number;
}

const MOCK_POSTS: FeedPost[] = [
    {
        id: 'p1',
        cellName: 'Célula Videira',
        cellId: '1',
        authorName: 'Ana Souza',
        timeAgo: '2h',
        caption: 'Que encontro abençoado tivemos hoje! O Espírito Santo se moveu de um jeito especial. Gratidão a cada um que esteve presente 🙏',
        images: ['https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80'],
        likes: 24,
        comments: 5,
        shares: 3,
        isLiked: false,
        tags: ['Adoração', 'Comunhão'],
    },
    {
        id: 'p2',
        cellName: 'Comunhão Ágape',
        cellId: '2',
        authorName: 'Pedro Alves',
        timeAgo: '1d',
        caption: 'Estudando o Fruto do Espírito com a família da célula. Cada encontro é uma nova descoberta na Palavra! 📖✨',
        images: [
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
            'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=800&q=80',
        ],
        likes: 18,
        comments: 3,
        shares: 2,
        isLiked: true,
        tags: ['Palavra', 'Estudo'],
    },
    {
        id: 'p3',
        cellName: 'Jardim de Oração',
        cellId: '3',
        authorName: 'Tiago Ferreira',
        timeAgo: '3d',
        caption: 'Momento de intercessão e quebra-gelo. A risada da comunhão é um presente de Deus 😄 Venha fazer parte!',
        images: [
            'https://images.unsplash.com/photo-1609234656432-2b5c50e6f9e0?w=800&q=80',
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
            'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=800&q=80',
        ],
        likes: 31,
        comments: 7,
        shares: 5,
        isLiked: false,
        tags: ['Oração', 'Quebra-gelo'],
    },
    {
        id: 'p4',
        cellName: 'Célula Videira',
        cellId: '1',
        authorName: 'Maria Clara',
        timeAgo: '5d',
        caption: 'Lanche do nosso encontro preparado com amor pela Beatriz e Ricardo! Koinonia verdadeira acontece ao redor da mesa 🍰',
        images: ['https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80'],
        likes: 42,
        comments: 9,
        shares: 7,
        isLiked: false,
        tags: ['Lanche', 'Comunhão'],
    },
];

// Mock de comentários por post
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

const CELL_STORIES: CellStory[] = [
    {
        id: '1',
        name: 'Videira',
        coverImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=200&q=80',
        lastActive: 'Agora',
        hasNewContent: true
    },
    {
        id: '2',
        name: 'Ágape',
        coverImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&q=80',
        lastActive: '2h',
        hasNewContent: true
    },
    {
        id: '3',
        name: 'Oração',
        coverImage: 'https://images.unsplash.com/photo-1609234656432-2b5c50e6f9e0?w=200&q=80',
        lastActive: '5h',
        hasNewContent: false
    },
    {
        id: '4',
        name: 'Fé',
        coverImage: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=200&q=80',
        lastActive: '1d',
        hasNewContent: false
    },
    {
        id: '5',
        name: 'Amor',
        coverImage: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=200&q=80',
        lastActive: '2d',
        hasNewContent: false
    },
];

// Componente de Story
function StoryItem({ story, onPress }: { story: CellStory; onPress: () => void }) {
    return (
        <TouchableOpacity style={styles.storyItem} onPress={onPress}>
            <View style={[styles.storyRing, story.hasNewContent && styles.storyRingActive]}>
                <Image source={{ uri: story.coverImage }} style={styles.storyImage} />
            </View>
            <Text style={styles.storyName} numberOfLines={1}>{story.name}</Text>
            <Text style={styles.storyTime}>{story.lastActive}</Text>
        </TouchableOpacity>
    );
}

// Componente de Comentários Modal
function CommentsModal({
    visible,
    onClose,
    postId,
    onAddComment
}: {
    visible: boolean;
    onClose: () => void;
    postId: string;
    onAddComment: (comment: string) => void;
}) {
    const [newComment, setNewComment] = useState('');
    const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS[postId] || []);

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
            setComments([comment, ...comments]);
            onAddComment(newComment);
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
        <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={styles.modalContainer}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <View style={styles.modalHeader}>
                    <TouchableOpacity onPress={onClose} style={styles.modalCloseButton}>
                        <Ionicons name="close" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.modalHeaderTitle}>Comentários</Text>
                    <View style={{ width: 24 }} />
                </View>

                <FlatList
                    data={comments}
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

// Componente de Compartilhar Modal
function ShareModal({ visible, onClose, postUrl }: { visible: boolean; onClose: () => void; postUrl: string }) {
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
            onPress: handleShareNative,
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
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <TouchableOpacity style={styles.shareOverlay} activeOpacity={1} onPress={onClose}>
                <View style={styles.shareModalContainer}>
                    <View style={styles.shareModalContent}>
                        <View style={styles.shareModalHeader}>
                            <Text style={styles.shareModalTitle}>Compartilhar</Text>
                            <TouchableOpacity onPress={onClose} style={styles.shareModalClose}>
                                <Ionicons name="close" size={24} color="#333" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.shareOptionsGrid}>
                            {shareOptions.map(option => (
                                <TouchableOpacity
                                    key={option.id}
                                    style={styles.shareOptionItem}
                                    onPress={option.onPress}
                                >
                                    <View style={[styles.shareOptionIcon, { backgroundColor: option.color + '15' }]}>
                                        <Ionicons name={option.icon as any} size={28} color={option.color} />
                                    </View>
                                    <Text style={styles.shareOptionTitle}>{option.title}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.shareCancelButton} onPress={onClose}>
                            <Text style={styles.shareCancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Modal>
    );
}

function PostCard({
    post,
    onLike,
    onComment,
    onShare
}: {
    post: FeedPost;
    onLike: (id: string) => void;
    onComment: () => void;
    onShare: () => void;
}) {
    const router = useRouter();
    const [imgIndex, setImgIndex] = useState(0);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handleLike = () => {
        Animated.sequence([
            Animated.timing(scaleAnim, { toValue: 1.3, duration: 100, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start();
        onLike(post.id);
    };

    const handleAuthorPress = () => {
        console.log('Navegar para perfil de:', post.authorName);
    };

    const handleCellPress = () => {
        router.push(`/cell/${post.cellId}` as any);
    };

    return (
        <View style={styles.postCard}>
            <TouchableOpacity style={styles.postHeader} onPress={handleAuthorPress} activeOpacity={0.7}>
                <View style={styles.authorAvatar}>
                    <Text style={styles.authorAvatarText}>
                        {post.authorName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </Text>
                </View>
                <View style={{ flex: 1 }}>
                    <View style={styles.postHeaderRow}>
                        <Text style={styles.authorName}>{post.authorName}</Text>
                        <Text style={styles.postTime}>{post.timeAgo}</Text>
                    </View>
                    <TouchableOpacity onPress={handleCellPress}>
                        <View style={styles.cellBadge}>
                            <Ionicons name="people-outline" size={11} color={GREEN} />
                            <Text style={styles.cellBadgeText}>{post.cellName}</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            {post.images.length === 1 ? (
                <TouchableOpacity onPress={handleCellPress} activeOpacity={0.9}>
                    <Image source={{ uri: post.images[0] }} style={styles.singleImage} resizeMode="cover" />
                </TouchableOpacity>
            ) : (
                <View>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => setImgIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
                    >
                        {post.images.map((img, i) => (
                            <TouchableOpacity key={i} onPress={handleCellPress} activeOpacity={0.9}>
                                <Image source={{ uri: img }} style={[styles.singleImage, { width: width }]} resizeMode="cover" />
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    {post.images.length > 1 && (
                        <View style={styles.imageDots}>
                            {post.images.map((_, i) => (
                                <View key={i} style={[styles.dot, i === imgIndex && styles.dotActive]} />
                            ))}
                        </View>
                    )}
                </View>
            )}

            {post.tags.length > 0 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll} contentContainerStyle={{ gap: 6 }}>
                    {post.tags.map(t => (
                        <View key={t} style={styles.tag}>
                            <Text style={styles.tagText}>#{t}</Text>
                        </View>
                    ))}
                </ScrollView>
            )}

            <TouchableOpacity onPress={handleCellPress} activeOpacity={0.7}>
                <Text style={styles.caption}>{post.caption}</Text>
            </TouchableOpacity>

            <View style={styles.postActions}>
                <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
                    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                        <Ionicons
                            name={post.isLiked ? 'heart' : 'heart-outline'}
                            size={26}
                            color={post.isLiked ? '#EF4444' : colors.textSecondary}
                        />
                    </Animated.View>
                    <Text style={[styles.actionCount, post.isLiked && { color: '#EF4444' }]}>{post.likes}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn} onPress={onComment}>
                    <Ionicons name="chatbubble-outline" size={24} color={colors.textSecondary} />
                    <Text style={styles.actionCount}>{post.comments}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn} onPress={onShare}>
                    <Ionicons name="share-social-outline" size={24} color={colors.textSecondary} />
                    <Text style={styles.actionCount}>{post.shares}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default function FeedScreen() {
    const router = useRouter();
    const [posts, setPosts] = useState<FeedPost[]>(MOCK_POSTS);
    const [stories] = useState<CellStory[]>(CELL_STORIES);
    const [commentsModalVisible, setCommentsModalVisible] = useState(false);
    const [shareModalVisible, setShareModalVisible] = useState(false);
    const [selectedPost, setSelectedPost] = useState<FeedPost | null>(null);

    const handleLike = (id: string) => {
        setPosts(prev => prev.map(p => p.id === id
            ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
            : p
        ));
    };

    const handleStoryPress = (story: CellStory) => {
        router.push(`/cell/${story.id}` as any);
    };

    const handleOpenComments = (post: FeedPost) => {
        setSelectedPost(post);
        setCommentsModalVisible(true);
    };

    const handleOpenShare = (post: FeedPost) => {
        setSelectedPost(post);
        setShareModalVisible(true);
    };

    const handleAddComment = (comment: string) => {
        if (selectedPost) {
            setPosts(prev => prev.map(p =>
                p.id === selectedPost.id
                    ? { ...p, comments: p.comments + 1 }
                    : p
            ));
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Feed</Text>
                </View>
                <TouchableOpacity
                    style={styles.discoverButton}
                    onPress={() => router.push('/visitor/search')}
                >
                    <Ionicons name="search-outline" size={18} color={GREEN} />
                    <Text style={styles.discoverButtonText}>Descobrir</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={posts}
                keyExtractor={p => p.id}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => (
                    <View style={styles.storiesSection}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.storiesScroll}
                            contentContainerStyle={styles.storiesContent}
                        >
                            {stories.map(story => (
                                <StoryItem
                                    key={story.id}
                                    story={story}
                                    onPress={() => handleStoryPress(story)}
                                />
                            ))}
                        </ScrollView>
                    </View>
                )}
                renderItem={({ item }) => (
                    <PostCard
                        post={item}
                        onLike={handleLike}
                        onComment={() => handleOpenComments(item)}
                        onShare={() => handleOpenShare(item)}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListFooterComponent={() => (
                    <View style={styles.ctaCard}>
                        <Ionicons name="add-circle-outline" size={28} color={GREEN} />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                            <Text style={styles.ctaTitle}>Faça parte de uma célula</Text>
                            <Text style={styles.ctaSub}>Registre seus momentos com a comunidade</Text>
                        </View>
                        <TouchableOpacity style={styles.ctaBtn} onPress={() => router.push('/visitor/search')}>
                            <Text style={styles.ctaBtnText}>Buscar</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

            {selectedPost && (
                <>
                    <CommentsModal
                        visible={commentsModalVisible}
                        onClose={() => {
                            setCommentsModalVisible(false);
                            setSelectedPost(null);
                        }}
                        postId={selectedPost.id}
                        onAddComment={handleAddComment}
                    />

                    <ShareModal
                        visible={shareModalVisible}
                        onClose={() => {
                            setShareModalVisible(false);
                            setSelectedPost(null);
                        }}
                        postUrl={`https://appcelulas.com/post/${selectedPost.id}`}
                    />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 56,
        paddingHorizontal: 16,
        paddingBottom: 14,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9'
    },
    headerTitle: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
    discoverButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: GREEN_LIGHT,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20
    },
    discoverButtonText: { fontSize: 13, fontWeight: '700', color: GREEN },

    listContent: { paddingBottom: 40 },

    storiesSection: {
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        paddingVertical: 12,
    },
    storiesScroll: { paddingHorizontal: 16 },
    storiesContent: { gap: 16, paddingRight: 16 },
    storyItem: { alignItems: 'center', width: 70 },
    storyRing: {
        width: 68,
        height: 68,
        borderRadius: 34,
        padding: 2,
        backgroundColor: '#E2E8F0',
        marginBottom: 6,
    },
    storyRingActive: {
        backgroundColor: GREEN,
        shadowColor: GREEN,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    storyImage: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#F1F5F9' },
    storyName: { fontSize: 12, fontWeight: '600', color: colors.textPrimary, textAlign: 'center' },
    storyTime: { fontSize: 10, color: colors.textMuted, marginTop: 2 },

    postCard: {
        backgroundColor: '#fff',
        marginBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9'
    },
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 10
    },
    authorAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: GREEN_LIGHT,
        alignItems: 'center',
        justifyContent: 'center'
    },
    authorAvatarText: { fontSize: 16, fontWeight: '800', color: GREEN },
    postHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4
    },
    authorName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
    postTime: { fontSize: 12, color: colors.textMuted },
    cellBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: GREEN_LIGHT,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        alignSelf: 'flex-start'
    },
    cellBadgeText: { fontSize: 11, fontWeight: '600', color: GREEN },

    singleImage: {
        width: width,
        height: width,
        backgroundColor: '#F1F5F9'
    },
    imageDots: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 10,
        position: 'absolute',
        bottom: 8,
        left: 0,
        right: 0,
    },
    dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.5)' },
    dotActive: { backgroundColor: GREEN, width: 18 },

    tagsScroll: { paddingHorizontal: 12, marginTop: 10 },
    tag: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    tagText: { fontSize: 12, color: GREEN, fontWeight: '600' },

    caption: {
        fontSize: 14,
        color: colors.textPrimary,
        lineHeight: 20,
        paddingHorizontal: 12,
        paddingVertical: 10
    },

    postActions: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingBottom: 12,
        gap: 24
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    actionCount: {
        fontSize: 14,
        color: colors.textSecondary,
        fontWeight: '500'
    },

    ctaCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: GREEN_LIGHT,
        borderRadius: 18,
        padding: 16,
        margin: 16,
        marginTop: 8,
    },
    ctaTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
    ctaSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
    ctaBtn: { backgroundColor: GREEN, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
    ctaBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },

    // Estilos do Modal de Comentários
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    modalHeader: {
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
    modalCloseButton: {
        padding: 4,
    },
    modalHeaderTitle: {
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

    // Estilos do Modal de Compartilhar
    shareOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    shareModalContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    shareModalContent: {
        padding: 20,
        paddingBottom: 30,
    },
    shareModalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    shareModalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },
    shareModalClose: {
        padding: 4,
    },
    shareOptionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 20,
        marginBottom: 24,
    },
    shareOptionItem: {
        alignItems: 'center',
        width: '22%',
    },
    shareOptionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    shareOptionTitle: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    shareCancelButton: {
        paddingVertical: 14,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    shareCancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textSecondary,
    },
});