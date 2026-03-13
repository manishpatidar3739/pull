import React, { useState, useCallback, useEffect, memo } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { REQUEST_ICON } from '../../../../theme/constantImages';
import { colors } from '../../../../theme/colors';
import { styles } from './styles';
import { PollCardItem } from './PollCard';
import { Comment } from './CommentsModal';
import ReelsFeed from './ReelsFeed';

interface FriendsSectionProps {
  friendPulls?: PollCardItem[];
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  onOptionSelect?: (pullId: string, optionId: string) => void;
  onToggleFavorite?: (pullId: string) => void;
  onShare?: (item: PollCardItem) => void;
  onMenu?: (item: PollCardItem) => void;
  onPress?: (item: PollCardItem) => void;
  onFindFriendsPress?: () => void;
  onForwardToGroup?: (item: PollCardItem) => void;
  onNotInterested?: (item: PollCardItem) => void;
  onBlockUser?: (item: PollCardItem) => void;
  onUnblockUser?: (item: PollCardItem) => void;
  onReport?: (item: PollCardItem, category: string) => void;
  onAvatarPress?: (item: PollCardItem) => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  onToggleLike?: (pullId: string) => void;
  isLoading?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  autoOpenCommentsPollId?: string;
  onDeletePull?: (pullId: string) => void;
  onShareSuccess?: () => void;
}

function FriendsSection({
  friendPulls: initialFriendPulls = [],
  initialIndex = 0,
  onIndexChange,
  onOptionSelect,
  onToggleFavorite,
  onToggleLike,
  onShare,
  onMenu,
  onPress,
  onFindFriendsPress,
  onForwardToGroup,
  onNotInterested,
  onBlockUser,
  onUnblockUser,
  onReport,
  onAvatarPress,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  isLoading = false,
  isRefreshing = false,
  onRefresh,
  autoOpenCommentsPollId,
  onDeletePull,
  onShareSuccess,
}: FriendsSectionProps) {
  // Manage friendPulls state separately
  const [friendPulls, setFriendPulls] = useState<PollCardItem[]>(initialFriendPulls);

  // Update local state when prop changes
  useEffect(() => {
    if (initialFriendPulls && Array.isArray(initialFriendPulls)) {
      setFriendPulls(initialFriendPulls);
    }
  }, [initialFriendPulls]);

  // Handle option selection - update local state
  const handleOptionSelect = useCallback(
    (pullId: string, optionId: string) => {
      setFriendPulls((prev) =>
        prev.map((pull) =>
          pull.id === pullId ? { ...pull, selectedOptionId: optionId } : pull
        )
      );
      onOptionSelect?.(pullId, optionId);
    },
    [onOptionSelect]
  );

  // Handle toggle favorite - update local state
  const handleToggleFavorite = useCallback(
    (pullId: string) => {
      setFriendPulls((prev) =>
        prev.map((pull) =>
          pull.id === pullId ? { ...pull, isFavorite: !pull.isFavorite } : pull
        )
      );
      onToggleFavorite?.(pullId);
    },
    [onToggleFavorite]
  );

  // Handle toggle like - update local state
  const handleToggleLike = useCallback(
    (pullId: string) => {
      setFriendPulls((prev) =>
        prev.map((pull) =>
          pull.id === pullId ? { ...pull, isLiked: !pull.isLiked } : pull
        )
      );
      onToggleLike?.(pullId);
    },
    [onToggleLike]
  );

  const handleDeletePull = useCallback(
    (pullId: string) => {
      setFriendPulls((prev) => prev.filter((pull) => pull.id !== pullId));
      onDeletePull?.(pullId);
    },
    [onDeletePull]
  );

  if (!isLoading && (!friendPulls || !Array.isArray(friendPulls) || friendPulls.length === 0)) {
    return (
      <View style={styles.friendsEmptyState}>
        {/* Friends Icon */}
        <View style={styles.friendsIconContainer}>
          <Image
            source={REQUEST_ICON}
            style={styles.friendsIcon}
            resizeMode="contain"
          />
        </View>

        {/* Main Message */}
        <Text style={styles.friendsEmptyTitle}>No Friend Polls Yet</Text>

        {/* Subtext */}
        <Text style={styles.friendsEmptySubtext}>
          Follow friends to see their polls here
        </Text>

        {/* Find Friends Button */}
        <TouchableOpacity
          style={styles.findFriendsButton}
          onPress={onFindFriendsPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            locations={[0, 0.5, 1]}
            style={styles.findFriendsButton}
          >
            <Text style={styles.findFriendsPlusIcon}>+</Text>
            <Text style={styles.findFriendsButtonText}>Find Friends</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ReelsFeed
      pulls={friendPulls}
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      onRefresh={onRefresh}
      showPullOfTheDay={false}
      initialIndex={initialIndex}
      onIndexChange={onIndexChange}
      onOptionSelect={handleOptionSelect}
      onToggleFavorite={handleToggleFavorite}
      onToggleLike={handleToggleLike}
      onShare={onShare}
      onMenu={onMenu}
      onPress={onPress}
      onForwardToGroup={onForwardToGroup}
      onNotInterested={onNotInterested}
      onBlockUser={onBlockUser}
      onReport={onReport}
      onAvatarPress={onAvatarPress}
      onCopyLink={onCopyLink}
      onShareTo={onShareTo}
      onWhatsApp={onWhatsApp}
      onInstagram={onInstagram}
      onCopy={onCopy}
      autoOpenCommentsPollId={autoOpenCommentsPollId}
      onDeletePull={handleDeletePull}
      onShareSuccess={onShareSuccess}
    />
  );
}

export default FriendsSection;

