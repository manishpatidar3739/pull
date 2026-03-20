import React, { useState, useCallback, useEffect, memo, useRef, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  ViewToken,
  Platform,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { REQUEST_ICON } from '../../../../theme/constantImages';
import { colors } from '../../../../theme/colors';
import { styles } from './styles';
import PollCard, { PollCardItem } from './PollCard';
import { scale, verticalScale } from '../../../../utils/scale';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Extracted and Memoized Item Component to prevent re-renders
const ReelsItem = memo(({
  item,
  index,
  scrollY,
  itemHeight,
  isLastItem,
  onOptionSelect,
  onToggleFavorite,
  onToggleLike,
  onShare,
  onMenu,
  onPress,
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
  autoOpenComments,
  isMyPulls,
  hidePullResult,
  onDeletePull,
  onShareSuccess
}: any) => {
  const inputRange = [
    (index - 1) * itemHeight,
    index * itemHeight,
    (index + 1) * itemHeight,
  ];

  const cardScale = scrollY.interpolate({
    inputRange,
    outputRange: [0.9, 1, isLastItem ? 1 : 0.9],
    extrapolate: 'clamp',
  });

  const opacity = scrollY.interpolate({
    inputRange,
    outputRange: [0.7, 1, isLastItem ? 1 : 0.7],
    extrapolate: 'clamp',
  });

  return (
    <View style={{ height: itemHeight, justifyContent: 'center' }}>
      <Animated.View
        style={{
          transform: [{ scale: cardScale }],
          opacity,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            paddingHorizontal: scale(16),
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <PollCard
            item={item}
            onOptionSelect={onOptionSelect}
            onToggleFavorite={onToggleFavorite}
            onToggleLike={onToggleLike}
            onShare={onShare}
            onMenu={onMenu}
            onPress={onPress}
            onForwardToGroup={onForwardToGroup}
            onNotInterested={onNotInterested}
            onBlockUser={onBlockUser}
            onUnblockUser={onUnblockUser}
            onReport={onReport}
            onAvatarPress={onAvatarPress}
            onCopyLink={onCopyLink}
            onShareTo={onShareTo}
            onWhatsApp={onWhatsApp}
            onInstagram={onInstagram}
            onCopy={onCopy}
            autoOpenComments={autoOpenComments}
            isMyPulls={isMyPulls}
            hidePullResult={hidePullResult}
            onDeletePull={onDeletePull}
            onShareSuccess={onShareSuccess}
          />
        </View>
      </Animated.View>
    </View>
  );
});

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

  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const scrollY = useRef(new Animated.Value(0)).current;

  const viewabilityConfig = useMemo(() => ({
    itemVisiblePercentThreshold: 50,
  }), []);

  const hasScrolledToInitial = useRef(false);
  const lastInitialIndex = useRef(-1);

  // Calculate initial item height fallback
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;
  const headerHeight = statusBarHeight + 110; // feed header + tabs
  const tabBarHeight = Platform.OS === 'ios' ? 90 : 70; // bottom tab bar height
  const initialItemHeight = SCREEN_HEIGHT - headerHeight - tabBarHeight;

  const [itemHeight, setItemHeight] = useState(initialItemHeight);

  const onLayout = useCallback((event: any) => {
    const { height } = event.nativeEvent.layout;
    if (height > 0 && Math.abs(height - itemHeight) > 1) {
      setItemHeight(height);
    }
  }, [itemHeight]);

  // Scroll to initial index Logic
  useEffect(() => {
    if (
      initialIndex >= 0 &&
      friendPulls.length > 0 &&
      initialIndex < friendPulls.length &&
      (lastInitialIndex.current !== initialIndex || !hasScrolledToInitial.current)
    ) {
      lastInitialIndex.current = initialIndex;
      hasScrolledToInitial.current = true;
      setCurrentIndex(initialIndex);

      requestAnimationFrame(() => {
        setTimeout(() => {
          if (flatListRef.current) {
            try {
              flatListRef.current.scrollToIndex({
                index: initialIndex,
                animated: false,
              });
            } catch (error) {
              flatListRef.current.scrollToOffset({
                offset: initialIndex * itemHeight,
                animated: false,
              });
            }
          }
        }, 100);
      });
    }
  }, [initialIndex, friendPulls.length, itemHeight]);

  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const onViewableItemsChanged = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      const newIndex = viewableItems[0].index;
      if (newIndex !== currentIndexRef.current) {
        setCurrentIndex(newIndex);
        onIndexChange?.(newIndex);
      }
    }
  }, [onIndexChange]);

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true }
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PollCardItem; index: number }) => {
      return (
        <ReelsItem
          item={item}
          index={index}
          scrollY={scrollY}
          itemHeight={itemHeight}
          isLastItem={index === friendPulls.length - 1}
          onOptionSelect={handleOptionSelect}
          onToggleFavorite={handleToggleFavorite}
          onToggleLike={handleToggleLike}
          onShare={onShare}
          onMenu={onMenu}
          onPress={onPress}
          onForwardToGroup={onForwardToGroup}
          onNotInterested={onNotInterested}
          onBlockUser={onBlockUser}
          onUnblockUser={onUnblockUser}
          onReport={onReport}
          onAvatarPress={onAvatarPress}
          onCopyLink={onCopyLink}
          onShareTo={onShareTo}
          onWhatsApp={onWhatsApp}
          onInstagram={onInstagram}
          onCopy={onCopy}
          autoOpenComments={autoOpenCommentsPollId === item.id}
          onDeletePull={handleDeletePull}
          onShareSuccess={onShareSuccess}
        />
      );
    },
    [
      itemHeight,
      scrollY,
      handleOptionSelect,
      handleToggleFavorite,
      handleToggleLike,
      onShare,
      onMenu,
      onPress,
      onForwardToGroup,
      onNotInterested,
      onBlockUser,
      onReport,
      onAvatarPress,
      onCopyLink,
      onShareTo,
      onWhatsApp,
      onInstagram,
      onCopy,
      autoOpenCommentsPollId,
      handleDeletePull,
      onShareSuccess,
    ]
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: itemHeight,
      offset: itemHeight * index,
      index,
    }),
    [itemHeight]
  );

  const keyExtractor = useCallback((item: PollCardItem) => item.id, []);

  const onScrollToIndexFailed = useCallback(
    (info: { index: number; highestMeasuredFrameIndex: number; averageItemLength: number }) => {
      setTimeout(() => {
        if (flatListRef.current) {
          flatListRef.current.scrollToOffset({
            offset: info.index * itemHeight,
            animated: false,
          });
        }
      }, 100);
    },
    [itemHeight]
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
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <Animated.FlatList
        ref={flatListRef}
        data={friendPulls}
        extraData={[friendPulls, isLoading, currentIndex, itemHeight]}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        snapToInterval={itemHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        pagingEnabled={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollToIndexFailed={onScrollToIndexFailed}
        removeClippedSubviews={true}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor="#84CC16"
          />
        }
        maxToRenderPerBatch={3}
        windowSize={5}
        initialNumToRender={2}
        contentContainerStyle={{
          paddingBottom: 0,
        }}
      />
    </View>
  );
}

export default FriendsSection;

