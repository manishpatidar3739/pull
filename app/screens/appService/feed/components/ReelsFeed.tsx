import React, { useRef, useState, useCallback, useEffect, useMemo } from 'react';
import {
  View,
  FlatList,
  Dimensions,
  Animated,
  Text,
  Image,
  ViewToken,
  Platform,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PollCard, { PollCardItem } from './PollCard';
import { PULL_OF_THE_DAY_ICON, FRAME_ICON } from '../../../../theme/constantImages';
import { verticalScale, scale } from '../../../../utils/scale';
import { styles } from './styles';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ReelsFeedProps {
  pulls: PollCardItem[];
  showPullOfTheDay?: boolean;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  onOptionSelect?: (pullId: string, optionId: string) => void;
  onToggleFavorite?: (pullId: string) => void;
  onShare?: (item: PollCardItem) => void;
  onMenu?: (item: PollCardItem) => void;
  onPress?: (item: PollCardItem) => void;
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
  isMyPulls?: boolean;
  hidePullResult?: boolean;
  onDeletePull?: (pullId: string) => void;
  onShareSuccess?: (pullId: string) => void;
  potdExpiresAt?: string | null;
  potdIsExpired?: boolean;
  onCommentUpdate?: (pullId: string) => void;
  onLoadMore?: () => void;
  isNextPageLoading?: boolean;
}

// Extracted and Memoized Item Component to prevent re-renders
const ReelsItem = React.memo(({
  item,
  index,
  scrollY,
  itemHeight,
  isLastItem,
  isFirstItem,
  showPullOfTheDay,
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
  timeLeft,
  isPotd,
  isExpired,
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
            // paddingTop: isFirstItem ? verticalScale(20) : verticalScale(40),
            flex: 1,
            justifyContent: 'center',
          }}
        >
          {/* {isFirstItem && showPullOfTheDay && (
            <Animated.View
              style={[
                styles.pullOfTheDayHeader,
                {
                  opacity: scrollY.interpolate({
                    inputRange: [0, itemHeight * 0.3],
                    outputRange: [1, 0],
                    extrapolate: 'clamp',
                  }),
                  transform: [
                    {
                      translateY: scrollY.interpolate({
                        inputRange: [0, itemHeight * 0.3],
                        outputRange: [0, -20],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={{ alignItems: 'center' }}>
                <Image source={PULL_OF_THE_DAY_ICON} style={styles.pullOfTheDayImage} resizeMode="contain" />
                <Image source={FRAME_ICON} style={styles.frameImage} />
                <Text style={styles.timeLeftText}>
                  {isExpired ? (
                    <Text style={[styles.timeLeftText, { fontSize: verticalScale(17), fontWeight: '800', color: '#FF4B4B' }]}>VOTING CLOSED</Text>
                  ) : (
                    <>TIME LEFT: <Text style={[styles.timeLeftText, { fontSize: verticalScale(17), fontWeight: '800' }]}>{timeLeft || '--:--:--'}</Text></>
                  )}
                </Text>
              </View>
            </Animated.View>
          )} */}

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
            isPotd={isPotd}
            isExpired={isExpired}
            onCommentUpdate={onCommentUpdate}
          />
        </View>
      </Animated.View>
    </View>
  );
});

function ReelsFeed({
  pulls,
  showPullOfTheDay = false,
  initialIndex = 0,
  onIndexChange,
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
  isLoading = false,
  isRefreshing = false,
  onRefresh,
  autoOpenCommentsPollId,
  isMyPulls,
  hidePullResult,
  onDeletePull,
  onShareSuccess,
  potdExpiresAt,
  potdIsExpired,
  onCommentUpdate,
  onLoadMore,
  isNextPageLoading = false,
}: ReelsFeedProps) {
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const scrollY = useRef(new Animated.Value(0)).current;
  const [timeLeft, setTimeLeft] = useState('--:--:--');

  useEffect(() => {
    if (!potdExpiresAt) return;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const expiry = new Date(potdExpiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft('00:00:00');
        clearInterval(timer);
        return;
      }

      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      setTimeLeft(display);
    }, 1000);

    return () => clearInterval(timer);
  }, [potdExpiresAt]);

  const viewabilityConfig = useMemo(() => ({
    itemVisiblePercentThreshold: 50,
  }), []);

  const hasScrolledToInitial = useRef(false);
  const lastInitialIndex = useRef(-1);

  // Calculate item height (full screen minus header)
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;
  const headerContentHeight = 100;
  const headerHeight = statusBarHeight + headerContentHeight;
  const ITEM_HEIGHT = SCREEN_HEIGHT - headerHeight;

  // Scroll to initial index Logic
  useEffect(() => {
    if (
      initialIndex >= 0 &&
      pulls.length > 0 &&
      initialIndex < pulls.length &&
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
                offset: initialIndex * ITEM_HEIGHT,
                animated: false,
              });
            }
          }
        }, 100);
      });
    }
  }, [initialIndex, pulls.length, ITEM_HEIGHT]);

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

  // Handle scroll with NATIVE DRIVER enabled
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
          itemHeight={ITEM_HEIGHT}
          isFirstItem={index === 0}
          isLastItem={index === pulls.length - 1}
          showPullOfTheDay={showPullOfTheDay}
          timeLeft={timeLeft}
          isPotd={index === 0 && item.isPotd && showPullOfTheDay}
          isExpired={item.isExpired || (index === 0 && item.isPotd && showPullOfTheDay && (potdIsExpired || (timeLeft === '00:00:00')))}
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
          isMyPulls={isMyPulls}
          hidePullResult={hidePullResult}
          onDeletePull={onDeletePull}
          onShareSuccess={onShareSuccess}
          onCommentUpdate={onCommentUpdate}
        />
      );
    },
    [
      ITEM_HEIGHT,
      scrollY,
      showPullOfTheDay,
      onOptionSelect,
      onToggleFavorite,
      onToggleLike,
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
      isMyPulls,
      hidePullResult,
      onDeletePull,
      onShareSuccess,
      onCommentUpdate,
      timeLeft,
      potdIsExpired,
    ]
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [ITEM_HEIGHT]
  );

  const keyExtractor = useCallback((item: PollCardItem) => item.id, []);

  const onScrollToIndexFailed = useCallback(
    (info: { index: number; highestMeasuredFrameIndex: number; averageItemLength: number }) => {
      setTimeout(() => {
        if (flatListRef.current) {
          flatListRef.current.scrollToOffset({
            offset: info.index * ITEM_HEIGHT,
            animated: false,
          });
        }
      }, 100);
    },
    [ITEM_HEIGHT]
  );

  if (!pulls || !Array.isArray(pulls) || pulls.length === 0) {
    if (isLoading) {
      return (
        <View style={[styles.emptyState, { justifyContent: 'center' }]}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      );
    }
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyStateText}>
          Feed content will appear here
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Animated.FlatList
        ref={flatListRef}
        data={pulls}
        // extraData is crucial for FlatList to re-render when external props change
        extraData={[pulls, isLoading, currentIndex, timeLeft, potdIsExpired, onCommentUpdate]}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        snapToInterval={ITEM_HEIGHT}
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
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isNextPageLoading ? (
            <View style={{ height: 100, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="small" color="#FFFFFF" />
            </View>
          ) : null
        }
      />
    </View>
  );
}

export default ReelsFeed;
