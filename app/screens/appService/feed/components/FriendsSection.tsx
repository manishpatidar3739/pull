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
  onShareSuccess,
  onCommentUpdate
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
            onCommentUpdate={onCommentUpdate}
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
  onShareSuccess?: (pullId: string) => void;
  onCommentUpdate?: (pullId: string) => void;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
}

function FriendsSection({
  friendPulls = [],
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
  onCommentUpdate,
  onLoadMore,
  isLoadingMore = false,
}: FriendsSectionProps) {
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
  const [itemHeight, setItemHeight] = useState(SCREEN_HEIGHT - headerHeight - tabBarHeight);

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
          autoOpenComments={autoOpenCommentsPollId === item.id}
          onDeletePull={onDeletePull}
          onShareSuccess={onShareSuccess}
          onCommentUpdate={onCommentUpdate}
        />
      );
    },
    [
      itemHeight,
      scrollY,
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
      autoOpenCommentsPollId,
      onDeletePull,
      onShareSuccess,
      onCommentUpdate,
      friendPulls.length,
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

  const keyExtractor = useCallback((item: PollCardItem, index: number) => `${String(item?.id || 'pull')}-${index}`, []);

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

  // Determine what to render based on data state
  const isEmpty = !friendPulls || !Array.isArray(friendPulls) || friendPulls.length === 0;

  if (isEmpty && !isLoading) {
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

  // Always render the main view if not empty OR if loading
  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <Animated.FlatList
        ref={flatListRef}
        data={friendPulls}
        // extraData is crucial for FlatList to re-render when external props change
        extraData={[friendPulls, isLoading, currentIndex, itemHeight]}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        pagingEnabled={true}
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
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.6}
        contentContainerStyle={{
          paddingBottom: 0,
        }}
        ListFooterComponent={
          isLoadingMore ? (
            <View style={{ paddingVertical: verticalScale(16) }}>
              <ActivityIndicator size="small" color="#84CC16" />
            </View>
          ) : null
        }
      />
      {isEmpty && isLoading && (
        <View style={[styles.emptyState, { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)' }]}>
           <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      )}
    </View>
  );
}

export default FriendsSection;
