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
  NativeScrollEvent,
  NativeSyntheticEvent,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PollCard, { PollCardItem } from './PollCard';
import { Comment } from './CommentsModal';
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
  onReport?: (item: PollCardItem, category: string) => void;
  onAvatarPress?: (item: PollCardItem) => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  onToggleLike?: (pullId: string) => void;
  isLoading?: boolean;
}

function ReelsFeed({
  pulls,
  showPullOfTheDay = true,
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
  onReport,
  onAvatarPress,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  isLoading = false,
}: ReelsFeedProps) {
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const scrollY = useRef(new Animated.Value(0)).current;

  const viewabilityConfig = useMemo(() => ({
    itemVisiblePercentThreshold: 50,
  }), []);

  const hasScrolledToInitial = useRef(false);
  const lastInitialIndex = useRef(initialIndex);

  // Calculate item height (full screen minus header)
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;
  const headerContentHeight = 100;
  const headerHeight = statusBarHeight + headerContentHeight;
  const ITEM_HEIGHT = SCREEN_HEIGHT - headerHeight;

  // Scroll to initial index when component mounts or initialIndex changes (tab switch)
  useEffect(() => {
    if (
      initialIndex >= 0 &&
      pulls.length > 0 &&
      initialIndex < pulls.length &&
      lastInitialIndex.current !== initialIndex
    ) {
      lastInitialIndex.current = initialIndex;
      hasScrolledToInitial.current = false;
      setCurrentIndex(initialIndex);

      requestAnimationFrame(() => {
        setTimeout(() => {
          if (flatListRef.current && !hasScrolledToInitial.current) {
            try {
              flatListRef.current.scrollToIndex({
                index: initialIndex,
                animated: false,
              });
              hasScrolledToInitial.current = true;
            } catch (error) {
              flatListRef.current.scrollToOffset({
                offset: initialIndex * ITEM_HEIGHT,
                animated: false,
              });
              hasScrolledToInitial.current = true;
            }
          }
        }, 200);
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

  // Handle scroll with animation
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  const handleScrollBeginDrag = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Logic for blocking was here, now empty or default
    },
    []
  );

  const handleScrollEndDrag = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Logic for blocking was here, now empty
    },
    []
  );

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Logic for blocking was here, now empty
    },
    []
  );

  // Handle option selection
  const handleOptionSelect = useCallback(
    (pullId: string, optionId: string) => {
      onOptionSelect?.(pullId, optionId);
    },
    [onOptionSelect]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PollCardItem; index: number }) => {
      const inputRange = [
        (index - 1) * ITEM_HEIGHT,
        index * ITEM_HEIGHT,
        (index + 1) * ITEM_HEIGHT,
      ];

      const cardScale = scrollY.interpolate({
        inputRange,
        outputRange: [0.9, 1, 0.9],
        extrapolate: 'clamp',
      });

      const opacity = scrollY.interpolate({
        inputRange,
        outputRange: [0.7, 1, 0.7],
        extrapolate: 'clamp',
      });

      const isFirstItem = index === 0;

      return (
        <View style={{ height: ITEM_HEIGHT, justifyContent: 'center' }}>
          <Animated.View
            style={{
              transform: [{ scale: cardScale }],
              opacity,
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {/* Pull of the Day Header - Only show on first item if enabled */}

            {/* Poll Card */}
            <View
              style={{
                paddingHorizontal: scale(16),
                paddingTop: isFirstItem ? verticalScale(20) : verticalScale(40),
                flex: 1,
                justifyContent: 'center',
              }}
            >
              {isFirstItem && showPullOfTheDay && (
                <Animated.View
                  style={[
                    styles.pullOfTheDayHeader,
                    {
                      opacity: scrollY.interpolate({
                        inputRange: [0, ITEM_HEIGHT * 0.3],
                        outputRange: [1, 0],
                        extrapolate: 'clamp',
                      }),
                      transform: [
                        {
                          translateY: scrollY.interpolate({
                            inputRange: [0, ITEM_HEIGHT * 0.3],
                            outputRange: [0, -20],
                            extrapolate: 'clamp',
                          }),
                        },
                      ],
                    },
                  ]}
                >
                  <View style={{ alignItems: 'center' }}>
                    {/* <Image
                      source={PULL_OF_THE_DAY_ICON}
                      style={styles.pullOfTheDayImage}
                      resizeMode="contain"
                    />
                    <Image source={FRAME_ICON} style={styles.frameImage} />
                    <Text style={styles.timeLeftText}>
                      TIME LEFT:{' '}
                      <Text
                        style={[
                          styles.timeLeftText,
                          {
                            fontSize: verticalScale(17),
                            fontWeight: '800',
                          },
                        ]}
                      >
                        12:34
                      </Text>
                    </Text> */}
                  </View>
                </Animated.View>
              )}

              <PollCard
                item={item}
                onOptionSelect={handleOptionSelect}
                onToggleFavorite={onToggleFavorite}
                onToggleLike={onToggleLike}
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
              />
            </View>
          </Animated.View>
        </View>
      );
    },
    [
      ITEM_HEIGHT,
      scrollY,
      onOptionSelect,
      onToggleFavorite,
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
      onToggleLike,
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

  // Handle scroll to index failures
  const onScrollToIndexFailed = useCallback(
    (info: { index: number; highestMeasuredFrameIndex: number; averageItemLength: number }) => {
      // Wait a bit and try again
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
        extraData={pulls}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        pagingEnabled={false}
        onScroll={handleScroll}
        onScrollBeginDrag={handleScrollBeginDrag}
        onScrollEndDrag={handleScrollEndDrag}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollToIndexFailed={onScrollToIndexFailed}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        windowSize={5}
        initialNumToRender={2}
        contentContainerStyle={{
          paddingBottom: verticalScale(100),
        }}
      />
    </View>
  );
}

export default ReelsFeed;

