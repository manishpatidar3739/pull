import React, { useRef, useState, useCallback, useEffect } from 'react';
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
  comments?: Comment[];
  onSendComment?: (text: string) => void;
  onReply?: (commentId: string, text: string) => void;
  onLike?: (commentId: string) => void;
}

const ReelsFeed: React.FC<ReelsFeedProps> = ({
  pulls,
  showPullOfTheDay = true,
  initialIndex = 0,
  onIndexChange,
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
  comments = [],
  onSendComment,
  onReply,
  onLike,
}) => {
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollEnabledRef = useRef(true);
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;
  const hasScrolledToInitial = useRef(false);
  const lastInitialIndex = useRef(initialIndex);
  // Track answered polls locally for immediate scroll enable
  const [answeredPolls, setAnsweredPolls] = useState<Set<string>>(
    new Set(pulls.filter(p => p.selectedOptionId).map(p => p.id))
  );
  // Use ref to track answered polls for scroll listener (always has latest value)
  const answeredPollsRef = useRef<Set<string>>(
    new Set(pulls.filter(p => p.selectedOptionId).map(p => p.id))
  );

  // Calculate item height (full screen minus header)
  // Header includes: status bar + header content (~100px) + border (1px)
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;
  const headerContentHeight = 100; // Approximate header content height
  const headerHeight = statusBarHeight + headerContentHeight;
  const ITEM_HEIGHT = SCREEN_HEIGHT - headerHeight;

  // Scroll to initial index when component mounts or initialIndex changes (tab switch)
  useEffect(() => {
    // Only scroll if initialIndex actually changed (tab switch)
    if (
      initialIndex >= 0 &&
      pulls.length > 0 &&
      initialIndex < pulls.length &&
      lastInitialIndex.current !== initialIndex
    ) {
      lastInitialIndex.current = initialIndex;
      hasScrolledToInitial.current = false;
      setCurrentIndex(initialIndex);
      
      // Use requestAnimationFrame for smoother scroll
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
              // Fallback to scrollToOffset if scrollToIndex fails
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

  // Check if current poll has been answered (check both props and local state)
  // Use ref for real-time check in scroll handlers
  const currentPull = pulls[currentIndex];
  const isCurrentPollAnswered = 
    currentPull?.selectedOptionId !== undefined || 
    answeredPollsRef.current.has(currentPull?.id || '');

  // Update scroll enabled state when current poll is answered
  useEffect(() => {
    scrollEnabledRef.current = isCurrentPollAnswered;
  }, [isCurrentPollAnswered]);

  const currentIndexRef = useRef(currentIndex);
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        const newIndex = viewableItems[0].index;
        // Only update if index actually changed to prevent unnecessary re-renders
        if (newIndex !== currentIndexRef.current) {
          setCurrentIndex(newIndex);
          // Notify parent of index change
          onIndexChange?.(newIndex);
        }
        // Update scroll enabled based on new current poll
        const isAnswered = pulls[newIndex]?.selectedOptionId !== undefined;
        scrollEnabledRef.current = isAnswered;
      }
    }
  ).current;

  // Handle scroll with animation - aggressively block forward scrolling
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { 
      useNativeDriver: false,
      listener: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        // Use ref to get latest currentIndex
        const latestIndex = currentIndexRef.current;
        const currentPull = pulls[latestIndex];
        const isAnswered = currentPull?.selectedOptionId !== undefined || answeredPollsRef.current.has(currentPull?.id || '');
        
        // Completely block forward scrolling if poll is not answered
        if (!isAnswered && latestIndex < pulls.length - 1) {
          const offset = event.nativeEvent.contentOffset.y;
          const expectedOffset = latestIndex * ITEM_HEIGHT;
          
          // Block ANY forward movement - even 1 pixel forward
          if (offset > expectedOffset) {
            // Immediately stop and snap back - no animation, no delay
            flatListRef.current?.scrollToOffset({
              offset: expectedOffset,
              animated: false,
            });
            scrollY.setValue(expectedOffset);
          }
        }
      }
    }
  );

  // Track scroll direction and prevent forward scroll if not answered
  const lastScrollOffset = useRef(0);
  const scrollStartOffset = useRef(0);
  
  const handleScrollBeginDrag = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const currentOffset = event.nativeEvent.contentOffset.y;
      lastScrollOffset.current = currentOffset;
      scrollStartOffset.current = currentOffset;
      
      // Check if current poll is answered directly from ref
      const currentPull = pulls[currentIndex];
      const isAnswered = currentPull?.selectedOptionId !== undefined || answeredPollsRef.current.has(currentPull?.id || '');
      
      // If poll is not answered, prevent forward drag
      if (!isAnswered && currentIndex < pulls.length - 1) {
        const expectedOffset = currentIndex * ITEM_HEIGHT;
        scrollStartOffset.current = expectedOffset;
      }
    },
    [currentIndex, ITEM_HEIGHT, pulls]
  );

  // Prevent scrolling forward if current poll is not answered
  const handleScrollEndDrag = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const currentPull = pulls[currentIndex];
      const isAnswered = currentPull?.selectedOptionId !== undefined || answeredPollsRef.current.has(currentPull?.id || '');
      
      if (!isAnswered && currentIndex < pulls.length - 1) {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const expectedOffset = currentIndex * ITEM_HEIGHT;
        
        // If user scrolled forward at all, snap back immediately
        if (currentOffset > expectedOffset) {
          flatListRef.current?.scrollToOffset({
            offset: expectedOffset,
            animated: false,
          });
          scrollY.setValue(expectedOffset);
        }
      }
    },
    [currentIndex, ITEM_HEIGHT, pulls, scrollY]
  );

  // Also handle momentum scroll end
  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const currentPull = pulls[currentIndex];
      const isAnswered = currentPull?.selectedOptionId !== undefined || answeredPollsRef.current.has(currentPull?.id || '');
      
      if (!isAnswered && currentIndex < pulls.length - 1) {
        const currentOffset = event.nativeEvent.contentOffset.y;
        const expectedOffset = currentIndex * ITEM_HEIGHT;
        
        // If user scrolled forward, snap back immediately
        if (currentOffset > expectedOffset) {
          flatListRef.current?.scrollToOffset({
            offset: expectedOffset,
            animated: false,
          });
          scrollY.setValue(expectedOffset);
        }
      }
    },
    [currentIndex, ITEM_HEIGHT, pulls, scrollY]
  );

  // Handle option selection - enable scrolling after selection
  const handleOptionSelect = useCallback(
    (pullId: string, optionId: string) => {
      // Immediately mark as answered locally to enable scrolling
      setAnsweredPolls(prev => {
        const newSet = new Set(prev);
        newSet.add(pullId);
        // Update ref immediately
        answeredPollsRef.current = newSet;
        return newSet;
      });
      // Force update scroll enabled state
      if (pulls[currentIndex]?.id === pullId) {
        scrollEnabledRef.current = true;
      }
      onOptionSelect?.(pullId, optionId);
    },
    [onOptionSelect, pulls, currentIndex]
  );

  // Update answered polls when pulls prop changes
  useEffect(() => {
    const newAnsweredPolls = new Set(
      pulls.filter(p => p.selectedOptionId).map(p => p.id)
    );
    setAnsweredPolls(newAnsweredPolls);
    answeredPollsRef.current = newAnsweredPolls;
  }, [pulls]);

  // Update ref when answeredPolls state changes
  useEffect(() => {
    answeredPollsRef.current = answeredPolls;
  }, [answeredPolls]);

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
                  <Image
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
                  </Text>
                </View>
              </Animated.View>
            )}

              <PollCard
                item={item}
                onOptionSelect={handleOptionSelect}
                onToggleFavorite={onToggleFavorite}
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
                comments={comments}
                onSendComment={onSendComment}
                onReply={onReply}
                onLike={onLike}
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
      comments,
      onSendComment,
      onReply,
      onLike,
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
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        pagingEnabled={false}
        scrollEnabled={isCurrentPollAnswered}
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
};

export default ReelsFeed;

