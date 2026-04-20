import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale, verticalScale, scale } from '../../../../utils/scale';
import { Fonts } from '../../../../theme/Fonts';
import { USER_AVATAR_ICON } from '../../../../theme/constantImages';

const { width } = Dimensions.get('window');

export interface ChatProfileData {
    id: string | number;
    username: string;
    fullName: string;
    avatar?: string;
    stats?: {
        pullsCreated: number | string;
        followers: number | string;
        votesReceived: number | string;
    };
}

interface ChatProfileCardProps {
    data: ChatProfileData;
    onViewProfile?: (userId: string | number, userName?: string) => void;
    onLongPress?: () => void;
    isMe?: boolean;
}

const ChatProfileCard: React.FC<ChatProfileCardProps> = ({ data, onViewProfile, onLongPress, isMe }) => {
    if (!data) return null;
    const { id, username, fullName, avatar } = data;

    const getInitials = (name: string) => {
        if (!name || name === 'User') return 'P';
        const names = name.trim().split(/\s+/);
        let initials = names[0].substring(0, 1).toUpperCase();
        if (names.length > 1) {
            initials += names[names.length - 1].substring(0, 1).toUpperCase();
        }
        return initials;
    };

    const renderAvatar = () => {
        if (avatar && (avatar.startsWith('http') || avatar.startsWith('https'))) {
            return (
                <Image
                    source={{ uri: avatar }}
                    style={styles.avatar}
                    resizeMode="cover"
                />
            );
        }
        return (
            <View style={styles.avatarPlaceholder}>
                <Text style={styles.initialsText}>{getInitials(fullName)}</Text>
            </View>
        );
    };

    return (
        <TouchableOpacity
            onPress={() => onViewProfile?.(id, fullName)}
            onLongPress={onLongPress}
            activeOpacity={0.85}
            style={styles.cardWrapper}
        >
            <LinearGradient
                colors={['#374151', '#111827']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.container, {
                    borderLeftWidth: 2,
                    borderLeftColor: isMe ? '#0588DF' : '#22C55E',
                }]}
            >
                <View style={styles.content}>
                    <View style={styles.avatarContainer}>
                        {renderAvatar()}
                    </View>
                    <View style={styles.infoContainer}>
                        <Text style={styles.fullName} numberOfLines={1}>
                            {fullName || 'User'}
                        </Text>
                        <Text style={styles.username} numberOfLines={1}>
                            @{username || 'username'}
                        </Text>
                    </View>
                </View>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        width: width * 0.80,
        marginVertical: verticalScale(6),
        borderRadius: moderateScale(8),
        overflow: 'hidden',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4
    },
    container: {
        flex: 1,
    },
    content: {
        padding: scale(14),
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(24),
        overflow: 'hidden',
        marginRight: scale(14),
        borderWidth: 1,
        borderColor: 'white',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    avatarPlaceholder: {
        flex: 1,
        backgroundColor: '#1E293B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarPlaceholderIcon: {
        width: scale(24),
        height: scale(24),
        tintColor: '#94A3B8',
    },
    infoContainer: {
        flex: 1,
    },
    fullName: {
        color: '#ffffff',
        fontSize: moderateScale(14),
        fontFamily: Fonts.bold,
        fontWeight: '700',
    },
    username: {
        color: '#3B82F6',
        fontSize: moderateScale(12),
        fontFamily: Fonts.medium,
        marginTop: verticalScale(2),
    },
    initialsText: {
        color: '#ffffff',
        fontSize: moderateScale(18),
        fontFamily: Fonts.bold,
        fontWeight: '700',
    },
});

export default ChatProfileCard;
