import React, { useRef, useState, useCallback, useEffect, useMemo, memo } from 'react';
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
import { styles } from './styles';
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
            flex: 1,
            justifyContent: 'center',
          }}
        >
          {index === 0 && isPotd && (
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
                {/* <Text style={styles.timeLeftText}>
                  {isExpired ? (
                    <Text style={[styles.timeLeftText, { fontSize: verticalScale(17), fontWeight: '800', color: '#FF4B4B' }]}>VOTING CLOSED</Text>
                  ) : (
                    <>TIME LEFT:<Text style={[styles.timeLeftText, { fontSize: verticalScale(17), fontWeight: '800' }]}>{timeLeft || '--:--:--'}</Text></>
                  )}
                </Text> */}
                <View style={styles.timeContainer}>
                  {isExpired ? (
                    <Text
                      style={[
                        styles.timeLeftText,
                        styles.timerText,
                        { color: '#FF4B4B', width: '100%' },
                      ]}
                    >
                      VOTING CLOSED
                    </Text>
                  ) : (
                    <>
                      <Text style={[styles.timeLeftText, { top: verticalScale(1) }]}>TIME LEFT:</Text>
                      <Text style={[styles.timeLeftText, styles.timerText]}>
                        {timeLeft || '--:--:--'}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            </Animated.View>
          )}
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

interface ForYouSectionProps {
  pulls: PollCardItem[];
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
  onDeletePull?: (pullId: string) => void;
  onShareSuccess?: (pullId: string) => void;
  potdExpiresAt?: string | null;
  potdIsExpired?: boolean;
  onCommentUpdate?: (pullId: string) => void;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
}

function ForYouSection({
  pulls,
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
  onDeletePull,
  onShareSuccess,
  potdExpiresAt,
  potdIsExpired,
  onCommentUpdate,
  onLoadMore,
  isLoadingMore = false,
}: ForYouSectionProps) {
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
                offset: initialIndex * itemHeight,
                animated: false,
              });
            }
          }
        }, 100);
      });
    }
  }, [initialIndex, pulls.length, itemHeight]);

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
          isFirstItem={index === 0}
          isLastItem={index === pulls.length - 1}
          timeLeft={timeLeft}
          isPotd={index === 0 && item.isPotd}
          isExpired={index === 0 && item.isPotd && (potdIsExpired || (timeLeft === '00:00:00'))}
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
      timeLeft,
      potdIsExpired,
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
    <View style={{ flex: 1 }} onLayout={onLayout}>
      <Animated.FlatList
        ref={flatListRef}
        data={pulls}
        // extraData is crucial for FlatList to re-render when external props change
        extraData={[pulls, isLoading, currentIndex, timeLeft, potdIsExpired, itemHeight]}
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
    </View>
  );
}

export default ForYouSection;

